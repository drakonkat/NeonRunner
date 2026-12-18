import React, { useEffect, useState } from 'react';
import { GameStatus, GameState, PowerUpType, PersistentData, Language, GlitchType } from '../../types';
import { LEVELS, COLORS, LORE_TEXT, INFINITE_SCALING, DIFFICULTY_MODS, MUSIC_TRACKS } from '../../config';
import { useTranslator } from '../../lib/i18n';

interface HudProps {
  language: Language;
  gameState: GameState;
  persistentData: PersistentData;
  onPause: () => void;
  onOpenWiki: (glitchId: GlitchType) => void;
}

const Hud: React.FC<HudProps> = ({ language, gameState, persistentData, onPause, onOpenWiki }) => {
  const { t, txt } = useTranslator(language);

  // Calculate dynamic threshold for HUD
  const levelIndex = gameState.level - 1;
  const currentLevelConfig = LEVELS[levelIndex % LEVELS.length];

  let nextLevelScore = 0;
  if (levelIndex < LEVELS.length) {
    nextLevelScore = LEVELS[levelIndex].threshold;
  } else {
    const lastDefinedThreshold = LEVELS[LEVELS.length - 1].threshold;
    const extraLevels = levelIndex - LEVELS.length + 1;
    nextLevelScore = lastDefinedThreshold + (extraLevels * INFINITE_SCALING.SCORE_THRESHOLD_INCREMENT);
  }

  // Lore State
  const [showLore, setShowLore] = useState(false);

  // Get lore list based on language
  const currentLoreList = language === 'IT' ? LORE_TEXT.it : LORE_TEXT.en;
  const loreIndex = Math.min(gameState.level - 1, currentLoreList.length - 1);
  const activeLore = currentLoreList[loreIndex] || currentLoreList[currentLoreList.length - 1];

  useEffect(() => {
    if (gameState.status === GameStatus.PLAYING) {
      setShowLore(true);
      // Reduced duration from 4000 to 2000 to clear view faster
      const timer = setTimeout(() => setShowLore(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [gameState.level, gameState.status]);

  return (
    <>
        {/* Lore Display */}
        <div
            className={`absolute top-24 landscape:top-4 left-0 right-0 flex justify-center pointer-events-none z-20 transition-opacity duration-1000 ${showLore ? 'opacity-100' : 'opacity-0'}`}
        >
            <div className="bg-black/60 backdrop-blur border border-white/10 px-6 py-3 landscape:py-1 rounded-full">
                <p className="text-cyan-300 font-mono font-bold text-sm md:text-base landscape:text-xs tracking-wider flex items-center gap-2">
                    <span className="animate-pulse">▋</span>
                    {activeLore}
                </p>
            </div>
        </div>

        <div className="absolute top-0 left-0 right-0 p-4 md:p-8 landscape:p-1 flex justify-between items-start z-20 pointer-events-none select-none">
        {/* Score & Coin Panel */}
        <div className="flex flex-col gap-2 landscape:gap-0">
            <div className="flex flex-col">
            <div className="text-4xl landscape:text-xl font-black text-white italic drop-shadow-md font-mono leading-none">
                {gameState.score.toString().padStart(5, '0')}
            </div>
            <div className="text-xs text-cyan-300 font-bold uppercase tracking-widest landscape:text-[10px]">{txt('SCORE')}</div>
            </div>

            <div className="flex items-center gap-2 bg-black/40 backdrop-blur px-3 py-1 landscape:py-0 rounded-full self-start border border-white/10 landscape:mt-1">
            <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)]"></div>
            <span className="font-mono font-bold text-yellow-100 landscape:text-xs">{gameState.coinsCollected}</span>
            </div>

            {/* Glitch List Mini */}
            <div className="mt-2 flex flex-col gap-1 opacity-80 landscape:mt-1">
                 <div className="text-[9px] font-bold tracking-widest text-gray-500 uppercase">
                     {t(DIFFICULTY_MODS[gameState.difficulty].label)}
                 </div>
                <div className="flex flex-wrap gap-1">
                    {gameState.activeGlitches.map((g, i) => (
                        <button
                            type="button"
                            key={i}
                            onClick={() => onOpenWiki(g)}
                            className="pointer-events-auto text-[10px] font-bold text-red-400 bg-black/50 px-2 rounded self-start border-l-2 border-red-500 hover:text-red-200"
                        >
                            {g}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Power Up Indicator */}
        {gameState.activePowerUp !== PowerUpType.NONE && (
            <div className="absolute top-32 landscape:top-16 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
            <div
                className="px-4 py-1 rounded-full text-black font-bold uppercase text-sm mb-1 shadow-lg"
                style={{ backgroundColor: COLORS.POWERUPS[gameState.activePowerUp] }}
            >
                {gameState.activePowerUp}
            </div>
            <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden border border-white/20">
                <div
                className="h-full transition-all duration-100 linear"
                style={{
                    width: `${gameState.powerUpTimeLeft}%`,
                    backgroundColor: COLORS.POWERUPS[gameState.activePowerUp]
                }}
                />
            </div>
            </div>
        )}

        {/* Level Panel & Pause Button */}
        <div className="flex flex-col items-end">
             {gameState.status === GameStatus.PLAYING && (
              <button
                onClick={onPause}
                className="p-2 bg-white/10 backdrop-blur-md rounded-full mb-4 pointer-events-auto active:bg-white/30 transition-colors landscape:mb-1"
                aria-label="Pause Game"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="white" className="w-6 h-6 landscape:w-4 landscape:h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-6-13.5v13.5" />
                </svg>
              </button>
            )}
            <div className="flex items-center gap-2">
            <div className="text-2xl landscape:text-lg font-bold text-white italic">
                {gameState.level > 3 ? `ZONE ${gameState.level}` : `LVL ${gameState.level}`}
            </div>
            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: currentLevelConfig.color }}></div>
            </div>

            <div className="w-32 h-2 bg-gray-700 rounded-full mt-2 overflow-hidden border border-white/10 landscape:mt-1">
                <div
                className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500 ease-out"
                style={{ width: `${Math.min(100, (gameState.score / nextLevelScore) * 100)}%` }}
                />
            </div>

            {/* Current Track Info (Fade in/out usually, simplified here) */}
            {!persistentData.isMuted && (
                <div className="mt-2 text-[10px] text-cyan-500/80 font-mono text-right landscape:hidden">
                    ♪ {t(MUSIC_TRACKS.find(tr => tr.id === persistentData.selectedTrackId)?.name)}
                </div>
            )}
        </div>
        </div>
    </>
  );
};

export default Hud;
