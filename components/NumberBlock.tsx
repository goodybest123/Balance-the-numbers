import React from 'react';

interface NumberBlockProps {
  value: number;
}

const colors = [
  'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-lime-400', 'bg-green-400',
  'bg-teal-400', 'bg-cyan-400', 'bg-sky-400', 'bg-blue-400', 'bg-indigo-400',
];

const NumberBlock: React.FC<NumberBlockProps> = ({ value }) => {
  const color = colors[(value - 1) % colors.length];

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('text/plain', value.toString());
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={`w-16 h-16 md:w-20 md:h-20 flex items-center justify-center m-2 rounded-lg shadow-lg cursor-grab active:cursor-grabbing text-white font-bold text-3xl md:text-4xl transition-transform hover:scale-110 ${color}`}
    >
      {value}
    </div>
  );
};

export default NumberBlock;
