
import React from 'react';
import type { DraggableItem as DraggableItemType } from '../types';
import Apple from './assets/Apple';

interface DraggableItemProps {
  item: DraggableItemType;
}

const colors = [
  'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-lime-400', 'bg-green-400',
  'bg-teal-400', 'bg-cyan-400', 'bg-sky-400', 'bg-blue-400', 'bg-indigo-400',
];

const DraggableItem: React.FC<DraggableItemProps> = ({ item }) => {
  const color = item.type === 'fruit' 
    ? 'bg-transparent' 
    : item.type === 'expression'
    ? 'bg-purple-400'
    : colors[(item.value - 1) % colors.length];

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    // Add a 'source' to identify this item as coming from the palette
    const data = JSON.stringify({ ...item, source: 'palette' });
    e.dataTransfer.setData('application/json', data);
  };

  const content = item.type === 'fruit' 
    ? <Apple className="w-full h-full p-1" /> 
    : item.label;

  const baseClasses = "w-16 h-16 md:w-20 md:h-20 flex items-center justify-center m-2 rounded-lg shadow-lg cursor-grab active:cursor-grabbing transition-transform hover:scale-110";
  const textClasses = "text-white font-bold text-2xl md:text-3xl";

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={`${baseClasses} ${color} ${item.type !== 'fruit' ? textClasses : ''}`}
      aria-label={`Draggable item: ${item.label} with value ${item.value}`}
    >
      {content}
    </div>
  );
};

export default DraggableItem;
