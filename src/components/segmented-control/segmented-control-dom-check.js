// Segmented Control — dependency-free DOM accessible-name check (A2.4 §11 L1–L3, T1–T3).
//
// No a11y addon or test runner is required. Run it in the browser console on any page that renders
// Segmented Controls, or from a story (see the "Accessible Name Check" story):
//
//   import { runSegmentedControlDomCheck } from './segmented-control-dom-check.js';
//   runSegmentedControlDomCheck(document);   // -> { pass, tablists, tabs, failures: [...] }
//
// Fails when:
//   - a [role="tablist"] has no accessible name (aria-label, or aria-labelledby resolving to text)
//   - a [role="tab"] has an empty accessible name (aria-label, aria-labelledby, or text content
//     excluding aria-hidden descendants)
//   - a tablist has other than exactly one aria-selected="true" tab (unless it has no tab at all)
//   - a tab's aria-controls does not resolve to a role="tabpanel" whose aria-labelledby points back
//   - a tablist has other than exactly one visible tabpanel while a tab is selected
//   - an icon wrapper inside a tab is not aria-hidden

function textOf(node) {
  if (node.nodeType === 3) return node.textContent;
  if (node.nodeType !== 1) return '';
  if (node.getAttribute('aria-hidden') === 'true' || node.hidden) return '';
  return Array.from(node.childNodes).map(textOf).join('');
}

// `fromContent`: tabs may be named by their text; a tablist may not (role does not allow name from content).
function nameOf(el, root, fromContent = true) {
  const label = el.getAttribute('aria-label');
  if (label && label.trim()) return label.trim();
  const by = el.getAttribute('aria-labelledby');
  if (by) {
    const text = by
      .split(/\s+/)
      .map((id) => root.getElementById ? root.getElementById(id) : root.querySelector(`#${CSS.escape(id)}`))
      .filter(Boolean)
      .map((n) => (n.textContent || '').trim())
      .join(' ')
      .trim();
    if (text) return text;
  }
  return fromContent ? textOf(el).replace(/\s+/g, ' ').trim() : '';
}

export function runSegmentedControlDomCheck(root = document) {
  const failures = [];
  const doc = root.ownerDocument || root;
  const tablists = Array.from(root.querySelectorAll('[role="tablist"]'));
  let tabCount = 0;

  tablists.forEach((list, li) => {
    const where = `tablist #${li + 1}`;
    if (!nameOf(list, doc, false)) failures.push(`${where}: no accessible name`);

    const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    tabCount += tabs.length;

    tabs.forEach((tab, ti) => {
      const w = `${where} tab #${ti + 1} (${tab.getAttribute('data-value') || tab.id})`;
      if (!nameOf(tab, doc)) failures.push(`${w}: empty accessible name`);
      tab.querySelectorAll('.segmented-control__icon').forEach((icon) => {
        if (icon.getAttribute('aria-hidden') !== 'true') failures.push(`${w}: icon wrapper is not aria-hidden`);
      });
      const panel = doc.getElementById(tab.getAttribute('aria-controls') || '');
      if (!panel || panel.getAttribute('role') !== 'tabpanel') {
        failures.push(`${w}: aria-controls does not resolve to a tabpanel`);
      } else if (panel.getAttribute('aria-labelledby') !== tab.id) {
        failures.push(`${w}: panel aria-labelledby does not point back to the tab`);
      }
    });

    if (tabs.length) {
      const selected = tabs.filter((t) => t.getAttribute('aria-selected') === 'true');
      if (selected.length !== 1) failures.push(`${where}: ${selected.length} selected tabs (expected exactly 1)`);

      const panels = tabs
        .map((t) => doc.getElementById(t.getAttribute('aria-controls') || ''))
        .filter(Boolean);
      const visible = panels.filter((p) => !p.hidden);
      if (selected.length === 1 && visible.length !== 1) {
        failures.push(`${where}: ${visible.length} visible panels (expected exactly 1)`);
      }
    }
  });

  return { pass: failures.length === 0, tablists: tablists.length, tabs: tabCount, failures };
}

export default runSegmentedControlDomCheck;
