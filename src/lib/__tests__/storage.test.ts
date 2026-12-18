import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultPersistentData, loadPersistentData, savePersistentData } from '../storage';

const values = new Map<string, string>();

beforeEach(() => {
  values.clear();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('persistent storage', () => {
  it('creates the default save data', () => {
    const data = defaultPersistentData();

    expect(data.totalCoins).toBe(1000);
    expect(data.selectedCharacterId).toBe('DEFAULT');
    expect(data.controlSettings.layout).toBe('STANDARD');
  });

  it('round-trips saved progress', () => {
    const data = { ...defaultPersistentData(), highScore: 1234, totalCoins: 77 };
    savePersistentData(data);

    expect(loadPersistentData()).toEqual(data);
  });

  it('merges older saves with default fields', () => {
    values.set('neonRunnerSave', JSON.stringify({ highScore: 42 }));

    const loaded = loadPersistentData();

    expect(loaded.highScore).toBe(42);
    expect(loaded.totalCoins).toBe(1000);
    expect(loaded.controlSettings).toEqual(defaultPersistentData().controlSettings);
    expect(loaded.controlSettings.reducedMotion).toBe(false);
    expect(loaded.controlSettings.disableStrobe).toBe(false);
  });
});
