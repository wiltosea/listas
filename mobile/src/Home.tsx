import { ChevronRight, Plus, Settings, Trash } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { contagem, fitName, plural } from './logic';
import { restoreList, useLists, useTrash } from './store';
import { c, PRESSED } from './tokens';
import { CardBody, Notice, s } from './ui';

export function Home({ notice, onCloseNotice, onOpen, onNew, onTrash, onSettings }: {
  notice: { id: number; seq: number } | null;
  onCloseNotice: () => void;
  onOpen: (id: number) => void;
  onNew: () => void;
  onTrash: () => void;
  onSettings: () => void;
}) {
  const lists = useLists();
  const trash = useTrash();
  const trashedName = notice ? trash.find((l) => l.id === notice.id)?.name : undefined;
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingTop: insets.top + 24, paddingHorizontal: 20, paddingBottom: 20, gap: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text accessibilityRole="header" style={s.title}>Minhas listas</Text>
          <Pressable
            onPress={onSettings}
            accessibilityRole="button"
            accessibilityLabel="Ajustes"
            style={({ pressed }) => [{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginRight: -10 }, pressed && { opacity: PRESSED }]}
          >
            <Settings size={22} color={c.textSecondary} strokeWidth={2} />
          </Pressable>
        </View>
        {lists.length > 0 && <Text style={s.secondary15}>{plural(lists.length, 'lista', 'listas')}</Text>}
        {trash.length > 0 && (
          <Pressable
            onPress={onTrash}
            accessibilityRole="button"
            accessibilityLabel={`Lixeira, ${plural(trash.length, 'lista', 'listas')}`}
            accessibilityHint="Abre as listas apagadas"
            style={({ pressed }) => [{ alignSelf: 'flex-start', height: 44, flexDirection: 'row', alignItems: 'center', gap: 6, marginLeft: -8, paddingHorizontal: 8 }, pressed && { opacity: PRESSED }]}
          >
            <Trash size={18} color={c.textSecondary} strokeWidth={2} />
            <Text style={[s.action, { color: c.textSecondary }]}>Lixeira</Text>
          </Pressable>
        )}
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24, gap: 12 }}>
        {lists.map((l) => {
          const pend = l.items.filter((i) => !i.done).length;
          return (
            <Pressable
              key={l.id}
              onPress={() => onOpen(l.id)}
              accessibilityRole="button"
              accessibilityLabel={`${l.name}, ${contagem(pend, l.items.length).toLowerCase()}`}
              accessibilityHint="Abre a lista"
              style={({ pressed }) => [s.card, pressed && { opacity: PRESSED }]}
            >
              <CardBody name={l.name} color={l.color} icon={l.icon} pend={pend} total={l.items.length} />
              <ChevronRight size={20} color={c.textSecondary} strokeWidth={2} style={{ marginTop: 12 }} />
            </Pressable>
          );
        })}
        {lists.length === 0 && <Text style={s.empty}>Sem listas. Toque em Nova lista para criar uma.</Text>}
      </ScrollView>
      {notice && trashedName !== undefined && (
        <Notice
          seq={notice.seq}
          text={`Lista na lixeira: ${trashedName}`}
          label={`Lista na lixeira: ${fitName(trashedName, 23)}. Dá para desfazer.`}
          onUndo={() => {
            restoreList(notice.id);
            onCloseNotice();
          }}
          onClose={onCloseNotice}
        />
      )}
      <View style={{ paddingTop: 12, paddingHorizontal: 20, paddingBottom: insets.bottom + 16 }}>
        <Pressable
          onPress={onNew}
          accessibilityRole="button"
          style={({ pressed }) => [s.primaryBtn, pressed && { opacity: PRESSED }]}
        >
          <Plus size={20} color={c.textInverse} strokeWidth={2} />
          <Text style={s.primaryBtnText}>Nova lista</Text>
        </Pressable>
      </View>
    </View>
  );
}
