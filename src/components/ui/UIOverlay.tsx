import React, { useState } from 'react';
import { GameStatus, GameState, PowerUpType, PersistentData, Difficulty, Language, ControlSettings, GlitchType } from '../../types';
import SettingsModal from './SettingsModal';
import PauseMenu from './PauseMenu';
import LevelComplete from './LevelComplete';
import GlitchChoice from './GlitchChoice';
import Store from './Store';
import CharacterSelect from './CharacterSelect';
import Menu from './Menu';
import GameOver from './GameOver';
import Hud from './Hud';
import WikiMenu from './WikiMenu';

interface UIOverlayProps {
  gameState: GameState;
  persistentData: PersistentData;
  language: Language;
  setLanguage: (lang: Language) => void;
  onStart: () => void;
  onRestart: () => void;
  onOpenStore: () => void;
  onBackToMenu: () => void;
  onBuyUpgrade: (type: PowerUpType) => void;
  onSelectGlitch: (glitchId: string) => void;
  onNextLevel: () => void;
  onSelectDifficulty: (diff: Difficulty) => void;
  onOpenCharacterSelect: () => void;
  onSelectCharacter: (id: string) => void;
  onPause: () => void;
  onResume: () => void;
  onToggleMute: () => void;
  onSelectAudioTrack: (id: string) => void;
  onOpenWiki: (glitchId?: GlitchType) => void;
  onCloseWiki: () => void;
  wikiInitialId: GlitchType | null;
  onUpdateSettings?: (settings: ControlSettings) => void;
}

/**
 * Thin dispatcher: picks the screen for the current game status.
 * Each screen lives in its own file under ui/ and owns its local state.
 */
const UIOverlay: React.FC<UIOverlayProps> = (props) => {
  const {
    gameState,
    persistentData,
    language,
    setLanguage,
    onStart,
    onRestart,
    onOpenStore,
    onBackToMenu,
    onBuyUpgrade,
    onSelectGlitch,
    onNextLevel,
    onSelectDifficulty,
    onOpenCharacterSelect,
    onSelectCharacter,
    onPause,
    onResume,
    onToggleMute,
    onSelectAudioTrack,
    onOpenWiki,
    onCloseWiki,
    wikiInitialId,
    onUpdateSettings
  } = props;

  const [showSettings, setShowSettings] = useState(false);

  if (showSettings) {
    return (
      <SettingsModal
        language={language}
        setLanguage={setLanguage}
        persistentData={persistentData}
        onToggleMute={onToggleMute}
        onUpdateSettings={onUpdateSettings}
        onClose={() => setShowSettings(false)}
      />
    );
  }

  switch (gameState.status) {
    case GameStatus.PAUSED:
      return (
        <PauseMenu
          language={language}
          onResume={onResume}
          onOpenSettings={() => setShowSettings(true)}
          onBackToMenu={onBackToMenu}
        />
      );
    case GameStatus.LEVEL_COMPLETE:
      return <LevelComplete language={language} level={gameState.level} onNextLevel={onNextLevel} />;
    case GameStatus.LEVEL_UP_CHOICE:
      return <GlitchChoice language={language} onSelectGlitch={onSelectGlitch} />;
    case GameStatus.STORE:
      return (
        <Store
          language={language}
          persistentData={persistentData}
          onBuyUpgrade={onBuyUpgrade}
          onSelectAudioTrack={onSelectAudioTrack}
          onBackToMenu={onBackToMenu}
        />
      );
    case GameStatus.CHARACTER_SELECT:
      return (
        <CharacterSelect
          language={language}
          persistentData={persistentData}
          onSelectCharacter={onSelectCharacter}
          onBackToMenu={onBackToMenu}
        />
      );
    case GameStatus.WIKI:
      return <WikiMenu language={language} initialId={wikiInitialId} onClose={onCloseWiki} />;
    case GameStatus.IDLE:
      return (
        <Menu
          language={language}
          gameState={gameState}
          persistentData={persistentData}
          onStart={onStart}
          onOpenCharacterSelect={onOpenCharacterSelect}
          onOpenStore={onOpenStore}
          onSelectDifficulty={onSelectDifficulty}
          onOpenSettings={() => setShowSettings(true)}
          onOpenWiki={() => onOpenWiki()}
        />
      );
    case GameStatus.GAME_OVER:
      return (
        <GameOver
          language={language}
          gameState={gameState}
          persistentData={persistentData}
          onBackToMenu={onBackToMenu}
          onOpenStore={onOpenStore}
          onRestart={onRestart}
        />
      );
    default:
      return <Hud language={language} gameState={gameState} persistentData={persistentData} onPause={onPause} onOpenWiki={onOpenWiki} />;
  }
};

export default UIOverlay;
