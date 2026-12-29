// Dependency-free runtime harness for the experience.js status line, nav highlight and copy helper.
// Run with: node --test tests/status.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'experience.js'), 'utf8');

class El {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this.attrs = {};
    this.textContent = '';
    this.value = '';
    this.listeners = {};
    this.children = [];
    this.hash = '';
    this.className = '';
    this.selected = false;
    this.removed = false;
    this.focused = false;
  }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  setAttribute(key, value) { this.attrs[key] = String(value); }
  getAttribute(key) { return key in this.attrs ? this.attrs[key] : null; }
  removeAttribute(key) { delete this.attrs[key]; }
  focus() { this.focused = true; }
  select() { this.selected = true; }
  append(...nodes) { this.children.push(...nodes); }
  remove() { this.removed = true; }
}

function build(options = {}) {
  const fixed = new Date(options.now || '2026-12-29T10:00:00Z').getTime();
  class FixedDate extends Date {
    constructor(...args) { if (args.length === 0) super(fixed); else super(...args); }
  }
  const status = new El('strong');
  const navLinks = ['services', 'visit'].map(id => { const a = new El('a'); a.hash = '#' + id; return a; });
  const body = new El('body');
  const document = {
    hidden: false,
    activeElement: null,
    listeners: {},
    querySelector(selector) { return selector === '#visit-status' ? status : null; },
    querySelectorAll(selector) { return selector === '#main-nav a[href^="#"]' ? navLinks : []; },
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); },
    createElement(tag) { return new El(tag); },
    execCommand() { return options.execCommand === undefined ? true : options.execCommand; },
    body
  };
  let tick = null;
  const context = {
    document,
    navigator: { clipboard: { writeText: options.writeText || (async () => {}) } },
    console,
    Intl,
    Date: FixedDate,
    setInterval(fn) { tick = fn; },
    Event: class { constructor(type) { this.type = type; } }
  };
  context.window = context;
  vm.runInNewContext(source, context);
  return { status, navLinks, document, body, SiteUX: context.SiteUX, tick: () => tick && tick() };
}

test('weekday inside the listed hours shows the closing time', () => {
  const { status } = build({ now: '2026-12-29T10:00:00Z' }); // Tuesday 10:00 London
  assert.equal(status.textContent, 'Listed open until 5pm');
});

test('weekday before opening shows the opening time', () => {
  const { status } = build({ now: '2026-12-29T08:00:00Z' });
  assert.equal(status.textContent, 'Listed opening today: 9am');
});

test('weekday after closing points to tomorrow', () => {
  const { status } = build({ now: '2026-12-29T18:00:00Z' });
  assert.equal(status.textContent, 'Next listed opening: tomorrow at 9am');
});

test('Saturday uses the short day and closes at 1pm', () => {
  const open = build({ now: '2026-12-26T11:00:00Z' });
  assert.equal(open.status.textContent, 'Listed open until 1pm');
  const closed = build({ now: '2026-12-26T13:30:00Z' });
  assert.equal(closed.status.textContent, 'Next listed opening: Monday at 9am');
});

test('Sunday is closed and points to Monday', () => {
  const { status } = build({ now: '2026-12-27T12:00:00Z' });
  assert.equal(status.textContent, 'Next listed opening: tomorrow at 9am');
});

test('navHighlight marks the visible section and clears the rest', () => {
  const { SiteUX, navLinks } = build();
  SiteUX.navHighlight('visit');
  assert.equal(navLinks[0].getAttribute('aria-current'), null);
  assert.equal(navLinks[1].getAttribute('aria-current'), 'location');
  SiteUX.navHighlight(null);
  assert.equal(navLinks[1].getAttribute('aria-current'), null);
  SiteUX.navHighlight('services');
  assert.equal(navLinks[0].getAttribute('aria-current'), 'location');
});

test('copy uses the clipboard when it is available', async () => {
  let copied = null;
  const { SiteUX } = build({ writeText: async text => { copied = text; } });
  assert.equal(await SiteUX.copy('Visit note'), true);
  assert.equal(copied, 'Visit note');
});

test('copy falls back to execCommand, selects the text and restores focus', async () => {
  const { SiteUX, document, body } = build({ writeText: () => { throw new Error('denied'); } });
  const previous = new El('button');
  document.activeElement = previous;
  assert.equal(await SiteUX.copy('Visit note'), true);
  assert.equal(body.children.length, 1);
  const field = body.children[0];
  assert.equal(field.value, 'Visit note');
  assert.equal(field.selected, true);
  assert.equal(field.removed, true);
  assert.equal(previous.focused, true);
});

test('copy reports false when the clipboard and the fallback both fail', async () => {
  const { SiteUX } = build({ writeText: () => { throw new Error('denied'); }, execCommand: false });
  assert.equal(await SiteUX.copy('Visit note'), false);
});
