import React, { useState, useRef, useEffect } from 'react';
import { Radio, RadioGroup } from './Radio.jsx';
import { RadioLabel } from './RadioLabel.jsx';
import { RadioCardExchange } from './RadioCardExchange.jsx';
import OKX from '../../assets/exchanges/OKX.jsx';

// ─────────────────────────────────────────────────────────────────────────────
// Radio Button — Overview stories
// Consumer-facing reference for the full Radio Button family (4 component types)
// Figma source: Design System Scalable V.2.1.0 → ❖ Radio (page 775:749)
//
// 4 Figma COMPONENT_SETs
//   ↳radio               node 2133:3084  (8 variants)
//   ↳radio-label         node 2164:10194 (8 variants)
//   ↳radio-card          node 2164:13613 (48 variants)
//   ↳radio-card-exchange node 4048:34217 (8 variants)
//
// Open findings carried from DT-D2 / DT-D3:
//   #16: radio-card/border/active skipped — selected border PARTIAL
//   #29: radio-card-exchange/border/selected skipped — selected border PARTIAL
//
// DT-D3.1 corrections applied:
//   - Bare Radio examples use <label htmlFor> for accessible names (no label prop exists on Radio)
//   - RadioGroup documented as <div role="radiogroup">, not fieldset/legend
//   - Radio API table: removed non-existent label prop; added aria-label/aria-labelledby
//   - RadioLabel API: added badge and flip props; clarified prop list (not an extension of Radio)
//   - RadioCard API: added sublabel, leftSlot, badge props
//   - RadioCardExchange: logo marked as optional in JSX (conditional render); kept recommended
//   - Controlled example: replaced 1-item OKX group with 2-option RadioLabel group
//   - Removed "Accepted for V1" from #16/#29 (no explicit approval on record)
//   - Playground Radio: uses aria-label instead of unsupported label prop
// ─────────────────────────────────────────────────────────────────────────────

const LABEL_STYLE = {
  fontFamily: 'monospace',
  fontSize: 10,
  fontWeight: 700,
  color: '#888',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  marginBottom: 6,
  display: 'block',
};

const SUB_LABEL_STYLE = {
  fontFamily: 'monospace',
  fontSize: 10,
  color: '#bbb',
  marginBottom: 8,
  display: 'block',
};

const NOTE_STYLE = {
  fontSize: 11,
  color: '#888',
  fontStyle: 'italic',
  marginTop: 8,
};

function SLabel({ children }) {
  return <span style={LABEL_STYLE}>{children}</span>;
}

function SubLabel({ children }) {
  return <span style={SUB_LABEL_STYLE}>{children}</span>;
}

// ─────────────────────────────────────────────────────────────────────────────
export default {
  title: 'Components/Radio/Radio',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
**Radio Button — Component Family Overview**

The Radio Button family provides three distinct component types for exclusive-selection patterns.
Choose the type that matches the density and information architecture of the context.

---

### Component types

| Component | When to use |
|---|---|
| **Radio** | Bare indicator only — use inside custom layouts alongside your own \`<label>\` markup or \`aria-label\`. |
| **RadioLabel** | Standard form radio with label, optional sublabel, description, badge, and an action link/button. |
| **RadioCardExchange** | Exchange/brand-logo card — use on exchange-selection or provider-selection screens where a logo identifies each option. |

---

### Selection model

All four components use the **native HTML radio input**. Selection state is managed via the browser's own radio-group mechanism:

- Group radios by giving them the same \`name\` prop.
- In an **uncontrolled** group, set \`defaultChecked\` on the initially-selected item.
- In a **controlled** group, pass \`checked\` and \`onChange\` to every item.
- Wrap the group in \`<RadioGroup>\` (renders a \`<div role="radiogroup">\`) and supply \`aria-label\` or \`aria-labelledby\` to name the group.
- Native arrow-key traversal moves focus and selection within the named group automatically — no JS needed.
- Re-clicking an already-selected radio leaves it selected (native browser behavior — no \`change\` event fires).

---

### Known limitations

- **#29 (RadioCardExchange)** — \`border/selected\` token is not applied. Default/On and Focused/On border resolves to \`border-default\` as a stand-in. Parity gap with Figma is open; visual sign-off required.

---

### Accessibility

- **Radio** has no built-in label mechanism — always provide \`aria-label\` on the input or pair the component with an external \`<label htmlFor={id}>\`. Pass an explicit \`id\` prop so the \`htmlFor\` can reference it.
- **RadioLabel** and **RadioCardExchange** derive the input's accessible name from the required \`label\` prop automatically (via \`aria-label\` on the hidden input).
- Wrap the group in \`<RadioGroup>\` and supply \`aria-label\` or \`aria-labelledby\` — \`<RadioGroup>\` renders a \`<div role="radiogroup">\` (not a \`<fieldset>\`).
- Decorative logos (e.g. OKX SVG) must be marked \`aria-hidden="true"\` by the consumer — they should not contribute to the input's accessible name.
        `,
      },
    },
  },
};

