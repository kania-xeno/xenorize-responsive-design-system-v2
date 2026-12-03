import { useId } from 'react';
import './RadioCard.css';

/**
 * RadioCard — full-surface selectable radio card (↳radio-card)
 *
 * Figma source: Design System Scalable — All Platform V.2.1.0
 *   Page:           ❖ Radio
 *   Component set:  ↳radio-card  (node 2164:13613)
 *   Total variants: 48 (6 Types × 4 States × 2 Selected)
 *   Variant axes:   📌 State (Default/Hover/Focused/Disabled), 🔘 Selected (Off/On)
 *                   Type (Basic/Badge/Company/Card/CardProvider/Icon)
 *
 * Figma geometry:
 *   Root:       360px HORIZONTAL, padding=16, gap=14, cornerRadius=12
 *   Left slot:  Type-dependent (40–44px icons/logos/badges, 6 Types)
 *   Content:    VERTICAL frame — Title FRAME (HORIZONTAL) + optional Description TEXT
 *   Right slot: ↳radio INSTANCE (20×20, right-anchored)
 *
 * Token bindings (L3 — emitted in tokens.css):
 *   bg Default           → --radio-card-bg-default
 *   bg Hover             → --radio-card-bg-hover
 *   bg Selected/On       → --radio-card-bg-selected
 *   bg Selected Hover    → --radio-card-bg-selected-hover
 *   border Default       → --radio-card-border-default
 *   border Selected (#16)→ BLOCKED — --radio-card-border-active not in CSS
 *                          Parity gap: Figma brand/primary/light (stpatrick/500) ≠ repo L2 (stpatrick/400)
 *                          Selected states use --radio-card-border-default as stand-in.
 *                          Carry open: I-32, DT-D2-A visual sign-off required.
 *   text Label           → --radio-card-text-label
 *   text Sublabel        → --radio-card-text-sublabel
 *   text Description     → --radio-card-text-description
 *   shadow Default       → --shadow-regular-xsmall (I-29: external effect style)
 *   focus ring           → --shadow-focus-ring-primary (components/buttons/important-focus)
 *   bg Disabled          → --radio-card-bg-default (NF-01: no dedicated disabled bg token;
 *                          Figma Disabled variants bind to radio-card/bg/default)
 *
 * Approved design decisions:
 *   OD-01: Text wraps — no truncation, no indicator shrink (A2.3 2026-11-26)
 *   OD-02: Width fills container — 100% width with box-sizing:border-box (A2.3 2026-11-26)
 *   OD-07: No link elements inside card in v1 (A2.3 2026-11-26)
 *
 * Open findings (carry to DT-D2-A — do NOT resolve here):
 *   #16: radio-card/border/active skipped — selected border state PARTIAL
 *   I-23: Hover border absent in Figma — no hover border in this implementation
 *   I-29: shadow-regular-xsmall is an external effect style (DS external dependency)
 *   NF-01: radio-card/bg/disabled not in CSS — Disabled uses bg-default
 *
 * @param {string}          [id]          Sets id on inner <input>; auto-generated if omitted.
 * @param {string}          [name]        Radio group name attribute.
 * @param {string}          [value]       Input value.
 * @param {boolean}         [checked]     Controlled checked state.
 * @param {boolean}         [defaultChecked] Uncontrolled checked state.
 * @param {boolean}         [disabled=false]
 * @param {function}        [onChange]    onChange handler.
 * @param {string}          label         Required — primary label text.
 * @param {string}          [sublabel]    Optional sublabel in title row.
 * @param {string}          [description] Optional description below title row.
 * @param {React.ReactNode} [leftSlot]    Optional left-side icon/logo/badge slot.
 *                                        Consumer provides type-appropriate content.
 *                                        OD-07: must not contain interactive elements.
 * @param {React.ReactNode} [badge]       Optional badge in title row (after sublabel).
 * @param {string}          [className]
 */
export function RadioCard({
  id: idProp,
  name,
  value,
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  label,
  sublabel,
  description,
  leftSlot,
  badge,
  className = '',
}) {
  const uid = useId();
  const inputId = idProp ?? `radio-card-${uid}`;

  // DT-D2-A Defect A fix: visual state driven by CSS :has(.radio-card__input:checked)
  // — not by a class derived from props at render time. This correctly reflects native
  // checked state for uncontrolled usage, sibling arrow-key deselection, and form reset.
  // Only --disabled class is applied from props (disabled is not runtime-navigable state).

  return (
    <div
      className={[
        'radio-card',
        disabled ? 'radio-card--disabled' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Hidden native radio input — provides browser keyboard navigation,
          Tab stop (via roving tabIndex in RadioGroup), and form semantics.
          aria-label provides accessible name since input is hidden.
          focus-visible state triggers card-level focus ring via :focus-within. */}
      <input
        type="radio"
        id={inputId}
        name={name}
        value={value}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onChange={onChange}
        aria-label={label}
        className="radio-card__input"
      />

      {/* Left slot — type-dependent content (icon, logo, badge, card artwork).
          OD-07: must not contain interactive elements in v1.
          Consumer controls content and sizing. */}
      {leftSlot && (
        <span className="radio-card__left-slot" aria-hidden="true">
          {leftSlot}
        </span>
      )}

      {/* Content — VERTICAL frame: title row + optional description */}
      <span className="radio-card__content">

        {/* Title row — HORIZONTAL: label + optional sublabel + optional badge */}
        <span className="radio-card__title-row">
          <span className="radio-card__label">{label}</span>
          {sublabel && (
            <span className="radio-card__sublabel">{sublabel}</span>
          )}
          {badge && (
            /* Badge owns its own tokens — RadioCard does NOT configure badge tokens */
            <span className="radio-card__badge">{badge}</span>
          )}
        </span>

        {/* Optional description — OD-01: wraps, no truncation */}
        {description && (
          <span className="radio-card__description">{description}</span>
        )}
      </span>

      {/* Visual radio indicator — right-anchored, aria-hidden.
          Paint-as-ring drawn via CSS. State driven by parent class.
          AT-04.4: suppress focus ring on this inner indicator — the
          outer card provides the focus ring via :focus-within. */}
      <span className="radio-card__indicator" aria-hidden="true">
        <span className="radio-card__indicator-bg">
          {/* box circle is conditionally hidden (Disabled/Off = ABSENT in Figma) */}
          <span className="radio-card__indicator-box" />
        </span>
      </span>
    </div>
  );
}
