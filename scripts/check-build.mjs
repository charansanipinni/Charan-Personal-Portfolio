import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
let markup;
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  markup = renderToStaticMarkup(createElement(App));
} finally {
  await vite.close();
}
const document = new JSDOM(markup).window.document;
const ids = [...document.querySelectorAll('[id]')].map(element => element.id);
assert.equal(new Set(ids).size, ids.length, 'Rendered IDs must be unique');
for (const link of document.querySelectorAll('a[href^="#"]')) {
  assert(ids.includes(link.hash.slice(1)), `Missing section target: ${link.hash}`);
}
assert.equal(document.querySelectorAll('.project-card').length, 5);
assert.equal(document.querySelectorAll('[data-flow]').length, 2);
assert.equal(document.querySelectorAll('[data-flow-step]').length, 4);
assert.equal(document.querySelectorAll('[data-project]').length, 15);
assert.equal(document.querySelectorAll('a[href="https://www.instagram.com/charan_sanipinni/"]').length, 2);
assert(document.body.textContent.includes('charansanipinni96@gmail.com'));
assert(document.body.textContent.includes('The Content Engine'));
assert(document.body.textContent.includes('Hidden Muses'));

const output = resolve('dist');
const html = await readFile(resolve(output, 'index.html'), 'utf8');
assert.match(html, /type="module"[^>]+src="\/assets\//);
for (const path of [...html.matchAll(/(?:src|href)="(\/assets\/[^\"]+)"/g)].map(match => match[1])) {
  await access(resolve(output, path.slice(1)));
}
for (const element of document.querySelectorAll('[src^="/assets/"], [href^="/assets/"]')) {
  const assetPath = element.getAttribute('src') ?? element.getAttribute('href');
  await access(resolve(output, assetPath.slice(1)));
}
for (const asset of ['antonio.woff2', 'inter.woff2', 'youtube-workflow-original.jpeg', 'hidden-muses-original.jpeg', 'scitisense-walkthrough.mp4', 'akbar-walkthrough.mp4']) {
  await access(resolve(output, 'assets', asset));
}
console.log(`Verified React output, ${ids.length} unique IDs, section links, five projects, workflow controls, and portfolio assets in dist/.`);
