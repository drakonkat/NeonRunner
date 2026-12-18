import React from 'react';
import { Language, PersistentData, ControlSettings } from '../../types';
import { useTranslator } from '../../lib/i18n';

interface SettingsModalProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  persistentData: PersistentData;
  onToggleMute: () => void;
  onUpdateSettings?: (settings: ControlSettings) => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  language, setLanguage, persistentData, onToggleMute, onUpdateSettings, onClose
}) => {
  const { txt } = useTranslator(language);
  const cSettings = persistentData.controlSettings;

  const handleSettingToggle = (key: keyof ControlSettings, value: any) => {
    if (onUpdateSettings) {
      onUpdateSettings({
        ...persistentData.controlSettings,
        [key]: value
      });
    }
  };

  return (
      <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/95 text-white p-6 animate-in fade-in duration-200 overflow-y-auto">
              <h2 className="text-4xl font-bold text-cyan-400 mb-8 italic landscape:mb-4 landscape:text-2xl">{txt('SETTINGS')}</h2>

              <div className="w-full max-w-sm space-y-6 landscape:space-y-3 bg-white/5 p-6 landscape:p-4 rounded-xl border border-white/10">

                  {/* LANGUAGE */}
                  <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-300">{txt('LANGUAGE')}</span>
                      <div className="flex gap-2">
                          <button
                              onClick={() => setLanguage('EN')}
                              className={`px-3 py-1 rounded font-bold text-sm ${language === 'EN' ? 'bg-cyan-500 text-black' : 'bg-slate-700'}`}
                          >EN</button>
                          <button
                              onClick={() => setLanguage('IT')}
                              className={`px-3 py-1 rounded font-bold text-sm ${language === 'IT' ? 'bg-cyan-500 text-black' : 'bg-slate-700'}`}
                          >IT</button>
                      </div>
                  </div>

                  <div className="w-full h-px bg-white/10"></div>

                  {/* AUDIO */}
                   <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-300">{txt('AUDIO')}</span>
                      <button
                          onClick={onToggleMute}
                          className={`w-16 py-1 rounded-full font-bold text-sm transition-all ${!persistentData.isMuted ? 'bg-green-500 text-black' : 'bg-red-500 text-white'}`}
                      >
                          {!persistentData.isMuted ? txt('ON') : txt('OFF')}
                      </button>
                  </div>

                  <div className="w-full h-px bg-white/10"></div>

                  {/* SWIPE TOGGLE */}
                  <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-300">{txt('CONTROLS_SWIPE')}</span>
                      <button
                          onClick={() => handleSettingToggle('enableSwipe', !cSettings.enableSwipe)}
                          className={`w-16 py-1 rounded-full font-bold text-sm transition-all ${cSettings.enableSwipe ? 'bg-green-500 text-black' : 'bg-red-500 text-white'}`}
                      >
                          {cSettings.enableSwipe ? txt('ON') : txt('OFF')}
                      </button>
                  </div>

                   {/* SHOW BUTTONS TOGGLE */}
                   <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-300">{txt('CONTROLS_BUTTONS')}</span>
                      <button
                          onClick={() => handleSettingToggle('showButtons', !cSettings.showButtons)}
                          className={`w-16 py-1 rounded-full font-bold text-sm transition-all ${cSettings.showButtons ? 'bg-green-500 text-black' : 'bg-red-500 text-white'}`}
                      >
                          {cSettings.showButtons ? txt('ON') : txt('OFF')}
                      </button>
                  </div>

                   {/* LAYOUT TOGGLE */}
                   <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-300">{txt('CONTROLS_LAYOUT')}</span>
                      <div className="flex gap-1 bg-slate-800 rounded p-1">
                          <button
                               onClick={() => handleSettingToggle('layout', 'STANDARD')}
                               className={`px-3 py-1 rounded text-[10px] font-bold ${cSettings.layout === 'STANDARD' ? 'bg-cyan-500 text-black' : 'text-gray-400 hover:bg-slate-700'}`}
                          >
                              {txt('LAYOUT_STD')}
                          </button>
                           <button
                               onClick={() => handleSettingToggle('layout', 'MIRRORED')}
                               className={`px-3 py-1 rounded text-[10px] font-bold ${cSettings.layout === 'MIRRORED' ? 'bg-cyan-500 text-black' : 'text-gray-400 hover:bg-slate-700'}`}
                          >
                              {txt('LAYOUT_REV')}
                          </button>
                      </div>
                  </div>

                  <div className="flex justify-between items-center gap-4">
                      <span className="font-bold text-gray-300">{txt('REDUCED_MOTION')}</span>
                      <button
                          onClick={() => handleSettingToggle('reducedMotion', !cSettings.reducedMotion)}
                          className={`w-16 py-1 rounded-full font-bold text-sm transition-all ${cSettings.reducedMotion ? 'bg-green-500 text-black' : 'bg-red-500 text-white'}`}
                      >
                          {cSettings.reducedMotion ? txt('ON') : txt('OFF')}
                      </button>
                  </div>

                  <div className="flex justify-between items-center gap-4">
                      <span className="font-bold text-gray-300">{txt('DISABLE_STROBE')}</span>
                      <button
                          onClick={() => handleSettingToggle('disableStrobe', !cSettings.disableStrobe)}
                          className={`w-16 py-1 rounded-full font-bold text-sm transition-all ${cSettings.disableStrobe ? 'bg-green-500 text-black' : 'bg-red-500 text-white'}`}
                      >
                          {cSettings.disableStrobe ? txt('ON') : txt('OFF')}
                      </button>
                  </div>
              </div>

              <button
                onClick={onClose}
                className="mt-8 landscape:mt-4 px-8 py-3 landscape:py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-colors"
              >
                {txt('BACK_TO_MENU')}
              </button>
          </div>
  );
};

export default SettingsModal;
