import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://127.0.0.1:5173/' });
const { window } = dom;
globalThis.window = window;
globalThis.document = window.document;
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = () => {};
window.matchMedia = () => Object.assign(new window.EventTarget(), { matches: false });
window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
window.HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new window.Event('close')); };
window.HTMLElement.prototype.setPointerCapture = () => {};
window.HTMLElement.prototype.hasPointerCapture = () => false;
window.HTMLMediaElement.prototype.pause = function () { this.dataset.paused = 'true'; };
let copied = '';
Object.defineProperty(window.navigator, 'clipboard', { value: { writeText: async value => { copied = value; } } });
let opened = '';
window.open = url => { opened = url; };

const { createElement, act } = await import('react');
const { createRoot } = await import('react-dom/client');
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const root = createRoot(document.getElementById('root'));
  await act(async () => root.render(createElement(App)));
  const click = async selector => {
    const element = document.querySelector(selector);
    assert(element, `Missing control: ${selector}`);
    await act(async () => element.dispatchEvent(new window.MouseEvent('click', { bubbles: true })));
  };

  await click('.menu-toggle');
  assert.equal(document.querySelector('.menu-toggle').getAttribute('aria-expanded'), 'true');
  assert.equal(document.querySelector('#mobile-nav').hidden, false);
  await click('#mobile-nav a[href="#work"]');
  assert.equal(document.querySelector('#mobile-nav').hidden, true);

  await click('[data-filter="website"]');
  assert.equal(document.querySelectorAll('.project-card:not([hidden])').length, 2);
  assert.equal(document.querySelector('[data-filter="website"]').getAttribute('aria-pressed'), 'true');
  await click('[data-filter="all"]');
  assert.equal(document.querySelectorAll('.project-card:not([hidden])').length, 4);

  await click('[data-flow="stories"]');
  assert.match(document.querySelector('#flow-title').textContent, /remember/i);
  await click('[data-flow-step="3"]');
  assert.equal(document.querySelector('#flow-count').textContent, '04 / 04');
  await click('#flow-next');
  assert.equal(document.querySelector('#flow-count').textContent, '01 / 04');

  await click('[data-project="scitisense"]');
  assert.equal(document.querySelector('#project-dialog').open, true);
  assert.match(document.querySelector('#project-dialog-title').textContent, /Scitisense/);
  assert(document.querySelector('#project-dialog video'));
  await click('#project-dialog .dialog-close');
  assert.equal(document.querySelector('#project-dialog').open, false);

  await click('[data-inquiry][data-service="Website project"]');
  assert.equal(document.querySelector('#inquiry-dialog').open, true);
  assert.equal(document.querySelector('#service').value, 'Website project');
  document.querySelector('#name').value = 'Asha & team';
  document.querySelector('#brief').value = 'Connect Drive to publishing. Review #tags first.';
  await click('#copy-brief');
  assert.match(copied, /Asha & team/);
  assert.match(copied, /#tags first/);
  await click('#whatsapp-brief');
  assert.equal(new URL(opened).searchParams.get('text'), copied);
  document.querySelector('#name').value = '   ';
  opened = '';
  await click('#whatsapp-brief');
  assert.equal(opened, '', 'Blank name must not open WhatsApp');
  assert.match(document.querySelector('#form-status').textContent, /Please add/);

  await act(async () => root.unmount());
  console.log('Verified React menu, filters, workflow, project dialog, inquiry copy and WhatsApp validation.');
} finally {
  await vite.close();
  dom.window.close();
}