// ── Component Family Overview — all 4 types at a glance ──────────────────────
export const ComponentFamilyOverview = {
  name: 'Component Family — All Types',
  parameters: {
    docs: {
      description: {
        story:
          'Reference for all three public Radio Button component types. Each column shows Default/Off, Default/On, Disabled/Off, and Disabled/On states.',
      },
    },
    controls: { disable: true },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>

      {/* ── Row 1: Radio + RadioLabel ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, maxWidth: 760 }}>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SLabel>Radio (bare indicator)</SLabel>
          <SubLabel>
            Atom — pair with an external &lt;label htmlFor&gt; or pass aria-label
          </SubLabel>
          {/* Each Radio has an explicit id; label elements associate via htmlFor.
              This is the correct accessible pattern for bare Radio usage. */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Radio id="ov-r1" name="ov-r1" value="off" />
              <label htmlFor="ov-r1" style={{ fontSize: 13, cursor: 'pointer', color: 'var(--color-text-neutral-strong)' }}>Default / Off</label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Radio id="ov-r2" name="ov-r2" value="on" defaultChecked />
              <label htmlFor="ov-r2" style={{ fontSize: 13, cursor: 'pointer', color: 'var(--color-text-neutral-strong)' }}>Default / On</label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Radio id="ov-r3" name="ov-r3" value="dis-off" disabled />
              <label htmlFor="ov-r3" style={{ fontSize: 13, color: 'var(--color-text-neutral-disabled)', cursor: 'not-allowed' }}>Disabled / Off</label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Radio id="ov-r4" name="ov-r4" value="dis-on" disabled defaultChecked />
              <label htmlFor="ov-r4" style={{ fontSize: 13, color: 'var(--color-text-neutral-disabled)', cursor: 'not-allowed' }}>Disabled / On</label>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SLabel>RadioLabel</SLabel>
          <SubLabel>Standard form radio with label + sublabel + description</SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <RadioLabel name="ov-rl1" value="off" label="Default / Off" sublabel="Sublabel text" description="Supporting description." />
            <RadioLabel name="ov-rl2" value="on" defaultChecked label="Default / On" sublabel="Sublabel text" description="Supporting description." />
            <RadioLabel name="ov-rl3" value="dis-off" disabled label="Disabled / Off" sublabel="Sublabel text" description="Supporting description." />
            <RadioLabel name="ov-rl4" value="dis-on" disabled defaultChecked label="Disabled / On" sublabel="Sublabel text" description="Supporting description." />
          </div>
        </div>

      </div>

      {/* ── Row 2: RadioCardExchange ── */}
      <div style={{ maxWidth: 400 }}>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SLabel>RadioCardExchange</SLabel>
          <SubLabel>Exchange card with logo — use on exchange/provider selection screens</SubLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <RadioCardExchange name="ov-xch1" value="off" label="OKX" logo={<OKX />} />
            <RadioCardExchange name="ov-xch2" value="on" defaultChecked label="OKX" logo={<OKX />} />
            <RadioCardExchange name="ov-xch3" value="dis-off" disabled label="OKX" logo={<OKX />} />
            <RadioCardExchange name="ov-xch4" value="dis-on" disabled defaultChecked label="OKX" logo={<OKX />} />
          </div>
          <p style={NOTE_STYLE}>#29 open: selected border resolves to border-default (visual sign-off pending)</p>
        </div>

      </div>
    </div>
  ),
};

// ── State Matrix — bare Radio, all 8 Figma variants ──────────────────────────
//
// Figma source: ↳radio component set node 2133:3084, page ❖ Radio (775:749).
// 4 state rows × 2 selection columns = 8 variants:
//   Default / Hover / Focused / Disabled  ×  Off / On
//
// RadioAtomStates in Radio.stories.jsx (Internal/Radio/QA) covers only 4 states.
// This story is the PUBLIC 8-state reference showing only the bare Radio atom.
//
// State rendering method:
//   Default Off/On, Disabled Off/On   — native HTML state; no CSS override.
//   Hover Off/On                      — class .rf-force-hover; story-scoped <style>
//                                        injection simulates the token output.
//   Focused/Off                       — real DOM focus via inputRef → .focus() on
//                                        mount; activates native :focus-visible.
//   Focused/On                        — class .rf-force-focus; adds focus ring to
//                                        the indicator (bg/box already correct from
//                                        :checked base rule).
//
// Captions are <span> elements in a CSS grid column outside the Radio hit area.
// No RadioLabel, Exchange cards, copied circles, or screenshot images.
export const RadioStateMatrix = {
  name: 'State Matrix — All 8 States',
  parameters: {
    docs: {
      description: {
        story: `
Bare Radio indicator across all 8 Figma variants — 4 state rows × 2 selection columns.

**Figma source:** ↳radio component set node 2133:3084, page ❖ Radio.

| Row | Rendering method |
|---|---|
| Default | Native HTML state — no CSS override. |
| Hover | Class \`.rf-force-hover\` applied to the Radio wrapper. Story-scoped \`<style>\` outputs the same token values as the \`:hover\` CSS rule: Off → \`--radio-dot-disabled\`; On → \`--radio-border-active\` (unchanged from Default/On). |
| Focused | Off: real DOM focus via \`inputRef → .focus()\` on mount — activates native \`:focus-visible\`. On: class \`.rf-force-focus\` adds the focus ring; bg/box already correct from the \`:checked\` base rule. |
| Disabled | Native \`disabled\` attribute — no CSS override. |

Captions are \`<span>\` elements in a CSS grid column outside the Radio indicator. They do not participate in label association (no \`<label htmlFor>\` linkage).

**Open findings carried from DT-D2:**
- I-04: Hover/Off bg uses \`--radio-dot-disabled\` (a text token) — semantic mismatch.
- I-05: Focused/Off bg uses \`--radio-border-active\` (shared with selected states).
- These findings are carried open; no production CSS change is made here.

Native hover and keyboard navigation are exercised in Usage Examples below.
        `,
      },
    },
    controls: { disable: true },
  },
  render: () => {
    // Real DOM focus for Focused/Off cell.
    // useEffect fires after mount without prior user interaction — :focus-visible
    // activates in Chrome/Firefox for programmatic .focus() calls without prior click.
    const focusOffRef = useRef(null);
    useEffect(() => {
      if (focusOffRef.current) focusOffRef.current.focus();
    }, []);

    const ROW_LABEL = {
      fontSize: 10,
      fontFamily: 'monospace',
      color: '#888',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      textAlign: 'right',
      paddingRight: 12,
      whiteSpace: 'nowrap',
    };
    const COL_LABEL = {
      fontSize: 10,
      fontFamily: 'monospace',
      color: '#888',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      textAlign: 'center',
    };

    return (
      <>
        {/*
          Story-scoped forced-state CSS.
          These rules only apply inside this render via the .rf-force-* class names.
          !important overrides the native :hover / :focus-visible rules so the simulated
          visual states render even without actual pointer hover / keyboard focus.
          No production CSS is modified.
        */}
        <style>{`
          /* Hover/Off: bg = --radio-dot-disabled (matches :hover rule in Radio.css I-04) */
          .rf-force-hover .radio__input:not(:checked) ~ .radio__indicator .radio__bg {
            background-color: var(--radio-dot-disabled) !important;
            box-shadow: none !important;
          }
          /* Focused/On: add focus ring to indicator; bg/box already correct from :checked rule */
          .rf-force-focus .radio__indicator {
            box-shadow: var(--shadow-focus-ring-primary) !important;
          }
          /* Suppress .radio__bg box-shadow when focus ring is on the indicator */
          .rf-force-focus .radio__bg {
            box-shadow: none !important;
          }
        `}</style>

        {/* 3-column grid: row-label | Off cell | On cell */}
        <div
          style={{
            display: 'inline-grid',
            gridTemplateColumns: '72px 48px 48px',
            rowGap: 18,
            columnGap: 0,
            alignItems: 'center',
          }}
        >
          {/* Column headers */}
          <span />
          <span style={COL_LABEL}>Off</span>
          <span style={COL_LABEL}>On</span>

          {/* Row 1 — Default */}
          <span style={ROW_LABEL}>Default</span>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Radio name="sm-d-off" value="off" aria-label="Default Off" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Radio name="sm-d-on" value="on" defaultChecked aria-label="Default On" />
          </div>

          {/* Row 2 — Hover (CSS class simulated) */}
          <span style={ROW_LABEL}>Hover ¹</span>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Radio
              name="sm-h-off"
              value="off"
              className="rf-force-hover"
              aria-label="Hover Off (CSS simulated)"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Radio
              name="sm-h-on"
              value="on"
              defaultChecked
              className="rf-force-hover"
              aria-label="Hover On (CSS simulated)"
            />
          </div>

          {/* Row 3 — Focused */}
          <span style={ROW_LABEL}>Focused ¹</span>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {/* Real DOM focus — inputRef.focus() on mount triggers :focus-visible */}
            <Radio
              name="sm-f-off"
              value="off"
              inputRef={focusOffRef}
              aria-label="Focused Off (real DOM focus)"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {/* CSS class simulation — focus ring on indicator; bg/box from :checked rule */}
            <Radio
              name="sm-f-on"
              value="on"
              defaultChecked
              className="rf-force-focus"
              aria-label="Focused On (CSS simulated ring)"
            />
          </div>

          {/* Row 4 — Disabled */}
          <span style={ROW_LABEL}>Disabled</span>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Radio name="sm-dis-off" value="off" disabled aria-label="Disabled Off" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Radio
              name="sm-dis-on"
              value="on"
              disabled
              defaultChecked
              aria-label="Disabled On"
            />
          </div>
        </div>

        {/* State rendering notes */}
        <div style={{ marginTop: 20, maxWidth: 340 }}>
          <p style={{ fontSize: 11, color: '#888', margin: '0 0 6px', fontStyle: 'italic' }}>
            ¹ <strong>Hover</strong>: class <code>.rf-force-hover</code> outputs{' '}
            <code>--radio-dot-disabled</code> on Off and <code>--radio-border-active</code> on On
            (I-04 open finding — semantic mismatch on Off token; carried from DT-D2).
          </p>
          <p style={{ fontSize: 11, color: '#888', margin: 0, fontStyle: 'italic' }}>
            ¹ <strong>Focused/Off</strong>: real DOM focus via <code>inputRef.focus()</code> on
            mount — native <code>:focus-visible</code>. <strong>Focused/On</strong>: class{' '}
            <code>.rf-force-focus</code> adds the focus ring.
            Native pointer hover and keyboard navigation: see Usage Examples.
          </p>
        </div>
      </>
    );
  },
};

// ── Usage Examples ─────────────────────────────────────────────────────────────
export const UsageExamples = {
  name: 'Usage Examples',
  parameters: {
    docs: {
      description: {
        story: `
Practical usage patterns:

- **Uncontrolled group** — set \`defaultChecked\` on one item; the browser manages state. Pair each bare \`Radio\` with a \`<label htmlFor>\` and an explicit \`id\` prop so the input is accessible.
- **Controlled group** — pass \`checked\` + \`onChange\` to every item; your state drives selection. Requires at least two options with distinct values so switching can be demonstrated.
- **RadioLabel with link** — \`linkLabel\` + \`onLinkClick\` or \`linkHref\` attach an action that is structurally independent of the radio selection path (DT-D2 Defect C fix).
- **RadioCardExchange** — pass any SVG wrapped in \`logo={<ExchangeSVG />}\`; mark the logo \`aria-hidden="true"\`. The card's accessible name comes from the required \`label\` prop.
        `,
      },
    },
    controls: { disable: true },
  },
  render: () => {
    const [controlled, setControlled] = useState('opt-a');
    const [log, setLog] = useState([]);
    const addLog = (msg) => setLog(prev => [msg, ...prev].slice(0, 5));

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 40, maxWidth: 480 }}>

        {/* Uncontrolled bare Radio group.
            Each Radio has an explicit id so the <label htmlFor> association works.
            Note: Radio has no label prop — accessible names come from the external labels. */}
        <div>
          <SLabel>Uncontrolled group (name=&quot;fruit&quot;)</SLabel>
          <SubLabel>
            defaultChecked on first item — browser owns state. Each Radio paired with a{' '}
            &lt;label htmlFor&gt; via its id prop.
          </SubLabel>
          <RadioGroup aria-label="Fruit selection">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
              <Radio id="ex-apple" name="ex-fruit" value="apple" defaultChecked />
              <label htmlFor="ex-apple" style={{ fontSize: 13, cursor: 'pointer', color: 'var(--color-text-neutral-strong)' }}>Apple</label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
              <Radio id="ex-banana" name="ex-fruit" value="banana" />
              <label htmlFor="ex-banana" style={{ fontSize: 13, cursor: 'pointer', color: 'var(--color-text-neutral-strong)' }}>Banana</label>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
              <Radio id="ex-cherry" name="ex-fruit" value="cherry" />
              <label htmlFor="ex-cherry" style={{ fontSize: 13, cursor: 'pointer', color: 'var(--color-text-neutral-strong)' }}>Cherry</label>
            </div>
          </RadioGroup>
        </div>

        {/* RadioLabel with action link */}
        <div>
          <SLabel>RadioLabel — with action link</SLabel>
          <SubLabel>Link fires independently of radio selection (DT-D2 Defect C / OD-04 fix)</SubLabel>
          <RadioLabel
            name="ex-rl"
            value="option"
            defaultChecked
            label="Option with link"
            sublabel="Supporting sublabel"
            description="Clicking this area selects the radio. The link below is independent."
            linkLabel="View details"
            onLinkClick={() => addLog('link fired — radio unchanged')}
          />
        </div>

        {/* Controlled RadioLabel group — 2 options.
            checked + onChange — state drives selection. Demonstrates switching. */}
        <div>
          <SLabel>Controlled RadioLabel group</SLabel>
          <SubLabel>checked + onChange — state drives selection; switch between options</SubLabel>
          <RadioGroup aria-label="Controlled option selection">
            <RadioLabel
              name="ex-ctrl"
              value="opt-a"
              label="Option A"
              sublabel="First option"
              description="Selecting this updates the controlled state to opt-a."
              checked={controlled === 'opt-a'}
              onChange={() => { setControlled('opt-a'); addLog('onChange: opt-a'); }}
            />
            <RadioLabel
              name="ex-ctrl"
              value="opt-b"
              label="Option B"
              sublabel="Second option"
              description="Selecting this updates the controlled state to opt-b."
              checked={controlled === 'opt-b'}
              onChange={() => { setControlled('opt-b'); addLog('onChange: opt-b'); }}
            />
          </RadioGroup>
        </div>

        {log.length > 0 && (
          <pre style={{ fontSize: 11, background: '#f4f4f4', padding: 8, borderRadius: 4 }}>
            {log.join('\n')}
          </pre>
        )}

      </div>
    );
  },
};

