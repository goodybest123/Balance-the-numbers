
import React, { useState, useEffect, useCallback } from 'react';
import BalanceScale from './components/BalanceScale';
import ItemPalette from './components/ItemPalette';
import TeacherDashboard from './components/TeacherDashboard';
import BackgroundScene from './components/BackgroundScene';
import { useGeminiTTS } from './hooks/useGeminiTTS';
import type { PlateSide, DraggableItem } from './types';

// --- HELPERS ---
const generateUniqueId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random()}`;

const generateExpressions = (count: number): DraggableItem[] => {
  const expressions: DraggableItem[] = [];
  const usedExpressions = new Set<string>();

  while (expressions.length < count) {
    const num1 = Math.ceil(Math.random() * 9); // 1-9
    const num2 = Math.ceil(Math.random() * 9); // 1-9
    const value = num1 + num2;
    const label = `${num1}+${num2}`;

    if (!usedExpressions.has(label) && value <= 18) {
      usedExpressions.add(label);
      expressions.push({
        id: generateUniqueId(`e-${label}`),
        value,
        label,
        type: 'expression' as const
      });
    }
  }
  return expressions;
};

// --- CONFIGURATION ---
const getLevelPalettes = (levelIndex: number) => {
  switch (levelIndex) {
    case 0: // Level 1 (Formerly Level 3: Objects)
      return [
        { title: "Treats", items: [
            ...Array.from({ length: 5 }, (_, i) => ({ id: `cc-${i}`, value: 1, label: 'Cupcake', type: 'cupcake' as const })),
            ...Array.from({ length: 5 }, (_, i) => ({ id: `pz-${i}`, value: 2, label: 'Pizza', type: 'pizza' as const }))
        ]},
        { title: "Toys", items: Array.from({ length: 5 }, (_, i) => ({ id: `car-${i}`, value: 3, label: 'Car', type: 'car' as const })) }
      ];
    case 1: // Level 2 (Formerly Level 1: Numbers 1-5)
      return [
        { title: "Numbers", items: Array.from({ length: 5 }, (_, i) => ({ id: `n1-${i+1}`, value: i + 1, label: `${i + 1}`, type: 'number' as const })) }
      ];
    case 2: // Level 3 (Formerly Level 2: Numbers 1-10 + Fruit)
      return [
        { title: "Numbers", items: Array.from({ length: 10 }, (_, i) => ({ id: `n2-${i+1}`, value: i + 1, label: `${i + 1}`, type: 'number' as const })) },
        { title: "Fruits", items: Array.from({ length: 5 }, (_, i) => ({ id: `f2-${i+1}`, value: 1, label: `Apple`, type: 'fruit' as const })) }
      ];
    case 3: // Level 4 (Expressions)
      return [
        { title: "Expressions", items: generateExpressions(8) },
        { title: "Numbers", items: Array.from({ length: 10 }, (_, i) => ({ id: `n3-${i+1}`, value: i + 1, label: `${i + 1}`, type: 'number' as const })) }
      ];
    default:
      return [];
  }
};

const LEVELS = [
  { name: "Level 1", instruction: "Party time! Let's learn to balance using toys and treats. Can you figure out how many cupcakes equal one car?" },
  { name: "Level 2", instruction: "Great job! Now let's try using numbers. Drag them to the plates to make both sides equal." },
  { name: "Level 3", instruction: "You're doing great! Let's try bigger numbers and add some apples. Each apple is worth 1." },
  { name: "Level 4", instruction: "You're a pro! Can you figure out the value of these blocks and balance the scale?" }
];

// --- HELPER COMPONENTS ---
const MessageDisplay: React.FC<{ message: string; isBalanced: boolean }> = ({ message, isBalanced }) => (
  <div className={`text-center text-2xl md:text-3xl font-bold transition-all duration-300 drop-shadow-sm mt-4 ${isBalanced ? 'text-green-700 scale-110' : 'text-gray-800'}`}>
    {message}
  </div>
);

const Title: React.FC = () => (
    <div className="relative mb-2 flex justify-center z-10">
        <div className="bg-[#ef4444] text-white px-10 pt-10 pb-6 rounded-t-[120px] rounded-b-xl shadow-2xl border-b-8 border-[#b91c1c] transform hover:scale-105 transition-transform duration-300 relative overflow-hidden min-w-[320px] text-center">
            {/* Inner shading for depth */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
            
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-wide drop-shadow-md font-['Fredoka_One'] leading-tight">
                Balance<br/>
                <span className="text-2xl md:text-4xl">The Numbers</span>
            </h1>
        </div>
    </div>
);

// --- MAIN APP COMPONENT ---
const App: React.FC = () => {
  const [levelIndex, setLevelIndex] = useState(0);
  const [leftItems, setLeftItems] = useState<DraggableItem[]>([]);
  const [rightItems, setRightItems] = useState<DraggableItem[]>([]);
  const [message, setMessage] = useState<string>("Drag items to the scale!");
  const [isTeacherMode, setIsTeacherMode] = useState(false);
  const [activityLog, setActivityLog] = useState<string[]>([]);
  const [currentPalettes, setCurrentPalettes] = useState(getLevelPalettes(0));

  const { speak, ttsStatus, precache } = useGeminiTTS();
  
  // Pre-cache all level instructions on initial load for instant playback
  useEffect(() => {
    const instructionsToCache = LEVELS.map(level => level.instruction);
    precache(instructionsToCache);
  }, [precache]);

  const currentLevel = LEVELS[levelIndex];
  const leftSum = leftItems.reduce((a, b) => a + b.value, 0);
  const rightSum = rightItems.reduce((a, b) => a + b.value, 0);
  const isBalanced = leftSum > 0 && leftSum === rightSum;

  const logActivity = useCallback((action: string) => {
    setActivityLog(prev => [`[${new Date().toLocaleTimeString()}] ${action}`, ...prev]);
  }, []);

  const resetScale = useCallback(() => {
    setLeftItems([]);
    setRightItems([]);
    setMessage("Drag items to the scale!");
    logActivity("Scale reset.");
  }, [logActivity]);
  
  const generateNewPuzzle = useCallback(() => {
    setCurrentPalettes(getLevelPalettes(levelIndex));
    resetScale();
    logActivity(`Generated new puzzle for Level ${levelIndex + 1}.`);
  }, [levelIndex, resetScale, logActivity]);

  useEffect(() => {
    generateNewPuzzle();
  }, [levelIndex, generateNewPuzzle]);
  
  useEffect(() => {
    if (isBalanced) {
      setMessage("Balanced! Great job!");
      logActivity(`Balanced scale at Level ${levelIndex + 1} with sums ${leftSum}=${rightSum}.`);
      speak("Balanced! Great job!");
    } else if (leftSum > 0 || rightSum > 0) {
      setMessage("Keep trying!");
    } else {
      setMessage("Drag items to the scale!");
    }
  }, [isBalanced, leftSum, rightSum, logActivity, levelIndex, speak]);

  const handleRemoveItem = useCallback((id: string, side: PlateSide) => {
    const itemToRemove = (side === 'left' ? leftItems : rightItems).find(i => i.id === id);
    if (itemToRemove) {
      logActivity(`Removed '${itemToRemove.label}' (value ${itemToRemove.value}) from ${side} plate.`);
    }
    const setter = side === 'left' ? setLeftItems : setRightItems;
    setter(prev => prev.filter(item => item.id !== id));
  }, [logActivity, leftItems, rightItems]);

  const handleDropOnPlate = useCallback((side: PlateSide, dataString: string) => {
    try {
      const data: DraggableItem & { source: string; originalSide?: PlateSide } = JSON.parse(dataString);

      if (typeof data.value !== 'number' || !data.source) {
        return;
      }

      // Case 1: Item is dragged from the palette (copy)
      if (data.source === 'palette') {
        const newItem: DraggableItem = {
          id: generateUniqueId(data.type),
          value: data.value,
          label: data.label,
          type: data.type,
        };

        const targetSetter = side === 'left' ? setLeftItems : setRightItems;
        targetSetter(prev => [...prev, newItem]);
        logActivity(`Added '${newItem.label}' (value ${newItem.value}) to ${side} plate.`);
      }
      // Case 2: Item is dragged from one plate to another (move)
      else if (data.source === 'plate' && data.originalSide) {
        // If dropped on the same plate it came from, do nothing.
        if (data.originalSide === side) {
          return;
        }

        const itemToMove: DraggableItem = {
          id: data.id,
          value: data.value,
          label: data.label,
          type: data.type,
        };

        // Add to the new plate
        const targetSetter = side === 'left' ? setLeftItems : setRightItems;
        targetSetter(prev => [...prev, itemToMove]);

        // Remove from the original plate
        const sourceSetter = data.originalSide === 'left' ? setLeftItems : setRightItems;
        sourceSetter(prev => prev.filter(item => item.id !== itemToMove.id));
        
        logActivity(`Moved '${itemToMove.label}' from ${data.originalSide} to ${side} plate.`);
      }
    } catch (e) {
      console.error("Failed to parse dropped data:", e);
    }
  }, [logActivity]);

  const handleDropOutside = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    try {
        const dataString = e.dataTransfer.getData('application/json');
        if (!dataString) return;

        const data: DraggableItem & { source: string; originalSide?: PlateSide } = JSON.parse(dataString);

        // We only want to remove items that are dragged from a plate out into the open.
        if (data.source === 'plate' && data.originalSide && data.id) {
            handleRemoveItem(data.id, data.originalSide);
        }
    } catch (err) {
        // This can happen if non-JSON data is dropped, which is fine to ignore.
        console.log("Dropped non-app item.");
    }
  }, [handleRemoveItem]);

  const handleDragOverOutside = (e: React.DragEvent<HTMLDivElement>) => {
    // This is necessary to allow the drop event to fire.
    e.preventDefault();
  };

  const changeLevel = (newLevelIndex: number) => {
    if (newLevelIndex >= 0 && newLevelIndex < LEVELS.length) {
      logActivity(`Changed to Level ${newLevelIndex + 1}.`);
      setLevelIndex(newLevelIndex);
    }
  };

  const HearInstructionsButton = () => {
    const buttonText = {
      idle: "Hear Instructions",
      loading: "Generating...",
      speaking: "Speaking...",
    };
    const isDisabled = ttsStatus !== 'idle';

    return (
        <button
            onClick={() => speak(currentLevel.instruction)}
            disabled={isDisabled}
            className={`px-4 py-2 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2 w-48 shadow-md ${isDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 border-b-4 border-blue-700 active:border-b-0 active:translate-y-1'}`}
        >
            {ttsStatus === 'loading' && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
            {buttonText[ttsStatus]}
        </button>
    );
  };
  
  return (
    <div 
      className="min-h-screen relative overflow-x-hidden font-['Nunito']"
      onDrop={handleDropOutside}
      onDragOver={handleDragOverOutside}
    >
      <BackgroundScene />

      <div className="relative z-10 p-4 sm:p-6 md:p-8 flex flex-col items-center">
        <div className="w-full max-w-6xl">
            <header className="flex flex-col items-center mb-4">
                <Title />
            </header>

            <main className="w-full">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-6 mb-8 border-2 border-white/50">
                <div className="flex flex-wrap justify-center items-center gap-4 mb-6">
                {LEVELS.map((level, index) => (
                    <button
                    key={level.name}
                    onClick={() => changeLevel(index)}
                    className={`px-6 py-2 rounded-full font-bold transition-all shadow-sm ${levelIndex === index ? 'bg-yellow-400 text-yellow-900 shadow-md scale-105 ring-2 ring-yellow-200' : 'bg-gray-100 text-gray-600 hover:bg-yellow-100'}`}
                    >
                    {level.name}
                    </button>
                ))}
                </div>
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-sky-50/80 p-6 rounded-2xl border border-sky-100">
                    <p className="text-xl text-sky-900 font-medium text-center md:text-left flex-1">{currentLevel.instruction}</p>
                    <HearInstructionsButton />
                </div>
            </div>

            <div className="flex flex-col items-center">
                 <BalanceScale
                    leftItems={leftItems}
                    rightItems={rightItems}
                    onDropOnPlate={handleDropOnPlate}
                    onRemoveItem={handleRemoveItem}
                />
                 <MessageDisplay message={message} isBalanced={isBalanced} />
            </div>
           
            
            <div className="flex justify-center flex-wrap gap-4 my-8">
                <button onClick={resetScale} className="px-6 py-3 bg-red-500 text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all hover:-translate-y-1 border-b-4 border-red-700 active:border-b-0 active:translate-y-0">Reset Scale</button>
                <button onClick={generateNewPuzzle} className="px-6 py-3 bg-green-500 text-white font-bold rounded-xl shadow-lg hover:bg-green-600 transition-all hover:-translate-y-1 border-b-4 border-green-700 active:border-b-0 active:translate-y-0">New Puzzle</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                {currentPalettes.map(palette => (
                <ItemPalette key={palette.title} title={palette.title} items={palette.items} />
                ))}
            </div>

            <div className="mt-12 opacity-80 hover:opacity-100 transition-opacity">
                <div className="flex justify-center">
                    <button 
                        onClick={() => setIsTeacherMode(prev => !prev)}
                        className="px-4 py-2 bg-purple-600 text-white font-bold rounded-lg shadow hover:bg-purple-700 transition-colors text-sm"
                    >
                        {isTeacherMode ? 'Hide' : 'Show'} Teacher Dashboard
                    </button>
                </div>
                {isTeacherMode && <TeacherDashboard log={activityLog} />}
            </div>
            </main>
            
            <footer className="text-center text-gray-700 mt-16 font-semibold">
                <p className="bg-white/40 backdrop-blur-sm inline-block px-6 py-2 rounded-full shadow-sm text-sm">&copy; {new Date().getFullYear()} G-LogicLens Simulations.</p>
            </footer>
        </div>
      </div>
    </div>
  );
};

export default App;
