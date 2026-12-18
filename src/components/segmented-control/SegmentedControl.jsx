import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import LabelKey from '../key-component/LabelKey.jsx';
import './SegmentedControl.css';

// ─────────────────────────────────────────────────────────────────────────────
// SegmentedControl — tabs pattern (↳segmented-control + ↳segmented-control-items)
// Figma: Design System Scalable V.2.1.0 (0aVnOgjVWH1YL8JCnjXTBi) · page ❖ Segmented Control (2210:17085)
//
// A dedicated tabs component: it switches between associated content panels and is NOT a filter.
// Exactly one tab is selected and exactly one panel is visible. Button Group is a behaviour
// reference only and is unchanged.
//
// Ownership
//   Component : tablist, selection value (controlled / uncontrolled), ids, ARIA, keyboard,
//               panel visibility.
//   Consumer  : panel content (`tabs[].panel`), panel-internal state, the controlled value.
//   Inactive panels stay mounted and are hidden with the `hidden` attribute; the component never
//   unmounts or re-creates consumer content. Pass `panel` conditionally in controlled mode if
//   you need lazy content.
//
// Specification: segmented-control-spec.md (A2.4 DT handoff; A2.3 §11 approved decisions).
// ─────────────────────────────────────────────────────────────────────────────

// Bundlers replace `process.env.NODE_ENV` textually; do not guard it with `typeof process`.
const IS_DEV = (() => {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return false;
  }
})();

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),' +
  'textarea:not([disabled]),[tabindex]:not([tabindex="-1"]),[contenteditable="true"],summary,audio[controls],video[controls]';

const TYPES = ['default', 'left-icon', 'only-icon'];

const isDisabledTab = (tab) => tab?.disabled === true;

/**
 * @typedef {Object} SegmentedControlTab
 * @property {string|number} value        Unique tab id (also the value reported by onChange).
 * @property {string}        [label]      Visible text (required for type 'default' and 'left-icon').
 * @property {React.ReactNode} [icon]     Icon element (20×20 slot). Required for 'left-icon' / 'only-icon'. Hidden from AT.
 * @property {string}        [ariaLabel]  Accessible name. REQUIRED for type 'only-icon'.
 * @property {boolean}       [disabled]   Cannot be activated; skipped by keyboard navigation.
 * @property {React.ReactNode} [panel]    Consumer-supplied panel content.
 */

/**
 * @param {Object} props
 * @param {SegmentedControlTab[]} props.tabs      2 or 3 tabs.
 * @param {'default'|'left-icon'|'only-icon'} [props.type='default']  Applies to every tab (Figma Type axis).
 * @param {string|number} [props.value]           Controlled selected value.
 * @param {(value: string|number) => void} [props.onChange]  Called only when the selection changes.
 * @param {string|number} [props.defaultValue]    Uncontrolled initial value (default: first enabled tab).
 * @param {string}  [props.label]                 Visible tablist label (↳label-key). Names the tablist.
 * @param {string}  [props['aria-label']]         REQUIRED tablist name when `label` is not shown.
 * @param {string}  [props.id]                    Id prefix (default: generated).
 * @param {string}  [props.className]
 * @param {string}  [props.panelClassName]        Class added to every panel wrapper.
 */
