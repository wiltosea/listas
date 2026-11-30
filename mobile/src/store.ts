// Dados no aparelho (SQLite). Toda escrita é síncrona: o dado já está em disco quando a tela muda.
import * as SQLite from 'expo-sqlite';
import { useSyncExternalStore } from 'react';
import { trashExpired } from './logic';

export type Item = { id: number; listId: number; text: string; done: boolean };
export type List = {
  id: number; name: string; color: string; icon: string; collapsed: boolean; deletedAt: number | null; items: Item[];
};

const db = SQLite.openDatabaseSync('listas.db');
db.execSync(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS lists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 40),
    color TEXT NOT NULL,
    icon TEXT NOT NULL,
    done_collapsed INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    list_id INTEGER NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS items_list ON items(list_id);
  CREATE TABLE IF NOT EXISTS preferences (key TEXT PRIMARY KEY, value TEXT NOT NULL);
`);
// Lixeira de listas: deleted_at (ms) preenchido = a lista está na lixeira.
if (!db.getAllSync<{ name: string }>('PRAGMA table_info(lists)').some((col) => col.name === 'deleted_at')) {
  db.execSync('ALTER TABLE lists ADD COLUMN deleted_at INTEGER');
}

type ListRow = { id: number; name: string; color: string; icon: string; done_collapsed: number; deleted_at: number | null };
type ItemRow = { id: number; list_id: number; text: string; done: number };

function load(): List[] {
  // Passou do prazo, a lista é apagada de vez sozinha.
  const now = Date.now();
  for (const r of db.getAllSync<{ id: number; deleted_at: number }>('SELECT id, deleted_at FROM lists WHERE deleted_at IS NOT NULL')) {
    if (trashExpired(r.deleted_at, now)) db.runSync('DELETE FROM lists WHERE id = ?', [r.id]);
  }
  const items = db.getAllSync<ItemRow>('SELECT id, list_id, text, done FROM items ORDER BY id');
  return db.getAllSync<ListRow>('SELECT * FROM lists ORDER BY id').map((l) => ({
    id: l.id,
    name: l.name,
    color: l.color,
    icon: l.icon,
    collapsed: !!l.done_collapsed,
    deletedAt: l.deleted_at,
    items: items
      .filter((i) => i.list_id === l.id)
      .map((i) => ({ id: i.id, listId: i.list_id, text: i.text, done: !!i.done })),
  }));
}

let snapshot = load();
const listeners = new Set<() => void>();
function changed() {
  snapshot = load();
  listeners.forEach((f) => f());
}
const subscribe = (f: () => void) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
// Listas do Início e da lixeira ficam em fatias separadas, estáveis entre mudanças que não as tocam.
let activeCache: { src: List[]; out: List[] } | null = null;
let trashCache: { src: List[]; out: List[] } | null = null;
const active = () => (activeCache?.src === snapshot ? activeCache : (activeCache = { src: snapshot, out: snapshot.filter((l) => l.deletedAt === null) })).out;
const trashed = () => (trashCache?.src === snapshot ? trashCache : (trashCache = { src: snapshot, out: snapshot.filter((l) => l.deletedAt !== null) })).out;
export const useLists = () => useSyncExternalStore(subscribe, active);
export const useTrash = () => useSyncExternalStore(subscribe, trashed);

const marks = (n: number) => Array(n).fill('?').join(',');

export function createList(name: string, color: string, icon: string): number {
  const r = db.runSync('INSERT INTO lists (name, color, icon) VALUES (?, ?, ?)', [name, color, icon]);
  changed();
  return r.lastInsertRowId;
}
/** Editar lista: nome, cor e ícone, salvos na hora. */
export function updateList(id: number, name: string, color: string, icon: string) {
  db.runSync('UPDATE lists SET name = ?, color = ?, icon = ? WHERE id = ?', [name, color, icon, id]);
  changed();
}
/** Apagar lista: vai para a lixeira, com os itens. */
export function trashList(id: number) {
  db.runSync('UPDATE lists SET deleted_at = ? WHERE id = ?', [Date.now(), id]);
  changed();
}
/** Restaurar (e desfazer de "apagar lista"): volta ao Início na mesma posição, pois o id é o mesmo. */
export function restoreList(id: number) {
  db.runSync('UPDATE lists SET deleted_at = NULL WHERE id = ?', [id]);
  changed();
}
/** Apagar de vez, sem volta no banco; o desfazer do aviso reinsere a lista com os mesmos ids. */
export function deleteListsForever(ids: number[]) {
  if (!ids.length) return;
  db.runSync(`DELETE FROM lists WHERE id IN (${marks(ids.length)})`, ids);
  changed();
}
export function reinsertLists(lists: List[]) {
  db.withTransactionSync(() => {
    for (const l of lists) {
      db.runSync('INSERT OR IGNORE INTO lists (id, name, color, icon, done_collapsed, deleted_at) VALUES (?, ?, ?, ?, ?, ?)', [
        l.id, l.name, l.color, l.icon, l.collapsed ? 1 : 0, l.deletedAt,
      ]);
      for (const i of l.items) {
        db.runSync('INSERT OR IGNORE INTO items (id, list_id, text, done) VALUES (?, ?, ?, ?)', [i.id, l.id, i.text, i.done ? 1 : 0]);
      }
    }
  });
  changed();
}

export function setCollapsed(listId: number, collapsed: boolean) {
  db.runSync('UPDATE lists SET done_collapsed = ? WHERE id = ?', [collapsed ? 1 : 0, listId]);
  changed();
}
export function addItem(listId: number, text: string): number {
  const r = db.runSync('INSERT INTO items (list_id, text) VALUES (?, ?)', [listId, text]);
  changed();
  return r.lastInsertRowId;
}
export function setItemText(id: number, text: string) {
  db.runSync('UPDATE items SET text = ? WHERE id = ?', [text, id]);
  changed();
}
export function setItemsDone(ids: number[], done: boolean) {
  if (!ids.length) return;
  db.runSync(`UPDATE items SET done = ? WHERE id IN (${marks(ids.length)})`, [done ? 1 : 0, ...ids]);
  changed();
}
export function deleteItems(ids: number[]) {
  if (!ids.length) return;
  db.runSync(`DELETE FROM items WHERE id IN (${marks(ids.length)})`, ids);
  changed();
}
/** Desfazer: o item volta com o mesmo id, então volta entre os mesmos vizinhos. */
export function restoreItems(items: Item[]) {
  db.withTransactionSync(() => {
    for (const i of items) {
      db.runSync('INSERT OR IGNORE INTO items (id, list_id, text, done) VALUES (?, ?, ?, ?)', [
        i.id, i.listId, i.text, i.done ? 1 : 0,
      ]);
    }
  });
  changed();
}

export function getPref(key: string): string | null {
  return db.getFirstSync<{ value: string }>('SELECT value FROM preferences WHERE key = ?', [key])?.value ?? null;
}
export function setPref(key: string, value: string) {
  db.runSync('INSERT OR REPLACE INTO preferences (key, value) VALUES (?, ?)', [key, value]);
}

/** "Reiniciar o app": apaga listas, itens e preferências. Sem desfazer. */
export function wipeAll() {
  db.withTransactionSync(() => {
    db.runSync('DELETE FROM items');
    db.runSync('DELETE FROM lists');
    db.runSync('DELETE FROM preferences');
  });
  changed();
}
