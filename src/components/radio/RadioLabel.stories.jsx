import React from 'react';
import { RadioLabel } from './RadioLabel.jsx';
import Badge from '../badge/Badge.jsx';

// ─────────────────────────────────────────────────────────────────────────────
// Radio Label — Public Storybook stories                       DT-D3.2 / C2+C3
// Figma: ↳radio-label ComponentSet node 2164:10194, page ❖ Radio
// 8 variants: Active × Description × Flip
//
// Three public Radio showcase entries: Radio | Radio Label | Radio Card Exchange.
// Badge, Sublabel, Description, Link Button, Flip are configurable OPTIONS here.
// C3: All variant axes exposed as story controls — no separate sidebar entries.
// ─────────────────────────────────────────────────────────────────────────────

export default {
  title: 'Components/Radio/Radio Label',
  component: RadioLabel,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
**RadioLabel** — radio button with integrated label row.

Wraps the bare Radio indicator with label, optional sublabel, description, badge, and an action link/button.
Figma: ↳radio-label ComponentSet (node 2164:10194), 8 variants (Active × Description × Flip).

Use the Controls panel to explore all configurable axes:
- **Label** — primary label text (required)
- **Sublabel** — optional secondary label in the label row
- **Description** — optional body text below the label row; clicking it also activates the radio
- **Badge** — show a placeholder badge in the label row (after sublabel)
- **Flip** — moves radio indicator to the right side (Figma: Flip=On)
- **Link Button** — optional link or action below the description; structurally independent of radio selection (DT-D2 OD-04)

> Clicking the link does **not** alter the radio's checked state, and disabling the radio does **not** disable the link.
        `,
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Primary label text (required)',
      table: { category: 'Content' },
    },
    sublabel: {
      control: 'text',
      description: 'Optional secondary label in the label row',
      table: { category: 'Content' },
    },
    description: {
      control: 'text',
      description: 'Optional description below label row. Clicking it also activates the radio.',
      table: { category: 'Content' },
    },
    showBadge: {
      name: 'Badge',
      control: 'boolean',
      description:
        'Show a DS Badge in the label row (after sublabel). ' +
        'Uses <Badge type="basic" badgeStyle="light" color="blue" size="small">. ' +
        'In production, pass any pre-configured <Badge> instance via the badge prop.',
      table: { category: 'Content' },
    },
    flip: {
      control: 'boolean',
      description: 'Radio indicator on the right side when true (Figma: Flip=On)',
      table: { category: 'Layout' },
    },
    linkLabel: {
      control: 'text',
      description:
        'Link/button text in the description area. Structurally independent of radio selection (OD-04).',
      table: { category: 'Content' },
    },
    disabled: {
      control: 'boolean',
      table: { category: 'State' },
    },
    defaultChecked: {
      control: 'boolean',
      table: { category: 'State' },
    },
  },
  args: {
    label: 'Option label',
    sublabel: '',
    description: '',
    showBadge: false,
    flip: false,
    linkLabel: '',
    disabled: false,
    defaultChecked: false,
  },
};

// ── Playground — all configurable axes exposed as controls ────────────────────
export const Playground = {
  args: {
    label: "What is Xenorize",
    sublabel: "(Optional)",
    description: "Xenorize is automation bot",
    showBadge: true,
    flip: true,
    className: {}
  },
  name:'Playground',
  parameters:{
    docs: {
      description: {
        story:
          'Interactive sandbox. Toggle controls in the Controls panel to explore all RadioLabel variant axes: ' +
          'Sublabel, Description, Badge, Flip, Link Button, Disabled, and checked state. ' +
          'Switch the Theme toolbar (top bar) to verify dark-mode token output.',
      },
    },
  },
  render:({ label, sublabel, description, showBadge, flip, linkLabel, disabled, defaultChecked }) => (
    <RadioLabel
      name="rl-playground"
      value="v"
      label={label}
      sublabel={sublabel || undefined}
      description={description || undefined}
      badge={
        showBadge
          ? (
            /* DT-D3.3: DS Badge replaces styled-span placeholder.
               Figma: ↳badge instance 2164:10226, 39×19px, label "Badge". */
            <Badge
              type="basic"
              badgeStyle="light"
              color="blue"
              size="small"
              label="Badge"
            />
          )
          : undefined
      }
      flip={flip}
      linkLabel={linkLabel || undefined}
      onLinkClick={linkLabel ? () => {} : undefined}
      disabled={disabled}
      defaultChecked={defaultChecked}
    />
  )
};

// ── Full Anatomy — all optional slots simultaneously ──────────────────────────
export const FullAnatomy = {
  name: 'Full Anatomy',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'All optional slots active simultaneously: sublabel, description, badge, and link button. ' +
          'Clicking the description activates the radio; clicking the link does not (OD-04). ' +
          'Switch Theme toolbar to verify dark-mode token output.',
      },
    },
  },
  render: () => (
    <RadioLabel
      name="rl-full"
      value="v"
      defaultChecked
      label="Primary label"
      sublabel="Sublabel text"
      description="Supporting description — clicking here also activates the radio."
      badge={
        /* DT-D3.3: DS Badge replaces styled-span placeholder. */
        <Badge
          type="basic"
          badgeStyle="light"
          color="blue"
          size="small"
          label="Badge"
        />
      }
      linkLabel="View details"
      onLinkClick={() => {}}
    />
  ),
};

// ── Flip=On — radio indicator on right side ───────────────────────────────────
export const FlipOn = {
  name: 'Flip=On',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Radio indicator on the right side (Figma: Flip=On). ' +
          'Label association and click targets are unaffected by layout direction.',
      },
    },
  },
  render: () => (
    <RadioLabel
      name="rl-flip"
      value="v"
      label="Flipped layout"
      sublabel="Indicator is on the right"
      flip
    />
  ),
};
