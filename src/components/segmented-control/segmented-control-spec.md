# Segmented Control (tabs) — Component Spec

Status: local implementation, Storybook-only. Not exported from `src/index.js`. Contrast findings F1–F3 and the hover fill are fixed and verified in rendered Storybook, and the matching Figma variables are synced (see "Contrast findings F1–F3 and hover fill"). Other release checks remain open and release readiness is not declared. Figma prototype run: **NOT VERIFIED**.

Source: Figma `Design System Scalable V.2.1.0` (`0aVnOgjVWH1YL8JCnjXTBi`) → page Segmented Control (`2210:17085`), container `↳segmented-control` (`2210:17103`), items `↳segmented-control-items` (`2210:17122`). Handoff: A2.4 DT Handoff Specification; decisions: A2.3 §11.

This is a dedicated tabs component. It switches between associated content panels. It is not a filter and is separate from Button Group (behaviour reference only; Button Group is unchanged).

## Files

| File | Purpose |
|---|---|
| `SegmentedControl.jsx` | Component |
| `SegmentedControl.css` | Styles (tokens only) |
| `SegmentedControl.stories.jsx` | Local Storybook stories (`Components/Segmented Control/General`) |
| `segmented-control-dom-check.js` | Dependency-free accessible-name / association check |
| `segmented-control-spec.md` | This spec |

## API

```jsx
<SegmentedControl
  label="View"                 // visible tablist label (↳label-key); or use aria-label
  type="default"               // 'default' | 'left-icon' | 'only-icon'
  defaultValue="overview"      // uncontrolled initial value
  tabs={[
    { value: 'overview', label: 'Overview', icon: <Icon size={20} />, ariaLabel: 'Overview', disabled: false, panel: <Overview /> },
    { value: 'activity', label: 'Activity', panel: <Activity /> },
  ]}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tabs` | `Tab[]` | `[]` | 2 or 3 tabs. Other counts warn in development. |
| `type` | `'default' \| 'left-icon' \| 'only-icon'` | `'default'` | Figma Type axis. Applies to all tabs. |
| `value` / `onChange` | `string\|number` / `(value) => void` | — | Controlled. `value !== undefined` means controlled. |
| `defaultValue` | `string\|number` | first enabled tab | Uncontrolled initial selection. |
| `label` | `string` | — | Visible label via `LabelKey`; names the tablist (`aria-labelledby`). |
| `aria-label` | `string` | — | Required tablist name when `label` is not used. |
| `id` | `string` | generated | Id prefix for tabs and panels. |
| `className`, `panelClassName` | `string` | — | Root class; class added to every panel wrapper. |

`Tab`: `value` (unique), `label`, `icon` (20×20 slot, rendered `aria-hidden`), `ariaLabel` (required for `only-icon`), `disabled`, `panel`.

Not in the API: Show Triple / Label booleans from the Figma container map to `tabs.length` (2 or 3) and the presence of `label`.

## Ownership

- Consumer supplies panel content (`tabs[].panel`), panel-internal state, and the controlled value.
- Component handles ids, `aria-controls` / `aria-labelledby`, selection, roving tab stop, keyboard, and panel visibility.
- Inactive panels stay mounted and are hidden with the `hidden` attribute. Consumer content is never unmounted or re-created by switching tabs (T4). Panel spacing belongs to the consumer.

## Behaviour

- Exactly one tab has `aria-selected="true"` and exactly one panel is visible.
- Pointer: clicking an unselected enabled tab selects it and fires `onChange` once. Clicking the active tab does nothing: no deselect, no panel close, no duplicate `onChange`. Clicking a disabled tab does nothing and does not take focus.
- Keyboard (manual activation): Left / Right move focus to the previous / next enabled tab with wrap. Home / End move focus to the first / last enabled tab. None of these switch panels. Enter and Space activate the focused tab. Disabled tabs are skipped. Up / Down are unused.
- Tab order: one tab stop in the tablist (the selected tab, or the focused tab while focus is inside). Tab then moves to the visible panel. A visible panel with no focusable content gets `tabindex="0"`; otherwise its content is the next stop.

## Edge-case defaults (DT defaults, open for review)

