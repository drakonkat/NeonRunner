import React, { useEffect, useState } from 'react';
import { GlitchType, Language } from '../../types';
import { GLITCH_MODS, WIKI_DETAILS } from '../../config';
import { useTranslator } from '../../lib/i18n';

interface WikiMenuProps {
  language: Language;
  initialId?: GlitchType | null;
  onClose: () => void;
}

const WikiMenu: React.FC<WikiMenuProps> = ({ language, initialId, onClose }) => {
  const { t, txt } = useTranslator(language);
  const [selectedId, setSelectedId] = useState<GlitchType>(initialId ?? GLITCH_MODS[0].id);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (initialId) setSelectedId(initialId);
  }, [initialId]);

  const selected = GLITCH_MODS.find(mod => mod.id === selectedId) ?? GLITCH_MODS[0];
  const details = WIKI_DETAILS[selected.id];
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = GLITCH_MODS.filter(mod =>
    !normalizedQuery || `${t(mod.title)} ${t(mod.description)}`.toLowerCase().includes(normalizedQuery)
  );

  return (
    <div className="absolute inset-0 z-50 overflow-y-auto bg-black/95 p-4 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4">
        <header className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black italic text-cyan-400 md:text-4xl">{txt('WIKI_TITLE')}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/30 px-4 py-2 font-bold hover:bg-white/10"
          >
            {txt('CLOSE')}
          </button>
        </header>

        <input
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder={txt('WIKI_SEARCH')}
          aria-label={txt('WIKI_SEARCH')}
          className="w-full rounded-lg border border-green-700 bg-black p-3 font-mono text-green-300 outline-none focus:border-green-400"
        />

        <div className="grid gap-4 md:grid-cols-[minmax(180px,1fr)_2fr]">
          <div className="flex flex-wrap content-start gap-2 md:flex-col md:flex-nowrap">
            {filtered.map(mod => (
              <button
                type="button"
                key={mod.id}
                onClick={() => setSelectedId(mod.id)}
                aria-pressed={selected.id === mod.id}
                className={`rounded border px-3 py-2 text-left text-sm ${
                  selected.id === mod.id
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                    : 'border-white/15 bg-white/5 text-gray-300 hover:border-white/40'
                }`}
              >
                <span className="mr-2">{mod.icon}</span>
                {t(mod.title)}
              </button>
            ))}
            {filtered.length === 0 && <p className="text-sm text-gray-500">{txt('WIKI_NO_RESULTS')}</p>}
          </div>

          <article className="rounded-xl border border-white/15 bg-white/5 p-5">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-black text-pink-400">{selected.icon} {t(selected.title)}</h3>
                <p className="mt-1 text-sm text-gray-400">{t(selected.description)}</p>
              </div>
              <span className="rounded bg-black/50 px-2 py-1 text-xs text-gray-300">{selected.rarity}</span>
            </div>

            <section className="mb-4">
              <h4 className="mb-1 font-mono text-xs uppercase tracking-widest text-cyan-400">{txt('WIKI_TECHNICAL')}</h4>
              <p className="text-gray-200">{t(details.technical)}</p>
            </section>
            <section className="mb-4">
              <h4 className="mb-1 font-mono text-xs uppercase tracking-widest text-cyan-400">{txt('WIKI_GAMEPLAY')}</h4>
              <p className="text-gray-200">{t(details.gameplay)}</p>
            </section>
            <section className="mb-4">
              <h4 className="mb-1 font-mono text-xs uppercase tracking-widest text-cyan-400">{txt('WIKI_COUNTER')}</h4>
              <p className="text-gray-200">{t(details.counter)}</p>
            </section>
            {details.accessibility && (
              <section>
                <h4 className="mb-1 font-mono text-xs uppercase tracking-widest text-yellow-400">{txt('WIKI_ACCESSIBILITY')}</h4>
                <p className="text-yellow-100">{t(details.accessibility)}</p>
              </section>
            )}
          </article>
        </div>
      </div>
    </div>
  );
};

export default WikiMenu;
