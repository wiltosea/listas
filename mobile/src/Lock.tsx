import { useEffect, useRef, useState } from 'react';
import { Animated, BackHandler, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { validPin, WIPE_HOLD_MS } from './logic';
import { checkPin, removePin } from './security';
import { wipeAll } from './store';
import { c, DISABLED, PRESSED } from './tokens';
import { PinField, s, say, useReduceMotion } from './ui';

// Tela de senha. "Esqueci a senha" leva ao reinício do app, que apaga tudo (segurar o botão).
export function Lock({ onUnlock }: { onUnlock: () => void }) {
  const insets = useSafeAreaInsets();
  const [forgot, setForgot] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!forgot) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setForgot(false);
      return true;
    });
    return () => sub.remove();
  }, [forgot]);

  const submit = async () => {
    if (busy || !validPin(pin)) return;
    setBusy(true);
    const ok = await checkPin(pin);
    setBusy(false);
    if (ok) return onUnlock();
    setPin('');
    setError(true);
    say('Senha incorreta');
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.background, paddingTop: insets.top + 48, paddingHorizontal: 20, paddingBottom: insets.bottom + 16, gap: 16 }}>
      {forgot ? <Forgot onBack={() => setForgot(false)} onWiped={onUnlock} /> : (
        <>
          <Text accessibilityRole="header" style={s.title}>Digite a senha</Text>
          <PinField
            value={pin}
            onChange={(v) => {
              setPin(v);
              setError(false);
            }}
            onSubmit={submit}
            label="Senha"
          />
          {error && <Text accessibilityLiveRegion="polite" style={[s.secondary15, { color: c.danger }]}>Senha incorreta. Tente de novo.</Text>}
          <Pressable
            onPress={submit}
            disabled={!validPin(pin) || busy}
            accessibilityRole="button"
            style={({ pressed }) => [s.primaryBtn, !validPin(pin) && { opacity: DISABLED }, pressed && { opacity: PRESSED }]}
          >
            <Text style={s.primaryBtnText}>Entrar</Text>
          </Pressable>
          <Pressable
            onPress={() => setForgot(true)}
            accessibilityRole="button"
            style={({ pressed }) => [{ height: 44, justifyContent: 'center', alignSelf: 'center', paddingHorizontal: 12 }, pressed && { opacity: PRESSED }]}
          >
            <Text style={[s.action, { color: c.textSecondary }]}>Esqueci a senha</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

function Forgot({ onBack, onWiped }: { onBack: () => void; onWiped: () => void }) {
  const reduce = useReduceMotion();
  const progress = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const start = () => {
    Animated.timing(progress, { toValue: 1, duration: reduce ? 0 : WIPE_HOLD_MS, useNativeDriver: false }).start();
    timer.current = setTimeout(async () => {
      wipeAll();
      await removePin();
      onWiped();
    }, WIPE_HOLD_MS);
  };
  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    progress.stopAnimation();
    progress.setValue(0);
  };

  return (
    <>
      <Text accessibilityRole="header" style={s.title}>Esqueci a senha</Text>
      <Text style={[s.secondary15, { color: c.text }]}>
        Não há como recuperar a senha. Para voltar a usar o app, é preciso reiniciá-lo: todas as suas listas e itens serão apagados, e não dá para desfazer.
      </Text>
      <Pressable
        onPressIn={start}
        onPressOut={cancel}
        accessibilityRole="button"
        accessibilityLabel="Apagar tudo e reiniciar o app"
        accessibilityHint={`Segure por ${WIPE_HOLD_MS / 1000} segundos para apagar tudo`}
        style={{ height: 56, borderRadius: 14, backgroundColor: c.danger, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}
      >
        <Animated.View
          pointerEvents="none"
          style={{ position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.35)', width: progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }}
        />
        <Text style={s.primaryBtnText}>Segure para apagar tudo</Text>
      </Pressable>
      <Pressable
        onPress={onBack}
        accessibilityRole="button"
        style={({ pressed }) => [{ height: 44, justifyContent: 'center', alignSelf: 'center', paddingHorizontal: 12 }, pressed && { opacity: PRESSED }]}
      >
        <Text style={s.action}>Voltar</Text>
      </Pressable>
    </>
  );
}
