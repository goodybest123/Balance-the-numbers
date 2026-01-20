
export type PlateSide = 'left' | 'right';

export interface DraggableItem {
  id: string;
  value: number;
  label: string;
  type: 'number' | 'fruit' | 'expression' | 'car' | 'pizza' | 'cupcake';
}
