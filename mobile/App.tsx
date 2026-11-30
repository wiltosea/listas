import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { allowScreenCaptureAsync, preventScreenCaptureAsync } from 'expo-screen-capture';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ajustes } from './src/Ajustes';
import { Home } from './src/Home';
import { ListScreen } from './src/ListScreen';
import { Lixeira } from './src/Lixeira';
import { Lock } from './src/Lock';
import { shouldLock } from './src/logic';
import { NewList } from './src/NewList';
import { hasPin } from './src/security';

// Modo foco: de uma lista só se chega à edição dessa mesma lista, e a única saída é o Início.
type Screen =
  | { name: 'home' }
  | { name: 'new' }
  | { name: 'list'; id: number }
  | { name: 'edit'; id: number }
  | { name: 'trash' }
  | { name: 'settings' };

export default function App() {
  // Senha: o app abre trancado e volta trancado depois de um tempo em segundo plano.
  const [pinOn, setPinOn] = useState(hasPin);
  const [locked, setLocked] = useState(pinOn);
  const leftAt = useRef<number | null>(null);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background') leftAt.current = Date.now();
      else if (state === 'active') {
        if (shouldLock(leftAt.current, Date.now()) && hasPin()) setLocked(true);
        leftAt.current = null;
      }
    });
    return () => sub.remove();
  }, []);
  // Com senha, o conteúdo some do seletor de apps e das capturas de tela.
  useEffect(() => {
    (pinOn ? preventScreenCaptureAsync() : allowScreenCaptureAsync()).catch(() => {});
  }, [pinOn]);
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  // Aviso "Lista na lixeira": nasce ao apagar, dentro da edição, e aparece no Início.
  const [trashedId, setTrashedId] = useState<{ id: number; seq: number } | null>(null);
  const home = useCallback(() => setScreen({ name: 'home' }), []);
  const closeNotice = useCallback(() => setTrashedId(null), []);
  const leaveHome = (next: Screen) => {
    setTrashedId(null); // sair do Início com o aviso aberto: a exclusão vale (vai para a lixeira)
    setScreen(next);
  };
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {locked && <Lock onUnlock={() => { setPinOn(hasPin()); setLocked(false); setScreen({ name: 'home' }); }} />}
      {!locked && screen.name === 'home' && (
        <Home
          notice={trashedId}
          onCloseNotice={closeNotice}
          onOpen={(id) => leaveHome({ name: 'list', id })}
          onNew={() => leaveHome({ name: 'new' })}
          onTrash={() => leaveHome({ name: 'trash' })}
          onSettings={() => leaveHome({ name: 'settings' })}
        />
      )}
      {!locked && screen.name === 'new' && <NewList onCancel={home} onCreated={(id) => setScreen({ name: 'list', id })} />}
      {!locked && screen.name === 'list' && (
        <ListScreen key={screen.id} listId={screen.id} onExit={home} onEdit={() => setScreen({ name: 'edit', id: screen.id })} />
      )}
      {!locked && screen.name === 'edit' && (
        <NewList
          key={screen.id}
          editId={screen.id}
          onCancel={() => setScreen({ name: 'list', id: screen.id })}
          onDeleted={(id) => {
            setTrashedId({ id, seq: Date.now() });
            setScreen({ name: 'home' });
          }}
        />
      )}
      {!locked && screen.name === 'trash' && <Lixeira onBack={home} />}
      {!locked && screen.name === 'settings' && <Ajustes onBack={home} onPinChange={setPinOn} />}
    </SafeAreaProvider>
  );
}
