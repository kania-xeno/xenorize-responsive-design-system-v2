import React, { useState, useRef } from 'react';
import { Radio, RadioGroup } from './Radio.jsx';
import { RadioLabel } from './RadioLabel.jsx';
import { RadioCard } from './RadioCard.jsx';
import { RadioCardExchange } from './RadioCardExchange.jsx';
import OKX from '../../assets/exchanges/OKX.jsx';

// ─────────────────────────────────────────────────────────────────────────────
// Radio Button — DT-D2-A Validation Stories
// Navigation: Components/Radio/General
//
// Figma: 4 component sets (page ❖ Radio)
//   ↳radio             node 2133:3084  (8 variants)
//   ↳radio-label       node 2164:10194 (8 variants)
//   ↳radio-card        node 2164:13613 (48 variants)
//   ↳radio-card-exchange node 4048:34217 (8 variants)
//
// DT-D2-A corrections validated here:
//   Defect A: :has(.input:checked) replaces isSelected class — sibling deselect correct
//   Defect B I-28: --radio-border-disabled for indicator bg (Dark #5C5C5C)
//   Defect C OD-04: Link structurally independent of label activation path
//
// Open findings carried:
//   #16: radio-card/border/active skipped (selected border PARTIAL)
//   #29: radio-card-exchange/border/selected skipped (selected border PARTIAL)
//   I-04, I-05, I-23, I-29, I-32, NF-01, OD-03, OD-09
// ─────────────────────────────────────────────────────────────────────────────

export default {
  title: 'Internal/Radio/QA',
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Radio Button family — DT-D2-A runtime validation harness.' } },
  },
};

const LABEL_STYLE = {
  fontFamily: 'monospace',
  fontSize: 10,
  fontWeight: 700,
  color: '#888',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  marginBottom: 4,
  display: 'block',
};

function SLabel({ children }) {
  return <span style={LABEL_STYLE}>{children}</span>;
}

function Row({ children, gap = 24, wrap = false }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap, flexWrap: wrap ? 'wrap' : 'nowrap' }}>
      {children}
    </div>
  );
}

function Col({ children, gap = 12, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {label && <SLabel>{label}</SLabel>}
      {children}
    </div>
  );
}

// ── Playground — AT-01: Named native groups, Tab/Space/arrow navigation ───────
export const Playground = {
  name: 'Playground',
  render: () => {
    const [controlled, setControlled] = useState('b');
    const [log, setLog] = useState([]);
    const addLog = (msg) => setLog(prev => [msg, ...prev].slice(0, 6));

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div>
          <SLabel>Uncontrolled group (name="fruit") — arrow-key sibling deselect tests :has(:checked)</SLabel>
          <RadioGroup aria-label="Fruit selection">
            <Radio name="fruit" value="apple" defaultChecked label="Apple" />
            <Radio name="fruit" value="banana" label="Banana" />
            <Radio name="fruit" value="cherry" label="Cherry" />
          </RadioGroup>
        </div>

        <div>
          <SLabel>Controlled group — controlled={`'${controlled}'`}</SLabel>
          <RadioGroup aria-label="Controlled letter">
            {['a', 'b', 'c'].map(v => (
              <Radio
                key={v}
                name="letter"
                value={v}
                checked={controlled === v}
                onChange={() => { setControlled(v); addLog(`onChange: ${v}`); }}
                label={v.toUpperCase()}
              />
            ))}
          </RadioGroup>
          <button style={{ marginTop: 8 }} onClick={() => setControlled('a')}>Reset to A</button>
        </div>

        <div>
          <SLabel>Log</SLabel>
          <pre style={{ fontSize: 11, background: '#f4f4f4', padding: 8, borderRadius: 4 }}>
            {log.join('\n') || '(none)'}
          </pre>
        </div>
      </div>
    );
  },
};

// ── State Matrix — all 8 ↳radio variants ─────────────────────────────────────
export const RadioAtomStates = {
  name: 'Radio Atom — All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Row>
        <Col label="Default/Off">
          <Radio name="state-demo" value="off-default" defaultChecked={false} />
        </Col>
        <Col label="Default/On">
          <Radio name="state-demo2" value="on-default" defaultChecked />
        </Col>
        <Col label="Disabled/Off">
          <Radio name="state-demo3" value="dis-off" disabled />
        </Col>
        <Col label="Disabled/On (I-28 indicator)">
          <Radio name="state-demo4" value="dis-on" disabled defaultChecked />
        </Col>
      </Row>
      <div style={{ fontSize: 12, color: '#888' }}>
        I-28 fix: Disabled indicator uses --radio-border-disabled (Dark #5C5C5C, not #515567).
        In Light mode both tokens resolve to #EAEAEA — difference visible in Dark mode only.
      </div>
    </div>
  ),
};

