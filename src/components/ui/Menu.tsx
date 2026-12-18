import React from 'react';
import { Language, GameState, PersistentData, Difficulty } from '../../types';
import { DIFFICULTY_MODS } from '../../config';
import { useTranslator } from '../../lib/i18n';

interface MenuProps {
  language: Language;
  gameState: GameState;
  persistentData: PersistentData;
  onStart: () => void;
  onOpenCharacterSelect: () => void;
  onOpenStore: () => void;
  onSelectDifficulty: (diff: Difficulty) => void;
  onOpenSettings: () => void;
  onOpenWiki: () => void;
}

const Menu: React.FC<MenuProps> = ({
  language, gameState, persistentData, onStart, onOpenCharacterSelect, onOpenStore, onSelectDifficulty, onOpenSettings, onOpenWiki
}) => {
  const { t, txt } = useTranslator(language);

  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm text-white p-6 landscape:p-2 text-center">
      {/* IDLE SCREEN LANDSCAPE OPTIMIZATION */}
      <h1 className="text-6xl landscape:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-2 landscape:mb-0 italic">
        NEON RUNNER
      </h1>
      <h2 className="text-2xl landscape:text-lg font-bold text-pink-500 italic mb-4 landscape:mb-2 rotate-[-2deg]">CHAOS EDITION</h2>
      <p className="text-gray-300 mb-6 landscape:mb-2 text-lg landscape:text-sm">{txt('SUBTITLE')} <span className="text-red-400 font-bold">GLITCH.</span></p>

      {/* SETTINGS BUTTON */}
      <div className="absolute top-6 right-6 landscape:top-2 landscape:right-2 flex gap-2">
           <button
              onClick={onOpenWiki}
              className="rounded-full bg-slate-800 px-3 py-2 text-xs font-bold text-white hover:bg-cyan-500 hover:text-black border border-white/20"
              title="Wiki"
            >
              {txt('WIKI')}
            </button>
           <button
              onClick={onOpenSettings}
              className="w-10 h-10 landscape:w-8 landscape:h-8 flex items-center justify-center rounded-full bg-slate-800 hover:bg-cyan-500 hover:text-black border border-white/20 transition-all"
              title="Settings"
          >
              ⚙️
          </button>
      </div>

      <div className="mb-6 landscape:mb-2 bg-white/10 px-6 landscape:px-4 py-2 landscape:py-1 rounded-full flex items-center gap-2">
         <span className="text-xs text-gray-400 uppercase">{txt('HIGH_SCORE')}</span>
         <span className="font-mono font-bold text-xl landscape:text-lg text-cyan-400">{persistentData.highScore}</span>
      </div>

      {/* DIFFICULTY SELECTOR */}
      <div className="mb-6 landscape:mb-2 w-full max-w-sm">
        <div className="text-xs text-gray-500 mb-2 font-mono tracking-widest">{txt('SELECT_DIFFICULTY')}</div>
        <div className="flex gap-2">
          {(Object.keys(DIFFICULTY_MODS) as Difficulty[]).map((key) => {
             const conf = DIFFICULTY_MODS[key];
             const isSelected = gameState.difficulty === key;
             return (
                <button
                  key={key}
                  onClick={() => onSelectDifficulty(key)}
                  className={`flex-1 py-2 text-xs md:text-sm font-bold border rounded transition-all uppercase ${
                      isSelected
                      ? `bg-[${conf.color}] text-black border-[${conf.color}] shadow-[0_0_15px_${conf.color}] scale-105`
                      : 'bg-transparent text-gray-500 border-gray-700 hover:border-white/50'
                  }`}
                  style={{
                      backgroundColor: isSelected ? conf.color : 'transparent',
                      color: isSelected ? 'black' : '#6b7280',
                      borderColor: isSelected ? conf.color : '#374151'
                  }}
                >
                  {t(conf.label)}
                </button>
             )
          })}
        </div>
      </div>

      {/* Main Action Buttons - Landscape: Horizontal Row / Portrait: Vertical Stack */}
      <div className="space-y-4 w-64 landscape:w-auto landscape:flex landscape:flex-row landscape:gap-4 landscape:space-y-0">
        <button
          onClick={onStart}
          className="w-full py-4 landscape:py-2 landscape:px-6 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl text-xl landscape:text-base transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(6,182,212,0.5)]"
        >
          {txt('START_RUN')}
        </button>

         {/* CHARACTER BUTTON */}
         <button
          onClick={onOpenCharacterSelect}
          className="w-full py-3 landscape:py-2 landscape:px-4 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-xl text-lg landscape:text-sm transition-all border border-pink-400/50 flex items-center justify-center gap-2"
        >
          <span>{txt('CHARACTERS')}</span>
          <span className="text-xs bg-black/30 px-2 py-1 rounded">
              {persistentData.selectedCharacterId === 'DEFAULT' ? 'NEON' : 'CUSTOM'}
          </span>
        </button>

        <button
          onClick={onOpenStore}
          className="w-full py-3 landscape:py-2 landscape:px-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-lg landscape:text-sm transition-all border border-purple-400/50"
        >
          {txt('UPGRADES')} <span className="text-xs">({persistentData.totalCoins}●)</span>
        </button>
      </div>
      <div className="mt-4 max-w-sm text-xs text-gray-400 landscape:mt-2 landscape:text-[10px]">
        <div className="mb-1 font-mono tracking-widest">{txt('CONTROLS_TITLE')}</div>
        <div>{txt('CONTROLS_MOVE')} · {txt('CONTROLS_JUMP')}</div>
        <div>{txt('CONTROLS_SLIDE')} · {txt('CONTROLS_SKILL')}</div>
      </div>
    </div>
  );
};

export default Menu;
