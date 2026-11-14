import { useEffect, useState } from 'react';
import { BackHandler, KeyboardAvoidingView, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLOR_IDS, ICON_IDS, NAME_COUNTER_FROM, NAME_MAX, cleanText, preselect, type ColorId, type IconId } from './logic';
import { createList, useLists } from './store';
import { c, COLORS, DISABLED, ICONS, PRESSED } from './tokens';
import { CardBody, s, say } from './ui';

export function NewList({ onCancel, onCreated }: { onCancel: () => void; onCreated: (id: number) => void }) {
  const lists = useLists();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [focused, setFocused] = useState(false);
  // Pré-seleção: a cor e o ícone menos usados (D-PO-04). Só o nome é obrigatório.
  const [color, setColor] = useState<ColorId>(() => preselect(COLOR_IDS, lists.map((l) => l.color)));
  const [icon, setIcon] = useState<IconId>(() => preselect(ICON_IDS, lists.map((l) => l.icon)));
  const clean = cleanText(name);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onCancel();
      return true;
    });
    return () => sub.remove();
  }, [onCancel]);

  const onName = (t: string) => {
    if (t.length === NAME_COUNTER_FROM && name.length < NAME_COUNTER_FROM) say(`${NAME_COUNTER_FROM} de ${NAME_MAX} caracteres`);
    if (t.length === NAME_MAX && name.length < NAME_MAX) say(`Limite de ${NAME_MAX} caracteres`);
    setName(t);
  };
  const create = () => {
    if (clean) onCreated(createList(clean, color, icon));
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: c.surface }}>
      <View style={{ paddingTop: insets.top + 24, paddingHorizontal: 20, paddingBottom: 8, alignItems: 'flex-start' }}>
        <Pressable
          onPress={onCancel}
          accessibilityRole="button"
          style={({ pressed }) => [{ height: 44, paddingHorizontal: 8, marginLeft: -8, justifyContent: 'center' }, pressed && { opacity: PRESSED }]}
        >
          <Text style={s.action}>Cancelar</Text>
        </Pressable>
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, gap: 24 }}>
        <Text accessibilityRole="header" style={s.title}>Nova lista</Text>

        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={s.label}>Nome</Text>
            {name.length >= NAME_COUNTER_FROM && (
              <Text style={s.secondary14} accessibilityLabel={`${name.length} de ${NAME_MAX} caracteres`}>
                {name.length}/{NAME_MAX}
              </Text>
            )}
          </View>
          <TextInput
            value={name}
            onChangeText={onName}
            maxLength={NAME_MAX}
            autoFocus
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onSubmitEditing={create}
            returnKeyType="go"
            accessibilityLabel="Nome"
            accessibilityHint={`Até ${NAME_MAX} caracteres`}
            placeholder="Ex.: Farmácia, Estudos, Casa"
            placeholderTextColor={c.textSecondary}
            style={[s.field, focused && s.fieldFocus]}
          />
          <Text style={s.secondary14}>Cor e ícone já escolhidos. Pode trocar.</Text>
        </View>

        <View style={{ gap: 12 }}>
          <Text style={s.label}>Cor</Text>
          <View accessibilityRole="radiogroup" accessibilityLabel="Cor" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {COLOR_IDS.map((id) => {
              const sel = id === color;
              return (
                <Pressable
                  key={id}
                  onPress={() => setColor(id)}
                  accessibilityRole="radio"
                  accessibilityLabel={COLORS[id].name}
                  accessibilityState={{ selected: sel, checked: sel }}
                  style={({ pressed }) => [
                    { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
                    sel && { borderWidth: 2, borderColor: COLORS[id].hex },
                    pressed && { opacity: PRESSED },
                  ]}
                >
                  <View style={{ width: sel ? 34 : 44, height: sel ? 34 : 44, borderRadius: 22, backgroundColor: COLORS[id].hex }} />
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 12 }}>
          <Text style={s.label}>Ícone</Text>
          <View accessibilityRole="radiogroup" accessibilityLabel="Ícone" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {ICON_IDS.map((id) => {
              const sel = id === icon;
              const { Icon, name: label } = ICONS[id];
              return (
                <Pressable
                  key={id}
                  onPress={() => setIcon(id)}
                  accessibilityRole="radio"
                  accessibilityLabel={label}
                  accessibilityState={{ selected: sel, checked: sel }}
                  style={({ pressed }) => [
                    {
                      flexBasis: '17%', flexGrow: 1, height: 56, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center',
                      borderColor: sel ? COLORS[color].hex : c.border, backgroundColor: sel ? COLORS[color].hex : c.surfaceSunken,
                    },
                    pressed && { opacity: PRESSED },
                  ]}
                >
                  <Icon size={24} color={sel ? c.onColor : c.textSecondary} strokeWidth={2} />
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={s.label} accessible={false} importantForAccessibility="no">Prévia</Text>
          <View
            accessible
            accessibilityLabel={`Prévia: ${clean || 'sem nome'}, cor ${COLORS[color].name}, ícone ${ICONS[icon].name}, sem itens`}
            style={s.card}
          >
            <CardBody name={clean || 'Nova lista'} color={color} icon={icon} pend={0} total={0} />
          </View>
        </View>
      </ScrollView>
      <View style={{ paddingTop: 12, paddingHorizontal: 20, paddingBottom: insets.bottom + 16 }}>
        <Pressable
          onPress={create}
          disabled={!clean}
          accessibilityRole="button"
          accessibilityState={{ disabled: !clean }}
          accessibilityHint={clean ? undefined : 'Digite um nome primeiro'}
          style={({ pressed }) => [s.primaryBtn, !clean && { opacity: DISABLED }, pressed && { opacity: PRESSED }]}
        >
          <Text style={s.primaryBtnText}>Criar e abrir lista</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
