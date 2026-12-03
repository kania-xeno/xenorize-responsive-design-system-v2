import { useId } from 'react';
import { Radio } from './Radio.jsx';
import ButtonLink from '../button-link/ButtonLink.jsx';
import './RadioLabel.css';

/**
 * RadioLabel — radio button with label row (↳radio-label)
 *
 * Figma source: Design System Scalable — All Platform V.2.1.0
 *   Page:           ❖ Radio
 *   Component set:  ↳radio-label  (node 2164:10194)
 *   Total variants: 8 (Active × Description × Sublabel × Link × Flip × Badge)
 *   Variant axes:   📝 Description, 🏷 Sublabel, 🔗 Link Button, 🔄 Flip, 🏅 Badge
 *
 * Token bindings (L3 — emitted in tokens.css):
 *   Label text       → --radio-label-text-label        (text/neutral/strong)
 *   Sublabel text    → --radio-label-text-sublabel      (text/neutral/muted)
 *   Description text → --radio-label-text-description   (text/neutral/muted)
 *   bg               → --radio-label-bg emitted but not applied; root transparent by DS decision.
 *
 * Typography (from Figma):
 *   Label:       SemiBold 14px / 143% (Open Sans / --font-family-body — DT-D3.2 correction)
 *   Sublabel:    Regular  12px / 133% (Open Sans / --font-family-body — DT-D3.2 correction)
 *   Description: Regular  14px / 143% (Open Sans / --font-family-body — DT-D3.2 correction)
 *
 * Approved design decisions:
 *   OD-01: Text wraps — no truncation, no indicator shrink (A2.3 approved 2026-11-26)
 *   OD-04: Link/action is structurally independent of label activation path.
 *          Root is <div>; label row uses htmlFor={inputId} — clicking label text selects radio.
 *          Link/action sits outside any <label> element — no stopPropagation needed.
 *          Radio being disabled does NOT disable the link/action (removed disabled={disabled}).
 *          DT-D2-A correction: replaced single <label> root + stopPropagation with structural separation.
 *
 * Open findings (carry to DT-D2-A — do NOT resolve here):
 *   OD-03: Disabled text muting treatment unconfirmed — implemented without text muting.
 *
 * Nested instance rules (do NOT re-tokenize from this wrapper):
 *   ↳radio indicator → keeps its own --radio-* tokens unchanged
 *   ↳badge           → Badge owns its own tokens; RadioLabel does not configure badge tokens
 *
 * @param {string}          [id]            Sets id on inner <input>; auto-generated if omitted.
 * @param {string}          [name]          Radio group name attribute.
 * @param {string}          [value]         Input value.
 * @param {boolean}         [checked]       Controlled checked state.
 * @param {boolean}         [defaultChecked] Uncontrolled checked state.
 * @param {boolean}         [disabled=false]
 * @param {function}        [onChange]      Passed through to Radio input.
 * @param {string}          label           Required — primary label text.
 * @param {string}          [sublabel]      Optional sublabel in label row.
 * @param {string}          [description]   Optional description below label row.
 * @param {React.ReactNode} [badge]         Optional badge in label row (after sublabel).
 *                                          Consumer provides a pre-configured <Badge> instance.
 *                                          Badge owns its own tokens — no override from this wrapper.
 * @param {boolean}         [flip=false]    Radio indicator on right side when true (Figma: Flip=On).
 * @param {string}          [linkLabel]     Link button text in description area (requires description).
 * @param {string}          [linkHref]      href for navigation link (OD-04: use <a> for navigation).
 * @param {function}        [onLinkClick]   Handler for action link/button (OD-04: use <button> for action).
 * @param {string}          [className]
 */
export function RadioLabel({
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
  badge,
  flip = false,
  linkLabel,
  linkHref,
  onLinkClick,
  className = '',
}) {
  // useId: React 18+. Project is on React 19 — safe to use.
  const uid = useId();
  const inputId = idProp ?? `radio-label-${uid}`;

  // DT-D2-A OD-04 fix: root changed from <label> to <div>.
  // Label row uses <label htmlFor={inputId}> — clicking label text / sublabel / badge activates radio.
  // Description also associates via htmlFor so clicking description selects radio.
  // Link/action sits outside any <label> element — no stopPropagation, no disabled= propagation.
  return (
    <div
      className={[
        'radio-label',
        flip     ? 'radio-label--flip'     : '',
        disabled ? 'radio-label--disabled' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Radio indicator — ↳radio nested instance. Keeps its own --radio-* tokens.
          Input has an id; label rows below associate via htmlFor. */}
      <span className="radio-label__control">
        <Radio
          id={inputId}
          name={name}
          value={value}
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={disabled}
          onChange={onChange}
          aria-label={label}
        />
      </span>

      {/* Text column — OD-01: text wraps, no truncation */}
      <span className="radio-label__text">

        {/* Label row — clicking activates radio via htmlFor association (OD-04 structural fix).
            Badge is inside the label scope; it is display-only per OD-07 / component conventions. */}
        <label htmlFor={inputId} className="radio-label__label-row">
          <span className="radio-label__label">{label}</span>
          {sublabel && (
            <span className="radio-label__sublabel">{sublabel}</span>
          )}
          {badge && (
            /* Badge owns its own tokens — this wrapper does NOT configure badge tokens */
            <span className="radio-label__badge">{badge}</span>
          )}
        </label>

        {/* Description area — description activates radio via htmlFor; link is fully independent.
            OD-04: link/action is NOT inside any <label> activation path.
            Radio disabled state does NOT propagate to link/action (no disabled={disabled} on button). */}
        {(description || linkLabel) && (
          <span className="radio-label__description-area">
            {description && (
              /* Clicking description also activates radio via htmlFor. */
              <label htmlFor={inputId} className="radio-label__description">{description}</label>
            )}
            {linkLabel && (
              /* OD-04: fully independent. DS ButtonLink: renders <a> when href provided,
                 <button> when onClick only. Neither alters selection nor fires radio onChange.
                 DT-D3.3: Replaced placeholder <a>/<button> with ↳buttons-link (DS ButtonLink). */
              <ButtonLink
                href={linkHref}
                onClick={onLinkClick}
                style="primary"
                size="small"
                label={linkLabel}
              />
            )}
          </span>
        )}
      </span>
    </div>
  );
}
