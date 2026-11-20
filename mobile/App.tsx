import { StatusBar } from 'expo-status-bar';
import { useCallback, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Home } from './src/Home';
import { ListScreen } from './src/ListScreen';
import { Lixeira } from './src/Lixeira';
import { NewList } from './src/NewList';

// Modo foco: de uma lista só se chega à edição dessa mesma lista, e a única saída é o Início.
type Screen =
  | { name: 'home' }
  | { name: 'new' }
  | { name: 'list'; id: number }
  | { name: 'edit'; id: number }
  | { name: 'trash' };

export default function App() {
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
      {screen.name === 'home' && (
        <Home
          notice={trashedId}
          onCloseNotice={closeNotice}
          onOpen={(id) => leaveHome({ name: 'list', id })}
          onNew={() => leaveHome({ name: 'new' })}
          onTrash={() => leaveHome({ name: 'trash' })}
        />
      )}
      {screen.name === 'new' && <NewList onCancel={home} onCreated={(id) => setScreen({ name: 'list', id })} />}
      {screen.name === 'list' && (
        <ListScreen key={screen.id} listId={screen.id} onExit={home} onEdit={() => setScreen({ name: 'edit', id: screen.id })} />
      )}
      {screen.name === 'edit' && (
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
      {screen.name === 'trash' && <Lixeira onBack={home} />}
    </SafeAreaProvider>
  );
}
