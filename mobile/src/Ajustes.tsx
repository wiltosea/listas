import { useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react-native';
import { BackHandler, KeyboardAvoidingView, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { validPin } from './logic';
import { checkPin, hasPin, removePin, setPin } from './security';
import { c, DISABLED, PRESSED } from './tokens';
import { PinField, s, say } from './ui';

type Flow = 'create' | 'change' | 'remove';
type Step = 'current' | 'new' | 'confirm';

const TITLE: Record<Flow, string> = { create: 'Criar senha', change: 'Trocar senha', remove: 'Remover senha' };
const STEP_LABEL: Record<Step, string> = { current: 'Senha atual', new: 'Nova senha (4 a 6 números)', confirm: 'Repita a nova senha' };

export function Ajustes({ onBack, onPinChange }: { onBack: () => void; onPinChange: (on: boolean) => void }) {
  const insets = useSafeAreaInsets();
  const [pinOn, setPinOn] = useState(hasPin);
  const [flow, setFlow] = useState<{ kind: Flow; step: Step } | null>(null);
  const [value, setValue] = useState('');
  const [first, setFirst] = useState(''); // nova senha, à espera da repetição
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  const close = () => {
    setFlow(null);
    setValue('');
    setFirst('');
    setError(null);
  };
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (flow) close();
      else onBack();
      return true;
    });
    return () => sub.remove();
  }, [flow, onBack]);

  const begin = (kind: Flow) => {
    setSaved(null);
    setFlow({ kind, step: kind === 'create' ? 'new' : 'current' });
  };
  const finish = (on: boolean, msg: string) => {
    setPinOn(on);
    onPinChange(on);
    close();
    setSaved(msg);
    say(msg);
  };
  const fail = (msg: string) => {
    setValue('');
    setError(msg);
    say(msg);
  };

  const submit = async () => {
    if (!flow || !validPin(value)) return;
    setError(null);
    if (flow.step === 'current') {
      if (!(await checkPin(value))) return fail('Senha incorreta.');
      if (flow.kind === 'remove') {
        await removePin();
        return finish(false, 'Senha removida');
      }
      setValue('');
      return setFlow({ kind: flow.kind, step: 'new' });
    }
    if (flow.step === 'new') {
      setFirst(value);
      setValue('');
      return setFlow({ kind: flow.kind, step: 'confirm' });
    }
    if (value !== first) {
      setFirst('');
      setFlow({ kind: flow.kind, step: 'new' });
      return fail('As senhas não são iguais. Digite a nova senha de novo.');
    }
    await setPin(value);
    finish(true, flow.kind === 'create' ? 'Senha criada' : 'Senha trocada');
  };

  const row = (label: string, onPress: () => void, color: string = c.text) => (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [s.card, { alignItems: 'center', minHeight: 56 }, pressed && { opacity: PRESSED }]}
    >
      <Text style={[s.cardName, { color }]}>{label}</Text>
    </Pressable>
  );

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingTop: insets.top + 24, paddingHorizontal: 20, paddingBottom: 8, alignItems: 'flex-start' }}>
        <Pressable
          onPress={flow ? close : onBack}
          accessibilityRole="button"
          style={({ pressed }) => [{ height: 44, paddingHorizontal: 8, marginLeft: -8, justifyContent: 'center' }, pressed && { opacity: PRESSED }]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <ChevronLeft size={22} color={c.text} strokeWidth={2} />
            <Text style={s.action}>{flow ? 'Cancelar' : 'Início'}</Text>
          </View>
        </Pressable>
      </View>
      <View style={{ paddingHorizontal: 20, gap: 16 }}>
        <Text accessibilityRole="header" style={s.title}>{flow ? TITLE[flow.kind] : 'Ajustes'}</Text>
        {flow ? (
          <>
            <Text style={s.label}>{STEP_LABEL[flow.step]}</Text>
            <PinField key={`${flow.kind}-${flow.step}`} value={value} onChange={(v) => { setValue(v); setError(null); }} onSubmit={submit} label={STEP_LABEL[flow.step]} />
            {error && <Text accessibilityLiveRegion="polite" style={[s.secondary15, { color: c.danger }]}>{error}</Text>}
            <Pressable
              onPress={submit}
              disabled={!validPin(value)}
              accessibilityRole="button"
              style={({ pressed }) => [s.primaryBtn, !validPin(value) && { opacity: DISABLED }, pressed && { opacity: PRESSED }]}
            >
              <Text style={s.primaryBtnText}>{flow.step === 'confirm' || flow.step === 'current' && flow.kind === 'remove' ? 'Confirmar' : 'Continuar'}</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={s.label}>Senha do app</Text>
            <Text style={s.secondary15}>
              {pinOn
                ? 'O app pede a senha ao abrir e ao voltar depois de um tempo fora.'
                : 'Sem senha, qualquer pessoa com o aparelho desbloqueado abre as suas listas.'}
            </Text>
            {pinOn ? (
              <>
                {row('Trocar senha', () => begin('change'))}
                {row('Remover senha', () => begin('remove'), c.danger)}
              </>
            ) : (
              row('Criar senha', () => begin('create'))
            )}
            {pinOn && (
              <Text style={s.secondary14}>
                Se esquecer a senha, não há como recuperá-la: só reiniciando o app, o que apaga todas as listas.
              </Text>
            )}
            {saved && <Text accessibilityLiveRegion="polite" style={s.secondary15}>{saved}.</Text>}
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