// ── AT-02 / Defect A — Sibling deselection test ───────────────────────────────
export const SiblingDeselect = {
  name: 'AT-02 Defect A — Sibling Deselect / Uncontrolled',
  parameters: {
    docs: { description: { story: 'DT-D2-A Defect A: CSS :has(.input:checked) replaces isSelected class. Click any card — sibling must visually deselect without JS state management. Arrow keys within same name group must also update visual state correctly.' } },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 360 }}>
      <SLabel>Uncontrolled RadioCard group — click any card, siblings must deselect</SLabel>
      {['Alpha', 'Bravo', 'Charlie'].map((label, i) => (
        <RadioCard
          key={label}
          name="sibling-test"
          value={label.toLowerCase()}
          defaultChecked={i === 0}
          label={label}
          description={`Option ${i + 1} — :has(:checked) tracks native input state`}
        />
      ))}
      <div style={{ marginTop: 8, fontSize: 12, color: '#888' }}>
        PASS: clicking Bravo deselects Alpha visually. Arrow key to Charlie deselects Bravo.
        FAIL (DT-D2 bug): only the first-rendered card shows selected bg; siblings not affected.
      </div>
    </div>
  ),
};

// ── AT-03 — RadioLabel link independence (OD-04 Defect C) ────────────────────
export const LinkIndependence = {
  name: 'AT-03 OD-04 — Link Independence',
  parameters: {
    docs: { description: { story: 'DT-D2-A Defect C: Link/action must not alter radio selection. Radio disabled must not disable the link. No stopPropagation needed — link is outside label activation path.' } },
  },
  render: () => {
    const [log, setLog] = useState([]);
    const [selected, setSelected] = useState('opt-a');
    const add = (msg) => setLog(prev => [msg, ...prev].slice(0, 8));

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <SLabel>Enabled radio + action link (clicking link must NOT change selection)</SLabel>
        <RadioLabel
          name="link-test"
          value="opt-a"
          checked={selected === 'opt-a'}
          onChange={() => { setSelected('opt-a'); add('onChange: opt-a'); }}
          label="Option A"
          sublabel="With action button"
          description="Clicking this description should select the radio."
          linkLabel="View details"
          onLinkClick={() => add('onLinkClick fired — radio NOT changed')}
        />
        <RadioLabel
          name="link-test"
          value="opt-b"
          checked={selected === 'opt-b'}
          onChange={() => { setSelected('opt-b'); add('onChange: opt-b'); }}
          label="Option B"
          sublabel="With nav link"
          description="Navigation link uses <a> element."
          linkLabel="Learn more"
          linkHref="#"
        />

        <SLabel>Disabled radio — link must still be clickable (OD-04: removed disabled prop from button)</SLabel>
        <RadioLabel
          name="link-test-dis"
          value="dis"
          disabled
          label="Disabled with link"
          description="Radio is disabled — link must remain active."
          linkLabel="Still clickable"
          onLinkClick={() => add('Disabled radio link fired ✓')}
        />

        <SLabel>Interaction log</SLabel>
        <pre style={{ fontSize: 11, background: '#f4f4f4', padding: 8, borderRadius: 4, minHeight: 60 }}>
          {log.join('\n') || '(interact above)'}
        </pre>
      </div>
    );
  },
};

// ── AT-04 — RadioCard all 8 visual states ────────────────────────────────────
export const RadioCardStates = {
  name: 'RadioCard — All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 360 }}>
      <SLabel>Default/Off (shadow-regular-xsmall, I-29)</SLabel>
      <RadioCard name="card-s1" value="v" label="Default Off" description="bg-default, border-default" />
      <SLabel>Default/On (selected — :has(:checked))</SLabel>
      <RadioCard name="card-s2" value="v" defaultChecked label="Default On" description="bg-selected, border-default (#16 PARTIAL)" />
      <SLabel>Disabled/Off</SLabel>
      <RadioCard name="card-s3" value="v" disabled label="Disabled Off" description="Indicator box ABSENT" />
      <SLabel>Disabled/On (I-28 fix: indicator uses --radio-border-disabled)</SLabel>
      <RadioCard name="card-s4" value="v" disabled defaultChecked label="Disabled On" description="Indicator 8×8, bg=radio-border-disabled" />
    </div>
  ),
};

// ── AT-05 — RadioCardExchange all 8 states ────────────────────────────────────
// Figma: ↳radio-card-exchange (4048:34217) — all 8 variants use the OKX exchange logo
// (icn-exchange-OKX Symbol, Assets V.2.0.0 node 13:3692, square=true dark=false)
// All variants: same mainComponentId 2465:3175, componentProperties {}, opacity 1.0
// No separate dark asset — same OKX SVG in both Light and Dark per live Figma inspection.

export const RadioCardExchangeStates = {
  name: 'RadioCardExchange — All States',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 360 }}>
      <SLabel>Default/Off</SLabel>
      <RadioCardExchange name="xch-s1" value="v" label="OKX" logo={<OKX />} />
      <SLabel>Default/On (selected — :has(:checked))</SLabel>
      <RadioCardExchange name="xch-s2" value="v" defaultChecked label="OKX" logo={<OKX />} />
      <SLabel>Disabled/Off</SLabel>
      <RadioCardExchange name="xch-s3" value="v" disabled label="OKX" logo={<OKX />} />
      <SLabel>Disabled/On (I-28 fix: indicator uses --radio-border-disabled)</SLabel>
      <RadioCardExchange name="xch-s4" value="v" disabled defaultChecked label="OKX" logo={<OKX />} />
    </div>
  ),
};

