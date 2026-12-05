import React, { useEffect, useState } from 'react';
import { Language, NarrativeScenario } from '../../types';
import { NARRATIVE_SCENARIOS } from '../../config';
import { useTranslator } from '../../lib/i18n';

interface GlitchChoiceProps {
  language: Language;
  onSelectGlitch: (glitchId: string) => void;
}

/**
 * Roguelike narrative choice screen (LEVEL_UP_CHOICE).
 * Owns the random scenario pick, the answer countdown and the 1/2/3 keyboard shortcuts.
 */
const GlitchChoice: React.FC<GlitchChoiceProps> = ({ language, onSelectGlitch }) => {
  const { t, txt } = useTranslator(language);
  const [activeScenario, setActiveScenario] = useState<NarrativeScenario | null>(null);
  const [chosenFlavor, setChosenFlavor] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [pendingGlitchId, setPendingGlitchId] = useState<string | null>(null);

  // Pick a random scenario when entering Level Up Choice
  useEffect(() => {
    const randomScenario = NARRATIVE_SCENARIOS[Math.floor(Math.random() * NARRATIVE_SCENARIOS.length)];
    setActiveScenario(randomScenario);
    setChosenFlavor(null);
    setCountdown(null);
    setPendingGlitchId(null);
  }, []);

  const handleAnswer = (glitchId: string, flavor: string) => {
    setChosenFlavor(flavor);
    setPendingGlitchId(glitchId);
    setCountdown(3);
  };

  // Keyboard listener for Answering Questions (1, 2, 3)
  useEffect(() => {
    if (activeScenario && !chosenFlavor) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (['1', '2', '3'].includes(e.key)) {
          const index = parseInt(e.key) - 1;
          if (activeScenario.options[index]) {
            handleAnswer(activeScenario.options[index].glitchId, t(activeScenario.options[index].flavorResult));
          }
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [activeScenario, chosenFlavor]);

  // Handle Level Up Countdown
  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Countdown finished
      if (pendingGlitchId) {
        onSelectGlitch(pendingGlitchId);
        setPendingGlitchId(null); // Stop further processing
        setCountdown(null); // Reset countdown
      }
    }
  }, [countdown, pendingGlitchId, onSelectGlitch]);

  if (!activeScenario) return null;

  if (chosenFlavor) {
    return (
        // Transparent background during countdown (bg-black/10 + blur)
        <div className={`absolute inset-0 z-50 flex flex-col items-center justify-center p-4 animate-in zoom-in duration-300 transition-all ${countdown !== null ? 'bg-black/10 backdrop-blur-sm' : 'bg-black'}`}>

            {/* Wrapper for text readability over 3D scene */}
            <div className="flex flex-col items-center bg-black/40 p-8 landscape:p-4 rounded-3xl border border-white/10 backdrop-blur-md shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <h2 className="text-3xl md:text-5xl landscape:text-2xl font-black text-white text-center italic mb-4 landscape:mb-2 glitch-text drop-shadow-lg">
                    {txt('SYSTEM_UPDATED')}
                </h2>
                <p className="text-xl md:text-2xl landscape:text-lg text-cyan-400 font-mono text-center max-w-2xl mb-10 landscape:mb-4 drop-shadow-md">
                    {`> ${chosenFlavor}`}
                </p>

                {/* COUNTDOWN DISPLAY */}
                {countdown !== null && countdown > 0 && (
                    <div className="text-9xl landscape:text-6xl font-black text-white animate-pulse drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]">
                        {countdown}
                    </div>
                )}
                {countdown === 0 && (
                    <div className="text-6xl landscape:text-4xl font-black text-green-500 animate-bounce drop-shadow-[0_0_30px_rgba(34,197,94,0.8)]">
                        GO!
                    </div>
                )}
             </div>
        </div>
    );
  }

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/95 text-white p-4 animate-in fade-in duration-300 font-mono overflow-y-auto">
      <div className="max-w-3xl w-full border-2 border-green-500/50 p-6 md:p-10 landscape:p-4 rounded-lg bg-black shadow-[0_0_50px_rgba(34,197,94,0.1)] relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_4px,6px_100%]"></div>

          <h2 className="text-green-500 text-xs md:text-sm tracking-widest mb-6 landscape:mb-2 uppercase border-b border-green-900 pb-2 z-10 relative">
              {txt('CRITICAL_DECISION')}
          </h2>

          <p className="text-xl md:text-3xl landscape:text-lg font-bold mb-10 landscape:mb-4 leading-relaxed z-10 relative">
            "{t(activeScenario.question)}"
          </p>

          <div className="grid gap-4 landscape:gap-2 z-10 relative">
              {activeScenario.options.map((option, idx) => (
                  <button
                      key={idx}
                      onClick={() => handleAnswer(option.glitchId, t(option.flavorResult))}
                      className="text-left p-4 landscape:p-2 border border-green-800 hover:bg-green-900/30 hover:border-green-400 transition-all group flex items-center gap-4"
                  >
                      <span className="bg-green-900 text-green-300 px-2 py-1 text-xs font-bold group-hover:bg-green-400 group-hover:text-black hidden md:inline-block">
                          [{idx + 1}]
                      </span>
                      {/* Mobile fallback for simple lettering */}
                      <span className="bg-green-900 text-green-300 px-2 py-1 text-xs font-bold group-hover:bg-green-400 group-hover:text-black md:hidden">
                          {String.fromCharCode(65 + idx)}
                      </span>

                      <span className="text-gray-300 group-hover:text-white md:text-lg landscape:text-sm">
                          {t(option.text)}
                      </span>
                  </button>
              ))}
          </div>

          <div className="mt-6 text-right text-[10px] text-green-800">
              ID: {Math.random().toString(36).substring(7).toUpperCase()} // MEMORY_LEAK_DETECTED
          </div>
      </div>
    </div>
  );
};

export default GlitchChoice;
