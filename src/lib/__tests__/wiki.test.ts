import { describe, expect, it } from 'vitest';
import { GLITCH_MODS, WIKI_DETAILS } from '../../config';

describe('effect wiki', () => {
  it('covers every configured glitch', () => {
    expect(Object.keys(WIKI_DETAILS).sort()).toEqual(GLITCH_MODS.map(mod => mod.id).sort());
  });

  it('provides localized technical and gameplay notes', () => {
    for (const mod of GLITCH_MODS) {
      const detail = WIKI_DETAILS[mod.id];

      expect(detail.technical.en).toBeTruthy();
      expect(detail.technical.it).toBeTruthy();
      expect(detail.gameplay.en).toBeTruthy();
      expect(detail.gameplay.it).toBeTruthy();
      expect(detail.counter.en).toBeTruthy();
      expect(detail.counter.it).toBeTruthy();
    }
  });
});
