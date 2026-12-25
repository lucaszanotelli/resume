// Builds the site, then checks what ends up in dist/. Run with: node --test
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import './build.mjs';
import render from './site/page.mjs';

const resume = JSON.parse(readFileSync('resume.json', 'utf8'));
const decode = (s) => s.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(code));
const html = readFileSync('dist/index.html', 'utf8');
const [head, body] = html.split('<body>').map(decode);

function* leaves(node, path = '') {
  if (typeof node !== 'object') yield [path, node];
  else for (const [key, value] of Object.entries(node)) yield* leaves(value, `${path}.${key}`);
}

test('every value in resume.json is visible on the page', () => {
  const notShown = /\$schema|Date$|countryCode$|username$|^\.basics\.(image|url)$/;
  const missing = [...leaves(resume)]
    .filter(([path, value]) => !notShown.test(path) && !body.includes(value))
    .map(([path]) => path);
  assert.deepEqual(missing, []);
});

test('no entry is missing a date or a level', () => {
  assert.doesNotMatch(body, /Invalid Date|undefined|NaN/);
});

test('dates do not shift with the time zone of the machine', () => {
  process.env.TZ = 'America/Sao_Paulo';
  const job = { name: 'Acme', position: 'Engineer', startDate: '2022-07-01', endDate: '2023-01-01' };
  const text = render({ ...resume, work: [job] }, '').replace(/<[^>]+>/g, '');
  assert.match(text, /Jul 2022 to Jan 2023/);
});

test('search engines get a title, a description and structured data', () => {
  const title = head.match(/<title>(.*)<\/title>/)[1];
  const description = head.match(/name="description" content="(.*?)">/)[1];
  assert.ok(title.length <= 60, `title has ${title.length} characters, Google cuts near 60`);
  assert.ok(description.length >= 50 && description.length <= 160, `description has ${description.length} characters`);
  assert.match(head, /<link rel="canonical" href="https:\/\/zanotelli\.dev\/">/);
  assert.equal(body.match(/<h1/g).length, 1);

  const json = head.match(/ld\+json">(.*?)<\/script>/)[1];
  const person = JSON.parse(json).mainEntity;
  assert.equal(person.name, resume.basics.name);
  assert.ok(!json.includes(resume.basics.email) && !json.includes(resume.basics.phone));
});

test('local files and anchors exist', () => {
  const files = [...html.matchAll(/(?:src|href)="(?!https?:|mailto:|tel:|#)([^"]+)"|url\(([^)]+)\)/g)];
  for (const [, attribute, css] of files) assert.ok(existsSync(`dist/${attribute ?? css}`), attribute ?? css);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
});

test('text from resume.json cannot inject HTML', () => {
  const name = '</script><script>alert(1)</script>';
  const page = render({ ...resume, basics: { ...resume.basics, name } }, '');
  assert.ok(!page.includes('<script>alert'));
});
