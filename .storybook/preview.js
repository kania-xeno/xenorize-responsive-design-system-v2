import React from "react";
import "../src/index.css";

// Wraps every story in a themed surface and applies data-theme to the
// document root so [data-theme="dark"] token overrides in tokens.css
// take full effect.
//
// WHY document.documentElement is required (not just a wrapper div):
// L3 component tokens are declared only in :root, e.g.:
//   --checkbox-card-bg-default: var(--color-surface-white)
// CSS resolves var() references inside custom-property values at their
// *declaration element* (:root). A child [data-theme="dark"] div
// re-declares L2 tokens, but L3 tokens were already frozen to the :root
// light value during inheritance. Setting data-theme on <html> makes
// :root match [data-theme="dark"], so L2 overrides propagate through
// the entire L3 token chain.
const withTheme = (Story, context) => {
  const theme = context.globals.theme || "light";

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
    return () => {
      document.documentElement.removeAttribute("data-theme");
      document.body.removeAttribute("data-theme");
    };
  }, [theme]);

  return React.createElement(
    "div",
    {
      "data-theme": theme,
      style: {
        minHeight: "100vh",
        padding: "24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: theme === "dark" ? "#1b1c22" : "#ffffff",
        transition: "background-color 0.15s ease",
      },
    },
    React.createElement(Story)
  );
};

