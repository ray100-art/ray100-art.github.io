// Prints cv/cv.html to public/Brian-Ndungu-CV.pdf with headless Edge (or Chrome).
// Usage: node cv/build.mjs
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(fileURLToPath(import.meta.url), '../..');
const src = pathToFileURL(resolve(root, 'cv/cv.html')).href;
const out = resolve(root, 'public/Brian-Ndungu-CV.pdf');

const browsers = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error('No Edge or Chrome found; set BROWSER to its path.');

execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--virtual-time-budget=5000',
  `--print-to-pdf=${out}`,
  src,
]);
console.log(`Wrote ${out}`);
