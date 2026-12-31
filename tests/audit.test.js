'use strict';
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const pages = ['index.html', '404.html'];
const sheets = ['site.css', 'refinement.css', 'finishing.css', 'hero-background.css'];
const css = sheets.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
let total = 0, failures = 0;
function assert(cond, msg) { if (!cond) throw new Error(msg); }
function check(name, fn) { total++; try { fn(); console.log('ok - ' + name); } catch (e) { failures++; console.log('not ok - ' + name + ' :: ' + e.message); } }

check('404 page links its assets root-absolute so it works at any URL depth', () => {
  const html = fs.readFileSync(path.join(root, '404.html'), 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]).filter(u => !/^(https?:|mailto:|tel:|#|data:)/.test(u));
  const bad = refs.filter(u => !u.startsWith('/grahams-gents-barbers/'));
  assert(bad.length === 0, 'relative links on 404.html: ' + bad.join(', '));
});

check('every local reference on a page resolves to a file', () => {
  const missing = [];
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const u = m[1];
      if (/^(https?:|mailto:|tel:|#|data:)/.test(u)) continue;
      let rel = u.startsWith('/grahams-gents-barbers/') ? u.slice('/grahams-gents-barbers/'.length) : u;
      rel = rel.split('#')[0].split('?')[0];
      if (!rel || rel === './') continue;
      if (!fs.existsSync(path.join(root, rel))) missing.push(page + ' -> ' + u);
    }
  }
  assert(missing.length === 0, missing.join(', '));
});

check('the 404 page loads the same stylesheets as the home page', () => {
  const get = f => [...fs.readFileSync(path.join(root, f), 'utf8').matchAll(/rel="stylesheet" href="([^"]+)"/g)].map(m => m[1].split('/').pop()).sort().join(',');
  assert(get('index.html') === get('404.html'), 'index: ' + get('index.html') + ' | 404: ' + get('404.html'));
});

check('no inline script, style or handler breaks the CSP', () => {
  const bad = [];
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    if (/<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")/i.test(html)) bad.push(page + ': inline script');
    if (/<style/i.test(html)) bad.push(page + ': inline style');
    if (/\son[a-z]+="/i.test(html)) bad.push(page + ': inline handler');
  }
  assert(bad.length === 0, bad.join(', '));
});

check('every custom property used with var() is defined', () => {
  const defined = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map(m => m[1]));
  const used = new Set([...css.matchAll(/var\((--[a-z0-9-]+)/gi)].map(m => m[1]));
  const missing = [...used].filter(v => !defined.has(v));
  assert(missing.length === 0, missing.join(', '));
});

const lum = hex => { const n = hex.length === 4 ? hex.replace(/#(.)(.)(.)/, '#$1$1$2$2$3$3') : hex; const ch = [1, 3, 5].map(i => parseInt(n.slice(i, i + 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)); return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]; };
const ratio = (a, b) => { const l = [lum(a), lum(b)].sort((x, y) => y - x); return (l[0] + 0.05) / (l[1] + 0.05); };

check('body text tokens clear AA 4.5:1', () => {
  const vars = {};
  for (const m of css.matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*[;}]/g)) vars[m[1]] = m[2];
  assert(vars['--ink'] && vars['--base'], 'missing --ink or --base hex value');
  const r = ratio(vars['--ink'], vars['--base']);
  assert(r >= 4.5, 'ink on base is ' + r.toFixed(2) + ':1');
});

check('no copy promises a service the site does not have', () => {
  const bad = [];
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    const claims = html.match(/\b(book online|book now|online booking|pay online|reserve now|instant confirmation)\b/gi);
    if (claims) bad.push(page + ': ' + claims.join(', '));
  }
  assert(bad.length === 0, bad.join(', '));
});

console.log(total + ' checks, ' + failures + ' failed');
process.exit(failures ? 1 : 0);
