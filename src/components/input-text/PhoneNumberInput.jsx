import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  size as sizeMiddleware,
} from '@floating-ui/react';
import './InputText.css';
import './PhoneNumberInput.css';
import PhoneIcon from '../../icons/PhoneIcon.jsx';
import CompactSelectForInput from '../select/CompactSelectForInput.jsx';
import DropdownList from '../dropdown/DropdownList.jsx';
import DropdownOption from '../dropdown/DropdownOption.jsx';

/**
 * PhoneNumberInput — ↳phone-number (Input Text family)
 * Source: Design System Scalable V.2.1.0 · Page: ❖ Input Text
 * Figma set: 1971:2735 (21 variants = 7 states × 3 sizes; Open Number: 4235:7995 / 7994 / 7993)
 * Token namespace: input-text/phone-number/*
 *
 * Anatomy (Figma "Phone" frame, padding 0):
 *   [↳compact-select-for-input — flag + calling code + chevron]   ← CompactSelectForInput
 *   [Input frame — phone number text]                             ← native <input type="tel">
 *   Country dropdown (Open Number): ↳dropdown-list instance, ABSOLUTE, below the field stack.
 *
 * Country selector (DT-R1):
 *   Rendered when `countries` is a non-empty array and `showCountrySelect !== false`.
 *   Otherwise the component renders the previous icon-only treatment (unchanged DOM),
 *   so existing consumers that pass no `countries` are unaffected.
 *
 * Overlay (Figma: layoutPositioning=ABSOLUTE, out of flow):
 *   Reuses the DS overlay mechanism (@floating-ui/react + portal to document.body, as in
 *   Tooltip / InfoPopover), so Modal / Drawer / overflow containers cannot clip it.
 *   Anchor    : bottom-start of the field stack (FormField root when present, else this field),
 *               i.e. below the HintText. ANCHOR GAP = 6 (md) / 8 (sm) / 8 (xs) px.
 *               (Anchor gap ≠ the dropdown's internal gap, which DropdownList owns.)
 *   Size      : min-width 157 (authored); grows to the longest option within the viewport.
 *   Collision : flips above the field stack, shifts inside the viewport, shrinks only if
 *               neither side fits (search row stays visible).
 *   Layout    : the panel never contributes to field height (84 / 80 / 76 stays constant).
 *
 * Open visual is independent of focus / filled / error / disabled:
 *   `input-text--open` modifier (see PhoneNumberInput.css) mirrors the Focus look.
 *
 * Behavior: see DT-R1 report §5. Changing country never modifies the entered number.
 *
 * ⚠️ icon/disabled = #D1D1D1 (icon/dissabled — intentional DS typo)
 * ⚠️ The Figma right icon ("thunder,zap, flash" placeholder, `➡️ Right Icon`) is NOT implemented.
 *
 * Sizes:  md (40px) · sm (36px) · xs (32px)
 * States: default · hover (CSS) · focus (CSS) · open · filled · disabled · error
 *
 * @param {string}   [size='md']
 * @param {boolean}  [disabled=false]
 * @param {boolean}  [error=false]
 * @param {string}   [value]                    National number string (unchanged meaning).
 * @param {Function} [onChange]
 * @param {string}   [placeholder]              Default `(555) 000-0000` with selector, else `+1 (555) 000-0000`.
 * @param {string}   [id]
 * @param {string}   [name]
 * @param {string}   [className]
 * @param {{code:string,name:string,dialCode:string,flag?:ReactNode}[]} [countries]
 *        Consumer-supplied. The component ships no dataset. `dialCode` includes "+", e.g. "+65".
 * @param {string}   [countryCode]              Controlled selected country `code`.
 * @param {string}   [defaultCountryCode]       Uncontrolled initial `code` (default: first country).
 * @param {Function} [onCountryChange]          (country) => void
 * @param {boolean}  [isOpen]                   Controlled open state of the country dropdown.
 * @param {Function} [onOpenChange]             (open:boolean) => void
 * @param {boolean}  [showCountrySelect=true]   `false` forces the icon-only treatment.
 * @param {string}   [countryAriaLabel='Country calling code']  Accessible name of the trigger + list.
 * @param {string}   [noResultsText='No countries found']       Empty search result text.
 */

