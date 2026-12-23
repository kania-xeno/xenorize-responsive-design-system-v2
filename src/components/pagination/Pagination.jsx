import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Button from '../button/Button.jsx';
import CompactSelect from '../select/CompactSelect.jsx';
import DropdownList from '../dropdown/DropdownList.jsx';
import DropdownOption from '../dropdown/DropdownOption.jsx';
import ChevronLeftSmall from '../../icons/ChevronLeftSmall.jsx';
import ChevronRightSmall from '../../icons/ChevronRightSmall.jsx';
import ChevronDoubleLeft from '../../icons/ChevronDoubleLeft.jsx';
import ChevronDoubleRight from '../../icons/ChevronDoubleRight.jsx';
import './Pagination.css';

/**
 * Pagination — ↳pagination-group (2227:12933) + ↳pagination-cells (2158:18124)
 * Figma file 0aVnOgjVWH1YL8JCnjXTBi, page ❖ Pagination.
 * Spec: pagination-spec.md (A2 handoff, 2026-12-23).
 *
 * Reuses Button (Neutral · Ghost · Small · Only Icon), CompactSelect (Basic · X-Small),
 * DropdownList (hug, no search) and DropdownOption. Only the page cell is new.
 * Pagination-scoped overrides live in Pagination.css; shared components are not modified.
 *
 * Controlled: the consumer owns `page` and `pageSize`.
 *
 * @param {number}  page                 Current page, 1-based. Clamped to 1..totalPages.
 * @param {number}  totalItems           Total item count. totalPages = max(1, ceil(totalItems / pageSize)).
 * @param {number}  pageSize             Current rows per page.
 * @param {number[]} [pageSizeOptions]   Enabled sizes. Default [100, 50, 20, 10, 5].
 * @param {(page:number)=>void} [onPageChange]
 * @param {(size:number, nextPage:number)=>void} [onPageSizeChange]
 *        One call per size change. nextPage = floor((page - 1) * oldSize / newSize) + 1, clamped to 1..newTotalPages.
 *        A server-driven consumer may ignore nextPage and reset to page 1.
 * @param {'basic'|'full-radius'} [type='basic']   Figma "🧩 Type": cell radius 4px / full.
 * @param {'auto'|'desktop'|'mobile'} [layout='auto']  Figma "📱 Device". auto = by container width.
 * @param {number}  [breakpoint=1024]    Container width at/above which auto uses Desktop. CANDIDATE value, not locked.
 * @param {boolean} [showFirstLast=true] Figma "🥇 First / Last" (Desktop only).
 * @param {boolean} [showPrevNext=true]  Figma "⏭️ Next / Previous" (Desktop only; Mobile always shows them).
 * @param {boolean} [advanced=true]      Figma "🧪 Advanced": page info, page jump and rows-per-page select.
 * @param {boolean} [disabled=false]
 * @param {string}  [locale='en-US']     Number formatting for page numbers.
 * @param {string}  [aria-label='Pagination']  Name of the nav landmark.
 * @param {string}  [className]
 */

export const DEFAULT_PAGE_SIZES = [100, 50, 20, 10, 5];
const MOBILE_FULL_MAX = 5; // <= 5 pages: show every page and hide the page jump

function range(a, b) {
  const out = [];
  for (let i = a; i <= b; i += 1) out.push(i);
  return out;
}

/**
 * Page window. Items are page numbers or 'start' / 'end' (ellipsis).
 * desktop: seven slots; mobile: five slots (all pages when total <= 5).
 */
export function getPageWindow(page, total, mode = 'desktop') {
  if (mode === 'desktop') {
    if (total <= 7) return range(1, total);
    if (page <= 4) return [1, 2, 3, 4, 5, 'end', total];
    if (page >= total - 3) return [1, 'start', ...range(total - 4, total)];
    return [1, 'start', page - 1, page, page + 1, 'end', total];
  }
  if (total <= MOBILE_FULL_MAX) return range(1, total);
  if (page <= 3) return [1, 2, 3, 'end', total];
  if (page >= total - 2) return [1, 'start', total - 2, total - 1, total];
  return [1, 'start', page, 'end', total];
}

