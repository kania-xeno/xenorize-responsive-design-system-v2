import React from 'react';
import { RadioCardExchange } from './RadioCardExchange.jsx';
import OKX from '../../assets/exchanges/OKX.jsx';

// ─────────────────────────────────────────────────────────────────────────────
// Radio Card Exchange — Public Storybook stories               DT-D3.2 / C2+C4
// Figma: ↳radio-card-exchange ComponentSet node 4048:34217, page ❖ Radio
// 8 variants: State (Default/Hover/Focused/Disabled) × Selected (Off/On)
//
// Asset: OKX logo (icn-exchange-OKX Symbol, Assets V.2.0.0 node 13:3692)
// C4 PASS: Same SVG asset for all 8 variants (Light and Dark). No separate
// dark asset needed. Reuse src/assets/exchanges/OKX.jsx (DT-D3.2 verified).
//
// Three public Radio showcase entries: Radio | Radio Label | Radio Card Exchange.
//
// Open findings (carry forward from DT-D2):
//   #29: border/selected token not applied — Default/On + Focused/On border
//        resolves to border-default as stand-in. Visual sign-off pending.
// ─────────────────────────────────────────────────────────────────────────────

const FIXTURE_LABEL_STYLE = {
  fontFamily: 'var(--font-family-body, "Open Sans", system-ui, sans-serif)',
  fontSize: 10,
  fontWeight: 700,
  color: 'var(--text-neutral-muted, #888)',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  marginBottom: 4,
  display: 'block',
};

function FixtureLabel({ children }) {
  return <span style={FIXTURE_LABEL_STYLE}>{children}</span>;
}

export default {
  title: 'Components/Radio/Radio Card Exchange',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
**RadioCardExchange** — exchange-logo selectable card.

Use on exchange-selection or provider-selection screens where a logo identifies each option.
Figma: ↳radio-card-exchange ComponentSet (node 4048:34217), 8 variants (State × Selected).

The card's accessible name comes from the required \`label\` prop. The logo SVG should be marked \`aria-hidden="true"\` by the consumer — it is decorative.

> **Asset verified (DT-D3.2 C4 PASS)** — \`src/assets/exchanges/OKX.jsx\` matches Figma \`icn-exchange-OKX\` (Assets V.2.0.0, node 13:3692). Same asset for Light and Dark.

> **Known limitation #29** — \`border/selected\` token not applied. Default/On and Focused/On border resolves to \`border-default\` as a stand-in. Visual sign-off pending.
        `,
      },
    },
  },
};

// ── States — all 4 Active-axis states (Hover and Focused are interactive) ─────
export const States = {
  name: 'States',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'All 4 Active-axis states: Default/Off, Default/On (selected), Disabled/Off, Disabled/On. ' +
          'Hover and Focused are interactive — hover or tab into the Default/Off card to trigger those states. ' +
          'Switch the Theme toolbar to verify dark-mode token output.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 360 }}>
      <FixtureLabel>Default / Off</FixtureLabel>
      <RadioCardExchange
        name="xch-states-1"
        value="off"
        label="OKX"
        logo={<OKX />}
      />
      <FixtureLabel>Default / On (selected)</FixtureLabel>
      <RadioCardExchange
        name="xch-states-2"
        value="on"
        defaultChecked
        label="OKX"
        logo={<OKX />}
      />
      <FixtureLabel>Disabled / Off</FixtureLabel>
      <RadioCardExchange
        name="xch-states-3"
        value="dis-off"
        disabled
        label="OKX"
        logo={<OKX />}
      />
      <FixtureLabel>Disabled / On</FixtureLabel>
      <RadioCardExchange
        name="xch-states-4"
        value="dis-on"
        disabled
        defaultChecked
        label="OKX"
        logo={<OKX />}
      />
    </div>
  ),
};
