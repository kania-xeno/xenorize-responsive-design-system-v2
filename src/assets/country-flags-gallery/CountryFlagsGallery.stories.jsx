import React, { useId, useMemo, useRef, useState } from 'react';
import FLAG_DISPLAY_NAMES from './flagDisplayNames.js';

// ─────────────────────────────────────────────────────────────────────────────
// Assets / Country Flags / Gallery   (AS-D2)
//
// Renders every real flag component in src/assets/flags/ — no emoji, screenshots,
// placeholders or duplicated artwork. The loader below is Storybook-only: it is
// not a production barrel and there is no country / calling-code dataset here.
//
// Source of artwork: Figma "Assets V.2.0.0 > Country Flags". Flag fills are
// asset-owned. Changing the preview background (Theme toolbar) never alters
// the flag SVGs; tiles are transparent so flags sit directly on the preview
// background.
// ─────────────────────────────────────────────────────────────────────────────

// Vite resolves this at build time. Every *.jsx in ../flags/ is bundled once.
const flagModules = import.meta.glob('../flags/*.jsx', { eager: true });

const collator = new Intl.Collator('en', { sensitivity: 'base', numeric: true });

const FLAGS = Object.entries(flagModules)
  .map(([path, mod]) => {
    const stem = path.split('/').pop().replace(/\.jsx$/, '');
    const name = FLAG_DISPLAY_NAMES[stem];
    return { stem, name: name ?? stem, hasName: Boolean(name), Flag: mod.default };
  })
  .sort((a, b) => collator.compare(a.name, b.name));

// Accent / case insensitive matching for the name search.
const fold = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const SIZES = [24, 32, 48, 64];

const css = {
  root: {
    width: '100%',
    alignSelf: 'stretch',
    boxSizing: 'border-box',
    padding: '8px 4px',
    fontFamily: 'var(--font-family-body, "Open Sans", sans-serif)',
    color: 'var(--color-text-default, #333333)',
  },
  toolbar: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: 16,
    marginBottom: 12,
  },
  field: { display: 'flex', flexDirection: 'column', gap: 4 },
  label: { fontSize: 12, fontWeight: 600, color: 'var(--color-text-sub-600, #5c5c5c)' },
  input: {
    height: 36,
    minWidth: 260,
    padding: '0 12px',
    borderRadius: 8,
    border: '1px solid var(--color-border-default, #d1d1d1)',
    background: 'transparent',
    color: 'inherit',
    font: 'inherit',
    fontSize: 14,
  },
  select: {
    height: 36,
    padding: '0 8px',
    borderRadius: 8,
    border: '1px solid var(--color-border-default, #d1d1d1)',
    background: 'transparent',
    color: 'inherit',
    font: 'inherit',
    fontSize: 14,
  },
  button: {
    height: 36,
    padding: '0 12px',
    borderRadius: 8,
    border: '1px solid var(--color-border-default, #d1d1d1)',
    background: 'transparent',
    color: 'inherit',
    font: 'inherit',
    fontSize: 14,
    cursor: 'pointer',
  },
  count: { fontSize: 13, margin: '0 0 16px', color: 'var(--color-text-sub-600, #5c5c5c)' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(132px, 1fr))',
    gap: 12,
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  tile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    padding: '12px 8px',
    border: '1px solid var(--color-border-default, #d1d1d1)',
    borderRadius: 12,
    textAlign: 'center',
  },
  flagBox: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 64 },
  name: { fontSize: 12, fontWeight: 600, lineHeight: 1.3, wordBreak: 'break-word' },
  file: {
    fontSize: 11,
    lineHeight: 1.2,
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    color: 'var(--color-text-sub-600, #5c5c5c)',
    wordBreak: 'break-all',
  },
  empty: {
    padding: '48px 16px',
    textAlign: 'center',
    border: '1px dashed var(--color-border-default, #d1d1d1)',
    borderRadius: 12,
  },
  warn: {
    margin: '0 0 12px',
    padding: '8px 12px',
    borderRadius: 8,
    fontSize: 13,
    border: '1px solid #dc2626',
  },
};

function CountryFlagsGallery() {
  const [query, setQuery] = useState('');
  const [size, setSize] = useState(48);
  const inputRef = useRef(null);
  const searchId = useId();
  const sizeId = useId();

  const trimmed = query.trim();
  const results = useMemo(() => {
    if (!trimmed) return FLAGS;
    const q = fold(trimmed);
    return FLAGS.filter((f) => fold(f.name).includes(q));
  }, [trimmed]);

  const unnamed = FLAGS.filter((f) => !f.hasName);

  const reset = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <div style={css.root} data-testid="country-flags-gallery">
      <div style={css.toolbar}>
        <div style={css.field}>
          <label htmlFor={searchId} style={css.label}>
            Search flags by name
          </label>
          <input
            id={searchId}
            ref={inputRef}
            type="search"
            value={query}
            placeholder="e.g. Indonesia"
            autoComplete="off"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setQuery('');
            }}
            style={css.input}
          />
        </div>
        <div style={css.field}>
          <label htmlFor={sizeId} style={css.label}>
            Flag size
          </label>
          <select
            id={sizeId}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            style={css.select}
          >
            {SIZES.map((s) => (
              <option key={s} value={s}>
                {s}px{s === 24 ? ' (natural)' : ''}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={reset}
          disabled={!query}
          data-testid="gallery-reset"
          style={{ ...css.button, opacity: query ? 1 : 0.5, cursor: query ? 'pointer' : 'default' }}
        >
          Reset search
        </button>
      </div>

      <p style={css.count} role="status" aria-live="polite" data-testid="gallery-count">
        Showing {results.length} of {FLAGS.length} flags
      </p>

      {unnamed.length > 0 && (
        <p style={css.warn} role="alert">
          {unnamed.length} flag file(s) have no verified display name in flagDisplayNames.js:{' '}
          {unnamed.map((f) => f.stem).join(', ')}
        </p>
      )}

      {results.length === 0 ? (
        <div style={css.empty} data-testid="gallery-empty">
          <p style={{ margin: '0 0 12px', fontSize: 14 }}>
            No flags match “{trimmed}”.
          </p>
          <button type="button" onClick={reset} style={css.button}>
            Clear search
          </button>
        </div>
      ) : (
        <ul style={css.grid} data-testid="gallery-grid">
          {results.map(({ stem, name, Flag }) => (
            <li key={stem} style={css.tile} data-flag={stem}>
              <div style={css.flagBox}>
                <Flag width={size} height={size} />
              </div>
              <span style={css.name}>{name}</span>
              <span style={css.file}>{stem}.jsx</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default {
  title: 'Assets/Country Flags/Gallery',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Every country / region flag component in `src/assets/flags/`, sorted A–Z by the verified Figma name. ' +
          'Flags are asset-owned artwork (24×24 circular SVG); import a single file directly, e.g. ' +
          '`import Indonesia from "../../assets/flags/Indonesia.jsx"`. Twelve Figma sources with unverified or ' +
          'duplicate names are held and intentionally absent.',
      },
    },
  },
};

export const Gallery = {
  name: 'Gallery',
  render: () => <CountryFlagsGallery />,
};
