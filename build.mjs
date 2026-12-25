// Writes the site to dist/. Run with: node build.mjs
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import render from './site/page.mjs';

process.chdir(import.meta.dirname);
const resume = JSON.parse(readFileSync('resume.json', 'utf8'));
const css = readFileSync('site/style.css', 'utf8');

rmSync('dist', { recursive: true, force: true });
cpSync('site/static', 'dist', { recursive: true });
writeFileSync('dist/index.html', render(resume, css));
