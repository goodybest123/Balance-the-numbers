import React from 'react';

const Cloud = ({ className, style }: { className?: string, style?: React.CSSProperties }) => (
    <div className={`absolute ${className}`} style={style}>
        <div className="relative">
            <div className="w-16 h-16 bg-white rounded-full absolute top-0 left-0 opacity-90" />
            <div className="w-20 h-20 bg-white rounded-full absolute -top-6 left-8 opacity-90" />
            <div className="w-16 h-16 bg-white rounded-full absolute top-0 left-20 opacity-90" />
        </div>
    </div>
);

const Balloon = ({ value, color, left, top, rotate, stringHeight = "h-16" }: { value: number, color: string, left: string, top: string, rotate: string, stringHeight?: string }) => (
    <div className="absolute z-0 flex flex-col items-center animate-bounce" style={{ left, top, animationDuration: '3s' }}>
        <div className={`relative flex items-center justify-center w-12 h-14 ${color} rounded-[50%] shadow-lg transform ${rotate}`} style={{ borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%' }}>
            <span className="text-white font-bold text-2xl drop-shadow-md font-['Fredoka_One']">{value}</span>
            {/* Balloon knot */}
            <div className={`absolute -bottom-1 w-2 h-2 ${color} rotate-45`} />
        </div>
        {/* String */}
        <div className={`w-0.5 ${stringHeight} bg-gray-600/50 origin-top transform ${rotate}`} />
    </div>
);

const Tree = ({ className, type = 'round' }: { className?: string, type?: 'round' | 'pine' }) => (
    <div className={`flex flex-col items-center ${className}`}>
        {type === 'round' ? (
            <div className="relative z-10">
                <div className="w-20 h-20 bg-green-500 rounded-full shadow-inner absolute -left-8 -bottom-8" />
                <div className="w-24 h-24 bg-green-600 rounded-full shadow-md relative" />
                <div className="w-16 h-16 bg-green-500 rounded-full shadow-inner absolute -right-6 -bottom-6" />
            </div>
        ) : (
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[40px] border-b-green-700 translate-y-2" />
                <div className="w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-b-[50px] border-b-green-600 translate-y-1" />
                <div className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[60px] border-b-green-500" />
            </div>
        )}
        <div className="w-6 h-10 bg-amber-800 rounded-sm relative z-0 -mt-2 shadow-inner" />
    </div>
);

const BackgroundScene: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden bg-gradient-to-b from-[#fcd34d] via-[#fed7aa] to-[#fef3c7]">
      {/* Sun/Glow */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[90vw] h-[90vw] bg-yellow-300/30 rounded-full blur-[100px]" />
      
      {/* Floating Clouds */}
      <Cloud className="top-[5%] left-[5%] opacity-80 scale-75" style={{ animation: 'pulse 8s infinite ease-in-out' }} />
      <Cloud className="top-[10%] right-[10%] opacity-70 scale-90" style={{ animation: 'pulse 10s infinite ease-in-out' }} />
      <Cloud className="top-[20%] left-[20%] opacity-60 scale-50" style={{ animation: 'pulse 12s infinite ease-in-out' }} />

      {/* Balloons matching the reference */}
      <Balloon value={2} color="bg-orange-500" left="15%" top="18%" rotate="-rotate-12" stringHeight="h-20" />
      <Balloon value={5} color="bg-orange-400" left="80%" top="12%" rotate="rotate-6" stringHeight="h-24" />
      <Balloon value={3} color="bg-cyan-400" left="72%" top="35%" rotate="rotate-3" stringHeight="h-16" />

      {/* Background Hills */}
      <div className="absolute bottom-0 left-[-20%] w-[140%] h-[55%] bg-[#a3e635] rounded-t-[100%] scale-y-75" />
      
      {/* Middle Hills */}
      <div className="absolute bottom-0 right-[-10%] w-[80%] h-[45%] bg-[#84cc16] rounded-tl-[100%] shadow-lg" />

      {/* Foreground Hills */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[100%] h-[35%] bg-[#65a30d] rounded-tr-[80%] rounded-tl-[20%] shadow-xl" />

      {/* Winding Path */}
      <svg className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full md:w-2/3 h-[50%] z-0 opacity-90" viewBox="0 0 100 100" preserveAspectRatio="none">
         <path d="M 35 100 Q 45 80 48 60 T 50 30 L 52 30 Q 55 60 58 80 T 65 100 Z" fill="#fcd34d" />
      </svg>
      
      {/* Trees and Bushes */}
      <Tree className="absolute bottom-[22%] left-[8%] scale-75" type="round" />
      <Tree className="absolute bottom-[28%] right-[5%] scale-90" type="round" />
      <Tree className="absolute bottom-[35%] left-[22%] scale-50" type="pine" />
      
      {/* Little Flowers */}
      <div className="absolute bottom-[8%] left-[25%] text-yellow-300 text-3xl drop-shadow-sm animate-bounce" style={{ animationDuration: '4s' }}>✿</div>
      <div className="absolute bottom-[12%] right-[25%] text-red-400 text-2xl drop-shadow-sm animate-bounce" style={{ animationDuration: '5s' }}>✿</div>
      <div className="absolute bottom-[6%] right-[40%] text-purple-400 text-3xl drop-shadow-sm animate-bounce" style={{ animationDuration: '6s' }}>✿</div>
    </div>
  );
};

export default BackgroundScene;