/** @type {import('@storybook/react-vite').Preview} */
const preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Light / dark theme",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", icon: "sun", title: "Light" },
          { value: "dark", icon: "moon", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    options: {
      storySort: {
        order: [
          'Components',
          [
            // ── Alphabetical component list ──────────────────────────────────
            // Add new components here in alphabetical order.
            // Sub-arrays pin story order inside a group; '*' = remaining in default order.
            'Accordion',
            'Alert',
            'Avatar',
            'Badge',
            'Breadcrumb',
            'Button',
            [
              // Contextual order — not alphabetical.
              // Overview → base → special → related sub-components.
              'Overview',
              'General',
              'Special',
              [
                'General',
                [
                  'Playground',
                  'All Types',
                  'All Sizes',
                  'State Matrix',
                  'Icon Configuration',
                  'Icon Only / Accessible Name',
                  'Custom Icons',
                  'Disabled',
                  'Hover Validation',
                  'Dark Theme',
                  'Native Submit and Reset',
                  'Accessibility / Keyboard Focus',
                  'Content Edge Cases',
                  'Long Label / HUG Width',
                  'Ref Forwarding',
                  '*',
                ],
              ],
              'Button Group',
              ['General', ['Playground', 'Overview', '*']],
              'Button Link',
              ['General', ['Playground', 'Overview', '*']],
              'Compact Button',
              [
                'General',
                [
                  'Playground',
                  'Variants',
                  'Sizes',
                  'Radius',
                  'Disabled',
                  'Icon Compatibility',
                  'Accessible Names',
                  'Keyboard Focus',
                  'Light and Dark',
                  'All Combinations',
                  'Modifiable / Active Exception',
                  'Usage Guidance',
                  '*',
                ],
                '*',
              ],
              '*',
            ],
            'Button Group',
            'Chart Donut',
            'Checkbox',
            [
              'Overview',
              'Checkbox',
              ['Playground', 'States'],
              'Checkbox Label',
              ['Playground', 'Variants'],
              'Checkbox Card',
              ['Playground', 'Types', 'States', 'All Types × States'],
              'Dark Mode',
            ],
            'Date Picker',
            [
              'Overview',
              ['Playground', 'Date Picker', 'Range Picker', 'Disabled', 'Without Footer', 'Dark Theme'],
              'Validation',
              '*',
            ],
            'Drawer',
            [
              'General',
              ['Desktop', 'Mobile', 'Long Content', 'Settings', 'Details', 'Filter', 'Responsive Guidance', '*'],
            ],
            'Dropdown',
            [
              'Overview',
              'Dropdown Items',
              ['Playground', 'Basic', 'Country', 'Avatar', 'Provider', 'Brand', 'Company'],
              'Dropdown List',
              ['Playground', 'Fixed Height', 'Huge Height'],
            ],
            'Info Popover',
            [
              'General',
              [
                // D3.1 — 20-story validation harness (8×Light + 8×Dark 16-variant proof)
                'Playground',
                'All Placements / Light',
                'All Placements / Dark',
                'Appearance Comparison',
                'Title Only',
                'Long Content',
                'No Tail',
                'No Left Icon',
                'No Dismiss',
                'Controlled State',
                'Uncontrolled State',
                'Disabled',
                'Dismiss Button',
                'Escape Dismissal',
                'Outside Click Dismissal',
                'Focus Restoration',
                'Viewport Edge / Flip and Shift',
                'Accessible Relationships',
                'CompactButton / CrossSmall Dependency',
                'Accepted Accessibility Exception',
                '*',
              ],
              '*',
            ],
            'Input Text',
            'Key Component',
            'Modal',
            [
              'Card Modal',
              [
                'Overview',
                'Size / Small', 'Size / Medium', 'Size / Large', 'Size / XSmall (Mobile Bottom Sheet)',
                'Height / Hug Content', 'Height / Short (480px)', 'Height / Tall (640px)', 'Height / Venti (720px)',
                'Header / Basic', 'Header / Left Icon', 'Header / Error', 'Header / Warning', 'Header / Success', 'Header / Information', 'Header / Small Size',
                'Footer / Basic', 'Footer / Stretch', 'Footer / Checkbox', 'Footer / Toggle', 'Footer / Information', 'Footer / Link Button', 'Footer / Primary Only', 'Footer / Primary Disabled',
                'Custom Slot / Header + aria-labelledby', 'Custom Slot / Header + aria-label', 'Custom Slot / Footer',
                'Behaviour / Escape disabled', 'Behaviour / Overlay click disabled', 'Behaviour / Long scrollable content',
                '*',
              ],
              'Status Modal',
              [
                'Variant / Default', 'Variant / Overlay',
                'Status / Error', 'Status / Warning', 'Status / Success', 'Status / Information',
                'Alignment / Horizontal', 'Alignment / Vertical',
                'Content / Title only', 'Content / With secondary action', 'Behaviour / Overlay click disabled',
                '*',
              ],
            ],
            'Pagination',
            [
              'General',
              [
                'Playground',
                'Desktop',
                'Mobile',
                'Boundaries',
                'Single Page',
                'Long Numbers at 320px',
                'Large Page Counts',
                'Breakpoint Fit',
                'Rows Per Page Menu Open (Desktop)',
                'Rows Per Page Menu Open (Mobile)',
                'Page Jump Menu Open (Mobile)',
                'Page Jump Menu Open (Large Count)',
                'Accessible Name Check',
                '*',
              ],
            ],
            'Radio',
            [
              // DT-D3.2: three public entries only — Radio, Radio Label, Radio Card Exchange.
              // QA fixtures moved to Internal/Radio/QA (Radio.stories.jsx).
              'Radio',
              // DT-D3.3: added 'State Matrix — All 8 States' (bare Radio 4×2 fixture).
              ['Component Family — All Types', 'State Matrix — All 8 States', 'Usage Examples', 'API Reference', 'Playground', '*'],
              'Radio Label',
              ['Playground', 'Full Anatomy', 'Flip=On', '*'],
              'Radio Card Exchange',
              ['States', '*'],
            ],
            'Segmented Control',
            'Select',
            [
              'Select Basic',
              ['Playground', 'Default', 'Filled', 'Open', '*'],
              'Compact Select',
              ['Playground', '*'],
              'Compact Select For Input',
              ['Playground', '*'],
              'Select Country',
              ['Playground', '*'],
              'Select Coin',
              ['Playground', '*'],
              'Select Exchange',
              ['Playground', '*'],
              'Select Inline',
              ['Playground', '*'],
            ],
            'Switch',
            ['General', ['Playground', 'Overview', '*']],
            'Tooltip',
            [
              'General',
              ['*'],
              '*',
            ],
            '*',
          ],
          // AS-D2: Assets is a top-level section immediately after Components.
          // Remaining roots (Foundations, Internal when opted in) keep their
          // existing relative order via '*'.
          'Assets',
          ['Country Flags', ['Gallery']],
          '*',
        ],
      },
    },
    backgrounds: {
      default: "white",
      values: [
        { name: "white", value: "#ffffff" },
        { name: "neutral", value: "#f4f4f6" },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
