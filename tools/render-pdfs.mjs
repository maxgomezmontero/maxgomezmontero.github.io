// Renders the one-page portfolio PDF and the social share image from their HTML sources with headless Chrome.
// Run:  node tools/render-pdfs.mjs
// The résumé PDFs are NOT built here: they are exported from Word (.docx bases kept outside this repo).
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!CHROME) throw new Error('Chrome not found: set CHROME=<path>');

const url = (f) => pathToFileURL(join(ROOT, 'tools', f)).href;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=4000'];

execFileSync(CHROME, [...base, '--no-pdf-header-footer', `--print-to-pdf=${join(ROOT, 'Maxi_Gomez_Montero_Portfolio_OnePager.pdf')}`, url('onepager.html')], { stdio: 'inherit' });
console.log('wrote Maxi_Gomez_Montero_Portfolio_OnePager.pdf');
execFileSync(CHROME, [...base, '--window-size=1200,630', `--screenshot=${join(ROOT, 'assets', 'og.png')}`, url('og.html')], { stdio: 'inherit' });
console.log('wrote assets/og.png');
