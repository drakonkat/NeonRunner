import React from 'react';
import { Language } from '../../types';
import { LEVEL_END_LORE } from '../../config';
import { useTranslator } from '../../lib/i18n';

interface LevelCompleteProps {
  language: Language;
  level: number;
  onNextLevel: () => void;
}

const LevelComplete: React.FC<LevelCompleteProps> = ({ language, level, onNextLevel }) => {
  const { t, txt } = useTranslator(language);
  const finishedLevelIndex = (level - 2) % LEVEL_END_LORE.length;
  const safeIndex = finishedLevelIndex < 0 ? 0 : finishedLevelIndex;
  const story = LEVEL_END_LORE[safeIndex];

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/95 text-white p-6 animate-in fade-in duration-500 overflow-y-auto">
        <div className="max-w-2xl w-full border-t-4 border-b-4 border-cyan-500 bg-black/80 backdrop-blur-lg p-8 landscape:p-4 text-center shadow-[0_0_100px_rgba(6,182,212,0.2)]">
            <h1 className="text-4xl md:text-6xl landscape:text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-white mb-2">
                {txt('STAGE_CLEARED')}
            </h1>
            <div className="w-full h-px bg-gray-700 my-6 landscape:my-2"></div>

            <h2 className="text-cyan-500 font-mono font-bold tracking-widest mb-4 landscape:mb-2 text-sm md:text-base uppercase">
                {txt('SYSTEM_LOG')}: {t(story.title)}
            </h2>

            <p className="text-lg md:text-2xl landscape:text-base font-medium leading-relaxed text-gray-200 mb-10 landscape:mb-4">
                "{t(story.text)}"
            </p>

            <button
                onClick={onNextLevel}
                className="px-8 py-4 landscape:py-2 bg-white text-black font-black text-xl landscape:text-lg hover:bg-cyan-400 transition-all transform hover:scale-105 rounded-sm uppercase tracking-wider"
            >
                {txt('PROCEED')}
                <span className="block text-[10px] font-normal mt-1 opacity-60">[ENTER]</span>
            </button>
        </div>
    </div>
  );
};

export default LevelComplete;
