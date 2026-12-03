import { useId } from 'react';
import './Radio.css';

/**
 * Radio — atomic radio button control (↳radio)
 *
 * Figma source: Design System Scalable — All Platform V.2.1.0
 *   Page:           ❖ Radio
 *   Component set:  ↳radio  (node 2133:3084)
 *   Total variants: 8 (4 states × 2 Selected values)
 *
 * Paint-as-ring technique (Figma anatomy):
 *   Container: 20×20px
 *   bg RECTANGLE: 16×16, border-radius full — fill = active/border/disabled token
 *   box RECTANGLE: 13×13 (Off) or 8×8 (On) — fill = radio/bg (white)
 *   The visible ring is the size differential between bg and box.
 *   Disabled/Off: box RECTANGLE ABSENT in Figma (A2.2 confirmed).
 *
 * Token bindings (L3 — emitted in tokens.css):
 *   bg Off/Default       → --radio-border-default    (bg rect fill, Default+Disabled states)
 *   bg Hover/Off         → --radio-dot-disabled      (I-04: semantic mismatch, carried open)
 *   bg On + Focused/Off  → --radio-border-active     (bg rect fill, selected/focused states)
 *   inner box fill       → --radio-bg                (surface/white)
 *   box shadow (Off only)→ --shadow-below-xs         (Figma: inline DROP_SHADOW on box RECTANGLE)
 *   focus ring           → --shadow-focus-ring-primary (components/buttons/important-focus equivalent)
 *   container radius     → --radius-full
 *
 * Open findings carried from DT-D1.1:
 *   I-04: Hover/Off bg uses radio/dot/disabled — semantic mismatch (carry to DT-D2-A)
 *   I-05: Focused/Off bg uses radio/border/active — shared with selected (carry to DT-D2-A)
 *   I-28: Disabled states use radio/border/default not radio/border/disabled (carry to DT-D2-A)
 *   NF-01: radio/bg-disabled not in CSS — Disabled/Off box ABSENT per Figma anatomy
 *
 * Architecture:
 *   Visually hidden <input type="radio"> provides native browser semantics:
 *   keyboard navigation (arrow keys within same name group), Tab focus, Space/Enter,
 *   and screen reader announcements. The CSS sibling combinator (~) connects input
 *   state pseudo-classes to the visual .radio__indicator spans.
 *
 * @param {string}   [id]              Native input id. Auto-generated if omitted.
 * @param {string}   [name]            Radio group name — inputs sharing a name form a group.
 * @param {string}   [value]           Input value submitted in form.
 * @param {boolean}  [checked]         Controlled checked state.
 * @param {boolean}  [defaultChecked]  Uncontrolled checked state.
 * @param {boolean}  [disabled=false]
 * @param {function} [onChange]        onChange handler passed to input.
 * @param {string}   [className]
 */
export function Radio({
  id: idProp,
  name,
  value,
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  className = '',
  inputRef,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  tabIndex,
  ...rest
}) {
  const generatedId = useId();
  const id = idProp ?? generatedId;

  return (
    <span
      className={['radio', disabled ? 'radio--disabled' : '', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <input
        ref={inputRef}
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onChange={onChange}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        tabIndex={tabIndex}
        className="radio__input"
      />
      {/* aria-hidden: purely visual — input above is the accessible control */}
      <span className="radio__indicator" aria-hidden="true">
        <span className="radio__bg">
          <span className="radio__box" />
        </span>
      </span>
    </span>
  );
}

/**
 * RadioGroup — semantic wrapper for radio button groups
 *
 * Renders role="radiogroup" with aria-labelledby or aria-label.
 * Browser handles arrow-key navigation between <input type="radio"> elements
 * sharing the same name attribute — no manual keydown handling required.
 *
 * @param {string}          [id]
 * @param {string}          [aria-label]       Provide when there is no visible label.
 * @param {string}          [aria-labelledby]  Preferred: ID of a visible heading or label.
 * @param {React.ReactNode} children
 * @param {string}          [className]
 */
export function RadioGroup({
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
  className = '',
  ...rest
}) {
  return (
    <div
      role="radiogroup"
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={['radio-group', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}
