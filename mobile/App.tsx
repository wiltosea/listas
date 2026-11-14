import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Home } from './src/Home';
import { ListScreen } from './src/ListScreen';
import { NewList } from './src/NewList';

// Modo foco: só existem três estados de tela. De uma lista, a única saída é o Início.
type Screen = { name: 'home' } | { name: 'new' } | { name: 'list'; id: number };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const home = () => setScreen({ name: 'home' });
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {screen.name === 'home' && (
        <Home onOpen={(id) => setScreen({ name: 'list', id })} onNew={() => setScreen({ name: 'new' })} />
      )}
      {screen.name === 'new' && <NewList onCancel={home} onCreated={(id) => setScreen({ name: 'list', id })} />}
      {screen.name === 'list' && <ListScreen key={screen.id} listId={screen.id} onExit={home} />}
    </SafeAreaProvider>
  );
}
