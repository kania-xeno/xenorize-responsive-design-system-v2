// Pagination — dependency-free DOM accessible-name check (A2 H10 accessibility items).
//
//   import { runPaginationDomCheck } from './pagination-dom-check.js';
//   runPaginationDomCheck(document);   // -> { pass, navs, failures: [...] }
//
// Fails when, for each <nav class="pagination">:
//   - the nav has no accessible name
//   - a button inside has an empty accessible name
//   - a page cell does not have the name "Page N" for its visible number
//   - the number of [aria-current="page"] elements is not exactly one
//   - an ellipsis is not aria-hidden, or is focusable
//   - two controls in one nav share the same accessible name (the rows and page-jump triggers must differ)
//   - a select trigger name does not contain its visible text (label-in-name)
//   - a select trigger has an explicit role (it must keep native button semantics), or an open trigger's
//     aria-controls does not resolve to a listbox

function textOf(node) {
  if (node.nodeType === 3) return node.textContent;
  if (node.nodeType !== 1) return '';
  if (node.getAttribute('aria-hidden') === 'true' || node.hidden) return '';
  return Array.from(node.childNodes).map(textOf).join('');
}

function nameOf(el) {
  const label = el.getAttribute('aria-label');
  if (label && label.trim()) return label.trim();
  return textOf(el).replace(/\s+/g, ' ').trim();
}

export function runPaginationDomCheck(root = document) {
  const failures = [];
  const navs = Array.from(root.querySelectorAll('nav.pagination'));

  navs.forEach((nav, ni) => {
    const where = `nav #${ni + 1}`;
    if (!nameOf(nav)) failures.push(`${where}: no accessible name`);

    const seen = new Map();
    Array.from(nav.querySelectorAll('button')).forEach((btn, bi) => {
      const name = nameOf(btn);
      const w = `${where} button #${bi + 1} (${name || 'unnamed'})`;
      if (!name) failures.push(`${w}: empty accessible name`);
      if (seen.has(name)) failures.push(`${w}: duplicate accessible name with button #${seen.get(name)}`);
      else seen.set(name, bi + 1);

      if (btn.hasAttribute('data-page')) {
        const visible = textOf(btn).trim();
        if (name !== `Page ${visible}`) failures.push(`${w}: expected name "Page ${visible}"`);
      }
      if (btn.hasAttribute('aria-haspopup')) {
        if (btn.getAttribute('role')) failures.push(`${w}: select trigger has role="${btn.getAttribute('role')}" (expected native button)`);
        if (btn.getAttribute('aria-expanded') === 'true') {
          const target = btn.getAttribute('aria-controls');
          const lb = target && (root.ownerDocument || root).getElementById(target);
          if (!lb || lb.getAttribute('role') !== 'listbox') failures.push(`${w}: aria-controls does not resolve to a listbox`);
        } else if (btn.hasAttribute('aria-controls')) {
          failures.push(`${w}: aria-controls set while collapsed`);
        }
        const visible = textOf(btn).trim();
        if (visible && !name.includes(visible)) failures.push(`${w}: name does not contain visible text "${visible}"`);
      }
    });

    const current = nav.querySelectorAll('[aria-current="page"]');
    if (current.length !== 1 && nav.querySelector('[data-page]')) {
      failures.push(`${where}: expected one aria-current="page", found ${current.length}`);
    }

    nav.querySelectorAll('.pagination__cell--ellipsis').forEach((el, ei) => {
      if (el.getAttribute('aria-hidden') !== 'true') failures.push(`${where} ellipsis #${ei + 1}: not aria-hidden`);
      if (el.tabIndex >= 0 || el.tagName === 'BUTTON') failures.push(`${where} ellipsis #${ei + 1}: focusable`);
    });
  });

  return { pass: failures.length === 0, navs: navs.length, failures };
}
