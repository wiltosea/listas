import { Check, ChevronDown, ChevronLeft, ChevronRight, Lock, Pencil, Plus, Trash } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated, BackHandler, KeyboardAvoidingView, LayoutAnimation, PanResponder, Pressable, ScrollView, StyleSheet,
  Text, TextInput, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cleanText, contagem, fitName, plural } from './logic';
import {
  addItem, deleteItems, getPref, restoreItems, setCollapsed, setItemsDone, setItemText, setPref, useLists, type Item,
} from './store';
import { c, DISABLED, hex, PRESSED } from './tokens';
import { s, say, Tile, useKeyboardVisible, useReduceMotion, useScreenReader } from './ui';

const HOLD_MS = 1000; // o item marcado fica 1 s no lugar antes de mudar de seção
const TOAST_MS = 8000;
const SWIPE_OPEN = 96;
const SWIPE_THRESHOLD = 56;
const SWIPE_MAX = 140;

type Undo = { kind: 'restore'; items: Item[] } | { kind: 'recheck'; ids: number[] };
type Toast = { text: string; undo: Undo; seq: number };

export function ListScreen({ listId, onExit, onEdit }: { listId: number; onExit: () => void; onEdit: () => void }) {
  const list = useLists().find((l) => l.id === listId);
  const insets = useSafeAreaInsets();
  const keyboard = useKeyboardVisible();
  const reduce = useReduceMotion();
  const reader = useScreenReader();

  const [draft, setDraft] = useState('');
  const [draftFocused, setDraftFocused] = useState(false);
  const [editing, setEditing] = useState<{ id: number; text: string } | null>(null);
  const [swipeId, setSwipeId] = useState<number | null>(null);
  const [hold, setHold] = useState<Record<number, boolean>>({});
  const [toast, setToast] = useState<Toast | null>(null);
  const [tip, setTip] = useState(() => getPref('dica_deslize') !== 'vista');

  const editingRef = useRef(editing);
  editingRef.current = editing;
  const swipeRef = useRef(swipeId);
  swipeRef.current = swipeId;
  const holdTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const toastSeq = useRef(0);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const animate = () => {
    if (!reduce) LayoutAnimation.configureNext(LayoutAnimation.create(250, 'easeInEaseOut', 'opacity'));
  };

  // Salva a edição aberta. Texto vazio mantém o original.
  const saveEdit = () => {
    const e = editingRef.current;
    if (!e) return;
    editingRef.current = null;
    setEditing(null);
    const t = cleanText(e.text);
    if (t) setItemText(e.id, t);
  };
  const flushHold = () => {
    clearTimeout(holdTimer.current);
    setHold({});
  };
  const exit = () => {
    saveEdit();
    onExit();
  };
  const openEdit = () => {
    saveEdit();
    onEdit();
  };

  // Voltar do Android: fecha a edição, depois o item aberto, depois sai para o Início.
  const exitRef = useRef(exit);
  exitRef.current = exit;
  const saveRef = useRef(saveEdit);
  saveRef.current = saveEdit;
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (editingRef.current) saveRef.current();
      else if (swipeRef.current !== null) setSwipeId(null);
      else exitRef.current();
      return true;
    });
    return () => {
      sub.remove();
      clearTimeout(holdTimer.current);
    };
  }, []);

  // O aviso some sozinho, menos com leitor de tela ativo.
  useEffect(() => {
    if (!toast || reader) return;
    const t = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(t);
  }, [toast, reader]);

  if (!list) return null;
  const color = hex(list.color);
  const pendCount = list.items.filter((i) => !i.done).length;
  const shownDone = (i: Item) => (i.id in hold ? hold[i.id] : i.done);
  const pending = list.items.filter((i) => !shownDone(i));
  const done = list.items.filter(shownDone);
  const compact = keyboard;

  const showToast = (text: string, announce: string, undo: Undo) => {
    toastSeq.current += 1;
    setToast({ text, undo, seq: toastSeq.current });
    say(announce);
  };
  const undo = () => {
    if (!toast) return;
    animate();
    if (toast.undo.kind === 'restore') restoreItems(toast.undo.items);
    else setItemsDone(toast.undo.ids, true);
    setToast(null);
  };

  const add = () => {
    const t = cleanText(draft);
    if (!t) return;
    addItem(listId, t);
    setDraft('');
    if (pending.length > 0) setTimeout(() => scroll.current?.scrollTo({ y: pending.length * 62, animated: !reduce }), 50);
  };

  const toggle = (item: Item) => {
    if (swipeId !== null) return setSwipeId(null);
    saveEdit();
    const newDone = !item.done;
    setItemsDone([item.id], newDone);
    setHold((h) => {
      const n = { ...h };
      if (item.id in n) {
        if (n[item.id] === newDone) delete n[item.id];
      } else n[item.id] = item.done;
      return n;
    });
    clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => {
      animate();
      setHold({});
    }, HOLD_MS);
    if (!newDone) say(`Item desmarcado: ${fitName(item.text, 43)}`);
    else if (list.collapsed) say(`Item concluído: ${fitName(item.text, 22)}. Vai para Concluídos.`);
    else say(`Item concluído: ${fitName(item.text, 44)}`);
  };

  const startEdit = (item: Item) => {
    if (swipeId !== null && swipeId !== item.id) return setSwipeId(null);
    saveEdit();
    setSwipeId(null);
    setEditing({ id: item.id, text: item.text });
  };

  // Apagar pela edição descarta o que foi digitado: o desfazer devolve o texto salvo.
  const remove = (item: Item) => {
    editingRef.current = null;
    setEditing(null);
    setSwipeId(null);
    animate();
    deleteItems([item.id]);
    showToast(`Item apagado: ${item.text}`, `Item apagado: ${fitName(item.text, 27)}. Dá para desfazer.`, {
      kind: 'restore', items: [item],
    });
  };

  const batch = (kind: 'clear' | 'uncheck') => {
    saveEdit();
    flushHold();
    const items = list.items.filter((i) => i.done);
    if (!items.length) return;
    animate();
    const ids = items.map((i) => i.id);
    if (kind === 'clear') {
      deleteItems(ids);
      const txt = plural(items.length, 'item apagado', 'itens apagados');
      showToast(txt, `${txt}. Dá para desfazer.`, { kind: 'restore', items });
    } else {
      setItemsDone(ids, false);
      const txt = plural(items.length, 'item desmarcado', 'itens desmarcados');
      showToast(txt, `${txt}. Dá para desfazer.`, { kind: 'recheck', ids });
    }
  };

  const row = (item: Item) => (
    <Row
      key={item.id}
      item={item}
      color={color}
      reduce={reduce}
      open={swipeId === item.id}
      editText={editing?.id === item.id ? editing.text : null}
      onEditText={(t) => setEditing({ id: item.id, text: t.replace(/\n/g, ' ') })}
      onSave={saveEdit}
      onSwipe={(o) => {
        saveEdit();
        setSwipeId(o ? item.id : null);
      }}
      onToggle={() => toggle(item)}
      onEdit={() => startEdit(item)}
      onRemove={() => remove(item)}
    />
  );

  const exitButton = (
    <Pressable
      onPress={exit}
      accessibilityRole="button"
      style={({ pressed }) => [st.exit, pressed && { opacity: PRESSED }]}
    >
      <ChevronLeft size={22} color={c.text} strokeWidth={2} />
      <Text style={s.action}>Sair da lista</Text>
    </Pressable>
  );

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: c.background }}>
      {compact ? (
        // Cabeçalho compacto enquanto o teclado está aberto: sobra espaço para os itens.
        <View style={[st.header, { paddingTop: insets.top + 8, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
          {exitButton}
          <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 8 }}>
            <Tile color={list.color} icon={list.icon} size={36} />
            <Text accessibilityRole="header" accessibilityActions={[{ name: 'edit', label: 'Editar lista' }]} onAccessibilityAction={openEdit} numberOfLines={1} style={[s.cardName, { flexShrink: 1 }]}>{list.name}</Text>
          </View>
        </View>
      ) : (
        <View style={[st.header, { paddingTop: insets.top + 24, paddingBottom: 16, gap: 12 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            {exitButton}
            <Pressable
              onPress={openEdit}
              accessibilityRole="button"
              accessibilityLabel="Editar lista"
              accessibilityHint="Muda nome, cor e ícone ou apaga a lista"
              style={({ pressed }) => [{ height: 44, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, marginRight: -8 }, pressed && { opacity: PRESSED }]}
            >
              <Pencil size={18} color={c.text} strokeWidth={2} />
              <Text style={s.action}>Editar lista</Text>
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
            <Tile color={list.color} icon={list.icon} size={36} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text accessibilityRole="header" accessibilityActions={[{ name: 'edit', label: 'Editar lista' }]} onAccessibilityAction={openEdit} numberOfLines={2} style={s.title}>{list.name}</Text>
              <Text style={s.secondary14}>{contagem(pendCount, list.items.length)}</Text>
              <View style={[st.badge, { alignSelf: 'flex-start', marginTop: 6 }]}>
                <Lock size={14} color={c.textSecondary} strokeWidth={2} />
                <Text style={{ fontSize: 13, lineHeight: 18, fontWeight: '600', color: c.textSecondary }}>Modo foco</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      <ScrollView
        ref={scroll}
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 + (toast ? 56 : 0), gap: 8 }}
      >
        {list.items.length === 0 && <Text style={s.empty}>Digite o primeiro item no campo abaixo.</Text>}

        {tip && list.items.length > 0 && (
          <View style={st.tip}>
            <Text
              style={{ fontSize: 15, lineHeight: 20, color: c.text }}
              accessibilityLabel="Dica: cada item tem as ações Editar e Apagar. Toque duas vezes no item para concluir."
            >
              Toque no texto de um item para editar ou apagar. Atalho: deslize o item para o lado.
            </Text>
            <Pressable
              onPress={() => {
                setPref('dica_deslize', 'vista');
                setTip(false);
              }}
              accessibilityRole="button"
              accessibilityHint="Fecha a dica"
              style={({ pressed }) => [{ alignSelf: 'flex-end', height: 44, paddingHorizontal: 8, marginRight: -8, justifyContent: 'center' }, pressed && { opacity: PRESSED }]}
            >
              <Text style={s.action}>Entendi</Text>
            </Pressable>
          </View>
        )}

        {pending.map(row)}
        {pending.length === 0 && done.length > 0 && (
          <Text style={[s.empty, { paddingVertical: 24 }]}>Nada pendente. Novos itens entram aqui.</Text>
        )}

        {done.length > 0 && (
          <Pressable
            onPress={() => {
              saveEdit();
              animate();
              setCollapsed(listId, !list.collapsed);
            }}
            accessibilityRole="button"
            accessibilityState={{ expanded: !list.collapsed }}
            accessibilityLabel={`Concluídos, ${plural(done.length, 'item', 'itens')}`}
            style={({ pressed }) => [st.section, pressed && { opacity: PRESSED }]}
          >
            <Text style={[s.action, { color: c.textSecondary }]}>Concluídos ({done.length})</Text>
            {list.collapsed ? (
              <ChevronRight size={20} color={c.textSecondary} strokeWidth={2} />
            ) : (
              <ChevronDown size={20} color={c.textSecondary} strokeWidth={2} />
            )}
          </Pressable>
        )}
        {done.length > 0 && !list.collapsed && (
          <>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              <BatchButton label="Desmarcar todos" hint="Os itens voltam para os pendentes" onPress={() => batch('uncheck')} />
              <BatchButton label="Limpar concluídos" hint="Apaga os itens concluídos" onPress={() => batch('clear')} />
            </View>
            {done.map(row)}
          </>
        )}
      </ScrollView>

      <View>
        {toast && (
          <View key={toast.seq} accessibilityLiveRegion="polite" style={st.toast}>
            <Text numberOfLines={1} style={{ flex: 1, fontSize: 15, lineHeight: 20, color: c.textInverse }}>{toast.text}</Text>
            <Pressable
              onPress={undo}
              accessibilityRole="button"
              style={({ pressed }) => [{ height: 44, paddingHorizontal: 12, justifyContent: 'center' }, pressed && { opacity: PRESSED }]}
            >
              <Text style={[s.action, { color: c.textInverse }]}>Desfazer</Text>
            </Pressable>
          </View>
        )}
        <View style={[st.bar, { paddingBottom: keyboard ? 8 : insets.bottom + 16 }]}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={add}
            submitBehavior="submit"
            returnKeyType="next"
            onFocus={() => {
              saveEdit();
              setSwipeId(null);
              setDraftFocused(true);
            }}
            onBlur={() => setDraftFocused(false)}
            accessibilityLabel="Novo item"
            placeholder="Digite e aperte Enter…"
            placeholderTextColor={c.textSecondary}
            style={[s.field, { flex: 1 }, draftFocused && s.fieldFocus]}
          />
          <Pressable
            onPress={add}
            disabled={!cleanText(draft)}
            accessibilityRole="button"
            accessibilityLabel="Adicionar item"
            accessibilityState={{ disabled: !cleanText(draft) }}
            accessibilityHint={cleanText(draft) ? undefined : 'Digite um item primeiro'}
            style={({ pressed }) => [st.add, { backgroundColor: color }, !cleanText(draft) && { opacity: DISABLED }, pressed && { opacity: PRESSED }]}
          >
            <Plus size={22} color={c.onColor} strokeWidth={2} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function BatchButton({ label, hint, onPress }: { label: string; hint: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint={hint}
      style={({ pressed }) => [st.batch, pressed && { opacity: PRESSED }]}
    >
      <Text style={s.action}>{label}</Text>
    </Pressable>
  );
}

type RowProps = {
  item: Item;
  color: string;
  reduce: boolean;
  open: boolean;
  editText: string | null;
  onEditText: (t: string) => void;
  onSave: () => void;
  onSwipe: (open: boolean) => void;
  onToggle: () => void;
  onEdit: () => void;
  onRemove: () => void;
};

function Row(p: RowProps) {
  const { item, color } = p;
  const editing = p.editText !== null;
  const x = useRef(new Animated.Value(0)).current;
  const base = useRef(0);
  const props = useRef(p);
  props.current = p;

  const snap = (to: number) => {
    base.current = to;
    Animated.timing(x, { toValue: to, duration: props.current.reduce ? 0 : 180, useNativeDriver: true }).start();
  };
  useEffect(() => {
    if (!p.open && base.current !== 0) snap(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.open]);

  // Deslize: direita revela "Editar", esquerda revela "Apagar".
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        props.current.editText === null && Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, g) => x.setValue(Math.max(-SWIPE_MAX, Math.min(SWIPE_MAX, base.current + g.dx))),
      onPanResponderRelease: (_, g) => {
        const v = base.current + g.dx;
        const to = v > SWIPE_THRESHOLD ? SWIPE_OPEN : v < -SWIPE_THRESHOLD ? -SWIPE_OPEN : 0;
        snap(to);
        props.current.onSwipe(to !== 0);
      },
      onPanResponderTerminate: () => snap(base.current),
    }),
  ).current;

  return (
    <View style={{ borderRadius: 14, overflow: 'hidden' }}>
      <View
        style={[StyleSheet.absoluteFill, { flexDirection: 'row' }]}
        accessibilityElementsHidden={!p.open}
        importantForAccessibility={p.open ? 'yes' : 'no-hide-descendants'}
      >
        <Pressable onPress={p.onEdit} accessibilityRole="button" accessibilityLabel={`Editar item ${item.text}`} style={[st.under, { backgroundColor: c.actionEdit, justifyContent: 'flex-start', paddingLeft: 20 }]}>
          <Pencil size={18} color={c.onColor} strokeWidth={2} />
          <Text style={[s.action, { color: c.onColor }]}>Editar</Text>
        </Pressable>
        <Pressable onPress={p.onRemove} accessibilityRole="button" accessibilityLabel={`Apagar item ${item.text}`} style={[st.under, { backgroundColor: c.danger, justifyContent: 'flex-end', paddingRight: 20 }]}>
          <Text style={[s.action, { color: c.onColor }]}>Apagar</Text>
          <Trash size={18} color={c.onColor} strokeWidth={2} />
        </Pressable>
      </View>

      <Animated.View {...pan.panHandlers} style={[st.row, { transform: [{ translateX: x }] }]}>
        <Pressable
          onPress={p.onToggle}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: item.done }}
          accessibilityLabel={item.text}
          accessibilityActions={[{ name: 'editar', label: 'Editar' }, { name: 'apagar', label: 'Apagar' }]}
          onAccessibilityAction={(e) => (e.nativeEvent.actionName === 'editar' ? p.onEdit() : p.onRemove())}
          style={({ pressed }) => [{ width: 52, paddingTop: 14, paddingLeft: 8, alignItems: 'center' }, pressed && { opacity: PRESSED }]}
        >
          {item.done ? (
            <View style={[st.circle, { backgroundColor: color, alignItems: 'center', justifyContent: 'center' }]}>
              <Check size={18} color={c.onColor} strokeWidth={2} />
            </View>
          ) : (
            <View style={[st.circle, { borderWidth: 2, borderColor: color }]} />
          )}
        </Pressable>
        <View style={{ width: 8 }} />
        {editing ? (
          <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 8, padding: 4, paddingLeft: 0 }}>
            <TextInput
              value={p.editText ?? ''}
              onChangeText={p.onEditText}
              autoFocus
              multiline
              submitBehavior="blurAndSubmit"
              returnKeyType="done"
              onSubmitEditing={p.onSave}
              onBlur={p.onSave}
              accessibilityLabel="Editar item"
              style={[st.edit, { borderColor: color }]}
            />
            <Pressable
              onPress={p.onRemove}
              accessibilityRole="button"
              accessibilityLabel={`Apagar item ${item.text}`}
              style={({ pressed }) => [{ height: 44, paddingHorizontal: 4, flexDirection: 'row', alignItems: 'center', gap: 4, marginLeft: 'auto' }, pressed && { opacity: PRESSED }]}
            >
              <Trash size={18} color={c.danger} strokeWidth={2} />
              <Text style={[s.action, { color: c.danger }]}>Apagar</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={p.onEdit}
            accessibilityRole="button"
            accessibilityLabel={`Editar item ${item.text}`}
            style={{ flex: 1, paddingVertical: 15, paddingRight: 12 }}
          >
            <Text
              style={{
                fontSize: 16, lineHeight: 22, color: item.done ? c.textSecondary : c.text,
                textDecorationLine: item.done ? 'line-through' : 'none',
              }}
            >
              {item.text}
            </Text>
          </Pressable>
        )}
      </Animated.View>
    </View>
  );
}