// ── AT-06 — Form reset test ───────────────────────────────────────────────────
export const FormReset = {
  name: 'AT-06 — Form Reset',
  parameters: {
    docs: { description: { story: 'DT-D2-A Defect A: :has(:checked) correctly reflects native checked state after form reset. The card that was defaultChecked must reselect its visual state after reset.' } },
  },
  render: () => (
    <form onSubmit={(e) => { e.preventDefault(); }}>
      <SLabel>Select an option, then click Reset to verify :has(:checked) restores state</SLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 360, marginTop: 8 }}>
        <RadioCard name="form-test" value="x" defaultChecked label="Default selected (X)" description="Should reselect after form reset" />
        <RadioCard name="form-test" value="y" label="Option Y" />
        <RadioCard name="form-test" value="z" label="Option Z" />
      </div>
      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button type="reset">Reset form</button>
        <button type="submit">Submit (no-op)</button>
      </div>
    </form>
  ),
};

// ── AT-07 — OD-01+OD-02 — Long label wrap + fill width ────────────────────────
export const LongLabelAndWidth = {
  name: 'OD-01+02 — Long Label / Fill Width',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 240 }}>
      <SLabel>240px container — OD-02: card fills 100%</SLabel>
      <RadioCard
        name="ld"
        value="a"
        label="This is a very long card label that should wrap without truncation"
        description="OD-01: indicator stays 20×20, text wraps, no truncation applied."
      />
      <RadioCardExchange
        name="xch-ld"
        value="a"
        label="OKX — this exchange name is intentionally long to test OD-01 wrapping"
        logo={<OKX />}
      />
    </div>
  ),
};

// ── VAL-XCH-01 — Exchange Group Keyboard/Click Behavior (QA Fixture Only) ─────
// ⚠️ TEST-ONLY — not a production usage pattern. Three RadioCardExchange cards
// sharing name="val-xch-group" form a native browser radio group.
// Required by DT-D3.1 §11 for Exchange group keyboard-nav and click behavior QA.
// DO NOT remove without updating the DT-D3.1 closeout report.
export const ExchangeGroupValidation = {
  name: 'VAL-XCH-01 — Exchange Group Behavior [QA FIXTURE]',
  parameters: {
    docs: {
      description: {
        story:
          '⚠️ QA FIXTURE ONLY — not a production usage pattern. ' +
          'Three RadioCardExchange cards sharing name="val-xch-group" form a native radio group: ' +
          '2 enabled (opt-a defaultChecked, opt-c) + 1 disabled (opt-b) between them. ' +
          'Test: Tab into group → opt-a receives focus. ' +
          'Arrow keys ↓/→ advance, ↑/← retreat, skipping the disabled opt-b. ' +
          'Re-clicking opt-a while checked leaves it checked (no extra change event). ' +
          'Clicking opt-c selects it and deselects opt-a.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 360 }}>
      <SLabel>⚠️ QA Fixture — name=&quot;val-xch-group&quot; (true native radio group)</SLabel>
      <RadioCardExchange
        name="val-xch-group"
        value="opt-a"
        defaultChecked
        label="OKX — Opt A (enabled, defaultChecked)"
        logo={<OKX />}
      />
      <RadioCardExchange
        name="val-xch-group"
        value="opt-b"
        disabled
        label="OKX — Opt B (disabled — arrow nav must skip)"
        logo={<OKX />}
      />
      <RadioCardExchange
        name="val-xch-group"
        value="opt-c"
        label="OKX — Opt C (enabled)"
        logo={<OKX />}
      />
    </div>
  ),
};

// ── Dark Theme ─────────────────────────────────────────────────────────────────
export const DarkTheme = {
  name: 'Dark Theme',
  parameters: {
    backgrounds: { default: 'dark' },
    docs: { description: { story: 'I-28: disabled indicator uses --radio-border-disabled (Dark #5C5C5C vs default #515567). Difference is visible here.' } },
  },
  render: () => (
    <div
      data-color-mode="dark"
      style={{ padding: 24, background: '#1a1a2e', borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <SLabel style={{ color: '#aaa' }}>Dark mode — verify disabled indicator #5C5C5C vs enabled border #515567</SLabel>
      <RadioCard name="dk-1" value="a" label="Default / Off" />
      <RadioCard name="dk-2" value="a" defaultChecked label="Default / On" />
      <RadioCard name="dk-3" value="a" disabled label="Disabled / Off (indicator: radio-border-disabled)" />
      <RadioCard name="dk-4" value="a" disabled defaultChecked label="Disabled / On (indicator: radio-border-disabled)" />
    </div>
  ),
};
