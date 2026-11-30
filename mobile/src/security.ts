// Senha do app: só o hash (SHA-256 com sal) fica no armazenamento seguro do sistema; o PIN nunca é guardado.
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

const KEY = 'app_pin';

type Saved = { salt: string; hash: string };

function read(): Saved | null {
  try {
    const raw = SecureStore.getItem(KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}
const digest = (salt: string, pin: string) => Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${salt}:${pin}`);

export const hasPin = () => read() !== null;

export async function setPin(pin: string) {
  const salt = Crypto.randomUUID();
  SecureStore.setItem(KEY, JSON.stringify({ salt, hash: await digest(salt, pin) } satisfies Saved));
}
export async function checkPin(pin: string): Promise<boolean> {
  const saved = read();
  return !!saved && (await digest(saved.salt, pin)) === saved.hash;
}
export const removePin = () => SecureStore.deleteItemAsync(KEY);
