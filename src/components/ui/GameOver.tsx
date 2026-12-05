import React from 'react';
import { Language, GameState, PersistentData } from '../../types';
import { DIFFICULTY_MODS, GLITCH_MODS } from '../../config';
import { useTranslator } from '../../lib/i18n';

interface GameOverProps {
  language: Language;
  gameState: GameState;
  persistentData: PersistentData;
  onBackToMenu: () => void;
  onOpenStore: () => void;
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ language, gameState, persistentData, onBackToMenu, onOpenStore, onRestart }) => {
  const { t, txt } = useTranslator(language);

  const getGlitchInfo = (id: string) => GLITCH_MODS.find(g => g.id === id);

  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md text-white p-6 landscape:p-2 text-center">
      <h2 className="text-5xl landscape:text-3xl font-bold text-red-500 mb-4 landscape:mb-2">{txt('CRITICAL_FAILURE')}</h2>
      <div className="bg-white/10 p-6 landscape:p-3 rounded-2xl mb-8 landscape:mb-2 w-72 landscape:w-96">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-400">{txt('SCORE')}</span>
          <span className="font-mono font-bold text-xl text-white">{gameState.score}</span>
        </div>

        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-400">DIFFICULTY</span>
          <span className="font-mono font-bold text-xs text-white" style={{ color: DIFFICULTY_MODS[gameState.difficulty].color }}>
              {t(DIFFICULTY_MODS[gameState.difficulty].label)}
          </span>
        </div>

        <div className="w-full h-px bg-gray-600 my-4 landscape:my-2"></div>

        <div className="text-left mb-4 landscape:mb-2">
           <span className="text-xs text-gray-400 uppercase mb-1 block">{txt('ACTIVE_GLITCHES')}</span>
           <div className="flex flex-wrap gap-1">
               {gameState.activeGlitches.length === 0 ? <span className="text-gray-600 text-xs italic">{txt('NONE')}</span> :
                 gameState.activeGlitches.map(g => {
                     const info = getGlitchInfo(g);
                     return <span key={g} className="text-[10px] px-2 py-1 bg-red-500/20 border border-red-500 rounded text-red-300" title={t(info?.description)}>{info?.icon} {t(info?.title)}</span>
                 })
               }
           </div>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-gray-600">
           <span className="text-sm text-gray-400">{txt('TOTAL_WALLET')}</span>
           <div className="flex items-center gap-1 text-yellow-500 font-bold">
             <span>{persistentData.totalCoins}</span>
             <span className="text-xs">●</span>
           </div>
        </div>
      </div>
      <div className="flex gap-4 landscape:gap-2">
        <button
          onClick={onBackToMenu}
          className="px-6 py-3 landscape:px-4 landscape:py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg"
        >
          MENU
        </button>
        <button
          onClick={onOpenStore}
          className="px-6 py-3 landscape:px-4 landscape:py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg"
        >
          STORE
        </button>
        <button
          onClick={onRestart}
          className="px-8 py-3 landscape:px-6 landscape:py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
        >
          {txt('REBOOT')}
          <span className="block text-[10px] font-mono uppercase tracking-wider mt-1 opacity-60">[ENTER]</span>
        </button>
      </div>
    </div>
  );
};

export default GameOver;
