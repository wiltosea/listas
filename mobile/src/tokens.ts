import {
  BookOpen, Briefcase, Dumbbell, Gift, GraduationCap, Heart, House, Pill, Plane, ShoppingCart,
  type LucideIcon,
} from 'lucide-react-native';
import type { ColorId, IconId } from './logic';

// Valores de docs/ui/tokens.md (tema claro).
export const c = {
  background: '#F4F5F7',
  surface: '#FFFFFF',
  surfaceSunken: '#F4F5F7',
  surfaceInverse: '#16181D',
  border: '#E3E5EA',
  borderField: '#6B7180',
  fillSubtle: '#EDEEF2',
  text: '#16181D',
  textSecondary: '#5B616E',
  textInverse: '#FFFFFF',
  onColor: '#FFFFFF',
  actionEdit: '#3D424D',
  danger: '#B42318',
} as const;

export const PRESSED = 0.7;
export const DISABLED = 0.4;

export const COLORS: Record<ColorId, { name: string; hex: string }> = {
  azul: { name: 'Azul', hex: '#2B59C3' },
  verde: { name: 'Verde', hex: '#2F7D4F' },
  laranja: { name: 'Laranja', hex: '#C2570C' },
  roxo: { name: 'Roxo', hex: '#6D4BC2' },
  rosa: { name: 'Rosa', hex: '#B83A75' },
};

export const ICONS: Record<IconId, { name: string; Icon: LucideIcon }> = {
  carrinho: { name: 'Carrinho', Icon: ShoppingCart },
  maleta: { name: 'Maleta', Icon: Briefcase },
  aviao: { name: 'Avião', Icon: Plane },
  livro: { name: 'Livro', Icon: BookOpen },
  casa: { name: 'Casa', Icon: House },
  coracao: { name: 'Coração', Icon: Heart },
  haltere: { name: 'Haltere', Icon: Dumbbell },
  formatura: { name: 'Estudos', Icon: GraduationCap },
  remedio: { name: 'Remédio', Icon: Pill },
  presente: { name: 'Presente', Icon: Gift },
};

export const hex = (id: string) => COLORS[id as ColorId]?.hex ?? COLORS.azul.hex;
export const iconOf = (id: string) => ICONS[id as IconId] ?? ICONS.carrinho;
