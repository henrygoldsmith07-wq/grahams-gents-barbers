// Dependency-free runtime harness for the mobile navigation in direction.js.
// Run with: node --test tests/navigation.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'direction.js'), 'utf8');
let focused = null;
let focusOptions = null;

class ClassList {
  constructor() { this.set = new Set(); }
  add(name) { this.set.add(name); }
  remove(name) { this.set.delete(name); }
  toggle(name, force) {
    if (force === undefined) { if (this.set.has(name)) this.set.delete(name); else this.set.add(name); }
    else if (force) this.set.add(name); else this.set.delete(name);
  }
  contains(name) { return this.set.has(name); }
}

let documentRef = null;

class El {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this.children = [];
    this.parent = null;
    this.attrs = {};
    this.listeners = {};
    this.classList = new ClassList();
    this.hash = '';
  }
  append(...nodes) { for (const node of nodes) { node.parent = this; this.children.push(node); } return this; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  fire(type, event = {}) {
    event.target ||= this;
    for (const fn of this.listeners[type] || []) fn.call(this, event);
    return event;
  }
  setAttribute(key, value) { this.attrs[key] = String(value); }
  getAttribute(key) { return key in this.attrs ? this.attrs[key] : null; }
  removeAttribute(key) { delete this.attrs[key]; }
  contains(node) { for (let n = node; n; n = n.parent) if (n === this) return true; return false; }
  querySelectorAll(selector) {
    const tag = selector.toUpperCase();
    const found = [];
    const walk = node => { for (const child of node.children) { if (child.tagName === tag) found.push(child); walk(child); } };
    walk(this);
    return found;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  closest(selector) {
    const tag = selector.toUpperCase();
    for (let n = this; n; n = n.parent) if (n.tagName === tag) return n;
    return null;
  }
  focus(options) { focused = this; focusOptions = options || null; if (documentRef) documentRef.activeElement = this; }
}

function build() {
  focused = null;
  focusOptions = null;
  const header = new El('header');
  const toggle = header.append(new El('button'));
  toggle.setAttribute('aria-expanded', 'false');
  const nav = header.append(new El('nav'));
  const services = new El('a'); services.hash = '#services';
  const visit = new El('a'); visit.hash = '#visit';
  const call = new El('a'); call.hash = ''; call.href = 'tel:+442920763442';
  nav.append(services, visit, call);
  const sections = { services: new El('section'), visit: new El('section') };
  const body = new El('body');
  const listeners = {};
  const document = {
    activeElement: null,
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    fire(type, event = {}) { event.target ||= body; for (const fn of listeners[type] || []) fn.call(this, event); return event; },
    getElementById(id) { return sections[id] || null; },
    querySelector(selector) {
      if (selector === '#main-nav') return nav;
      if (selector === '.nav-toggle') return toggle;
      return null;
    }
  };
  documentRef = document;
  let changeListener = null;
  const matchMedia = query => {
    assert.equal(query, '(min-width:801px)');
    return { addEventListener(type, fn) { if (type === 'change') changeListener = fn; } };
  };
  // A browser that supports the page at all also has MediaQueryList.addEventListener;
  // the legacy addListener method is deliberately absent from this stub.
  vm.runInNewContext(source, { document, matchMedia, console });
  return { nav, toggle, services, visit, call, sections, document, resize: () => changeListener && changeListener({ matches: true }) };
}

const key = k => ({ key: k, preventDefault() { this.prevented = true; } });

test('menu starts closed and the first click opens it', () => {
  const { nav, toggle, services } = build();
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(nav.classList.contains('nav-open'), false);
  toggle.fire('click');
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(nav.classList.contains('nav-open'), true);
  assert.equal(focused, services);
});

test('second click closes the menu', () => {
  const { nav, toggle } = build();
  toggle.fire('click');
  toggle.fire('click');
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(nav.classList.contains('nav-open'), false);
});

test('Escape closes the open menu and returns focus to the toggle', () => {
  const { toggle, document, services } = build();
  toggle.fire('click');
  assert.equal(focused, services);
  document.fire('keydown', key('Escape'));
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(focused, toggle);
  assert.equal(document.activeElement, toggle);
});

test('Escape with the menu closed changes nothing', () => {
  const { toggle, document } = build();
  focused = null;
  document.fire('keydown', key('Escape'));
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(focused, null);
});

test('a click outside the header closes the open menu', () => {
  const { toggle, document } = build();
  toggle.fire('click');
  document.fire('click', { target: {} });
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
});

test('a click on the toggle is not treated as outside', () => {
  const { toggle, document } = build();
  toggle.fire('click');
  document.fire('click', { target: toggle });
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
});

test('a nav link closes the menu and moves focus to its section', () => {
  const { nav, toggle, visit, sections } = build();
  toggle.fire('click');
  nav.fire('click', { target: visit });
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(nav.classList.contains('nav-open'), false);
  assert.equal(sections.visit.getAttribute('tabindex'), '-1');
  assert.equal(focused, sections.visit);
  assert.ok(focusOptions && focusOptions.preventScroll === true, 'section focus keeps the scroll position');
  assert.equal(sections.services.getAttribute('tabindex'), null);
});

test('the phone link closes the menu without moving focus to a section', () => {
  const { nav, toggle, call } = build();
  toggle.fire('click');
  focused = call;
  nav.fire('click', { target: call });
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(focused, call);
});

test('crossing the desktop breakpoint closes the open menu', () => {
  const { nav, toggle, resize } = build();
  toggle.fire('click');
  resize();
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(nav.classList.contains('nav-open'), false);
});

test('direction.js carries no legacy MediaQueryList listener fallback', () => {
  assert.ok(source.includes("matchMedia('(min-width:801px)').addEventListener('change'"));
  assert.ok(!source.includes('addListener'), 'unreachable addListener branch is back');
});
