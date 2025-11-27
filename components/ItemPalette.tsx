
import React from 'react';
import DraggableItem from './DraggableItem';
import type { DraggableItem as DraggableItemType } from '../types';

interface ItemPaletteProps {
  title: string;
  items: DraggableItemType[];
}

const ItemPalette: React.FC<ItemPaletteProps> = ({ title, items }) => {
  return (
    <div className="bg-white/50 p-4 rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-center text-gray-700 mb-2">{title}</h2>
      <div className="flex flex-wrap justify-center max-w-md mx-auto">
        {items.map((item) => (
          <DraggableItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ItemPalette;
