import React, { useEffect, useState } from 'react';
import SegmentedControl from './SegmentedControl.jsx';
import { runSegmentedControlDomCheck } from './segmented-control-dom-check.js';
import SearchIcon from '../../icons/SearchIcon.jsx';
import CalendarIcon from '../../icons/CalendarIcon.jsx';
import Rose from '../../icons/Rose.jsx';

// ─────────────────────────────────────────────────────────────────────────────
// Segmented Control (tabs) — local Storybook stories
// Figma: Design System Scalable V.2.1.0 → ↳segmented-control (2210:17103), ↳segmented-control-items (2210:17122)
// Spec: segmented-control-spec.md
// Local preview only. Not exported from src/index.js. Release readiness not declared (see description).
// ─────────────────────────────────────────────────────────────────────────────

export default {
  title: 'Components/Segmented Control/General',
  component: SegmentedControl,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
**Segmented Control (tabs)** switches between associated content panels. It is not a filter and not Button Group.

Consumer supplies panel content (\`tabs[].panel\`). The component owns the tablist, ids, ARIA association, selection and panel visibility.
Inactive panels stay mounted and are hidden, so consumer state is preserved.

**Keyboard (manual activation):** Left / Right and Home / End move focus only. Enter / Space activates the focused tab. Disabled tabs are skipped.
Clicking the active tab does nothing (no deselect, no duplicate \`onChange\`).

**Names:** the tablist needs \`label\` or \`aria-label\`. Icon-only tabs require \`ariaLabel\`. Icons are decorative.

**Contrast F1–F3 fixed.** Default text 11.78:1 (Light) / 8.48:1 (Dark), hover text 15.89:1 / 13.31:1, default icon 6.23:1 / 8.48:1. The hover fill (--nested-seg-ctrl-bg-hover, surface/neutral/soft-alt) makes Only Icon hover visibly distinct in Light and Dark; hover text and icon contrast stay above 4.5:1 and 3:1 on it. Figma and Storybook now match in Light and Dark for text/default, text/hover, icon/default and bg/hover. Other release checks remain open; release readiness is not declared.

Figma prototype run: NOT VERIFIED.
        `,
      },
    },
  },
};

// ── Fixtures ──────────────────────────────────────────────────────────────────

const text = (s) => <p style={{ margin: '12px 0 0', font: 'var(--text-style-body-medium-md-font-size) var(--text-style-body-medium-md-font-family)' }}>{s}</p>;

const ICONS = {
  a: <SearchIcon size={20} />,
  b: <CalendarIcon size={20} />,
  c: <Rose size={20} />,
};

const two = (extra = {}) => [
  { value: 'overview', label: 'Overview', icon: ICONS.a, ariaLabel: 'Overview', panel: text('Overview panel content.'), ...extra.a },
  { value: 'activity', label: 'Activity', icon: ICONS.b, ariaLabel: 'Activity', panel: text('Activity panel content.'), ...extra.b },
];

const three = (extra = {}) => [
  ...two(extra),
  { value: 'settings', label: 'Settings', icon: ICONS.c, ariaLabel: 'Settings', panel: text('Settings panel content.'), ...extra.c },
];

const Frame = ({ children, width = 360 }) => <div style={{ width, maxWidth: '100%' }}>{children}</div>;

// ── Stories ───────────────────────────────────────────────────────────────────

export const Playground = {
  args: { type: 'default', label: 'View', defaultValue: 'overview' },
  argTypes: {
    type: { control: 'inline-radio', options: ['default', 'left-icon', 'only-icon'] },
    label: { control: 'text' },
    tabs: { control: false },
  },
  render: (args) => (
    <Frame>
      <SegmentedControl {...args} aria-label={args.label ? undefined : 'View'} tabs={three()} />
    </Frame>
  ),
};

export const TwoTabs = {
  render: () => (
    <Frame>
      <SegmentedControl label="Two tabs" defaultValue="overview" tabs={two()} />
    </Frame>
  ),
};

export const ThreeTabs = {
  render: () => (
    <Frame>
      <SegmentedControl label="Three tabs" defaultValue="overview" tabs={three()} />
    </Frame>
  ),
};

export const LeftIcon = {
  render: () => (
    <Frame>
      <SegmentedControl type="left-icon" label="Left icon" defaultValue="overview" tabs={three()} />
    </Frame>
  ),
};

export const OnlyIcon = {
  render: () => (
    <Frame>
      <SegmentedControl type="only-icon" label="Icon only" defaultValue="overview" tabs={three()} />
    </Frame>
  ),
};

export const WithoutVisibleLabel = {
  name: 'Without visible label (aria-label)',
  render: () => (
    <Frame>
      <SegmentedControl aria-label="Account sections" defaultValue="overview" tabs={three()} />
    </Frame>
  ),
};

