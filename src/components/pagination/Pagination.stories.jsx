import React, { useEffect, useRef, useState } from 'react';
import Pagination from './Pagination.jsx';
import { runPaginationDomCheck } from './pagination-dom-check.js';

// ─────────────────────────────────────────────────────────────────────────────
// Pagination — local Storybook stories
// Figma: Design System Scalable V.2.1.0 → ↳pagination-group (2227:12933), ↳pagination-cells (2158:18124)
// Spec: pagination-spec.md (A2 final decision sheet 2026-12-23 + page-size decision record)
// Local preview only. Not exported from src/index.js. Release readiness is NOT declared.
// ─────────────────────────────────────────────────────────────────────────────

export default {
  title: 'Components/Pagination/General',
  component: Pagination,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
**Pagination** moves through a paged list in place (buttons and a callback, no links). Reuses Button, CompactSelect, DropdownList and DropdownOption; only the page cell is new.

**Desktop:** page info, First / Previous / seven-slot page window / Next / Last, rows per page. **Mobile:** page-jump select and rows select above Previous, a five-slot window and Next. Boundary controls stay in place and become disabled; they are never hidden.

**Layout switch (candidate):** Layout auto switches at a container width of 1024px. 1024 is a candidate, not a locked decision; the Breakpoint Fit story shows the measured fit.

**Keyboard:** Tab follows the visual order. In the select menus Up / Down move focus, Enter or Space select and close, Escape closes with no change, and focus returns to the trigger. Home, End, PageUp and PageDown are not part of this version.

**Not included (not approved):** live-region announcement, numeric "Go to page" entry and list virtualization for very large page counts.

Selected Dark colors come from Pagination-scoped token overrides. Release readiness is not declared; see the QA notes in the spec.
        `,
      },
    },
  },
};

// ── Fixtures ──────────────────────────────────────────────────────────────────

function Controlled({ initialPage = 1, initialSize = 10, totalItems, ...rest }) {
  const [page, setPage] = useState(initialPage);
  const [size, setSize] = useState(initialSize);
  return (
    <Pagination
      page={page}
      pageSize={size}
      totalItems={totalItems}
      onPageChange={setPage}
      onPageSizeChange={(s, next) => {
        setSize(s);
        setPage(next);
      }}
      {...rest}
    />
  );
}

const Frame = ({ width = 1104, pad = 0, label, fixed = false, children }) => (
  <div style={fixed ? { width: width + pad * 2 } : { width: '100%', maxWidth: width + pad * 2 }}>
    {label && (
      <div style={{ font: '12px/16px sans-serif', color: 'var(--color-text-default)', marginBottom: 8 }}>
        {label}
      </div>
    )}
    <div style={{ width, maxWidth: fixed ? 'none' : '100%', padding: `0 ${pad}px`, boxSizing: 'content-box' }}>{children}</div>
  </div>
);

const Stack = ({ children, gap = 32 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap, width: '100%', alignItems: 'flex-start' }}>
    {children}
  </div>
);

const pages = (n, size = 10) => n * size;

// Shows the measured fit mode and whether any control overflows the nav. For QA in the real font.
function FitReadout() {
  const ref = useRef(null);
  const [text, setText] = useState('');
  useEffect(() => {
    const t = setTimeout(() => {
      const nav = ref.current?.parentElement?.querySelector('nav.pagination');
      if (!nav) return;
      const over = nav.scrollWidth > nav.clientWidth;
      setText(`fit=${nav.getAttribute('data-fit')} · nav ${nav.clientWidth}px · overflow=${over}`);
    }, 150);
    return () => clearTimeout(t);
  }, []);
  return (
    <div ref={ref} data-testid="fit-readout" style={{ font: '11px/14px monospace', color: 'var(--color-text-default)', marginTop: 6 }}>
      {text}
    </div>
  );
}

// ── Stories ───────────────────────────────────────────────────────────────────

export const Playground = {
  args: {
    page: 2,
    pageSize: 10,
    totalItems: 160,
    type: 'basic',
    layout: 'desktop',
    advanced: true,
    showFirstLast: true,
    showPrevNext: true,
    disabled: false,
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['basic', 'full-radius'] },
    layout: { control: 'inline-radio', options: ['auto', 'desktop', 'mobile'] },
    page: { control: { type: 'number', min: 1 } },
    pageSize: { control: 'select', options: [100, 50, 20, 10, 5] },
    totalItems: { control: { type: 'number', min: 0 } },
    onPageChange: { control: false },
    onPageSizeChange: { control: false },
    pageSizeOptions: { control: false },
  },
  render: ({ page, pageSize, totalItems, layout, ...rest }) => (
    <Frame width={layout === 'mobile' ? 328 : 1104}>
      <Controlled
        key={`${page}-${pageSize}-${totalItems}-${layout}`}
        initialPage={page}
        initialSize={pageSize}
        totalItems={totalItems}
        layout={layout}
        {...rest}
      />
    </Frame>
  ),
};

export const Desktop = {
  render: () => (
    <Stack>
      <Frame label="Basic · page 2 of 16 · 1104px">
        <Controlled initialPage={2} initialSize={10} totalItems={160} layout="desktop" />
      </Frame>
      <Frame label="Full Radius · page 2 of 16 · 1104px">
        <Controlled initialPage={2} initialSize={10} totalItems={160} layout="desktop" type="full-radius" />
      </Frame>
      <Frame label="Basic · page 8 of 16 (1 … 7 8 9 … 16)">
        <Controlled initialPage={8} initialSize={10} totalItems={160} layout="desktop" />
      </Frame>
      <Frame label="Basic · page 15 of 16 (1 … 12 13 14 15 16)">
        <Controlled initialPage={15} initialSize={10} totalItems={160} layout="desktop" />
      </Frame>
      <Frame label="Basic · 7 pages (all pages, no ellipsis)">
        <Controlled initialPage={4} initialSize={10} totalItems={70} layout="desktop" />
      </Frame>
    </Stack>
  ),
};

export const Mobile = {
  render: () => (
    <Stack>
      <Frame width={328} label="Page 1 of 16">
        <Controlled initialPage={1} initialSize={5} totalItems={80} layout="mobile" />
      </Frame>
      <Frame width={328} label="Page 3 of 16 (1 2 [3] … 16)">
        <Controlled initialPage={3} initialSize={5} totalItems={80} layout="mobile" />
      </Frame>
      <Frame width={328} label="Page 10 of 16 (1 … [10] … 16)">
        <Controlled initialPage={10} initialSize={5} totalItems={80} layout="mobile" />
      </Frame>
      <Frame width={328} label="Page 14 of 16 (1 … [14] 15 16)">
        <Controlled initialPage={14} initialSize={5} totalItems={80} layout="mobile" />
      </Frame>
      <Frame width={328} label="Page 16 of 16 · Full Radius">
        <Controlled initialPage={16} initialSize={5} totalItems={80} layout="mobile" type="full-radius" />
      </Frame>
      <Frame width={328} label="5 pages: every page shown, page jump hidden">
        <Controlled initialPage={2} initialSize={5} totalItems={25} layout="mobile" />
      </Frame>
    </Stack>
  ),
};

export const Boundaries = {
  render: () => (
    <Stack>
      <Frame label="Desktop · page 1 of 16: First and Previous disabled in place">
        <Controlled initialPage={1} initialSize={10} totalItems={160} layout="desktop" />
      </Frame>
      <Frame label="Desktop · page 16 of 16: Next and Last disabled in place">
        <Controlled initialPage={16} initialSize={10} totalItems={160} layout="desktop" />
      </Frame>
      <Frame label="Desktop · whole control disabled">
        <Controlled initialPage={5} initialSize={10} totalItems={160} layout="desktop" disabled />
      </Frame>
      <Frame width={328} label="Mobile · page 1 of 16: Previous disabled in place">
        <Controlled initialPage={1} initialSize={5} totalItems={80} layout="mobile" />
      </Frame>
      <Frame width={328} label="Mobile · page 16 of 16: Next disabled in place">
        <Controlled initialPage={16} initialSize={5} totalItems={80} layout="mobile" />
      </Frame>
    </Stack>
  ),
};

export const SinglePage = {
  parameters: {
    docs: {
      description: {
        story:
          'One page: navigation and "Page 1 of 1" are omitted. Rows per page stays only if another enabled size splits the data into more than one page (items above the smallest size). Otherwise nothing renders.',
      },
    },
  },
  render: () => (
    <Stack>
      <Frame label="Desktop · 12 items at 20 / page: only Rows per page remains (10 / page would give 2 pages)">
        <Controlled initialPage={1} initialSize={20} totalItems={12} layout="desktop" />
      </Frame>
      <Frame width={328} label="Mobile · 12 items at 20 / page: only Rows per page remains">
        <Controlled initialPage={1} initialSize={20} totalItems={12} layout="mobile" />
      </Frame>
      <Frame label="Desktop · 5 items at 5 / page: renders nothing (container below is empty)">
        <div data-testid="single-empty-desktop" style={{ minHeight: 1, outline: '1px dashed var(--color-border-default)' }}>
          <Controlled initialPage={1} initialSize={5} totalItems={5} layout="desktop" />
        </div>
      </Frame>
      <Frame width={328} label="Mobile · 5 items at 5 / page: renders nothing">
        <div data-testid="single-empty-mobile" style={{ minHeight: 1, outline: '1px dashed var(--color-border-default)' }}>
          <Controlled initialPage={1} initialSize={5} totalItems={5} layout="mobile" />
        </div>
      </Frame>
    </Stack>
  ),
};

export const LongNumbers320 = {
  name: 'Long Numbers at 320px',
  parameters: {
    docs: {
      description: {
        story:
          'Content-sized cells (minimum 32px). The row first tries gap 8, then gap 4, then the fallback Previous / current page / Next. The 320px screen leaves 286px for content (17px side padding). Every page stays reachable through the page jump. The fit depends on the real Open Sans metrics; the readout under each frame shows the measured mode.',
      },
    },
  },
  render: () => (
    <Stack>
      <Frame fixed width={286} pad={17} label="320px screen · 12,345 pages · page 6,173 (design: row fits at gap 4)">
        <Controlled initialPage={6173} initialSize={10} totalItems={pages(12345)} layout="mobile" />
        <FitReadout />
      </Frame>
      <Frame fixed width={286} pad={17} label="320px screen · 123,456 pages · page 61,729 (design: fallback)">
        <Controlled initialPage={61729} initialSize={10} totalItems={pages(123456)} layout="mobile" />
        <FitReadout />
      </Frame>
      <Frame fixed width={286} pad={17} label="320px screen · 16 pages · page 10 (gap 8)">
        <Controlled initialPage={10} initialSize={10} totalItems={160} layout="mobile" />
        <FitReadout />
      </Frame>
    </Stack>
  ),
};

export const LargePageCounts = {
  parameters: {
    docs: {
      description: {
        story:
          'Large counts on Desktop and Mobile. Above 1,000 pages the page-jump menu is windowed (only nearby rows are in the DOM); at or below 1,000 it renders every page.',
      },
    },
  },
  render: () => (
    <Stack>
      <Frame label="Desktop · 12,345 pages · page 6,173">
        <Controlled initialPage={6173} initialSize={10} totalItems={pages(12345)} layout="desktop" />
      </Frame>
      <Frame label="Desktop · 123,456 pages · page 61,729">
        <Controlled initialPage={61729} initialSize={10} totalItems={pages(123456)} layout="desktop" />
      </Frame>
      <Frame width={360} label="Mobile 360 · 100 pages · page 50 (page jump scrolls)">
        <Controlled initialPage={50} initialSize={10} totalItems={pages(100)} layout="mobile" />
      </Frame>
    </Stack>
  ),
};

export const BreakpointFit = {
  parameters: {
    docs: {
      description: {
        story:
          'Layout auto, container widths around the 1024px candidate. Each frame is a container of the stated width; the layout is chosen from the measured container width. 1024 is a candidate only.',
      },
    },
  },
  render: () => (
    <Stack gap={24}>
      {[1280, 1100, 1024, 1023, 900, 768, 600].map((w) => (
        <Frame key={w} width={w} label={`Container ${w}px · layout auto`}>
          <Controlled initialPage={8} initialSize={10} totalItems={160} layout="auto" />
        </Frame>
      ))}
    </Stack>
  ),
};

const openByLabel = (canvasElement, prefix) => {
  const btn = Array.from(canvasElement.querySelectorAll('button[aria-label]')).find((b) =>
    b.getAttribute('aria-label').startsWith(prefix)
  );
  if (btn) btn.click();
};

export const MenuRowsOpenDesktop = {
  name: 'Rows Per Page Menu Open (Desktop)',
  play: async ({ canvasElement }) => openByLabel(canvasElement, 'Rows per page'),
  render: () => (
    <Frame label="Desktop · rows menu open above the trigger, 5 / page Selected" width={1104}>
      <div style={{ paddingTop: 250 }}>
        <Controlled initialPage={2} initialSize={5} totalItems={80} layout="desktop" />
      </div>
    </Frame>
  ),
};

export const MenuRowsOpenMobile = {
  name: 'Rows Per Page Menu Open (Mobile)',
  play: async ({ canvasElement }) => openByLabel(canvasElement, 'Rows per page'),
  render: () => (
    <Frame width={328} label="Mobile · rows menu open">
      <div style={{ paddingTop: 250 }}>
        <Controlled initialPage={2} initialSize={5} totalItems={80} layout="mobile" />
      </div>
    </Frame>
  ),
};

export const MenuPageJumpOpenMobile = {
  name: 'Page Jump Menu Open (Mobile)',
  play: async ({ canvasElement }) => openByLabel(canvasElement, 'Go to page'),
  render: () => (
    <Frame width={328} label="Mobile · page 10 of 16: pages 8–12 visible, 10 Selected">
      <div style={{ paddingTop: 250 }}>
        <Controlled initialPage={10} initialSize={5} totalItems={80} layout="mobile" />
      </div>
    </Frame>
  ),
};

export const MenuPageJumpOpenLargeCount = {
  name: 'Page Jump Menu Open (Large Count)',
  parameters: {
    docs: {
      description: {
        story:
          'Above 1,000 pages the Go to page menu renders only the rows around the scroll position (windowed). Every page stays reachable; options carry aria-posinset and aria-setsize.',
      },
    },
  },
  play: async ({ canvasElement }) => openByLabel(canvasElement, 'Go to page'),
  render: () => (
    <Frame width={328} fixed label="Mobile · 123,456 pages · page 61,729 (windowed menu)">
      <div style={{ paddingTop: 250 }}>
        <Controlled initialPage={61729} initialSize={10} totalItems={pages(123456)} layout="mobile" />
      </div>
    </Frame>
  ),
};

export const AccessibleNameCheck = {
  name: 'Accessible Name Check',
  parameters: {
    docs: {
      description: {
        story:
          'Dependency-free DOM check (pagination-dom-check.js). Reports the nav name, control names, aria-current count, ellipsis semantics and select names.',
      },
    },
  },
  render: () => <DomCheckBoard />,
};

function DomCheckBoard() {
  const ref = useRef(null);
  const [result, setResult] = useState(null);
  useEffect(() => {
    const t = setTimeout(() => ref.current && setResult(runPaginationDomCheck(ref.current)), 50);
    return () => clearTimeout(t);
  }, []);
  return (
    <div ref={ref} style={{ width: '100%' }}>
      <Stack>
        <Frame label="Desktop">
          <Controlled initialPage={8} initialSize={10} totalItems={160} layout="desktop" aria-label="Pagination, desktop" />
        </Frame>
        <Frame width={328} label="Mobile">
          <Controlled initialPage={10} initialSize={5} totalItems={80} layout="mobile" aria-label="Pagination, mobile" />
        </Frame>
        <pre
          data-testid="dom-check-result"
          style={{ font: '12px/16px monospace', color: 'var(--color-text-default)', margin: 0 }}
        >
          {result ? JSON.stringify(result, null, 2) : 'running…'}
        </pre>
      </Stack>
    </div>
  );
}