| Case | Default |
|---|---|
| No `defaultValue` | First enabled tab selected (first tab if none enabled). Development warning. |
| `defaultValue` disabled | Selected anyway; Active look kept; warning. |
| `defaultValue` matches no tab | No tab selected, all panels hidden; warning. |
| Controlled `value` matches no tab | No tab selected, all panels hidden; component does not guess; warning. |
| Selected tab becomes disabled | Panel and Active appearance kept. Selection does not change. Keyboard entry proposes the **first enabled tab** as the focus target and does not activate it. Logged once on the transition. |
| No enabled tabs | No tab stop; the tablist is skipped by Tab. Warning. |
| Focus leaves the tablist | Roving stop resets to the selected tab (or first enabled tab as above). |
| Duplicate `value` | Development error. |
| Icon-only tab without `ariaLabel` | Development error naming the tab. Accessible name is never derived from the icon or value. |
| Missing tablist name | Development error. |

Warnings are emitted once per instance and only when `process.env.NODE_ENV !== 'production'`.

## Accessibility

- `role="tablist"` (`aria-orientation="horizontal"`) named by `label` or `aria-label`. Tabs are `<button role="tab">` with `aria-selected`, `aria-controls`, and `aria-disabled` for disabled tabs. Panels are `role="tabpanel"` with `aria-labelledby` pointing to the tab.
- Names: text tabs are named by their text. Icon-only tabs use `ariaLabel`. Icons are `aria-hidden`.
- Focus: keyboard-only (`:focus-visible`), `2px solid` outline, `2px` offset, colour `--color-icon-strong`, radius follows the tab. The track has `overflow: visible` and the focused tab is raised (`z-index: 1`) so the ring is not clipped by the track or the neighbouring pill shadow. The ring (4px reach) fits inside the track padding plus gap.
- Reduced motion: transitions removed under `prefers-reduced-motion: reduce`.
- Forced colors: selected tab gets a `ButtonText` outline; disabled uses `GrayText`; focus uses `Highlight`.

## Geometry (from Figma)

Label above track gap 6. Track: padding 4, gap 4, radius 10, height 36, items grow equally. Tab: height 28, padding 4, gap 6, radius 6, icon 20×20, text Open Sans SemiBold 14 / 143%.

## Tokens

| Use | Token |
|---|---|
| Track | `--segmented-ctrl-bg-track` |
| Active pill fill | `--nested-seg-ctrl-bg-active` |
| Hover item fill (enabled, unselected) | `--nested-seg-ctrl-bg-hover` → `--color-surface-soft-alt` (Figma `nested-seg-ctrl/bg/hover`, `VariableID:4273:257`, approved alias `surface/neutral/soft-alt`; Light `#ebecef`, Dark `#515567`). Matches Figma. |
| Active pill shadow | `var(--shadow-components-toggle-switch)` (existing value; no new alias; not applied to Switch) |
| Text default / hover / active / disabled | `--nested-seg-ctrl-text-default` / `-hover` / `-active` / `-disabled` (default and hover match Figma) |
| Icon default / hover / active / disabled | `--nested-seg-ctrl-icon-default` / `-hover` / `-active` / `-disabled` (default matches Figma) |
| Radius | `--radius-10` (track), `--radius-6` (tab) |
| Spacing | `--spacing-4`, `--spacing-6` |
| Type | `--text-style-body-medium-md-*` |
| Focus | `--color-icon-strong` (via local `--_sc-focus-color`) |

Dark values flip through the L2 `[data-theme="dark"]` overrides (requires `data-theme` on `<html>`, as Storybook does).

## Contrast findings F1–F3 and hover fill — fixed, Figma and Storybook in sync

Three Segmented Control L3 aliases were repointed to existing semantic tokens, and a hover fill token was added. No shared semantic token, primitive or other component was changed. `tokens.css` and `tokens.json` are in sync, and the Figma variables were updated to match.

| Finding | Token (Figma variable) | Alias (Figma and code) | Resolved Light / Dark | Before (alias; contrast L / D) | Rendered now (L / D) | Threshold |
|---|---|---|---|---|---|---|
| F1 default text | `--nested-seg-ctrl-text-default` (`2609:4543`) | `text/neutral/default` | `#333333` / `#ccced7` | `text/neutral/muted`; 3.95 / 4.93 | 11.78 / 8.48 | 4.5:1 |
| F2 hover text | `--nested-seg-ctrl-text-hover` (`2609:4545`) | `text/neutral/strong` | `#1c1c1c` / `#ffffff` | `text/neutral/subtle`; 2.35 / 2.76 | 15.89 / 13.31 | 4.5:1 |
| F3 default icon | `--nested-seg-ctrl-icon-default` (`2609:4539`) | `icon/sub` | `#5c5c5c` / `#ccced7` | `icon/soft`; 2.35 / 4.93 | 6.23 / 8.48 | 3:1 |
| Hover fill | `--nested-seg-ctrl-bg-hover` (`4273:257`) | `surface/neutral/soft-alt` | `#ebecef` / `#515567` | none (first set to `surface/neutral/soft`, then corrected) | see below | n/a |

