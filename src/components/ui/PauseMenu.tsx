import React, { useEffect, useState } from 'react';
import { Language } from '../../types';
import { useTranslator } from '../../lib/i18n';

interface PauseMenuProps {
  language: Language;
  onResume: () => void;
  onOpenSettings: () => void;
  onBackToMenu: () => void;
}

const PauseMenu: React.FC<PauseMenuProps> = ({ language, onResume, onOpenSettings, onBackToMenu }) => {
  const { txt } = useTranslator(language);
  const [resumeCountdown, setResumeCountdown] = useState<number | null>(null);

  const handleResumeInitiate = () => {
    setResumeCountdown(3);
  };

  // Handle Resume Countdown
  useEffect(() => {
    if (resumeCountdown === null) return;

    if (resumeCountdown > 0) {
      const timer = setTimeout(() => {
        setResumeCountdown(resumeCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Resume game
      onResume();
      setResumeCountdown(null);
    }
  }, [resumeCountdown, onResume]);

  // If counting down, show big number
  if (resumeCountdown !== null) {
    return (
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/20 backdrop-blur-sm text-white">
        <div className="text-9xl font-black text-white animate-pulse drop-shadow-[0_0_20px_rgba(6,182,212,0.8)] italic">
          {resumeCountdown}
        </div>
      </div>
    );
  }

  // Normal pause menu with transparency
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm text-white p-6 text-center animate-in fade-in duration-200">
      <h2 className="text-5xl font-bold text-cyan-400 mb-8 animate-pulse drop-shadow-[0_0_10px_rgba(0,0,0,1)] landscape:text-3xl landscape:mb-4">{txt('PAUSED')}</h2>
      <div className="space-y-4 w-64 landscape:grid landscape:grid-cols-3 landscape:w-auto landscape:gap-4 landscape:space-y-0">
        <button
          onClick={handleResumeInitiate}
          className="w-full py-4 landscape:py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl text-xl landscape:text-sm transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(6,182,212,0.5)] border border-cyan-300"
        >
          {txt('RESUME')}
        </button>
        <button
           onClick={onOpenSettings}
           className="w-full py-3 landscape:py-2 bg-slate-800/80 hover:bg-slate-700 text-white font-bold rounded-xl border border-white/10 backdrop-blur-md landscape:text-sm"
        >
           {txt('SETTINGS')}
        </button>
        <button
          onClick={onBackToMenu}
          className="w-full py-3 landscape:py-2 bg-slate-800/80 hover:bg-slate-700 text-white font-bold rounded-xl border border-white/10 backdrop-blur-md landscape:text-sm"
        >
          {txt('BACK_TO_MENU')}
        </button>
      </div>
    </div>
  );
};

export default PauseMenu;
