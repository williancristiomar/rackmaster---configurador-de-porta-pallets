
export enum ColumnColor {
  BLUE = 'Azul (Padrão)',
  BLACK = 'Preto',
  GRAY = 'Cinza',
  GREEN = 'Verde'
}

export enum BeamColor {
  ORANGE = 'Laranja (Padrão)',
  RED = 'Vermelho',
  YELLOW = 'Amarelo',
  WHITE = 'Branco'
}

export interface RackConfig {
  levels: number; // andares
  bays: number;   // prédios/conjuntos
  columnColor: ColumnColor;
  beamColor: BeamColor;
}

export const COLOR_MAP: Record<string, string> = {
  [ColumnColor.BLUE]: '#1e40af',
  [ColumnColor.BLACK]: '#171717',
  [ColumnColor.GRAY]: '#71717a',
  [ColumnColor.GREEN]: '#15803d',
  [BeamColor.ORANGE]: '#ea580c',
  [BeamColor.RED]: '#b91c1c',
  [BeamColor.YELLOW]: '#facc15',
  [BeamColor.WHITE]: '#ffffff',
};
