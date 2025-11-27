import React from 'react';
import NumberBlock from './NumberBlock';

const NumbersPalette: React.FC = () => {
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="bg-white/50 p-4 rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-center text-gray-700 mb-2">Number Blocks</h2>
      <div className="flex flex-wrap justify-center max-w-md mx-auto">
        {numbers.map((num) => (
          <NumberBlock key={num} value={num} />
        ))}
      </div>
    </div>
  );
};

export default NumbersPalette;
