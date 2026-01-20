
import React, { useState } from 'react';
import type { PlateSide, DraggableItem } from '../types';
import Apple from './assets/Apple';
import Car from './assets/Car';
import Pizza from './assets/Pizza';
import Cupcake from './assets/Cupcake';

interface PlateItemProps {
    item: DraggableItem;
    side: PlateSide;
    onRemoveItem: (id: string, side: PlateSide) => void;
    onDragStart: (e: React.DragEvent, item: DraggableItem, side: PlateSide) => void;
}

const PlateItem: React.FC<PlateItemProps> = ({ item, side, onRemoveItem, onDragStart }) => {
    
    const renderContent = () => {
        switch (item.type) {
            case 'fruit': return <Apple className="w-full h-full" />;
            case 'car': return <Car className="w-full h-full" />;
            case 'pizza': return <Pizza className="w-full h-full" />;
            case 'cupcake': return <Cupcake className="w-full h-full" />;
            default: return item.label;
        }
    };

    return (
        <button
            onClick={() => onRemoveItem(item.id, side)}
            draggable
            onDragStart={(e) => onDragStart(e, item, side)}
            title={`Click to remove. Value: ${item.value}`}
            className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex items-center justify-center text-sm md:text-base font-bold text-gray-800 shadow-sm border border-gray-200 p-1 cursor-grab active:cursor-grabbing transition-transform hover:scale-110 hover:shadow-md hover:z-10"
        >
            {renderContent()}
        </button>
    );
};


interface PlateProps {
  items: DraggableItem[];
  sum: number;
  side: PlateSide;
  onDrop: (side: PlateSide, data: string) => void;
  onRemoveItem: (id: string, side: PlateSide) => void;
  isOver: boolean;
  setIsOver: (isOver: boolean) => void;
}

const Plate: React.FC<PlateProps> = ({ items, sum, side, onDrop, onRemoveItem, isOver, setIsOver }) => {

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent the drop event from bubbling up to parent elements
    setIsOver(false);
    onDrop(side, e.dataTransfer.getData('application/json'));
  };

  const handlePlateItemDragStart = (e: React.DragEvent, item: DraggableItem, side: PlateSide) => {
    e.stopPropagation(); // prevent parent drag handlers
    const data = JSON.stringify({ ...item, source: 'plate', originalSide: side });
    e.dataTransfer.setData('application/json', data);
  }
  
  const isLeft = side === 'left';
  
  // Updated plate styling: Solid, pan-shaped, non-transparent
  const baseClasses = "relative w-36 h-36 md:w-56 md:h-56 flex flex-col items-center justify-start pt-2 transition-all duration-300 ease-in-out border-2";
  const backgroundClass = "bg-gradient-to-b from-gray-50 to-gray-200"; // Solid metallic/plastic look
  const shapeClass = "rounded-b-[2.5rem] rounded-t-lg md:rounded-b-[3.5rem] md:rounded-t-xl"; // Pan/Bowl shape
  const borderColor = isLeft ? 'border-blue-400' : 'border-red-400';
  
  const highlightClass = isOver 
    ? 'scale-105 ring-4 ring-yellow-300 shadow-[0_0_25px_rgba(250,204,21,0.6)] z-20' 
    : 'shadow-xl border-b-4 z-0';

  const headerColor = isLeft ? 'text-blue-600' : 'text-red-600';

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`${baseClasses} ${backgroundClass} ${shapeClass} ${borderColor} ${highlightClass}`}
    >
      {/* Plate Hanger Visual - Solid Rod */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-1 h-16 bg-gray-400"></div>
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gray-300 border border-gray-500 z-10"></div>
      
      {/* Sum Display */}
      <div className={`text-4xl md:text-5xl font-extrabold ${headerColor} mb-3 mt-2 font-['Fredoka_One'] drop-shadow-sm`}>{sum}</div>
      
      {/* Items Container */}
      <div className="w-full flex flex-wrap gap-2 justify-center content-start overflow-y-auto px-2 max-h-[65%] custom-scrollbar">
        {items.map((item) => (
          <PlateItem 
            key={item.id} 
            item={item} 
            side={side} 
            onRemoveItem={onRemoveItem}
            onDragStart={handlePlateItemDragStart}
          />
        ))}
      </div>
    </div>
  );
};


interface BalanceScaleProps {
  leftItems: DraggableItem[];
  rightItems: DraggableItem[];
  onDropOnPlate: (side: PlateSide, data: string) => void;
  onRemoveItem: (id: string, side: PlateSide) => void;
}

const BalanceScale: React.FC<BalanceScaleProps> = ({ leftItems, rightItems, onDropOnPlate, onRemoveItem }) => {
  const leftSum = leftItems.reduce((a, b) => a + b.value, 0);
  const rightSum = rightItems.reduce((a, b) => a + b.value, 0);

  const [isLeftOver, setIsLeftOver] = useState(false);
  const [isRightOver, setIsRightOver] = useState(false);

  const difference = rightSum - leftSum;
  const maxTilt = 12; // Reduced tilt for finer control
  const totalWeight = leftSum + rightSum;
  // Make tilt more sensitive for smaller numbers
  const tilt = totalWeight > 0 ? Math.max(-maxTilt, Math.min(maxTilt, difference * 1.5)) : 0;

  return (
    <div className="relative flex flex-col items-center justify-end w-full h-[400px] mt-12 mb-4">
      {/* Scale Beam */}
      <div
        className="absolute top-[40%] w-full max-w-xl lg:max-w-3xl h-3 bg-gradient-to-b from-gray-300 to-gray-400 rounded-full shadow-md transition-transform duration-700 cubic-bezier(0.34, 1.56, 0.64, 1)"
        style={{ transform: `translateY(-50%) rotate(${tilt}deg)` }}
      >
        <div className="absolute w-full h-full flex justify-between items-center">
             <div className="absolute left-0 -translate-x-1/2 top-1.5 flex flex-col items-center">
                {/* Connection point on beam */}
                <div className="w-4 h-4 bg-gray-500 rounded-full mb-16 shadow-sm"></div>
                <div className="absolute top-4">
                     <Plate items={leftItems} sum={leftSum} side="left" onDrop={onDropOnPlate} onRemoveItem={onRemoveItem} isOver={isLeftOver} setIsOver={setIsLeftOver} />
                </div>
             </div>
             <div className="absolute right-0 translate-x-1/2 top-1.5 flex flex-col items-center">
                 {/* Connection point on beam */}
                 <div className="w-4 h-4 bg-gray-500 rounded-full mb-16 shadow-sm"></div>
                 <div className="absolute top-4">
                    <Plate items={rightItems} sum={rightSum} side="right" onDrop={onDropOnPlate} onRemoveItem={onRemoveItem} isOver={isRightOver} setIsOver={setIsRightOver} />
                 </div>
             </div>
        </div>
      </div>

      {/* Fulcrum */}
      <div className="absolute top-[40%] translate-y-[6px] w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[80px] border-b-gray-600 z-0 opacity-90 drop-shadow-lg"></div>
      <div className="absolute top-[40%] translate-y-[6px] w-4 h-4 bg-gray-700 rounded-full border-2 border-gray-400 z-10 shadow-sm"></div>
      
      {/* Base */}
      <div className="absolute top-[40%] translate-y-[86px] w-32 h-4 bg-gray-700 rounded-full shadow-lg opacity-80"></div>
    </div>
  );
};

export default BalanceScale;