// Figma-confirmed anchor gap between HintText bottom and dropdown top (live audit, Addendum 1).
const ANCHOR_GAP = { md: 6, sm: 8, xs: 8 };
const TRIGGER_SIZE = { md: 'medium', sm: 'small', xs: 'x-small' };
const PANEL_MIN_WIDTH = 157;   // authored width = minimum preferred width
const PANEL_MAX_HEIGHT = 252;  // authored ↳dropdown-list size=fixed height
const PANEL_MIN_HEIGHT = 140;  // search row + at least one option stay usable when space is scarce
const VIEWPORT_PADDING = 8;

const normalize = (s) =>
  String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const digitsOf = (s) => String(s ?? '').replace(/\D/g, '');

/**
 * Match by country name (case/diacritic-insensitive, substring) or calling code ("+65", "65", "1 684").
 * Calling codes match as a PREFIX of the code's digits, so "+62" does not also list +262 and
 * "+1" lists the +1 / +1 xxx family but not +91 or +213 (a substring match is too noisy for a
 * full country list).
 */
function matchesQuery(country, query) {
  const q = normalize(query);
  if (!q) return true;
  if (normalize(country.name).includes(q)) return true;
  if (/^\+?[\d\s\-()]+$/.test(q)) {
    const qd = digitsOf(q);
    return qd.length > 0 && digitsOf(country.dialCode).startsWith(qd);
  }
  return false;
}