/** Keep the first visible row in view when the page size changes. */
export function getNextPageAfterSizeChange(page, oldSize, newSize, totalItems) {
  const newTotal = Math.max(1, Math.ceil(totalItems / newSize));
  const next = Math.floor(((page - 1) * oldSize) / newSize) + 1;
  return Math.min(newTotal, Math.max(1, next));
}

function isDev() {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return false;
  }
}

// ── Menu panel (owned by Pagination: keyboard, dismissal, focus) ─────────────
// Rows per page and Go to page (up to MENU_WINDOW_THRESHOLD pages) render every option.
function MenuPanel({ label, listId, options, selectedValue, onSelect, onEscape, onTab, align }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = el.querySelector('[aria-selected="true"]') || el.querySelector('[role="option"]');
    // DropdownList scrolls the selected row into view at the nearest edge. Centre it in the
    // scrolling panel so the current page has neighbours on both sides (page 10 shows 8–12).
    const list = el.querySelector('.dropdown-list');
    if (target && list && list.scrollHeight > list.clientHeight) {
      const t = target.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      list.scrollTop += t.top - l.top - list.clientTop - (list.clientHeight - t.height) / 2;
    }
    if (target) target.focus({ preventScroll: true });
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onEscape();
      return;
    }
    if (e.key === 'Tab') {
      onTab();
      return;
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const active = document.activeElement;
    const sibling = e.key === 'ArrowDown' ? active?.nextElementSibling : active?.previousElementSibling;
    if (sibling && sibling.getAttribute('role') === 'option') {
      sibling.focus();
    } else if (!active || active.getAttribute('role') !== 'option') {
      const first = ref.current?.querySelector('[role="option"]');
      if (first) first.focus();
    }
  };

  return (
    <div
      ref={ref}
      className="pagination__menu-wrap"
      data-align={align}
      onKeyDown={handleKeyDown}
    >
      <DropdownList height="hug" id={listId} aria-label={label} className="pagination__menu">
        {options.map((o, i) => (
          <DropdownOption
            key={o.value}
            size="small"
            label={o.label}
            aria-label={o.ariaLabel}
            aria-posinset={i + 1}
            aria-setsize={options.length}
            showLeftIcon={false}
            showRightIcon={false}
            showToggle={false}
            selected={o.value === selectedValue}
            tabIndex={-1}
            onClick={() => onSelect(o.value)}
          />
        ))}
      </DropdownList>
    </div>
  );
}

// ── Windowed menu panel (Go to page above MENU_WINDOW_THRESHOLD pages) ────────
// Same look and behaviour as MenuPanel, but only the rows around the scroll position are in the DOM.
// Spacers keep the scroll length and scrollbar exact, so every page stays reachable. Options carry
// aria-posinset / aria-setsize, so assistive technology still announces "N of M".
export const MENU_WINDOW_THRESHOLD = 1000;
const ROW_H = 36;
const ROW_PITCH = 44; // 36 row + 8 gap
const LIST_PAD = 7; // 8px panel padding, 1px of it is the inside border
const LIST_VIEW = 226; // panel client height: 228 - 2px border
const VISIBLE_ROWS = 5;
const OVERSCAN = 10;

const scrollTopFor = (index, viewHeight) => LIST_PAD + index * ROW_PITCH - (viewHeight - ROW_H) / 2;

function windowFor(scrollTop, count) {
  const first = Math.max(0, Math.min(count - 1, Math.floor((scrollTop - LIST_PAD) / ROW_PITCH)));
  return {
    start: Math.max(0, first - OVERSCAN),
    end: Math.min(count, first + VISIBLE_ROWS + 1 + OVERSCAN),
  };
}

