// Dependency-free checks for the static site's observable contract.
// Run with: node tests/structure.test.js
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html');
let passed = 0;
function check(name, fn) {
  try { fn(); passed++; console.log('ok - ' + name); }
  catch (e) { console.error('not ok - ' + name + '\n  ' + e.message); process.exitCode = 1; }
}

check('single h1 and unique ids', () => {
  assert.equal((html.match(/<h1\b/gi) || []).length, 1);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
});

check('all local asset references resolve', () => {
  const refs = [...html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)].map(m => m[1])
    .filter(u => !/^(https?:|tel:|data:|mailto:)/.test(u));
  const missing = refs.filter(u => !fs.existsSync(path.join(root, u.split('?')[0])));
  assert.deepEqual(missing, []);
});

check('css url() references resolve', () => {
  const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]);
  const css = sheets.map(read).join('\n');
  const urls = [...css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)].map(m => m[1])
    .filter(u => !/^(data:|https?:)/.test(u));
  assert.deepEqual(urls.filter(u => !fs.existsSync(path.join(root, u))), []);
});

check('structured data parses and keeps the offer list', () => {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(m => JSON.parse(m[1]));
  assert.deepEqual(blocks.map(b => b['@type']).sort(), ['ContactPoint', 'FAQPage', 'HairSalon']);
  const salon = blocks.find(b => b['@type'] === 'HairSalon');
  assert.equal(salon.hasOfferCatalog.itemListElement.length, 4);
  assert.equal(salon.openingHoursSpecification.length, 2);
});

check('strict self-only content security policy', () => {
  const csp = (html.match(/content="(default-src[^"]+)"/) || [])[1] || '';
  for (const directive of ["default-src 'self'", "script-src 'self'", "style-src 'self'", "form-action 'none'", "object-src 'none'"]) {
    assert.ok(csp.includes(directive), 'missing ' + directive);
  }
});

check('only local scripts load, experience before app', () => {
  const scripts = [...html.matchAll(/<script src="([^"]+)" defer>/g)].map(m => m[1]);
  assert.deepEqual(scripts, ['experience.js', 'app.js', 'direction.js', 'refinement.js']);
  assert.ok(scripts.every(s => !/^https?:/.test(s)));
});

check('hero services expose one radiogroup with a single checked option', () => {
  assert.ok(html.includes('role="radiogroup"'));
  const choices = [...html.matchAll(/data-hero-service="([^"]+)" aria-checked="(true|false)" tabindex="(-?\d)"/g)];
  assert.equal(choices.length, 4);
  assert.equal(choices.filter(c => c[2] === 'true').length, 1);
  assert.equal(choices.filter(c => c[3] === '0').length, 1);
});

check('form fields are labelled and the time hint is associated', () => {
  const labels = [...html.matchAll(/<label for="([^"]+)"/g)].map(m => m[1]);
  for (const field of ['name', 'service', 'date', 'preferred-time', 'notes']) {
    assert.ok(labels.includes(field), 'no label for ' + field);
  }
  assert.ok(html.includes('aria-describedby="time-hint"') && html.includes('id="time-hint"'));
});

check('external links open safely', () => {
  const blank = [...html.matchAll(/<a[^>]+target="_blank"[^>]*>/g)].map(m => m[0]);
  assert.ok(blank.length > 0);
  assert.deepEqual(blank.filter(a => !/noopener/.test(a) || !/noreferrer/.test(a)), []);
});

check('web app manifest uses the business name', () => {
  assert.equal(JSON.parse(read('site.webmanifest')).name, "Graham's Gents Barbers");
});

check('honeypot field stays hidden from people and assistive tech', () => {
  const honeypot = html.match(/<input id="website"[^>]*>/)[0];
  const wrapper = html.match(/<div class="hp"[^>]*>/)[0];
  assert.ok(/tabindex="-1"/.test(honeypot));
  assert.ok(/aria-hidden="true"/.test(wrapper));
  assert.ok(/<div class="hp"[^>]*>[\s\S]*?id="website"/.test(html));
});

check('no third-party runtime assets or inline handlers', () => {
  const runtime = [
    ...[...html.matchAll(/<script[^>]+src="(https?:[^"]+)"/g)].map(m => m[1]),
    ...[...html.matchAll(/<link[^>]+rel="(?:stylesheet|preload|prefetch|modulepreload)"[^>]+href="(https?:[^"]+)"/g)].map(m => m[1])
  ];
  assert.deepEqual(runtime, []);
  const inline = [...html.matchAll(/\s+on(?:click|error|load|submit|change|input|focus|mouseover)\s*=/gi)];
  assert.deepEqual(inline, []);
});

