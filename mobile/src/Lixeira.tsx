import { ChevronLeft, Trash } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fitName, itensTexto, prazoLixeira } from './logic';
import { deleteListsForever, reinsertLists, restoreList, useTrash, type List } from './store';
import { c, PRESSED } from './tokens';
import { Notice, s, say, Tile } from './ui';

// Avisos acumulam: o primeiro mostra o nome; a partir do segundo, o total desde que o aviso apareceu.
type Gone = { lists: List[]; seq: number };

export function Lixeira({ onBack }: { onBack: () => void }) {
  const trash = useTrash();
  const insets = useSafeAreaInsets();
  const [gone, setGone] = useState<Gone | null>(null);
  const now = Date.now();

  const backRef = useRef(onBack);
  backRef.current = onBack;
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      backRef.current();
      return true;
    });
    return () => sub.remove();
  }, []);
  const closeNotice = useCallback(() => setGone(null), []);

  const forever = (lists: List[]) => {
    deleteListsForever(lists.map((l) => l.id));
    const all = [...(gone?.lists ?? []), ...lists];
    setGone({ lists: all, seq: Date.now() });
    say(
      all.length === 1
        ? `Lista apagada de vez: ${fitName(all[0].name, 19)}. Dá para desfazer.`
        : `${all.length} listas apagadas de vez. Dá para desfazer.`,
    );
  };
  const undo = () => {
    if (gone) reinsertLists(gone.lists);
    setGone(null);
  };
  const restore = (l: List) => {
    restoreList(l.id);
    say(`De volta ao Início: ${l.name}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingTop: insets.top + 24, paddingHorizontal: 20, paddingBottom: 16, gap: 8, backgroundColor: c.surface, borderBottomWidth: 1, borderBottomColor: c.border }}>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          style={({ pressed }) => [{ alignSelf: 'flex-start', height: 44, paddingLeft: 8, paddingRight: 12, marginLeft: -8, flexDirection: 'row', alignItems: 'center', gap: 4 }, pressed && { opacity: PRESSED }]}
        >
          <ChevronLeft size={22} color={c.text} strokeWidth={2} />
          <Text style={s.action}>Voltar ao Início</Text>
        </Pressable>
        <Text accessibilityRole="header" style={s.title}>Lixeira</Text>
        <Text style={s.secondary15}>Listas apagadas ficam aqui por 30 dias. Dá para restaurar até lá.</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
        {trash.length === 0 && <Text style={s.empty}>A lixeira está vazia.</Text>}
        {trash.map((l) => {
          const prazo = prazoLixeira(l.deletedAt ?? now, now);
          const itens = itensTexto(l.items.length);
          return (
            <View
              key={l.id}
              accessible
              accessibilityLabel={`${l.name}, ${itens.toLowerCase()}, fica até ${prazo.extenso}`}
              accessibilityActions={[
                { name: 'restore', label: 'Restaurar' },
                { name: 'forever', label: 'Apagar de vez' },
              ]}
              onAccessibilityAction={(e) => (e.nativeEvent.actionName === 'restore' ? restore(l) : forever([l]))}
              style={[s.card, { flexDirection: 'column', alignItems: 'stretch' }]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                <Tile color={l.color} icon={l.icon} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text numberOfLines={2} style={s.cardName}>{l.name}</Text>
                  <Text style={s.secondary14}>{itens} · {prazo.curto}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <Pressable
                  onPress={() => restore(l)}
                  accessibilityRole="button"
                  accessibilityLabel={`Restaurar ${l.name}`}
                  style={({ pressed }) => [{ minHeight: 44, paddingHorizontal: 16, borderWidth: 1, borderColor: c.border, borderRadius: 10, justifyContent: 'center' }, pressed && { opacity: PRESSED }]}
                >
                  <Text style={s.action}>Restaurar</Text>
                </Pressable>
                <Pressable
                  onPress={() => forever([l])}
                  accessibilityRole="button"
                  accessibilityLabel={`Apagar de vez ${l.name}`}
                  accessibilityHint="Dá para desfazer"
                  style={({ pressed }) => [{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8 }, pressed && { opacity: PRESSED }]}
                >
                  <Trash size={18} color={c.danger} strokeWidth={2} />
                  <Text style={[s.action, { color: c.danger }]}>Apagar de vez</Text>
                </Pressable>
              </View>
            </View>
          );
        })}
        {trash.length >= 2 && (
          <View style={{ borderTopWidth: 1, borderTopColor: c.border, paddingTop: 12 }}>
            <Pressable
              onPress={() => forever(trash)}
              accessibilityRole="button"
              accessibilityLabel={`Esvaziar lixeira, ${trash.length} listas`}
              accessibilityHint="Apaga todas de vez. Dá para desfazer."
              style={({ pressed }) => [{ alignSelf: 'flex-start', minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, marginLeft: -8 }, pressed && { opacity: PRESSED }]}
            >
              <Trash size={18} color={c.danger} strokeWidth={2} />
              <Text style={[s.action, { color: c.danger }]}>Esvaziar lixeira</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
      {gone && (
        <View style={{ paddingBottom: insets.bottom + 8 }}>
          <Notice
            seq={gone.seq}
            text={gone.lists.length === 1 ? `Lista apagada de vez: ${gone.lists[0].name}` : `${gone.lists.length} listas apagadas de vez`}
            onUndo={undo}
            onClose={closeNotice}
          />
        </View>
      )}
    </View>
  );
}
