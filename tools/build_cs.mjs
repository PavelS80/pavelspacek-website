#!/usr/bin/env node
/* Writes cs/index.html from index.html and i18n-cs.js.
   Run after every change to index.html, data.js (profile) or i18n-cs.js:
       node tools/build_cs.mjs
   It stops with a list when a Czech text no longer matches anything in the
   English page (a renamed heading would otherwise fall back to English
   without anyone noticing). */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const BASE = 'https://www.pavelspacek.com';

// dictionary
const win = {};
vm.runInNewContext(read('i18n-cs.js'), { window: win });
const D = win.I18N_CS;

// English profile from data.js, paired with the Czech one
const ctx = {};
vm.runInNewContext(read('data.js') + '\nthis.profile = profile;', ctx);
const en = ctx.profile;
const strings = { ...D.strings };
for (const k of ['city', 'territory', 'education', 'tagline']) strings[en[k]] = D.profile[k];
en.about.forEach((p, i) => { strings[p] = D.profile.about[i]; });

const used = new Set();
const decode = s => s.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const encode = s => s.replace(/&/g, '&amp;').replace(/ /g, '&nbsp;');
const encodeAttr = s => encode(s).replace(/"/g, '&quot;');

function translate(raw) {
  const text = decode(raw);
  const core = text.trim();
  if (!core) return null;
  let out = null;
  if (Object.prototype.hasOwnProperty.call(strings, core)) { out = strings[core]; used.add(core); }
  else for (const [re, fn] of D.rules) if (re.test(core)) { out = core.replace(re, fn); break; }
  return out == null || out === core ? null : text.replace(core, () => out);
}

let html = read('index.html');

// head: language, title, descriptions, canonical
const setMeta = (re, value) => {
  if (!re.test(html)) throw new Error('head tag not found: ' + re);
  html = html.replace(re, (m, a, b) => a + encodeAttr(value) + b);
};
html = html.replace('<html lang="en">', '<html lang="cs">');
html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${encode(D.meta.title)}</title>`);
setMeta(/(<meta name="description" content=")[^"]*(")/, D.meta.description);
setMeta(/(<meta property="og:title" content=")[^"]*(")/, D.meta.ogTitle);
setMeta(/(<meta property="og:description" content=")[^"]*(")/, D.meta.ogDescription);
setMeta(/(<meta name="twitter:title" content=")[^"]*(")/, D.meta.ogTitle);
setMeta(/(<meta name="twitter:description" content=")[^"]*(")/, D.meta.ogDescription);
setMeta(/(<meta property="og:locale" content=")[^"]*(")/, 'cs_CZ');
setMeta(/(<meta property="og:url" content=")[^"]*(")/, BASE + '/cs/');
setMeta(/(<link rel="canonical" href=")[^"]*(")/, BASE + '/cs/');

// body: text between tags + a few attributes
const [head, body] = (() => { const i = html.indexOf('<body'); return [html.slice(0, i), html.slice(i)]; })();
const tokens = body.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/);
const out = tokens.map(tok => {
  if (!tok) return tok;
  if (tok.startsWith('<')) {
    if (/^<(script|style|!--)/.test(tok)) return tok;
    return tok.replace(/\b(placeholder|aria-label|alt)="([^"]*)"/g, (m, a, v) => {
      const t = translate(v);
      return t == null ? m : `${a}="${encodeAttr(t)}"`;
    });
  }
  const t = translate(tok);
  return t == null ? tok : encode(t);
});
html = head + out.join('');

// language switch: CZ is the current page
const swEN = '<a href="/" class="is-on" aria-current="true" lang="en" hreflang="en" title="English">EN</a>';
const swCZ = '<a href="/cs/" lang="cs" hreflang="cs" title="Česky">CZ</a>';
if (html.split(swEN).length !== 3 || html.split(swCZ).length !== 3) throw new Error('language switch markup changed');
html = html.split(swEN).join('<a href="/" lang="en" hreflang="en" title="English">EN</a>')
           .split(swCZ).join('<a href="/cs/" class="is-on" aria-current="true" lang="cs" hreflang="cs" title="Česky">CZ</a>');

// scripts: dictionary + runtime between data.js and script.js
const tag = '<script src="/data.js"></script>';
if (!html.includes(tag)) throw new Error('data.js script tag not found');
html = html.replace(tag, `${tag}\n  <script src="/i18n-cs.js"></script>\n  <script src="/i18n.js"></script>`);

const unused = Object.keys(D.strings).filter(k => !used.has(k));
if (unused.length) {
  console.error('Czech texts that match nothing in index.html (fix the key in i18n-cs.js or move it to "dynamic"):');
  unused.forEach(k => console.error('  · ' + k.slice(0, 90)));
  process.exit(1);
}
fs.mkdirSync(path.join(root, 'cs'), { recursive: true });
fs.writeFileSync(path.join(root, 'cs/index.html'), html);
console.log(`cs/index.html written — ${used.size} texts translated`);