check('nav highlight has a callable clear path', () => {
  const exp = read('experience.js'), ref = read('refinement.js');
  assert.ok(/navHighlight\(visibleId\)/.test(exp));
  assert.ok(/removeAttribute\('aria-current'\)/.test(exp));
  assert.ok(/SiteUX\.navHighlight\(visible\?visible\.target\.id:null\)/.test(ref));
});

check('responsive and reduced-motion breakpoints are present', () => {
  const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]);
  const css = sheets.map(read).join('\n');
  for (const bp of ['@media(max-width:800px)', '@media(max-width:360px)', '@media(prefers-reduced-motion:reduce)']) {
    assert.ok(css.includes(bp), 'missing ' + bp);
  }
  // The narrow-phone fix constrains the form grid, not a dead brand selector.
  assert.ok(css.includes('.planning .split{grid-template-columns:minmax(0,1fr)}'), 'missing narrow form grid rule');
  assert.ok(/\.mobile\s*\{/.test(css));
});

check('stylesheets define no class tokens unused by the page', () => {
  const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]);
  const css = sheets.map(read).join('\n')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/url\([^)]*\)/g, '')
    .replace(/'[^']*'/g, "''")
    .replace(/"[^"]*"/g, '""');
  const sources = [html, read('404.html'),
    ...['app.js', 'experience.js', 'refinement.js', 'direction.js'].map(read)].join('\n');
  const live = new Set();
  for (const m of sources.matchAll(/class="([^"]*)"/g)) m[1].split(/\s+/).forEach(c => c && live.add(c));
  for (const m of sources.matchAll(/className\s*=\s*['"]([^'"]+)['"]/g)) m[1].split(/\s+/).forEach(c => c && live.add(c));
  for (const m of sources.matchAll(/classList\.(?:add|remove|toggle)\(['"]([^'"]+)['"]/g)) live.add(m[1]);
  const tokens = new Set([...css.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].map(m => m[1]));
  const unused = [...tokens].filter(t => !live.has(t)).sort();
  assert.deepEqual(unused, []);
});

