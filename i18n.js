/* ============================================================
   PAVEL ŠPAČEK — Czech page runtime (loaded only by /cs/,
   after data.js and i18n-cs.js, before script.js).
   The static texts of /cs/ are already Czech in the HTML
   (tools/build_cs.mjs). This file gives the renderer the Czech
   profile texts and translates what script.js writes later.
   ============================================================ */
(() => {
  'use strict';
  const D = window.I18N_CS;
  if (!D) return;

  if (typeof profile === 'object' && profile) Object.assign(profile, D.profile);

  const DICT = Object.assign({}, D.strings, D.dynamic);

  function translate(text) {
    const core = text.trim();
    if (!core) return null;
    let out = Object.prototype.hasOwnProperty.call(DICT, core) ? DICT[core] : null;
    if (out == null) {
      for (const [re, fn] of D.rules) {
        if (re.test(core)) { out = core.replace(re, fn); break; }
      }
    }
    return out == null || out === core ? null : text.replace(core, () => out);
  }
  window.LANG = 'cs';
  window.tr = s => translate(String(s)) || s;

  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  const ATTRS = ['placeholder', 'aria-label', 'alt'];
  // never touch titles of productions or the names of studios
  const KEEP = '.pcard__title, .pcard__studio, .irow__title, .irow__studio, .ifile__title, .ifile__orig, .sheet__title, .ticker__track, .modal__caption';

  function textNode(n) {
    const p = n.parentElement;
    if (!p || SKIP[p.tagName] || p.closest(KEEP)) return;
    const t = translate(n.nodeValue);
    if (t != null) n.nodeValue = t;
  }
  function attrs(el) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v) { const t = translate(v); if (t != null) el.setAttribute(a, t); }
    }
  }
  function walk(node) {
    if (node.nodeType === 3) { textNode(node); return; }
    if (node.nodeType !== 1 || SKIP[node.tagName]) return;
    attrs(node);
    node.querySelectorAll('[placeholder], [aria-label], [alt]').forEach(attrs);
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) textNode(n);
  }

  walk(document.body);
  // everything the renderer writes later (rows, cards, buttons, status line)
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'characterData') textNode(m.target);
      else m.addedNodes.forEach(walk);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