export default function PhoneNumberInput({
  size = 'md',
  disabled = false,
  error = false,
  value,
  onChange,
  placeholder,
  id,
  name,
  className = '',
  countries,
  countryCode,
  defaultCountryCode,
  onCountryChange,
  isOpen: isOpenProp,
  onOpenChange,
  showCountrySelect = true,
  countryAriaLabel = 'Country calling code',
  noResultsText = 'No countries found',
  ...rest
}) {
  const hasSelector = showCountrySelect !== false && Array.isArray(countries) && countries.length > 0;
  const isFilled = value !== undefined ? value.length > 0 : false;

  const uid = useId();
  const listboxId = `phone-number-input-listbox-${uid}`;
  const rootRef = useRef(null);
  const panelRef = useRef(null);

  // ── Selected country (controlled / uncontrolled) ───────────────────────────
  const [countryInternal, setCountryInternal] = useState(defaultCountryCode);
  const activeCode = countryCode !== undefined ? countryCode : countryInternal;
  const selected = useMemo(() => {
    if (!hasSelector) return undefined;
    return countries.find((c) => c.code === activeCode) ?? countries[0];
  }, [hasSelector, countries, activeCode]);

  // ── Open state — independent of focus / filled / error ─────────────────────
  const [openInternal, setOpenInternal] = useState(false);
  const openState = isOpenProp !== undefined ? isOpenProp : openInternal;
  const open = hasSelector && !disabled && openState;

  const setOpen = useCallback(
    (next) => {
      if (next && (disabled || !hasSelector)) return;
      if (isOpenProp === undefined) setOpenInternal(next);
      onOpenChange?.(next);
    },
    [disabled, hasSelector, isOpenProp, onOpenChange]
  );

  // Disabling (or removing the selector) while open closes the panel.
  useEffect(() => {
    if ((disabled || !hasSelector) && openState) setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled, hasSelector]);

  // ── Search ─────────────────────────────────────────────────────────────────
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const filtered = useMemo(
    () => (hasSelector ? countries.filter((c) => matchesQuery(c, query)) : []),
    [hasSelector, countries, query]
  );

  // A new search result set starts at the top (with long lists the previous scroll offset would
  // otherwise leave the first matches scrolled out of view).
  // (Skipped for the empty query so DropdownList's scroll-selected-into-view on open is kept.)
  useEffect(() => {
    if (!open || query === '') return;
    const list = panelRef.current?.querySelector('.dropdown-list__options');
    if (list) list.scrollTop = 0;
  }, [open, query]);

  // ── Floating overlay (DS mechanism: @floating-ui/react + portal) ───────────
  const { refs, floatingStyles, placement, isPositioned } = useFloating({
    open,
    placement: 'bottom-start',
    middleware: [
      offset(ANCHOR_GAP[size] ?? ANCHOR_GAP.md),
      flip({ fallbackPlacements: ['top-start'], padding: VIEWPORT_PADDING }),
      sizeMiddleware({
        padding: VIEWPORT_PADDING,
        apply({ availableWidth, availableHeight, elements }) {
          elements.floating.style.setProperty(
            '--_pni-max-w',
            `${Math.max(PANEL_MIN_WIDTH, Math.floor(availableWidth))}px`
          );
          elements.floating.style.setProperty(
            '--_pni-max-h',
            `${Math.min(PANEL_MAX_HEIGHT, Math.max(PANEL_MIN_HEIGHT, Math.floor(availableHeight)))}px`
          );
        },
      }),
      shift({ padding: VIEWPORT_PADDING }),
    ],
    whileElementsMounted: autoUpdate,
  });

  // Width is "authored 157px minimum, grows with the longest option". Lock the width measured
  // for the full list when the panel opens so filtering does not resize (jitter) the panel.
  const [lockedWidth, setLockedWidth] = useState(0);
  useLayoutEffect(() => {
    if (!open) {
      setLockedWidth(0);
      return;
    }
    if (panelRef.current && lockedWidth === 0 && query === '') {
      setLockedWidth(Math.ceil(panelRef.current.getBoundingClientRect().width));
    }
  }, [open, lockedWidth, query]);

  // Stable ref callback: an inline function would detach/re-attach the floating element on
  // every render and re-trigger floating-ui state updates.
  const setPanelRef = useCallback(
    (node) => {
      refs.setFloating(node);
      panelRef.current = node;
    },
    [refs]
  );

  // Anchor = field stack: the FormField root when composed (label + field + hint),
  // otherwise the field itself. Reading `.form-field` avoids any shared-CSS change.
  useLayoutEffect(() => {
    if (!open || !rootRef.current) return;
    refs.setReference(rootRef.current.closest('.form-field') ?? rootRef.current);
  }, [open, refs]);

  // ── Focus helpers ──────────────────────────────────────────────────────────
  const getTrigger = () => rootRef.current?.querySelector('.compact-select-for-input');
  const getPhoneField = () => rootRef.current?.querySelector('.input-text__field');
  const getOptions = () =>
    Array.from(panelRef.current?.querySelectorAll('[role="option"]:not([aria-disabled="true"])') ?? []);
  const getSearch = () => panelRef.current?.querySelector('input');

  // On open: move focus to the search field (scroll-selected-into-view is DropdownList's mount effect).
  // The panel is visibility:hidden until floating-ui has positioned it, and hidden elements
  // cannot take focus — so wait for `isPositioned`.
  useEffect(() => {
    if (open && isPositioned) getSearch()?.focus({ preventScroll: true });
  }, [open, isPositioned]);

  // aria-controls: CompactSelectForInput has no such prop (not modified) — wire after mount.
  useEffect(() => {
    const trigger = getTrigger();
    if (!trigger) return;
    if (open) trigger.setAttribute('aria-controls', listboxId);
    else trigger.removeAttribute('aria-controls');
    return () => trigger.removeAttribute('aria-controls');
  }, [open, listboxId]);

  // Outside pointer-down dismissal (no forced focus return — the user chose another target).
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      const t = e.target;
      if (panelRef.current?.contains(t) || rootRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, [open, setOpen]);

  // ── Selection ──────────────────────────────────────────────────────────────
  function handleSelect(country) {
    if (countryCode === undefined) setCountryInternal(country.code);
    onCountryChange?.(country);
    setOpen(false);
    getTrigger()?.focus();
  }

  // ── Keyboard ───────────────────────────────────────────────────────────────
  function handlePanelKeyDown(e) {
    const options = getOptions();
    const search = getSearch();
    const idx = options.indexOf(document.activeElement);

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        getTrigger()?.focus();
        break;
      case 'Tab':
        // Not a focus trap: close and continue to the phone field (Shift+Tab → trigger).
        e.preventDefault();
        setOpen(false);
        (e.shiftKey ? getTrigger() : getPhoneField())?.focus();
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (document.activeElement === search) options[0]?.focus();
        else if (idx >= 0) options[Math.min(idx + 1, options.length - 1)]?.focus(); // clamp
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (idx > 0) options[idx - 1]?.focus();
        else if (idx === 0) search?.focus();
        break;
      case 'Home':
        if (idx >= 0) { e.preventDefault(); options[0]?.focus(); }
        break;
      case 'End':
        if (idx >= 0) { e.preventDefault(); options[options.length - 1]?.focus(); }
        break;
      default:
    }
  }

  // Trigger-level keys: Escape closes; ArrowDown/Up opens (combobox pattern).
  function handleRootKeyDown(e) {
    if (!hasSelector) return;
    const onTrigger = e.target === getTrigger();
    if (e.key === 'Escape' && open) {
      e.stopPropagation();
      setOpen(false);
      getTrigger()?.focus();
    } else if (onTrigger && !open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      setOpen(true);
    }
  }

  // ── Root class ─────────────────────────────────────────────────────────────
  const rootClass = [
    'input-text',
    'input-text--phone-number',
    `input-text--${size}`,
    hasSelector ? 'phone-number-input' : '',
    open ? 'input-text--open' : '',
    isFilled && !disabled && !error ? 'input-text--filled' : '',
    disabled ? 'input-text--disabled' : '',
    error   ? 'input-text--error'    : '',
    className,
  ].filter(Boolean).join(' ');

  const resolvedPlaceholder = placeholder ?? (hasSelector ? '(555) 000-0000' : '+1 (555) 000-0000');

  const panel = open
    ? createPortal(
        <div
          ref={setPanelRef}
          className="phone-number-input__panel"
          data-placement={placement}
          style={{
            ...floatingStyles,
            visibility: isPositioned ? 'visible' : 'hidden',
            ...(lockedWidth ? { minWidth: `min(max(var(--_pni-panel-min-w), ${lockedWidth}px), var(--_pni-max-w, 100vw))` } : null),
          }}
          onKeyDown={handlePanelKeyDown}
        >
          <DropdownList
            id={listboxId}
            height="fixed"
            aria-label={countryAriaLabel}
            searchValue={query}
            onSearch={(e) => setQuery(e.target.value)}
          >
            {filtered.length > 0 ? (
              filtered.map((c) => (
                <DropdownOption
                  key={c.code}
                  id={`${listboxId}-${c.code}`}
                  type="country"
                  size="small"
                  label={`${c.name} (${c.dialCode})`}
                  leftIcon={c.flag}
                  showRightIcon={false}
                  showToggle={false}
                  selected={selected?.code === c.code}
                  onClick={() => handleSelect(c)}
                />
              ))
            ) : (
              <div className="phone-number-input__empty" aria-hidden="true">
                {noResultsText}
              </div>
            )}
          </DropdownList>
          <span className="phone-number-input__sr" role="status" aria-live="polite">
            {filtered.length === 0 ? noResultsText : ''}
          </span>
        </div>,
        document.body
      )
    : null;

  return (
    <div ref={rootRef} className={rootClass} onKeyDown={handleRootKeyDown}>
      {hasSelector ? (
        <CompactSelectForInput
          size={TRIGGER_SIZE[size] ?? 'medium'}
          value={selected.dialCode}
          leftIcon={selected.flag}
          disabled={disabled}
          isOpen={open}
          onClick={() => setOpen(!open)}
          // The flag is decorative (aria-hidden) and the visible text is only the dial code, so the
          // accessible name carries the selected country: "Country calling code: United States +1".
          aria-label={`${countryAriaLabel}: ${selected.name} ${selected.dialCode}`}
        />
      ) : (
        // Legacy icon-only treatment (showCountrySelect=false or no `countries`).
        <span className="input-text__icon-leading" aria-hidden="true">
          <PhoneIcon />
        </span>
      )}
      <input
        className="input-text__field"
        type="tel"
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={resolvedPlaceholder}
        disabled={disabled}
        aria-invalid={error || undefined}
        {...rest}
        onFocus={(e) => {
          if (open) setOpen(false); // focus moved to the number: dismiss the panel
          rest.onFocus?.(e);
        }}
      />
      {panel}
    </div>
  );
}
