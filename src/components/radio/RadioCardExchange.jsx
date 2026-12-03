import { useId } from 'react';
import './RadioCardExchange.css';

/**
 * RadioCardExchange — exchange-specific selectable card (↳radio-card-exchange)
 *
 * Figma source: Design System Scalable — All Platform V.2.1.0
 *   Page:           ❖ Radio
 *   Component set:  ↳radio-card-exchange  (node 4048:34217)
 *   Total variants: 8 (4 States × 2 Selected)
 *   Variant axes:   State (Default/Hover/Focused/Disabled), Selected (Off/On)
 *   Note: I-35/OD-08 — Exchange uses plain English axis names; ↳radio-card uses emoji prefix. Cosmetic only.
 *
 * Figma geometry:
 *   Root:      360×60px HORIZONTAL (fixed height), gap=10, padding=14/16/14/16, cornerRadius=10
 *   Left:      Exchange logo INSTANCE (32×32)
 *   Center:    Option Label TEXT (256px wide, single line)
 *   Right:     ↳radio INSTANCE (20×20)
 *
 * Token bindings (L3 — emitted in tokens.css):
 *   bg Default           → --radio-card-exchange-bg-default
 *   bg Hover             → --radio-card-exchange-bg-hover      (surface/neutral/soft — ≠ radio-card/bg/hover)
 *   bg Selected/On       → --radio-card-exchange-bg-selected
 *   bg Selected Hover    → --radio-card-exchange-bg-selected-hover
 *   bg Focused/Off       → --radio-card-exchange-bg-focused
 *   bg Disabled          → --radio-card-exchange-bg-disabled
 *   border Default       → --radio-card-exchange-border-default
 *   border Hover         → --radio-card-exchange-border-hover  (Hover/Off + Hover/On both use this)
 *   border Focused/Off   → --radio-card-exchange-border-focused
 *   border Disabled      → --radio-card-exchange-border-disabled
 *   border Selected (#29)→ BLOCKED — --radio-card-exchange-border-selected not in CSS
 *                          Parity gap: Figma border/brand/default-primary Dark=stpatrick/200 ≠ repo L2 (stpatrick/400)
 *                          Selected states (Default/On, Focused/On) use --radio-card-exchange-border-default.
 *                          Carry open: #29, DT-D2-A visual sign-off required.
 *   text label (all)     → --radio-card-exchange-text-label-default / -selected / -disabled
 *   focus ring           → --shadow-focus-ring-primary (components/buttons/important-focus)
 *
 * Directive (DT-D2):
 *   "Exchange uses Input Text-aligned border on hover (no hover shadow)"
 *   → Hover: border changes to --radio-card-exchange-border-hover, NO box-shadow.
 *   "approved focus effect (no stacked ring on nested indicator)"
 *   → Focused: card-level --shadow-focus-ring-primary via :focus-within only.
 *     Inner radio indicator suppresses its own focus ring.
 *
 * Open findings (carry to DT-D2-A — do NOT resolve here):
 *   #29: radio-card-exchange/border/selected skipped — Default/On + Focused/On border PARTIAL
 *   I-35 / OD-08: Naming convention anomaly (plain vs emoji axis names) — cosmetic
 *   OD-09: Long exchange name truncation strategy (OD-09 open — no truncation in v1)
 *
 * @param {string}          [id]            Sets id on inner <input>; auto-generated if omitted.
 * @param {string}          [name]          Radio group name attribute.
 * @param {string}          [value]         Input value.
 * @param {boolean}         [checked]       Controlled checked state.
 * @param {boolean}         [defaultChecked] Uncontrolled checked state.
 * @param {boolean}         [disabled=false]
 * @param {function}        [onChange]      onChange handler.
 * @param {string}          label           Required — exchange name / option label.
 * @param {React.ReactNode} [logo]          Required — exchange logo (32×32 ReactNode).
 *                                          Consumer provides appropriate image/svg.
 *                                          aria-hidden="true" on logo element recommended.
 * @param {string}          [className]
 */
export function RadioCardExchange({
  id: idProp,
  name,
  value,
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  label,
  logo,
  className = '',
}) {
  const uid = useId();
  const inputId = idProp ?? `radio-card-exchange-${uid}`;

  // DT-D2-A Defect A fix: visual state driven by CSS :has(.radio-card-exchange__input:checked)
  // — not by a class derived from props at render time. This correctly reflects native
  // checked state for uncontrolled usage, sibling arrow-key deselection, and form reset.
  // Only --disabled class is applied from props (disabled is not runtime-navigable state).

  return (
    <div
      className={[
        'radio-card-exchange',
        disabled ? 'radio-card-exchange--disabled' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Hidden native radio input — provides browser keyboard navigation,
          Tab stop, and form semantics. :focus-within on the card root
          triggers the focused visual state. */}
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
        className="radio-card-exchange__input"
      />

      {/* Exchange logo — 32×32, left-anchored.
          Consumer provides logo content; should be aria-hidden="true". */}
      {logo && (
        <span className="radio-card-exchange__logo" aria-hidden="true">
          {logo}
        </span>
      )}

      {/* Option Label — 256px wide, single line in Figma.
          OD-09 open: truncation vs wrap strategy not decided.
          v1: no explicit truncation applied. */}
      {/* Label text color — selected via CSS :has() in RadioCardExchange.css */}
      <span
        className={[
          'radio-card-exchange__label',
          disabled ? 'radio-card-exchange__label--disabled' : '',
        ].filter(Boolean).join(' ')}
      >
        {label}
      </span>

      {/* Visual radio indicator — right-anchored, aria-hidden.
          State driven by parent class (selected/disabled).
          AT-04.4: suppress focus ring on inner indicator — card provides ring. */}
      <span className="radio-card-exchange__indicator" aria-hidden="true">
        <span className="radio-card-exchange__indicator-bg">
          <span className="radio-card-exchange__indicator-box" />
        </span>
      </span>
    </div>
  );
}
