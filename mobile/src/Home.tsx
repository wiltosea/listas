import { ChevronRight, Plus } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { contagem, plural } from './logic';
import { useLists } from './store';
import { c, PRESSED } from './tokens';
import { CardBody, s } from './ui';

export function Home({ onOpen, onNew }: { onOpen: (id: number) => void; onNew: () => void }) {
  const lists = useLists();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingTop: insets.top + 24, paddingHorizontal: 20, paddingBottom: 20, gap: 4 }}>
        <Text accessibilityRole="header" style={s.title}>Minhas listas</Text>
        <Text style={s.secondary15}>{plural(lists.length, 'lista', 'listas')}</Text>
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
        {lists.length === 0 && <Text style={s.empty}>Nenhuma lista ainda. Crie a primeira abaixo.</Text>}
      </ScrollView>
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