const st = StyleSheet.create({
  header: { paddingHorizontal: 20, backgroundColor: c.surface, borderBottomWidth: 1, borderBottomColor: c.border },
  exit: { height: 44, paddingLeft: 8, paddingRight: 12, marginLeft: -8, flexDirection: 'row', alignItems: 'center', gap: 4 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 30, paddingHorizontal: 12, borderRadius: 15, backgroundColor: c.fillSubtle },
  tip: { backgroundColor: c.fillSubtle, borderRadius: 14, padding: 16, paddingBottom: 4, gap: 4 },
  section: { marginTop: 16, marginHorizontal: -8, minHeight: 44, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  batch: { flexGrow: 1, flexBasis: 148, minHeight: 44, paddingHorizontal: 12, borderWidth: 1, borderColor: c.border, borderRadius: 10, backgroundColor: c.surface, alignItems: 'center', justifyContent: 'center' },
  toast: { position: 'absolute', left: 20, right: 20, bottom: '100%', marginBottom: 8, minHeight: 48, paddingLeft: 16, paddingRight: 4, borderRadius: 14, backgroundColor: c.surfaceInverse, flexDirection: 'row', alignItems: 'center', gap: 8, zIndex: 2 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 12, paddingHorizontal: 16, backgroundColor: c.surface, borderTopWidth: 1, borderTopColor: c.border },
  add: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  under: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  row: { minHeight: 54, flexDirection: 'row', alignItems: 'stretch', backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, borderRadius: 14 },
  circle: { width: 24, height: 24, borderRadius: 12 },
  edit: { flexGrow: 1, flexBasis: 160, minHeight: 42, maxHeight: 130, paddingVertical: 8, paddingHorizontal: 12, borderWidth: 2, borderRadius: 10, backgroundColor: c.surface, fontSize: 16, lineHeight: 22, color: c.text },
});
