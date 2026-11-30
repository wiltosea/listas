import { useEffect, useState } from 'react';
import { AccessibilityInfo, Keyboard, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { contagem, onlyDigits, PIN_MAX } from './logic';
import { c, hex, iconOf } from './tokens';

export function useKeyboardVisible(): boolean {
  const [v, setV] = useState(false);
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const a = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', () => setV(true));
    const b = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setV(false));
    return () => {
      a.remove();
      b.remove();
    };
  }, []);
  return v;
}

function useA11yFlag(
  read: () => Promise<boolean>,
  event: 'reduceMotionChanged' | 'screenReaderChanged',
): boolean {
  const [v, setV] = useState(false);
  useEffect(() => {
    read().then(setV).catch(() => {});
    const s = AccessibilityInfo.addEventListener(event, setV);
    return () => s.remove();
  }, [read, event]);
  return v;
}
export const useReduceMotion = () => useA11yFlag(AccessibilityInfo.isReduceMotionEnabled, 'reduceMotionChanged');
export const useScreenReader = () => useA11yFlag(AccessibilityInfo.isScreenReaderEnabled, 'screenReaderChanged');

export const say = (text: string) => AccessibilityInfo.announceForAccessibility(text);

export function Tile({ color, icon, size = 44 }: { color: string; icon: string; size?: number }) {
  const { Icon } = iconOf(icon);
  return (
    <View
      style={{
        width: size, height: size, borderRadius: size === 44 ? 14 : 10, backgroundColor: hex(color),
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      <Icon size={size === 44 ? 22 : 20} color={c.onColor} strokeWidth={2} />
    </View>
  );
}

/** Conteúdo do cartão de lista (Início e prévia da Nova lista). */
export function CardBody({ name, color, icon, pend, total }: {
  name: string; color: string; icon: string; pend: number; total: number;
}) {
  return (
    <>
      <Tile color={color} icon={icon} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text numberOfLines={2} style={s.cardName}>{name}</Text>
        <Text style={s.secondary14}>{contagem(pend, total)}</Text>
      </View>
    </>
  );
}

export const s = StyleSheet.create({
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700', letterSpacing: -0.5, color: c.text },
  secondary14: { fontSize: 14, lineHeight: 20, color: c.textSecondary },
  secondary15: { fontSize: 15, lineHeight: 20, color: c.textSecondary },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: c.textSecondary },
  action: { fontSize: 15, lineHeight: 20, fontWeight: '600', color: c.text },
  cardName: { fontSize: 17, lineHeight: 22, fontWeight: '600', color: c.text },
  card: {
    backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, borderRadius: 18, padding: 16,
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
  },
  primaryBtn: {
    height: 56, borderRadius: 14, backgroundColor: c.surfaceInverse, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  primaryBtnText: { fontSize: 16, lineHeight: 22, fontWeight: '600', color: c.textInverse },
  field: {
    height: 48, borderRadius: 14, borderWidth: 1, borderColor: c.borderField, backgroundColor: c.surfaceSunken,
    paddingHorizontal: 16, fontSize: 16, color: c.text,
  },
  fieldFocus: { borderWidth: 2, borderColor: c.text, paddingHorizontal: 15 },
  empty: { paddingVertical: 48, paddingHorizontal: 16, textAlign: 'center', fontSize: 15, lineHeight: 20, color: c.textSecondary },
});

/** Aviso inferior com "Desfazer" (Início e Lixeira). Some sozinho, menos com leitor de tela ativo. */
export function Notice({ text, label, seq, onUndo, onClose }: {
  text: string; label?: string; seq: number; onUndo: () => void; onClose: () => void;
}) {
  const reader = useScreenReader();
  useEffect(() => {
    if (reader) return;
    const t = setTimeout(onClose, 8000);
    return () => clearTimeout(t);
  }, [seq, reader, onClose]);
  return (
    <View
      key={seq}
      accessible={false}
      accessibilityLiveRegion="polite"
      style={{
        marginHorizontal: 20, marginBottom: 8, minHeight: 48, paddingLeft: 16, paddingRight: 4, borderRadius: 14,
        backgroundColor: c.surfaceInverse, flexDirection: 'row', alignItems: 'center', gap: 8,
      }}
    >
      <Text numberOfLines={1} accessibilityLabel={label ?? text} style={{ flex: 1, fontSize: 15, lineHeight: 20, color: c.textInverse }}>
        {text}
      </Text>
      <Pressable
        onPress={onUndo}
        accessibilityRole="button"
        accessibilityActions={[{ name: 'dismiss', label: 'Fechar aviso' }]}
        onAccessibilityAction={onClose}
        style={{ height: 44, paddingHorizontal: 12, justifyContent: 'center' }}
      >
        <Text style={[s.action, { color: c.textInverse }]}>Desfazer</Text>
      </Pressable>
    </View>
  );
}

/** Campo de senha numérica (PIN). Enter confirma. */
export function PinField({ value, onChange, onSubmit, label, autoFocus = true }: {
  value: string; onChange: (v: string) => void; onSubmit: () => void; label: string; autoFocus?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      value={value}
      onChangeText={(t) => onChange(onlyDigits(t))}
      onSubmitEditing={onSubmit}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      autoFocus={autoFocus}
      secureTextEntry
      keyboardType="number-pad"
      maxLength={PIN_MAX}
      accessibilityLabel={label}
      style={[s.field, { height: 56, fontSize: 22, letterSpacing: 6, textAlign: 'center' }, focused && s.fieldFocus]}
    />
  );
}