// ── API Reference ─────────────────────────────────────────────────────────────
export const APIReference = {
  name: 'API Reference',
  parameters: {
    docs: {
      description: {
        story: `
#### Radio (bare indicator)

Has no built-in label mechanism. Provide \`aria-label\` on the input, or pass an explicit \`id\` and associate an external \`<label htmlFor={id}>\`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| \`id\` | string | auto | Passed to the \`<input>\`; set explicitly when using \`<label htmlFor>\`. |
| \`name\` | string | — | Required for grouping — inputs sharing a name form a radio group. |
| \`value\` | string | — | Form submission value. |
| \`checked\` | boolean | — | Controlled checked state. |
| \`defaultChecked\` | boolean | false | Uncontrolled initial checked state. |
| \`disabled\` | boolean | false | |
| \`onChange\` | function | — | \`(e) => void\` — not called when re-clicking the already-selected radio. |
| \`aria-label\` | string | — | Names the input directly when no visible label is associated. |
| \`aria-labelledby\` | string | — | ID of an external visible label element. |
| \`aria-describedby\` | string | — | ID of a description element. |
| \`inputRef\` | ref | — | Ref forwarded to the native \`<input>\`. |
| \`tabIndex\` | number | — | Overrides native tab-stop behavior. |

---

#### RadioGroup

Renders a \`<div role="radiogroup">\`. Not a \`<fieldset>\`. Provide an accessible group name via \`aria-label\` or \`aria-labelledby\`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| \`aria-label\` | string | — | Names the group when there is no visible label element. |
| \`aria-labelledby\` | string | — | ID of a visible label; preferred over \`aria-label\`. |
| \`id\` | string | — | Optional id on the wrapper div. |
| \`children\` | ReactNode | — | Radio inputs and their labels. |

---

#### RadioLabel

Standard form radio with integrated label, sublabel, description, badge, and optional link/action.
The input's accessible name comes from the required \`label\` prop (via \`aria-label\` on the hidden input).

| Prop | Type | Default | Notes |
|---|---|---|---|
| \`id\` | string | auto | Sets id on the inner \`<input>\`. |
| \`name\` | string | — | Radio group name. |
| \`value\` | string | — | Form submission value. |
| \`checked\` | boolean | — | Controlled checked state. |
| \`defaultChecked\` | boolean | false | Uncontrolled initial checked state. |
| \`disabled\` | boolean | false | |
| \`onChange\` | function | — | \`(e) => void\` |
| \`label\` | string | **required** | Primary label text; also names the input. |
| \`sublabel\` | string | — | Secondary label line in the label row. |
| \`description\` | string | — | Body text below the label row; clicking it also activates the radio. |
| \`badge\` | ReactNode | — | Badge in the label row (after sublabel). Consumer provides a pre-configured \`<Badge>\`. |
| \`flip\` | boolean | false | Radio indicator on the right side when \`true\` (Figma: Flip=On). |
| \`linkLabel\` | string | — | Link/button text in the description area. Requires \`description\`. |
| \`linkHref\` | string | — | Renders an \`<a>\` for navigation. Structurally independent of the radio selection path. |
| \`onLinkClick\` | function | — | Renders a \`<button>\` for in-context actions. Independent of the radio. |

> Clicking the link does not alter the radio's checked state, and disabling the radio does not disable the link (DT-D2 Defect C / OD-04 fix).

---

#### RadioCardExchange

Exchange-logo selectable card. Input's accessible name comes from the required \`label\` prop.

| Prop | Type | Default | Notes |
|---|---|---|---|
| \`id\` | string | auto | Sets id on the inner \`<input>\`. |
| \`name\` | string | — | Radio group name. |
| \`value\` | string | — | Form submission value. |
| \`checked\` | boolean | — | Controlled checked state. |
| \`defaultChecked\` | boolean | false | Uncontrolled initial checked state. |
| \`disabled\` | boolean | false | |
| \`onChange\` | function | — | \`(e) => void\` |
| \`label\` | string | **required** | Exchange name / option label; becomes \`aria-label\` on the input. |
| \`logo\` | ReactNode | recommended | Exchange logo (target: 32×32). The consumer's logo element should be \`aria-hidden="true"\` to keep it decorative. |

> **Known limitation #29** — \`border/selected\` token not applied. Default/On and Focused/On border resolves to \`border-default\` as a stand-in. Visual sign-off pending.
        `,
      },
    },
    controls: { disable: true },
  },
  render: () => (
    <div style={{ padding: 16, background: '#f9f9fb', borderRadius: 8, maxWidth: 560 }}>
      <SLabel>See the Docs tab above for the full API reference table.</SLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
        <RadioCardExchange name="api-ref-xch" value="a" label="OKX" logo={<OKX />} />
      </div>
    </div>
  ),
};