export default function SegmentedControl({
  tabs = [],
  type = 'default',
  value,
  onChange,
  defaultValue,
  label,
  'aria-label': ariaLabel,
  id,
  className = '',
  panelClassName = '',
}) {
  const uid = useId();
  const baseId = id || `segmented-control-${uid.replace(/:/g, '')}`;
  const labelId = `${baseId}-label`;
  const tabId = (i) => `${baseId}-tab-${i}`;
  const panelId = (i) => `${baseId}-panel-${i}`;

  const tabType = TYPES.includes(type) ? type : 'default';
  const isControlled = value !== undefined;

  // ── Selection ──────────────────────────────────────────────────────────────
  const [internalValue, setInternalValue] = useState(() => {
    if (defaultValue !== undefined) return defaultValue;
    const firstEnabled = tabs.find((t) => !isDisabledTab(t));
    return (firstEnabled ?? tabs[0])?.value;
  });
  const selectedValue = isControlled ? value : internalValue;
  const selectedIndex = tabs.findIndex((t) => t.value === selectedValue);

  // ── Roving tab stop ────────────────────────────────────────────────────────
  // `focusedValue` follows keyboard / pointer focus inside the tablist and resets to null when
  // focus leaves, so re-entry lands on the selected tab (or the first enabled tab, below).
  const [focusedValue, setFocusedValue] = useState(null);
  const firstEnabledIndex = tabs.findIndex((t) => !isDisabledTab(t));
  let stopIndex = tabs.findIndex((t) => t.value === focusedValue && !isDisabledTab(t));
  if (stopIndex === -1 && selectedIndex !== -1 && !isDisabledTab(tabs[selectedIndex])) stopIndex = selectedIndex;
  // Selected tab disabled (or none selected): propose the FIRST ENABLED tab as the entry point.
  // It is only a focus target — focusing it never activates it. No enabled tab → no tab stop.
  if (stopIndex === -1) stopIndex = firstEnabledIndex;

  const tabRefs = useRef([]);
  const panelRefs = useRef([]);
  const [panelNeedsStop, setPanelNeedsStop] = useState(false);

  // A visible panel without focusable content becomes a tab stop itself (tabindex="0").
  useLayoutEffect(() => {
    const el = panelRefs.current[selectedIndex];
    const needs = !!el && !el.querySelector(FOCUSABLE);
    setPanelNeedsStop((prev) => (prev === needs ? prev : needs));
  });

  // ── Activation (shared by pointer, Enter and Space) ────────────────────────
  const activate = useCallback(
    (tab) => {
      if (!tab || isDisabledTab(tab)) return;
      if (tab.value === selectedValue) return; // no deselect, no duplicate onChange
      if (!isControlled) setInternalValue(tab.value);
      onChange?.(tab.value);
    },
    [isControlled, onChange, selectedValue]
  );

  // ── Keyboard: arrows / Home / End move FOCUS only ──────────────────────────
  const focusTab = (index) => {
    const tab = tabs[index];
    if (!tab || isDisabledTab(tab)) return;
    setFocusedValue(tab.value);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e) => {
    const enabled = tabs.map((t, i) => (isDisabledTab(t) ? -1 : i)).filter((i) => i !== -1);
    if (enabled.length === 0) return;
    const current = tabRefs.current.findIndex((el) => el === e.target);
    const pos = enabled.indexOf(current);
    let next;
    switch (e.key) {
      case 'ArrowRight':
        next = enabled[(pos + 1) % enabled.length];
        break;
      case 'ArrowLeft':
        next = enabled[(pos - 1 + enabled.length) % enabled.length];
        break;
      case 'Home':
        next = enabled[0];
        break;
      case 'End':
        next = enabled[enabled.length - 1];
        break;
      default:
        return; // Enter / Space → native button click → activate(); Up / Down unused
    }
    if (pos === -1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      next = enabled[0];
    }
    e.preventDefault();
    focusTab(next);
  };

  const onListBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocusedValue(null);
  };

  // ── Development warnings (stripped in production) ──────────────────────────
  const warned = useRef(new Set());
  const warnOnce = (key, fn, message) => {
    if (warned.current.has(key)) return;
    warned.current.add(key);
    fn(`[SegmentedControl] ${message}`);
  };
  const reportedSelectedDisabled = useRef(false);

  useEffect(() => {
    if (!IS_DEV) return;
    if (!label && !ariaLabel) {
      warnOnce('no-name', console.error, 'The tablist needs a visible `label` or an `aria-label`.');
    }
    if (tabs.length < 2 || tabs.length > 3) {
      warnOnce(`count-${tabs.length}`, console.warn, `Expected 2 or 3 tabs, received ${tabs.length}.`);
    }
    const seen = new Set();
    tabs.forEach((t) => {
      if (seen.has(t.value)) warnOnce(`dup-${String(t.value)}`, console.error, `Duplicate tab value "${String(t.value)}".`);
      seen.add(t.value);
      if (tabType === 'only-icon' && !t.ariaLabel) {
        warnOnce(
          `name-${String(t.value)}`,
          console.error,
          `Icon-only tab "${String(t.value)}" has no accessible name. Pass \`ariaLabel\` (it is never derived from the icon or value).`
        );
      }
      if (tabType !== 'only-icon' && !t.label) {
        warnOnce(`label-${String(t.value)}`, console.error, `Tab "${String(t.value)}" has no visible \`label\`.`);
      }
      if (tabType !== 'default' && !t.icon) {
        warnOnce(`icon-${String(t.value)}`, console.error, `Tab "${String(t.value)}" needs an \`icon\` for type "${tabType}".`);
      }
    });
    if (!isControlled && defaultValue === undefined) {
      warnOnce('no-default', console.warn, 'No `defaultValue` given: the first enabled tab was selected.');
    }
    if (!isControlled && defaultValue !== undefined) {
      const dv = tabs.find((t) => t.value === defaultValue);
      if (dv && isDisabledTab(dv)) warnOnce('default-disabled', console.warn, 'The initial tab is disabled; it is selected anyway.');
      if (!dv) warnOnce('default-unknown', console.warn, `\`defaultValue\` "${String(defaultValue)}" matches no tab.`);
    }
    if (isControlled && selectedIndex === -1) {
      warnOnce(`value-${String(value)}`, console.warn, `Controlled \`value\` "${String(value)}" matches no tab; no tab is selected.`);
    }
    if (firstEnabledIndex === -1 && tabs.length) {
      warnOnce('no-enabled', console.warn, 'No enabled tabs: the tablist has no tab stop.');
    }
  });

  useEffect(() => {
    if (!IS_DEV) return;
    const selDisabled = selectedIndex !== -1 && isDisabledTab(tabs[selectedIndex]);
    if (selDisabled && !reportedSelectedDisabled.current) {
      console.warn(
        `[SegmentedControl] The selected tab "${String(selectedValue)}" is disabled. Its panel stays open and ` +
          'the Active appearance is kept; the selection changes only when you set another value.'
      );
    }
    reportedSelectedDisabled.current = selDisabled;
  });

  // ── Render ─────────────────────────────────────────────────────────────────
  const rootClass = ['segmented-control', className].filter(Boolean).join(' ');

  return (
    <div className={rootClass}>
      <div className="segmented-control__header">
        {label ? (
          <div id={labelId} className="segmented-control__label">
            <LabelKey label={label} />
          </div>
        ) : null}
        <div
          className="segmented-control__list"
          role="tablist"
          aria-orientation="horizontal"
          aria-labelledby={label ? labelId : undefined}
          aria-label={label ? undefined : ariaLabel}
          onKeyDown={onKeyDown}
          onBlur={onListBlur}
        >
          {tabs.map((tab, i) => {
            const selected = i === selectedIndex;
            const disabled = isDisabledTab(tab);
            const iconOnly = tabType === 'only-icon';
            const showIcon = tabType !== 'default' && tab.icon;
            const showText = !iconOnly;
            return (
              <button
                key={String(tab.value)}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={tabId(i)}
                type="button"
                role="tab"
                className="segmented-control__tab"
                aria-selected={selected ? 'true' : 'false'}
                aria-controls={panelId(i)}
                aria-disabled={disabled ? 'true' : undefined}
                aria-label={iconOnly ? tab.ariaLabel || undefined : undefined}
                tabIndex={i === stopIndex ? 0 : -1}
                data-type={tabType}
                data-value={String(tab.value)}
                onClick={() => activate(tab)}
                onFocus={() => {
                  if (!disabled) setFocusedValue(tab.value);
                }}
                // A disabled tab never takes pointer focus either.
                onMouseDown={disabled ? (e) => e.preventDefault() : undefined}
              >
                {showIcon ? (
                  <span className="segmented-control__icon" aria-hidden="true">
                    {tab.icon}
                  </span>
                ) : null}
                {showText ? <span className="segmented-control__text">{tab.label}</span> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="segmented-control__panels">
        {tabs.map((tab, i) => {
          const visible = i === selectedIndex;
          return (
            <div
              key={String(tab.value)}
              ref={(el) => {
                panelRefs.current[i] = el;
              }}
              id={panelId(i)}
              role="tabpanel"
              aria-labelledby={tabId(i)}
              hidden={!visible}
              tabIndex={visible && panelNeedsStop ? 0 : undefined}
              className={['segmented-control__panel', panelClassName].filter(Boolean).join(' ')}
            >
              {tab.panel}
            </div>
          );
        })}
      </div>
    </div>
  );
}
