// Dados no aparelho (SQLite). Toda escrita é síncrona: o dado já está em disco quando a tela muda.
import * as SQLite from 'expo-sqlite';
import { useSyncExternalStore } from 'react';

export type Item = { id: number; listId: number; text: string; done: boolean };
export type List = { id: number; name: string; color: string; icon: string; collapsed: boolean; items: Item[] };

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

type ListRow = { id: number; name: string; color: string; icon: string; done_collapsed: number };
type ItemRow = { id: number; list_id: number; text: string; done: number };

function load(): List[] {
  const items = db.getAllSync<ItemRow>('SELECT id, list_id, text, done FROM items ORDER BY id');
  return db.getAllSync<ListRow>('SELECT * FROM lists ORDER BY id').map((l) => ({
    id: l.id,
    name: l.name,
    color: l.color,
    icon: l.icon,
    collapsed: !!l.done_collapsed,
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
export const useLists = () => useSyncExternalStore(subscribe, () => snapshot);

const marks = (n: number) => Array(n).fill('?').join(',');

export function createList(name: string, color: string, icon: string): number {
  const r = db.runSync('INSERT INTO lists (name, color, icon) VALUES (?, ?, ?)', [name, color, icon]);
  changed();
  return r.lastInsertRowId;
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