// ── Playground ────────────────────────────────────────────────────────────────
export const Playground = {
  name: 'Playground',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive sandbox. Use the Controls panel to explore props. Switch the Theme toolbar (top bar) to verify dark-mode token output. Note: when "Radio" is selected, the label control sets aria-label on the input (Radio has no built-in label prop).',
      },
    },
  },
  argTypes: {
    componentType: {
      name: 'Component type',
      control: { type: 'select' },
      options: ['Radio', 'RadioLabel', 'RadioCardExchange'],
      description: 'Which family member to preview',
      defaultValue: 'RadioCardExchange',
    },
    label: {
      control: 'text',
      description: 'Label text / accessible name. For Radio: sets aria-label on the input.',
      defaultValue: 'Option A',
    },
    description: {
      control: 'text',
      description: 'Supporting description (RadioLabel / RadioCard only)',
      defaultValue: 'Supporting description text.',
    },
    sublabel: {
      control: 'text',
      description: 'Secondary label (RadioLabel / RadioCard only)',
      defaultValue: 'Sublabel',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
      defaultValue: false,
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Initially selected (uncontrolled)',
      defaultValue: false,
    },
  },
  args: {
    componentType: 'RadioCardExchange',
    label: 'Option A',
    description: 'Supporting description text.',
    sublabel: 'Sublabel',
    disabled: false,
    defaultChecked: false,
  },
  render: ({ componentType, label, description, sublabel, disabled, defaultChecked }) => {
    // Shared props valid for all four components
    const baseProps = { name: 'pg', value: 'a', disabled, defaultChecked };

    let component;
    if (componentType === 'Radio') {
      // Radio has no label prop — provide aria-label for accessible name.
      // Also render an external <label htmlFor> so there is a visible label association.
      component = (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Radio id="pg-radio" aria-label={label} {...baseProps} />
          <label htmlFor="pg-radio" style={{ fontSize: 14, cursor: 'pointer', color: 'var(--color-text-neutral-strong)' }}>{label}</label>
        </div>
      );
    } else if (componentType === 'RadioLabel') {
      component = <RadioLabel label={label} sublabel={sublabel} description={description} {...baseProps} />;
    } else {
      component = <RadioCardExchange label={label} logo={<OKX />} {...baseProps} />;
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 400 }}>
        <SLabel>{componentType}</SLabel>
        {component}
      </div>
    );
  },
};
