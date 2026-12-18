import { describe, expect, it } from 'vitest';
import { translate } from '../i18n';

describe('translate', () => {
  it('selects the requested language', () => {
    expect(translate('IT', { en: 'Hello', it: 'Ciao' })).toBe('Ciao');
    expect(translate('EN', { en: 'Hello', it: 'Ciao' })).toBe('Hello');
  });

  it('returns a visible fallback for missing content', () => {
    expect(translate('EN', undefined)).toBe('???');
  });
});
