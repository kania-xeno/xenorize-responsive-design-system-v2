# Pagination — DT implementation spec

Source: A2 final decision sheet (2026-12-23, H0 close-out and H3/H11 decisions) and the page-size decision record (PS-1 to PS-8).
Figma: file `0aVnOgjVWH1YL8JCnjXTBi`, page `❖ Pagination`. `↳pagination-group` `2227:12933`, `↳pagination-cells` `2158:18124`.
Storybook: `Components/Pagination/General`. Local preview only. Not exported from `src/index.js`. **Release readiness is not declared.**

## Reuse (no shared component or shared token changed)

| Part | Component | Pagination-scoped work (in `Pagination.css`) |
|---|---|---|
| First / Previous / Next / Last | `Button` Neutral · Ghost · Small · Only Icon | Desktop icon colour `--pagination-group-icon-nav`; focus ring; hit area |
| Rows per page, page jump | `CompactSelect` `x-small` `basic` | 28px height, caption/regular, 16px chevron, `--shadow-regular-xsmall`, open keeps grey border, hit area |
| Menus | `DropdownList` `height="hug"` + `DropdownOption` | 145px panel, 36px rows, 8px gap, soft border `--color-border-stroke-soft` drawn inside (padding 7 + 1px border = 145×228, rows 129×36), scrolling, placement |
| Page cell | **new** (`.pagination__cell`) | Default / Hover / Selected / Disabled; no Active |
| Icons | `ChevronLeftSmall`, `ChevronRightSmall` (existing); `ChevronDoubleLeft`, `ChevronDoubleRight` (**new**, from Icon System, see below) | |

New icon files `src/icons/ChevronDoubleLeft.jsx` and `ChevronDoubleRight.jsx` were read read-only from the Icon System master (variants `9:2547`, `9:2471`). The master left variant stores right-facing vectors with a horizontal flip on the variant node; the flip is baked into the left paths. Both are used unmirrored (H11 R6).

## API

`page`, `totalItems`, `pageSize`, `pageSizeOptions` (default 100/50/20/10/5), `onPageChange(page)`, `onPageSizeChange(size, nextPage)`, `type` (`basic` | `full-radius`), `layout` (`auto` | `desktop` | `mobile`), `breakpoint` (default 1024, candidate), `showFirstLast`, `showPrevNext`, `advanced`, `disabled`, `locale`, `aria-label` (default "Pagination").
Controlled. No href mode. `nextPage = floor((page - 1) * oldSize / newSize) + 1`, clamped to 1..newTotalPages; one callback per change.

## Behavior

- Desktop window: seven slots (all pages when total ≤ 7): `1 2 3 4 5 … N`, `1 … c-1 c c+1 … N`, `1 … N-4 … N`.
- Mobile window: all pages when total ≤ 5 (page jump hidden); otherwise `1 2 3 … N`, `1 … c … N`, `1 … N-2 N-1 N`; page jump shown.
- Boundary controls are disabled in place, never hidden. Ellipsis: Default look, `aria-hidden`, not focusable.
- Single page: no cells, no Previous/Next, no page info, no page jump. Rows per page stays only if `totalItems` is above the smallest enabled size; otherwise the component renders an empty container.
- Mobile fit: cells are content-sized (min 32px). Gap 8, then gap 4, then fallback Previous / current page / Next. The hidden measuring row is observed, so a web-font swap re-evaluates the fit.
- `layout="auto"` uses the **container** width (not the viewport): Desktop at 1024 and above, Mobile below. 1024 is a candidate.

## Tokens (tokens.css / tokens.json)

`--pagination-cell-{bg,border,text}-{default,hover,selected,disabled}` and `--pagination-group-{text-page-info,icon-nav}` with the aliases from H11 R4. Selected fill, border and label have Pagination-scoped dark overrides to `--prim-brand-stpatrick-900 / 400 / 300`. `pagination-group/bg/default` and `border/default` are not emitted (no node uses them).

## Accessibility

Named `nav` (default "Pagination"); cells named "Page N" with `aria-current="page"`; nav buttons "Go to first / previous / next / last page"; triggers "Go to page, Page N of M" and "Rows per page, 5 / page" (label-in-name); listboxes named "Go to page" / "Rows per page"; options "Page N" / the number. Focus ring: `:focus-visible` only, 2px outline, 2px offset, `--color-icon-strong`, on cells and nav buttons. Forced-colors and reduced-motion blocks included. No live region.
After a cell or nav activation focus stays on that control if it is still enabled, else moves to the Selected cell. Menu selection and Escape return focus to the trigger.
`pagination-dom-check.js` is a dependency-free name check (story "Accessible Name Check").

## DropdownList / CompactSelect keyboard report (PS-7)

| Item | Shared components | In Pagination |
|---|---|---|
| Up / Down between options | missing | built (`MenuPanel`) |
| Enter / Space select | provided by `DropdownOption` | reused |
| Escape closes | partial (`CompactSelect` only when uncontrolled) | built |
| Focus returns to trigger | missing | built |
| Outside click dismiss, no focus steal | missing | built |
| Tab closes the menu | missing | built |
| Positioning | missing | built (above trigger, 6px gap) |
| Trigger role, `aria-controls` | `CompactSelect` default: `role="combobox"`, no `aria-controls` | Opt-in `triggerRole="button"` (native button, `aria-haspopup`, `aria-expanded` kept) and `aria-controls` (set only while the menu is open, pointing at that trigger's own listbox) |

Home / End / PageUp / PageDown are not implemented (not approved). The CompactSelect change adds no key bindings.

## Large page counts (Go to page menu)

Up to 1,000 pages the menu renders every page. Above 1,000 (`MENU_WINDOW_THRESHOLD`) it is windowed inside Pagination: about 26 rows in the DOM (visible rows plus 10 on each side), spacers keep the scroll length exact, rows sit at `7 + index x 44` px. Options carry `aria-posinset` and `aria-setsize` (the rows menu too). Opening centres and focuses the current page; Up / Down move by index across the window; Escape, Tab, Enter / Space and focus return are unchanged. If the focused row scrolls out of the window (wheel or scrollbar), focus moves to the menu container so Escape still works, and Up / Down resume from the last focused page. Known limit: spacer height is `pages x 44` px, so browsers that cap element height (about 17.8M px in Firefox) stop at roughly 400,000 pages.

## CompactSelect (shared) change, opt-in

`CompactSelect` gained two optional props: `triggerRole` (`'combobox'` default, or `'button'` to omit the role attribute) and `aria-controls`. Defaults render the same DOM as before (87 CompactSelect / SelectInline / Dropdown stories compared: no differences).

## Not implemented (not approved or open)

Live region announcement; numeric "Go to page" entry; virtualization of very long page lists; documentation-frame responsive headings.

## Local QA record

See the implementation report for the measured results (passed / failed / not tested).
