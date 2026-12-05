import React, { useState } from 'react';
import { Language, PersistentData, PowerUpType } from '../../types';
import { COLORS, UPGRADE_CONFIG, MUSIC_TRACKS } from '../../config';
import { useTranslator } from '../../lib/i18n';

interface StoreProps {
  language: Language;
  persistentData: PersistentData;
  onBuyUpgrade: (type: PowerUpType) => void;
  onSelectAudioTrack: (id: string) => void;
  onBackToMenu: () => void;
}

const Store: React.FC<StoreProps> = ({ language, persistentData, onBuyUpgrade, onSelectAudioTrack, onBackToMenu }) => {
  const { t, txt } = useTranslator(language);
  const [storeTab, setStoreTab] = useState<'UPGRADES' | 'AUDIO'>('UPGRADES');

  const getUpgradeCost = (type: PowerUpType) => {
    const level = persistentData.upgrades[type] || 0;
    return Math.floor(UPGRADE_CONFIG.BASE_COST * Math.pow(UPGRADE_CONFIG.COST_MULTIPLIER, level));
  };

  return (
     <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-900/95 backdrop-blur-md text-white p-4">
       <div className="w-full max-w-md h-full flex flex-col">
         <div className="flex justify-between items-center mb-4 flex-shrink-0">
           <h2 className="text-3xl landscape:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 italic">
             STORE
           </h2>
           <div className="bg-slate-800 px-4 py-2 rounded-full flex items-center gap-2 border border-yellow-500/30">
             <span className="text-yellow-400 text-xl">●</span>
             <span className="font-mono font-bold text-xl">{persistentData.totalCoins}</span>
           </div>
         </div>

         {/* TABS */}
         <div className="flex gap-2 mb-6 landscape:mb-2">
             <button
               onClick={() => setStoreTab('UPGRADES')}
               className={`flex-1 py-2 font-bold rounded uppercase ${storeTab === 'UPGRADES' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-gray-400'}`}
             >
                 {txt('UPGRADES')}
             </button>
             <button
               onClick={() => setStoreTab('AUDIO')}
               className={`flex-1 py-2 font-bold rounded uppercase ${storeTab === 'AUDIO' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-gray-400'}`}
             >
                 {txt('AUDIO')}
             </button>
         </div>

         <div className="space-y-4 landscape:space-y-2 mb-8 landscape:mb-2 flex-grow overflow-y-auto">
           {storeTab === 'UPGRADES' && [PowerUpType.SHIELD, PowerUpType.MULTIPLIER, PowerUpType.SPEED].map((type) => {
             const level = persistentData.upgrades[type] || 0;
             const isMax = level >= UPGRADE_CONFIG.MAX_LEVEL;
             const cost = getUpgradeCost(type);
             const canAfford = persistentData.totalCoins >= cost;
             const name = t(UPGRADE_CONFIG.NAMES[type]);

             return (
               <div key={type} className="bg-white/5 p-4 landscape:p-2 rounded-xl border border-white/10 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 landscape:w-10 landscape:h-10 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: COLORS.POWERUPS[type] }}>
                     <span className="text-xs font-bold text-black">{level}</span>
                   </div>
                   <div>
                     <div className="font-bold text-lg landscape:text-sm">{name}</div>
                     <div className="text-xs text-gray-400">{txt('BASE_LEVEL')}: {level} / {UPGRADE_CONFIG.MAX_LEVEL}</div>
                   </div>
                 </div>

                 {isMax ? (
                   <span className="text-green-400 font-bold px-4">{txt('MAXED')}</span>
                 ) : (
                   <button
                     onClick={() => onBuyUpgrade(type)}
                     disabled={!canAfford}
                     className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-1 ${
                       canAfford ? 'bg-yellow-500 hover:bg-yellow-400 text-black' : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                     }`}
                   >
                     <span>{cost}</span>
                     <span className="text-[10px]">●</span>
                   </button>
                 )}
               </div>
             );
           })}

           {storeTab === 'AUDIO' && MUSIC_TRACKS.map((track) => {
               const isUnlocked = persistentData.unlockedTrackIds.includes(track.id);
               const isSelected = persistentData.selectedTrackId === track.id;
               const canAfford = persistentData.totalCoins >= track.cost;

               return (
                  <div key={track.id} className={`bg-white/5 p-4 landscape:p-2 rounded-xl border flex items-center justify-between ${isSelected ? 'border-cyan-400 bg-cyan-900/20' : 'border-white/10'}`}>
                      <div className="flex items-center gap-4">
                          <div className="w-12 h-12 landscape:w-10 landscape:h-10 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: track.color }}>
                              <span className="text-xl">🎵</span>
                          </div>
                          <div>
                              <div className="font-bold text-lg landscape:text-sm">{t(track.name)}</div>
                              <div className="text-xs text-gray-400 font-mono">{track.bpm} BPM</div>
                          </div>
                      </div>

                      {isUnlocked ? (
                           <button
                              onClick={() => onSelectAudioTrack(track.id)}
                              className={`px-4 py-2 rounded-lg font-bold text-sm ${isSelected ? 'bg-cyan-500 text-black' : 'bg-slate-600 text-white hover:bg-slate-500'}`}
                           >
                               {isSelected ? 'ACTIVE' : 'SELECT'}
                           </button>
                      ) : (
                          <button
                              onClick={() => onSelectAudioTrack(track.id)}
                              disabled={!canAfford}
                              className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-1 ${
                              canAfford ? 'bg-yellow-500 hover:bg-yellow-400 text-black' : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                              }`}
                          >
                              <span>{track.cost}</span>
                              <span className="text-[10px]">●</span>
                          </button>
                      )}
                  </div>
               )
           })}
         </div>

         <button
           onClick={onBackToMenu}
           className="w-full py-4 landscape:py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-colors mt-auto"
         >
           {txt('BACK_TO_MENU')}
         </button>
       </div>
     </div>
  );
};

export default Store;
