import { PersistentData, PowerUpType } from '../types';

const SAVE_KEY = 'neonRunnerSave';

export function defaultPersistentData(): PersistentData {
  return {
    totalCoins: 1000, // Start with 1000 coins
    highScore: 0,
    maxStageReached: 1,
    characterStageRecords: { 'DEFAULT': 1 }, // Default char starts at 1
    upgrades: {
      [PowerUpType.SHIELD]: 0,
      [PowerUpType.MULTIPLIER]: 0,
      [PowerUpType.SPEED]: 0
    },
    selectedCharacterId: 'DEFAULT',
    unlockedCharacters: ['DEFAULT'],
    isMuted: false,
    selectedTrackId: 'THE_GRID',
    unlockedTrackIds: ['THE_GRID'],
    controlSettings: {
      enableSwipe: true,
      showButtons: true,
      layout: 'STANDARD',
      reducedMotion: false,
      disableStrobe: false
    }
  };
}

export function loadPersistentData(): PersistentData {
  const defaultData = defaultPersistentData();
  const saved = localStorage.getItem(SAVE_KEY);
  if (!saved) return defaultData;

  try {
    const parsed = JSON.parse(saved);
    // Merge saved data with default structure to ensure new fields exist
    return {
      ...defaultData,
      ...parsed,
      unlockedCharacters: parsed.unlockedCharacters || ['DEFAULT'],
      selectedCharacterId: parsed.selectedCharacterId || 'DEFAULT',
      totalCoins: parsed.totalCoins !== undefined ? parsed.totalCoins : 1000,
      maxStageReached: parsed.maxStageReached || 1,
      characterStageRecords: parsed.characterStageRecords || { 'DEFAULT': parsed.maxStageReached || 1 },
      // Audio Migration
      isMuted: parsed.isMuted !== undefined ? parsed.isMuted : false,
      selectedTrackId: parsed.selectedTrackId || 'THE_GRID',
      unlockedTrackIds: parsed.unlockedTrackIds || ['THE_GRID'],
      controlSettings: {
        ...defaultData.controlSettings,
        ...parsed.controlSettings
      }
    };
  } catch (e) {
    console.error("Failed to load save", e);
    return defaultData;
  }
}

export function savePersistentData(data: PersistentData): void {
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}