Ratios are rendered Storybook colors against the effective track background (`--segmented-ctrl-bg-track`: Light `#f6f7f8`, Dark `#2d2f39`) in the built Storybook, for Default, Left Icon and Only Icon. Hover icon is unchanged (`icon/sub`, 6.23 / 8.48). Selected, disabled, focus, layout and keyboard behavior are unchanged.

**Figma and Storybook match.** After the Figma sync, `nested-seg-ctrl/text/default`, `text/hover`, `icon/default` and `bg/hover` alias the same semantic tokens as the code and resolve to the same colors in Light and Dark (table above; read back from Figma and compared with the Storybook values). The three Hover item variants (`2210:17130`, `2210:17132`, `2210:17135`) remain bound to `nested-seg-ctrl/bg/hover`. Hover icon stays `icon/sub` and Active icon stays `icon/strong` in both. The earlier code-versus-Figma differences and the pending hover re-alias are resolved.

**Hover item background (approved: `surface/neutral/soft-alt`).** The approved Hover fill is `--nested-seg-ctrl-bg-hover`, aliased to `--color-surface-soft-alt`. It was first set to `surface/neutral/soft` and corrected, because that token matched the track and gave no usable cue. It applies only to enabled, unselected items on hover (the three Hover item variants in Figma, one per type). Default, Active and Disabled backgrounds, the track, the Active pill and shadow, focus, layout and keyboard behavior are unchanged. Hover text stays `text/strong` and hover icon stays `icon/sub`; Active icon stays `icon/strong`.

Verified in the built Storybook (resolved colors):

| | Light | Dark |
|---|---|---|
| Hover fill | `#ebecef` | `#515567` |
| Hover fill vs track (`#f6f7f8` / `#2d2f39`) | 1.10:1 | 1.80:1 |
| Hover text on hover fill | 14.43:1 (`#1c1c1c`) | 7.38:1 (`#ffffff`) |
| Hover icon on hover fill | 5.66:1 (`#5c5c5c`) | 4.70:1 (`#ccced7`) |

All pass the 4.5:1 (text) and 3:1 (icon) targets. Only Icon hover is now visibly distinct from Default in both themes (fill changes by up to 11/255 per channel in Light and 47/255 in Dark, where Default is transparent over the track). The change is stronger in Dark than in Light; Light is a subtle, soft fill. Previously (`surface/neutral/soft`) the cue was 1.02:1 in Light and none in Dark.

**Still open (the color sync does not close these):** Figma prototype run (NOT VERIFIED), screen-reader pass, true browser zoom, REL-1 to REL-4, and sticky-overlay obscuring. Completing the color sync is not a release-readiness decision.

## Accessible name check

`segmented-control-dom-check.js` exports `runSegmentedControlDomCheck(root)` returning `{ pass, tablists, tabs, failures }`. It fails if any `[role="tab"]` has an empty accessible name or any `[role="tablist"]` has none, and also checks single selection, `aria-controls` / `aria-labelledby` resolution, one visible panel, and `aria-hidden` icons. The "Accessible name check (DOM)" story runs it live; paste the function into a console to run it on any page.

## Stories (`Components/Segmented Control/General`)

Sidebar: Components → Segmented Control → General. Story IDs use the prefix `components-segmented-control-general--` (for example `components-segmented-control-general--playground`).

Playground, Two Tabs, Three Tabs, Left Icon, Only Icon, Without visible label (aria-label), Controlled, Disabled tab, Edge case: selected tab becomes disabled, Edge case: no enabled tabs, Panel state preserved, State matrix (types × tabs × states), Accessible name check (DOM).

## Not decided / out of scope

Public export from `src/index.js` (not approved), vertical orientation, more than 3 tabs, lazy panels (pass `panel` conditionally in controlled mode), automatic activation on focus.