export const Controlled = {
  render: () => {
    const [value, setValue] = useState('activity');
    const [count, setCount] = useState(0);
    return (
      <Frame>
        <SegmentedControl
          label="Controlled"
          value={value}
          onChange={(v) => {
            setValue(v);
            setCount((c) => c + 1);
          }}
          tabs={three()}
        />
        <p data-testid="change-log" style={{ marginTop: 16 }}>
          value: {value} · onChange calls: {count}
        </p>
      </Frame>
    );
  },
};

export const DisabledTab = {
  name: 'Disabled tab',
  render: () => (
    <Frame>
      <SegmentedControl label="Middle tab disabled" defaultValue="overview" tabs={three({ b: { disabled: true } })} />
    </Frame>
  ),
};

export const SelectedTabBecomesDisabled = {
  name: 'Edge case: selected tab becomes disabled',
  parameters: {
    docs: {
      description: {
        story:
          'Disabling the selected tab keeps its panel and Active appearance. The selection does not change. Keyboard entry lands on the first enabled tab, which is only focused, not activated.',
      },
    },
  },
  render: () => {
    const [disabled, setDisabled] = useState(false);
    return (
      <Frame>
        <SegmentedControl
          label="Selected tab can be disabled"
          defaultValue="overview"
          tabs={three({ a: { disabled } })}
        />
        <button type="button" style={{ marginTop: 16 }} onClick={() => setDisabled((d) => !d)} data-testid="toggle-disabled">
          {disabled ? 'Enable' : 'Disable'} the selected tab
        </button>
      </Frame>
    );
  },
};

export const NoEnabledTabs = {
  name: 'Edge case: no enabled tabs',
  parameters: {
    docs: {
      description: {
        story: 'All tabs disabled: the tablist has no tab stop and is skipped by keyboard Tab. A development warning is logged.',
      },
    },
  },
  render: () => (
    <Frame>
      <SegmentedControl
        label="All disabled"
        defaultValue="overview"
        tabs={three({ a: { disabled: true }, b: { disabled: true }, c: { disabled: true } })}
      />
    </Frame>
  ),
};

export const PanelStatePreserved = {
  name: 'Panel state preserved',
  render: () => (
    <Frame>
      <SegmentedControl
        label="Panels stay mounted"
        defaultValue="overview"
        tabs={[
          {
            value: 'overview',
            label: 'Form',
            panel: (
              <div style={{ marginTop: 12 }}>
                <label>
                  Name <input data-testid="panel-input" defaultValue="" />
                </label>
              </div>
            ),
          },
          { value: 'activity', label: 'Other', panel: text('Switch back: the typed value is still there.') },
        ]}
      />
    </Frame>
  ),
};

export const StateMatrix = {
  name: 'State matrix (types × tabs × states)',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const rows = [
      ['default', 'Two tabs', two()],
      ['default', 'Three tabs', three()],
      ['left-icon', 'Two tabs', two()],
      ['left-icon', 'Three tabs', three()],
      ['only-icon', 'Two tabs', two()],
      ['only-icon', 'Three tabs', three()],
      ['default', 'Disabled tab', three({ b: { disabled: true } })],
      ['left-icon', 'Selected disabled', three({ a: { disabled: true } })],
    ];
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 32, padding: 24 }}>
        {rows.map(([type, name, tabs], i) => (
          <SegmentedControl key={i} type={type} label={`${type} · ${name}`} defaultValue="overview" tabs={tabs} />
        ))}
      </div>
    );
  },
};

export const AccessibleNameCheck = {
  name: 'Accessible name check (DOM)',
  parameters: {
    docs: {
      description: {
        story:
          'Dependency-free DOM check (segmented-control-dom-check.js). Fails if any role=tab has an empty accessible name, any role=tablist has none, selection is not exactly one, or aria-controls/aria-labelledby do not resolve.',
      },
    },
  },
  render: () => {
    const [result, setResult] = useState(null);
    useEffect(() => {
      const root = document.getElementById('sc-check-root');
      setResult(runSegmentedControlDomCheck(root));
    }, []);
    return (
      <div>
        <div id="sc-check-root" style={{ display: 'grid', gap: 24, width: 360 }}>
          <SegmentedControl label="Default" defaultValue="overview" tabs={three()} />
          <SegmentedControl type="left-icon" aria-label="Left icon" defaultValue="overview" tabs={two()} />
          <SegmentedControl type="only-icon" label="Icon only" defaultValue="overview" tabs={three()} />
        </div>
        <pre data-testid="dom-check-result" style={{ marginTop: 24 }}>
          {result ? JSON.stringify(result, null, 2) : 'running…'}
        </pre>
      </div>
    );
  },
};
