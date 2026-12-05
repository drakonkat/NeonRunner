import { useMemo } from 'react';
import { Language, LocalizedText } from '../types';
import { UI_TEXT } from '../config';

export const translate = (language: Language, content: LocalizedText | undefined): string => {
  if (!content) return "???";
  return content[language === 'IT' ? 'it' : 'en'];
};

export const translateKey = (language: Language, key: keyof typeof UI_TEXT): string =>
  translate(language, UI_TEXT[key]);

/** Returns memoized t / txt helpers bound to the current language. */
export function useTranslator(language: Language) {
  return useMemo(() => ({
    t: (content: LocalizedText | undefined) => translate(language, content),
    txt: (key: keyof typeof UI_TEXT) => translateKey(language, key),
  }), [language]);
}