check('theme colour matches the hero background', () => {
  const theme = (html.match(/name="theme-color" content="([^"]+)"/) || [])[1];
  const hero = (read('hero-background.css').match(/\.direction-hero\.type-grahams\{background:(#[0-9a-f]{6})/i) || [])[1];
  assert.ok(theme && hero);
  assert.equal(theme.toLowerCase(), hero.toLowerCase());
});

check('every static class keeps a CSS rule', () => {
  const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]);
  const css = sheets.map(read).join('\n');
  const classes = [...new Set([...html.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)).filter(Boolean))];
  // 'heritage' is a body hook with no styling by design.
  const missing = classes.filter(c => c !== 'heritage' && !new RegExp('\\.' + c + '\\b').test(css));
  assert.deepEqual(missing, []);
});

check('social image and sitemap match the declared URL', () => {
  const png = fs.readFileSync(path.join(root, 'og-image.png'));
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  const sitemap = read('sitemap.xml');
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  assert.ok(canonical);
  assert.ok(sitemap.includes('<loc>' + canonical + '</loc>'));
});

check('not-found page keeps the site style and a safe fallback', () => {
  const notFound = read('404.html');
  assert.match(notFound, /<h1>Page not found<\/h1>/);
  assert.ok(notFound.includes('href="./"'));
  assert.ok(notFound.includes('href="site.css"'));
  assert.ok(notFound.includes('href="refinement.css"') && notFound.includes('href="finishing.css"'));
  assert.ok(notFound.includes('name="robots" content="noindex, nofollow"'));
  assert.ok(notFound.includes("script-src 'self'"));
  assert.ok(notFound.includes('tel:+442920763442'));
});

check('structured data matches visible hours and service names', () => {
  const salon = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(m => JSON.parse(m[1])).find(b => b['@type'] === 'HairSalon');
  const specs = salon.openingHoursSpecification;
  assert.ok(specs.some(x => x.opens === '09:00' && x.closes === '17:00'));
  assert.ok(specs.some(x => x.opens === '09:00' && x.closes === '13:00'));
  assert.ok(html.includes('Monday–Friday 09:00–17:00 · Saturday 09:00–13:00'));
  const names = salon.hasOfferCatalog.itemListElement.map(i => i.itemOffered.name);
  assert.equal(names.length, 4);
  for (const n of names) assert.ok(html.includes(n), 'service name absent from page: ' + n);
});

check('social image metadata has full Open Graph and Twitter parity', () => {
  const meta = name => (html.match(new RegExp('<meta (?:property|name)="' + name + '" content="([^"]+)"')) || [])[1];
  assert.equal(meta('og:image'), meta('twitter:image'));
  assert.equal(meta('og:image:alt'), meta('twitter:image:alt'));
  assert.equal(meta('twitter:card'), 'summary_large_image');
  assert.ok(meta('twitter:image'));
});

check('validation hour tables agree with structured data and copy', () => {
  const app = read('app.js'), exp = read('experience.js');
  // 09:00-17:00 weekdays (540-1020) and 09:00-13:00 Saturday (540-780).
  assert.ok(app.includes('[540,780]:[540,1020]'), 'app.js open-time table changed');
  assert.ok(exp.includes('{1:[540,1020],2:[540,1020],3:[540,1020],4:[540,1020],5:[540,1020],6:[540,780]}'), 'experience.js hours table changed');
  const salon = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(m => JSON.parse(m[1])).find(b => b['@type'] === 'HairSalon');
  const windows = salon.openingHoursSpecification.map(x => [x.opens, x.closes]);
  assert.deepEqual(windows, [['09:00', '17:00'], ['09:00', '13:00']]);
});

check('service rows are whole-row links with distinct names and big numerals', () => {
  const rows = [...html.matchAll(/<a class="service-row" href="#plan" data-service="([^"]+)" aria-label="([^"]+)">([\s\S]*?)<\/a>/g)];
  assert.equal(rows.length, 4);
  assert.equal(new Set(rows.map(r => r[2])).size, 4);
  assert.deepEqual(rows.map(r => r[1]), ['Men’s haircut', 'Beard trim', 'Head shave', 'Hot towel shave']);
  rows.forEach(([, name, label, inner], i) => {
    assert.ok(label.includes(name), 'label must include the visible service name: ' + name);
    assert.ok(inner.includes('<h3>' + name + '</h3>'), 'row must show the service as a heading: ' + name);
    assert.ok(inner.includes('<span class="service-num" aria-hidden="true">0' + (i + 1) + '</span>'), 'row ' + (i + 1) + ' needs its numeral');
    assert.ok(inner.includes('<span class="service-go" aria-hidden="true">Ask about this →</span>'));
  });
});

check('copy feedback is outside the result live region', () => {
  assert.ok(html.includes('id="result" class="result" role="region"'));
  const app = read('app.js');
  assert.ok(app.includes("copyState.setAttribute('aria-live','polite')"));
  assert.ok(app.includes("range.selectNodeContents(pre)"));
});

check('validation error is stable and associated with invalid fields', () => {
  assert.ok(html.includes('<p id="visit-error" class="inline-error" role="alert" tabindex="-1"></p>'));
  const app = read('app.js');
  assert.ok(app.includes("field?.setAttribute('aria-describedby','visit-error')"));
  assert.ok(app.includes("error.textContent=''"));
  assert.ok(read('site.css').includes('.inline-error:empty{display:none}'));
});

check('metadata and icon use the final brand palette', () => {
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1];
  assert.equal((html.match(/property="og:title" content="([^"]+)"/) || [])[1], title);
  assert.equal((html.match(/name="twitter:title" content="([^"]+)"/) || [])[1], title);
  const manifest = JSON.parse(read('site.webmanifest'));
  assert.equal(manifest.theme_color, (html.match(/name="theme-color" content="([^"]+)"/) || [])[1]);
  const icon = read('favicon.svg');
  assert.ok(icon.includes('#1d292c') && icon.includes('#d6c49c'));
});

check('observer tracks all observed sections, not just changed entries', () => {
  const ref = read('refinement.js');
  assert.ok(ref.includes('const seen=new Map()'));
  assert.ok(ref.includes('batch.forEach(e=>seen.set(e.target.id,e))'));
  assert.ok(ref.includes('[...seen.values()].filter(e=>e.isIntersecting)'));
});

check('pre-launch indexing block is still in place', () => {
  assert.match(read('robots.txt'), /Disallow:\s*\//);
  assert.ok(html.includes('name="robots" content="noindex, nofollow"'));
});

check('removed legacy modules are not referenced', () => {
  const sources = [html, ...['site.css', 'refinement.css', 'finishing.css', 'hero-background.css',
    'app.js', 'direction.js', 'experience.js', 'refinement.js'].map(read)].join('\n');
  for (const dead of ['style.css', 'direction.css', 'visit-collection.css', 'visit-collection.js']) {
    assert.ok(!sources.includes(dead), 'stale reference to ' + dead);
  }
});

// Source-level guards for behaviour the static markup checks cannot see. These catch
// accidental deletion of a guard, though they are not a substitute for a runtime test.
check('stylesheets keep balanced braces', () => {
  const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]);
  for (const file of sheets) {
    const css = read(file);
    assert.equal((css.match(/{/g) || []).length, (css.match(/}/g) || []).length, file + ' has unbalanced braces');
  }
});

check('no legacy MediaQueryList listener fallback remains', () => {
  const dir = read('direction.js');
  assert.ok(dir.includes("matchMedia('(min-width:801px)').addEventListener('change'"), 'nav breakpoint listener missing');
  assert.ok(!dir.includes('addListener'), 'legacy MediaQueryList.addListener fallback present');
});

check('interactive guards survive refactors', () => {
  const guards = [
    ['app.js', "#website').value", 'honeypot short-circuit'],
    ['app.js', 'chosen.getDay()===0', 'Sunday guard'],
    ['app.js', 'minutes<=now.getHours()*60+now.getMinutes()', 'past-time guard'],
    ['app.js', 'result.focus()', 'focus the completed note'],
    ['experience.js', 'keys.includes(e.key)', 'radiogroup arrow/Home/End keys'],
    ['direction.js', 'closeMenu(false)', 'nav links hand focus to the target section']
  ];
  for (const [file, needle, label] of guards) {
    assert.ok(read(file).includes(needle), 'missing ' + label + ' in ' + file);
  }
});

check('share image source and rendered card use the current site palette', () => {
  const share = read('assets/share-source.html');
  for (const token of ['#e4edf1', '#1d292c', '#d6c49c', '#7a5a16', '#f3f8fa']) {
    assert.ok(share.toLowerCase().includes(token), 'share source missing site token ' + token);
  }
  for (const stale of ['#15181d', '#e0b94b', '#f5f7f6', '#253537', '#e1eaeb', 'CARDIFF WEBSITE']) {
    assert.ok(!share.toLowerCase().includes(stale.toLowerCase()), 'share source keeps stale token ' + stale);
  }
  assert.ok(share.includes('56a Station Road') && share.includes('029 2076 3442'));
  assert.ok(share.includes('Graham’s Gents') && share.includes('Cuts, trims and shaves on Station Road.'));
  const png = fs.readFileSync(path.join(root, 'og-image.png'));
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  let off = 8, ihdr = null; const idat = [];
  while (off < png.length) {
    const len = png.readUInt32BE(off), type = png.toString('ascii', off + 4, off + 8);
    if (type === 'IHDR') ihdr = { w: png.readUInt32BE(off + 8), h: png.readUInt32BE(off + 12), depth: png[off + 16], color: png[off + 17], interlace: png[off + 20] };
    if (type === 'IDAT') idat.push(png.subarray(off + 8, off + 8 + len));
    off += 12 + len;
  }
  assert.equal(ihdr.depth, 8);
  assert.equal(ihdr.interlace, 0);
  const bpp = ihdr.color === 6 ? 4 : ihdr.color === 2 ? 3 : 0;
  assert.ok(bpp > 0, 'unsupported PNG colour type ' + ihdr.color);
  const raw = require('node:zlib').inflateSync(Buffer.concat(idat));
  const stride = ihdr.w * bpp, out = Buffer.alloc(ihdr.h * stride);
  for (let y = 0; y < ihdr.h; y++) {
    const f = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x++) {
      const v = raw[y * (stride + 1) + 1 + x];
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
      let p;
      if (f === 0) p = v; else if (f === 1) p = v + a; else if (f === 2) p = v + b; else if (f === 3) p = v + ((a + b) >> 1);
      else { const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c); p = v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); }
      out[y * stride + x] = p & 255;
    }
  }
  const counts = new Map();
  for (let i = 0; i < ihdr.w * ihdr.h; i++) {
    const key = (out[i * bpp] << 16) | (out[i * bpp + 1] << 8) | out[i * bpp + 2];
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const dominant = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
  assert.equal('#' + dominant.toString(16).padStart(6, '0'), '#e4edf1');
});

if (!process.exitCode) console.log('\n' + passed + ' checks passed');