function WindowedMenuPanel({ label, listId, count, selectedIndex, getOption, onSelect, onEscape, onTab, align }) {
  const wrapRef = useRef(null);
  const listRef = useRef(null);
  const lastIndex = useRef(selectedIndex);
  const inMenu = useRef(false);
  const pendingFocus = useRef(null);
  const [win, setWin] = useState(() => windowFor(Math.max(0, scrollTopFor(selectedIndex, LIST_VIEW)), count));

  const sync = useCallback(() => {
    const l = listRef.current;
    if (!l) return;
    const w = windowFor(l.scrollTop, count);
    setWin((p) => (p.start === w.start && p.end === w.end ? p : w));
  }, [count]);

  const focusIndex = (i) => {
    const el = wrapRef.current?.querySelector(`[data-index="${i}"]`);
    if (!el) return false;
    el.focus();
    return true;
  };

  // Centre the current page before paint, then follow scrolling.
  useLayoutEffect(() => {
    const l = wrapRef.current.querySelector('.dropdown-list');
    listRef.current = l;
    l.scrollTop = Math.max(0, scrollTopFor(selectedIndex, l.clientHeight));
    sync();
    l.addEventListener('scroll', sync, { passive: true });
    return () => l.removeEventListener('scroll', sync);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Focus the current page on open.
  useEffect(() => {
    const el = wrapRef.current?.querySelector(`[data-index="${selectedIndex}"]`);
    if (el) el.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // After the window moves: finish a pending keyboard move, and recover focus if the focused row unmounted.
  useLayoutEffect(() => {
    if (pendingFocus.current != null) {
      const i = pendingFocus.current;
      pendingFocus.current = null;
      focusIndex(i);
    }
    if (inMenu.current && wrapRef.current && !wrapRef.current.contains(document.activeElement)) {
      wrapRef.current.focus({ preventScroll: true });
    }
  }, [win]);

  const moveTo = (target) => {
    const i = Math.max(0, Math.min(count - 1, target));
    lastIndex.current = i;
    if (focusIndex(i)) return;
    const l = listRef.current;
    l.scrollTop = Math.max(0, scrollTopFor(i, l.clientHeight));
    pendingFocus.current = i;
    setWin(windowFor(l.scrollTop, count));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onEscape();
      return;
    }
    if (e.key === 'Tab') {
      onTab();
      return;
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const a = document.activeElement;
    const current = a && a.dataset && a.dataset.index != null ? Number(a.dataset.index) : lastIndex.current;
    moveTo(e.key === 'ArrowDown' ? current + 1 : current - 1);
  };

  const handleFocus = (e) => {
    inMenu.current = true;
    const idx = e.target && e.target.dataset ? e.target.dataset.index : null;
    if (idx != null) lastIndex.current = Number(idx);
  };

  const handleBlur = (e) => {
    if (e.relatedTarget && wrapRef.current && !wrapRef.current.contains(e.relatedTarget)) inMenu.current = false;
  };

  const topH = win.start > 0 ? win.start * ROW_PITCH - 8 : 0;
  const botH = win.end < count ? (count - win.end) * ROW_PITCH - 8 : 0;
  const rows = [];
  for (let i = win.start; i < win.end; i += 1) {
    const o = getOption(i);
    rows.push(
      <DropdownOption
        key={o.value}
        size="small"
        label={o.label}
        aria-label={o.ariaLabel}
        aria-posinset={i + 1}
        aria-setsize={count}
        data-index={i}
        showLeftIcon={false}
        showRightIcon={false}
        showToggle={false}
        selected={i === selectedIndex}
        tabIndex={-1}
        onClick={() => onSelect(o.value)}
      />
    );
  }

  return (
    <div
      ref={wrapRef}
      className="pagination__menu-wrap pagination__menu-wrap--windowed"
      data-align={align}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <DropdownList height="hug" id={listId} aria-label={label} className="pagination__menu">
        {topH > 0 && (
          <div className="pagination__menu-spacer" role="presentation" aria-hidden="true" style={{ height: topH }} />
        )}
        {rows}
        {botH > 0 && (
          <div className="pagination__menu-spacer" role="presentation" aria-hidden="true" style={{ height: botH }} />
        )}
      </DropdownList>
    </div>
  );
}

export default function Pagination({
  page: pageProp = 1,
  totalItems = 0,
  pageSize = 10,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  onPageChange,
  onPageSizeChange,
  type = 'basic',
  layout: layoutProp = 'auto',
  breakpoint = 1024,
  showFirstLast = true,
  showPrevNext = true,
  advanced = true,
  disabled = false,
  locale = 'en-US',
  'aria-label': ariaLabel = 'Pagination',
  className = '',
}) {
  const uid = useId();
  const jumpListId = `${uid}-jump-list`;
  const rowsListId = `${uid}-rows-list`;
  const rootRef = useRef(null);
  const ghostRef = useRef(null);
  const pendingFocus = useRef(null);
  const warnedRef = useRef(false);

  const size = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const page = Math.min(totalPages, Math.max(1, Math.floor(pageProp) || 1));

  if (isDev() && !warnedRef.current && pageProp !== page) {
    warnedRef.current = true;
    // eslint-disable-next-line no-console
    console.warn(
      `Pagination: page ${pageProp} is outside 1..${totalPages}. Rendering page ${page}. ` +
        'The component is controlled; update `page` in the consumer.'
    );
  }

  const fmt = useCallback((n) => Number(n).toLocaleString(locale), [locale]);

  // ── Container width → layout (auto) ───────────────────────────────────────
  const [width, setWidth] = useState(null);
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    setWidth(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect?.width;
      if (typeof w === 'number') setWidth(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const layout =
    layoutProp === 'auto' ? (width == null || width >= breakpoint ? 'desktop' : 'mobile') : layoutProp;
  const isMobile = layout === 'mobile';

  // ── What renders (single-page rule, H11 R1) ───────────────────────────────
  const smallest = pageSizeOptions.length ? Math.min(...pageSizeOptions) : size;
  const multiPage = totalPages > 1;
  const showNav = multiPage;
  const showRows = advanced && pageSizeOptions.length > 0 && (multiPage || totalItems > smallest);
  const showJump = isMobile && advanced && totalPages > MOBILE_FULL_MAX;
  const showInfo = !isMobile && advanced && multiPage;
  const renders = showNav || showRows;

  // ── Menus: one open at a time ─────────────────────────────────────────────
  const [openMenu, setOpenMenu] = useState(null); // null | 'jump' | 'rows'
  const jumpWrapRef = useRef(null);
  const rowsWrapRef = useRef(null);

  const focusTrigger = (which) => {
    const ref = which === 'jump' ? jumpWrapRef : rowsWrapRef;
    const btn = ref.current?.querySelector('button');
    if (btn) btn.focus();
  };

  const closeMenu = useCallback(() => setOpenMenu(null), []);

  useEffect(() => {
    if (!openMenu) return undefined;
    const onPointerDown = (e) => {
      const ref = openMenu === 'jump' ? jumpWrapRef : rowsWrapRef;
      if (ref.current && ref.current.contains(e.target)) return;
      setOpenMenu(null); // outside click: dismiss, never steal focus
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [openMenu]);

  // Menu closes when its trigger disappears (layout switch, single page).
  useEffect(() => {
    if (openMenu === 'jump' && !showJump) setOpenMenu(null);
    if (openMenu === 'rows' && !showRows) setOpenMenu(null);
  }, [openMenu, showJump, showRows]);

  // ── Mobile fit: normal (gap 8) → tight (gap 4) → fallback (Prev / current / Next) ──
  // The hidden ghost row holds the full window with gap 0. Its width is observed, so a late web-font swap
  // or a number change re-evaluates the fit.
  const windowItems = useMemo(
    () => getPageWindow(page, totalPages, isMobile ? 'mobile' : 'desktop'),
    [page, totalPages, isMobile]
  );
  const [ghostW, setGhostW] = useState(0);
  useLayoutEffect(() => {
    const ghost = ghostRef.current;
    if (!isMobile || !showNav || !ghost) {
      setGhostW(0);
      return undefined;
    }
    setGhostW(ghost.offsetWidth);
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => setGhostW(ghost.offsetWidth));
    ro.observe(ghost);
    return () => ro.disconnect();
  }, [isMobile, showNav, windowItems, fmt]);

  let fit = 'normal';
  if (isMobile && showNav && ghostW > 0 && width != null) {
    const need = (gap) => 32 + 8 + (ghostW + (windowItems.length - 1) * gap) + 8 + 32;
    if (need(8) <= width) fit = 'normal';
    else if (need(4) <= width) fit = 'tight';
    else fit = 'fallback';
  }

  const mobileItems = isMobile && fit === 'fallback' ? [page] : windowItems;

  // ── Focus after a page change (H3: stay on the activated control if available) ──
  useEffect(() => {
    const p = pendingFocus.current;
    if (!p) return;
    pendingFocus.current = null;
    const root = rootRef.current;
    if (!root) return;
    let target = null;
    if (p.type === 'cell') target = root.querySelector(`[data-page="${p.page}"]`);
    else target = root.querySelector(`[data-nav="${p.id}"]:not(:disabled)`);
    if (!target) {
      target =
        root.querySelector('[aria-current="page"]') ||
        root.querySelector('[data-role="page-jump"] button') ||
        root.querySelector('[data-nav="prev"]:not(:disabled)');
    }
    if (target && document.activeElement !== target) target.focus();
  }, [page]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const goTo = (n, focus) => {
    if (disabled) return;
    const next = Math.min(totalPages, Math.max(1, n));
    if (next === page) return;
    pendingFocus.current = focus;
    onPageChange?.(next);
  };

  const selectJump = (n) => {
    setOpenMenu(null);
    pendingFocus.current = null;
    if (n !== page) onPageChange?.(n);
    // Focus returns to the trigger (approved dropdown focus return).
    requestAnimationFrame(() => focusTrigger('jump'));
  };

  const selectRows = (s) => {
    setOpenMenu(null);
    pendingFocus.current = null;
    if (s !== size) onPageSizeChange?.(s, getNextPageAfterSizeChange(page, size, s, totalItems));
    requestAnimationFrame(() => focusTrigger('rows'));
  };

  const escapeMenu = (which) => {
    setOpenMenu(null);
    requestAnimationFrame(() => focusTrigger(which));
  };

  // ── Pieces ────────────────────────────────────────────────────────────────
  const cellClass = (n) =>
    ['pagination__cell', n === page ? 'pagination__cell--selected' : ''].filter(Boolean).join(' ');

  const renderCells = (items) =>
    items.map((it) => {
      if (it === 'start' || it === 'end') {
        return (
          <span key={it} className="pagination__cell pagination__cell--ellipsis" aria-hidden="true">
            ...
          </span>
        );
      }
      return (
        <button
          key={`p${it}`}
          type="button"
          className={cellClass(it)}
          data-page={it}
          aria-label={`Page ${fmt(it)}`}
          aria-current={it === page ? 'page' : undefined}
          disabled={disabled}
          onClick={() => goTo(it, { type: 'cell', page: it })}
        >
          {fmt(it)}
        </button>
      );
    });

  const navButton = (id, icon, label, isDisabled, target) => (
    <Button
      key={id}
      type="neutral"
      variant="ghost"
      size="small"
      onlyIcon
      icon={icon}
      aria-label={label}
      disabled={disabled || isDisabled}
      className="pagination__nav"
      data-nav={id}
      onClick={() => goTo(target, { type: 'nav', id })}
    />
  );

  const atFirst = page <= 1;
  const atLast = page >= totalPages;

  const rowsLabel = `${fmt(size)} / page`;
  const rowsSelect = showRows && (
    <div
      className="pagination__select pagination__select--rows"
      ref={rowsWrapRef}
      data-role="rows-per-page"
    >
      <CompactSelect
        size="x-small"
        type="basic"
        value={rowsLabel}
        isOpen={openMenu === 'rows'}
        disabled={disabled}
        aria-label={`Rows per page, ${rowsLabel}`}
        aria-controls={openMenu === 'rows' ? rowsListId : undefined}
        triggerRole="button"
        className="pagination__trigger"
        onClick={() => setOpenMenu(openMenu === 'rows' ? null : 'rows')}
      />
      {openMenu === 'rows' && (
        <MenuPanel
          label="Rows per page"
          listId={rowsListId}
          align="right"
          options={pageSizeOptions.map((s) => ({ value: s, label: fmt(s) }))}
          selectedValue={size}
          onSelect={selectRows}
          onEscape={() => escapeMenu('rows')}
          onTab={closeMenu}
        />
      )}
    </div>
  );

  const jumpLabel = `Page ${fmt(page)} of ${fmt(totalPages)}`;
  const jumpSelect = showJump && (
    <div
      className="pagination__select pagination__select--jump"
      ref={jumpWrapRef}
      data-role="page-jump"
    >
      <CompactSelect
        size="x-small"
        type="basic"
        value={jumpLabel}
        isOpen={openMenu === 'jump'}
        disabled={disabled}
        aria-label={`Go to page, ${jumpLabel}`}
        aria-controls={openMenu === 'jump' ? jumpListId : undefined}
        triggerRole="button"
        className="pagination__trigger"
        onClick={() => setOpenMenu(openMenu === 'jump' ? null : 'jump')}
      />
      {openMenu === 'jump' &&
        (totalPages > MENU_WINDOW_THRESHOLD ? (
          <WindowedMenuPanel
            label="Go to page"
            listId={jumpListId}
            align="left"
            count={totalPages}
            selectedIndex={page - 1}
            getOption={(i) => ({ value: i + 1, label: fmt(i + 1), ariaLabel: `Page ${fmt(i + 1)}` })}
            onSelect={selectJump}
            onEscape={() => escapeMenu('jump')}
            onTab={closeMenu}
          />
        ) : (
          <MenuPanel
            label="Go to page"
            listId={jumpListId}
            align="left"
            options={range(1, totalPages).map((n) => ({
              value: n,
              label: fmt(n),
              ariaLabel: `Page ${fmt(n)}`,
            }))}
            selectedValue={page}
            onSelect={selectJump}
            onEscape={() => escapeMenu('jump')}
            onTab={closeMenu}
          />
        ))}
    </div>
  );

  const rootClass = [
    'pagination',
    `pagination--${isMobile ? 'mobile' : 'desktop'}`,
    type === 'full-radius' ? 'pagination--full-radius' : '',
    isMobile && fit === 'tight' ? 'pagination--tight' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="pagination-root" ref={rootRef}>
      {renders && (
        <nav className={rootClass} aria-label={ariaLabel} data-layout={layout} data-fit={isMobile ? fit : undefined}>
          {isMobile ? (
            <>
              {(jumpSelect || rowsSelect) && (
                <div className="pagination__controls">
                  <div className="pagination__controls-left">{jumpSelect}</div>
                  <div className="pagination__controls-right">{rowsSelect}</div>
                </div>
              )}
              {showNav && (
                <div className="pagination__group">
                  {navButton('prev', <ChevronLeftSmall />, 'Go to previous page', atFirst, page - 1)}
                  <div className="pagination__pages">{renderCells(mobileItems)}</div>
                  {navButton('next', <ChevronRightSmall />, 'Go to next page', atLast, page + 1)}
                  {/* Hidden measuring row for the 320px fit rule. Not in the a11y tree. */}
                  <div className="pagination__ghost" aria-hidden="true">
                    <div className="pagination__ghost-row" ref={ghostRef}>
                      {windowItems.map((it) => (
                        <span
                          key={String(it)}
                          className={`pagination__cell ${it === page ? 'pagination__cell--selected' : ''}`}
                        >
                          {it === 'start' || it === 'end' ? '...' : fmt(it)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="pagination__row">
              <div className="pagination__left">
                {showInfo && (
                  <span className="pagination__info">
                    {`Page ${fmt(page)} of ${fmt(totalPages)}`}
                  </span>
                )}
              </div>
              <div className="pagination__group">
                {showNav && showFirstLast &&
                  navButton('first', <ChevronDoubleLeft />, 'Go to first page', atFirst, 1)}
                {showNav && showPrevNext &&
                  navButton('prev', <ChevronLeftSmall />, 'Go to previous page', atFirst, page - 1)}
                {showNav && <div className="pagination__pages">{renderCells(windowItems)}</div>}
                {showNav && showPrevNext &&
                  navButton('next', <ChevronRightSmall />, 'Go to next page', atLast, page + 1)}
                {showNav && showFirstLast &&
                  navButton('last', <ChevronDoubleRight />, 'Go to last page', atLast, totalPages)}
              </div>
              <div className="pagination__right">{rowsSelect}</div>
            </div>
          )}
        </nav>
      )}
    </div>
  );
}
