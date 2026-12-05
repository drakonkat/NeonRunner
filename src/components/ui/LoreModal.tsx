import React from 'react';
import { Language, PersistentData } from '../../types';
import { CHARACTERS, CHARACTER_STORIES } from '../../config';
import { useTranslator } from '../../lib/i18n';

interface LoreModalProps {
  language: Language;
  loreCharacterId: string | null;
  persistentData: PersistentData;
  onClose: () => void;
}

const LoreModal: React.FC<LoreModalProps> = ({ language, loreCharacterId, persistentData, onClose }) => {
  const { t, txt } = useTranslator(language);
  if (!loreCharacterId) return null;
  const char = CHARACTERS.find(c => c.id === loreCharacterId);
  const storyData = CHARACTER_STORIES[loreCharacterId];
  if (!char || !storyData) return null;

  const characterProgress = persistentData.characterStageRecords[loreCharacterId] || 1;

  return (
      <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/95 p-4 animate-in zoom-in duration-200">
          <div className="bg-slate-900 border-2 border-cyan-500/50 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(34,211,238,0.1)] relative flex flex-col">
              <div className="sticky top-0 bg-slate-900/95 p-4 border-b border-cyan-900 flex justify-between items-center z-10">
                  <h2 className="text-xl font-mono text-cyan-400 font-bold uppercase">{t(storyData.title)}</h2>
                  <button
                    onClick={onClose}
                    className="text-red-400 font-bold hover:text-red-300"
                  >
                      [X] {txt('CLOSE')}
                  </button>
              </div>

              <div className="p-6 space-y-6">
                  {storyData.chapters.map((chapter, idx) => {
                      const isUnlocked = characterProgress >= (idx + 1);
                      const stageReq = idx + 1;
                      return (
                          <div key={idx} className={`border-l-2 pl-4 py-2 ${isUnlocked ? 'border-cyan-500' : 'border-gray-700'}`}>
                              <div className="text-xs font-bold mb-1 font-mono uppercase tracking-wider" style={{ color: isUnlocked ? char.color : '#555' }}>
                                  Stage {stageReq} {isUnlocked ? ' // DECRYPTED' : ' // ENCRYPTED'}
                              </div>
                              {isUnlocked ? (
                                  <p className="text-gray-200 font-mono leading-relaxed text-sm md:text-base">{t(chapter)}</p>
                              ) : (
                                  <p className="text-gray-600 font-mono text-xs bg-black/30 p-2 rounded">
                                     ⚠ {txt('LOCKED_CHAPTER').replace('{0}', stageReq.toString())} ⚠
                                     <br/>
                                     ██████ ████ █████████ ███ ████
                                  </p>
                              )}
                          </div>
                      )
                  })}
              </div>

              <div className="p-4 border-t border-cyan-900 bg-black/20 text-center">
                  <p className="text-xs text-gray-500 font-mono uppercase">
                      {t(char.name)} Record: Stage {characterProgress}
                  </p>
              </div>
          </div>
      </div>
  );
};

export default LoreModal;
