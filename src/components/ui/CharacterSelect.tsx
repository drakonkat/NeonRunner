import React, { useState } from 'react';
import { Language, PersistentData } from '../../types';
import { CHARACTERS } from '../../config';
import { useTranslator } from '../../lib/i18n';
import LoreModal from './LoreModal';

interface CharacterSelectProps {
  language: Language;
  persistentData: PersistentData;
  onSelectCharacter: (id: string) => void;
  onBackToMenu: () => void;
}

const CharacterSelect: React.FC<CharacterSelectProps> = ({ language, persistentData, onSelectCharacter, onBackToMenu }) => {
  const { t, txt } = useTranslator(language);
  const [loreCharacterId, setLoreCharacterId] = useState<string | null>(null);

  return (
    <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-900/95 backdrop-blur-md text-white p-4">
        <LoreModal
            language={language}
            loreCharacterId={loreCharacterId}
            persistentData={persistentData}
            onClose={() => setLoreCharacterId(null)}
        />
        <div className="w-full max-w-5xl h-full flex flex-col overflow-hidden">
            <div className="flex justify-between items-center mb-4 flex-shrink-0">
                <h2 className="text-2xl md:text-4xl landscape:text-2xl font-black italic text-cyan-400">{txt('SELECT_FIGHTER')}</h2>
                <div className="bg-slate-800 px-4 py-2 rounded-full flex items-center gap-2 border border-yellow-500/30">
                    <span className="text-yellow-400 text-lg">●</span>
                    <span className="font-mono font-bold text-lg">{persistentData.totalCoins}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 landscape:grid-cols-2 gap-4 overflow-y-auto pb-20 flex-grow">
                {CHARACTERS.map((char) => {
                    const isUnlocked = persistentData.unlockedCharacters.includes(char.id);
                    const isSelected = persistentData.selectedCharacterId === char.id;
                    const canAfford = persistentData.totalCoins >= char.unlockCost;

                    return (
                        <div
                            key={char.id}
                            onClick={() => {
                                if (isUnlocked) onSelectCharacter(char.id);
                                else if (canAfford) onSelectCharacter(char.id);
                            }}
                            className={`
                                relative rounded-xl p-4 border-2 transition-all cursor-pointer flex flex-col h-full
                                ${isSelected ? 'border-cyan-400 bg-cyan-900/30 shadow-[0_0_20px_rgba(34,211,238,0.3)]' : 'border-gray-700 bg-slate-800/50 hover:border-gray-500'}
                                ${!isUnlocked && !canAfford ? 'opacity-50 grayscale' : ''}
                            `}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <div className="w-16 h-16 rounded-lg shadow-inner border border-white/10 flex items-center justify-center" style={{ backgroundColor: char.color }}>
                                    {/* Simple icon based on shape */}
                                    {char.shape === 'SPHERE' && <div className="w-8 h-8 rounded-full bg-black/30"></div>}
                                    {char.shape === 'BOX' && <div className="w-8 h-8 bg-black/30"></div>}
                                    {char.shape === 'TETRA' && <div className="w-0 h-0 border-l-[16px] border-r-[16px] border-b-[32px] border-l-transparent border-r-transparent border-b-black/30"></div>}
                                </div>
                                {isSelected && <div className="bg-cyan-500 text-black text-[10px] font-bold px-2 py-1 rounded">SELECTED</div>}
                            </div>

                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white mb-1">{t(char.name)}</h3>
                                {/* LORE BUTTON */}
                                {isUnlocked && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setLoreCharacterId(char.id);
                                        }}
                                        className="text-xs bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded border border-gray-500 font-mono"
                                    >
                                        📖 {txt('READ_LORE')}
                                    </button>
                                )}
                            </div>

                            <p className="text-xs text-gray-400 mb-2 italic leading-relaxed flex-grow">{t(char.description)}</p>

                            {/* Skill Info Block */}
                            <div className="mt-2 text-xs bg-black/40 p-2 rounded border border-cyan-500/20">
                                <div className="font-bold text-cyan-300 uppercase mb-1 flex justify-between">
                                    <span>★ {t(char.skillName)}</span>
                                    <span>{char.skillCooldown}s CD</span>
                                </div>
                                <p className="text-gray-500">{t(char.skillDescription)}</p>
                            </div>

                            {!isUnlocked ? (
                                <button
                                    className={`w-full py-2 rounded font-bold text-sm mt-4 ${canAfford ? 'bg-yellow-500 text-black hover:bg-yellow-400' : 'bg-gray-600 text-gray-400'}`}
                                >
                                    {txt('UNLOCK')} {char.unlockCost} ●
                                </button>
                            ) : (
                                <div className="text-center text-xs text-green-400 font-mono mt-4 uppercase tracking-widest">
                                    {isSelected ? txt('READY') : txt('CLICK_TO_SELECT')}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>

             <div className="absolute bottom-4 left-0 right-0 px-4 flex justify-center">
                <button
                    onClick={onBackToMenu}
                    className="w-full max-w-md py-3 landscape:py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-colors shadow-lg"
                >
                    {txt('BACK_TO_MENU')}
                </button>
             </div>
        </div>
    </div>
  );
};

export default CharacterSelect;
