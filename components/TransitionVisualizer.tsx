import React, { useState, useEffect } from 'react';
import { TransitionType } from '../types';
import { Sun, Moon, Film, Scissors, Layers, Eraser, EyeOff } from 'lucide-react';

const TRANSITION_INFO = {
  [TransitionType.CUT]: {
    label: 'Tall (Cut)',
    desc: 'Canvi immediat. El més utilitzat.',
    icon: Scissors,
    duration: 100
  },
  [TransitionType.DISSOLVE]: {
    label: 'Encadenat',
    desc: 'Superposició suau d\'imatges.',
    icon: Layers,
    duration: 1500
  },
  [TransitionType.FADE]: {
    label: 'Fosa a Negre',
    desc: 'Pas pel negre. Canvi de capítol.',
    icon: EyeOff,
    duration: 2000
  },
  [TransitionType.WIPE]: {
    label: 'Cortineta',
    desc: 'Desplaçament físic lateral.',
    icon: Eraser,
    duration: 1500
  }
};

export const TransitionVisualizer: React.FC = () => {
  const [activeTransition, setActiveTransition] = useState<TransitionType>(TransitionType.CUT);
  const [scene, setScene] = useState<'A' | 'B'>('A');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleTransition = (type: TransitionType) => {
    if (isAnimating) return;
    setActiveTransition(type);
    setIsAnimating(true);
  };

  useEffect(() => {
    if (isAnimating) {
      const duration = TRANSITION_INFO[activeTransition].duration;
      
      // For Fade, we swap the scene in the middle of the darkness
      if (activeTransition === TransitionType.FADE) {
        setTimeout(() => {
          setScene(prev => prev === 'A' ? 'B' : 'A');
        }, duration / 2);
      } else if (activeTransition === TransitionType.CUT) {
        // Instant swap
        setScene(prev => prev === 'A' ? 'B' : 'A');
      }

      // For Wipe and Dissolve, we swap state after animation but visually handle it via CSS
      const timeout = setTimeout(() => {
        if (activeTransition !== TransitionType.FADE && activeTransition !== TransitionType.CUT) {
             setScene(prev => prev === 'A' ? 'B' : 'A');
        }
        setIsAnimating(false);
      }, duration);

      return () => clearTimeout(timeout);
    }
  }, [isAnimating, activeTransition]);

  return (
    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 my-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Film className="text-cinema-accent" />
        <h3 className="text-lg font-bold text-cinema-800">Laboratori de Transicions</h3>
      </div>

      {/* Control Panel */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {(Object.keys(TRANSITION_INFO) as Array<keyof typeof TransitionType>).map((t) => {
          const Info = TRANSITION_INFO[t];
          const Icon = Info.icon;
          const isActive = activeTransition === t;
          return (
            <button
              key={t}
              onClick={() => handleTransition(t as TransitionType)}
              disabled={isAnimating}
              className={`
                relative p-3 rounded-lg border-2 text-left transition-all overflow-hidden group
                ${isActive 
                  ? 'border-cinema-accent bg-white shadow-md' 
                  : 'border-transparent bg-gray-200 hover:bg-gray-300 text-gray-600'}
                ${isAnimating ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`font-bold text-sm ${isActive ? 'text-cinema-accent' : 'text-gray-700'}`}>{Info.label}</span>
                <Icon size={16} className={isActive ? 'text-cinema-accent' : 'text-gray-500'} />
              </div>
              <p className="text-[10px] leading-tight text-gray-500">{Info.desc}</p>
              {isActive && !isAnimating && <span className="absolute bottom-0 left-0 w-full h-1 bg-cinema-accent animate-pulse"/>}
            </button>
          );
        })}
      </div>

      {/* Monitor */}
      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border-8 border-gray-800 shadow-2xl ring-1 ring-gray-900/50">
        
        {/* SCENE A (Day) */}
        <div 
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600 text-white
            origin-center
            ${!isAnimating ? 'animate-subtle-zoom' : ''}
            ${!isAnimating && scene === 'B' ? 'hidden' : ''}
            ${isAnimating && activeTransition === TransitionType.DISSOLVE && scene === 'A' ? 'z-0' : 'z-10'}
          `}
        >
          <Sun size={64} className="text-yellow-300 mb-2 filter drop-shadow-lg" />
          <span className="text-2xl font-bold tracking-widest uppercase drop-shadow-md">Escena A</span>
          <span className="text-sm opacity-80 font-mono mt-1">EXT. PLATJA - DIA</span>
        </div>

        {/* SCENE B (Night) */}
        <div 
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-900 text-white
            origin-center
            ${!isAnimating ? 'animate-subtle-zoom' : ''}
            ${!isAnimating && scene === 'A' ? 'hidden' : ''}
            ${isAnimating && activeTransition === TransitionType.CUT && scene === 'A' ? 'hidden' : ''}
            
            /* DISSOLVE LOGIC */
            ${isAnimating && activeTransition === TransitionType.DISSOLVE && scene === 'A' ? 'z-20 animate-dissolve-in opacity-0' : ''}
            
            /* WIPE LOGIC */
            ${isAnimating && activeTransition === TransitionType.WIPE && scene === 'A' ? 'z-20 animate-wipe-in clip-path-inset-right' : ''}
          `}
        >
          <Moon size={64} className="text-gray-200 mb-2 filter drop-shadow-lg" />
          <span className="text-2xl font-bold tracking-widest uppercase drop-shadow-md">Escena B</span>
          <span className="text-sm opacity-80 font-mono mt-1">EXT. CIUTAT - NIT</span>
        </div>

        {/* FADE OVERLAY */}
        {activeTransition === TransitionType.FADE && isAnimating && (
           <div className="absolute inset-0 bg-black z-50 animate-fade-sequence pointer-events-none flex items-center justify-center">
             {/* Optional: Add a subtle loading text or just keep it black */}
           </div>
        )}

        {/* REC indicator overlay */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-50 pointer-events-none">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-white font-mono text-xs shadow-black drop-shadow-md">REC</span>
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-2 px-1">
        <p className="text-xs text-gray-500 italic">
          * {isAnimating ? 'Processant transició...' : 'Prem un botó per veure l\'efecte.'}
        </p>
        <span className="text-xs font-mono text-gray-400">1920x1080 • 24fps</span>
      </div>

      <style>{`
        @keyframes subtleZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-subtle-zoom {
          animation: subtleZoom 10s ease-out infinite alternate;
        }

        @keyframes dissolveIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-dissolve-in {
          animation: dissolveIn 1.5s ease-in-out forwards;
        }

        @keyframes wipeIn {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0); }
        }
        .animate-wipe-in {
          animation: wipeIn 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          box-shadow: -10px 0 20px rgba(0,0,0,0.5); /* Shadow on the leading edge */
        }

        @keyframes fadeSequence {
            0% { opacity: 0; }
            40% { opacity: 1; }
            60% { opacity: 1; }
            100% { opacity: 0; }
        }
        .animate-fade-sequence {
            animation: fadeSequence 2s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};