#!/usr/bin/env node
/**
 * Accessibility measurement: tap targets and text contrast at phone width, both color schemes.
 * It changes no site code. By default it only measures; with --strict (as CI runs it) it exits 2
 * when any page has a tap target under 44px or text under WCAG AA contrast.
 *
 * What it reports, per page and color scheme (375x812 phone viewport, touch emulation on):
 *   - Tap targets: every visible link, button, select, input, and summary whose box is under
 *     44x44 CSS px (a checkbox counts its wrapping <label> as the tap area).
 *     Inline-link exception: a link laid out inline (display: inline) inside a paragraph, list
 *     item, or table cell, and not inside nav, header, or footer, is skipped and counted. WCAG
 *     2.2 AA (2.5.8 Target Size, Minimum) asks for 24px and exempts targets in a sentence or
 *     constrained by the line height of surrounding text; padding a text link to 44px would
 *     break the line it sits in. Everything else (buttons, inputs, standalone and nav links,
 *     including inline-flex or block links) is held to the stricter 44px (2.5.5, AAA).
 *   - Contrast: every visible text element under WCAG 2 AA (4.5:1, or 3:1 for large text: 24px,
 *     or 18.66px bold). Colors are read as rendered and composited through translucent
 *     backgrounds; on a gradient the worst gradient stop is used. Text inside aria-hidden="true"
 *     is skipped and counted as decorative: WCAG exempts pure decoration and inactive controls,
 *     so mark separators like "/" and "•" aria-hidden rather than lowering the bar.
 *   - The lowest ratio for each gray helper-text class (text-slate-400/500/600).
 *
 * How to run (against a local production build, the way the UI audit was measured):
 *   npm run build
 *   npm start                      # serves on http://localhost:3000; leave it running
 *   npm run audit:a11y             # in a second terminal
 *
 * Options:
 *   --base <url>       Site to measure (default http://localhost:3000). Works on any URL.
 *   --page <path>      Page to measure; repeatable (default: the Maryland calculator and /).
 *   --refine-open      Open "Refine your estimate" before measuring, so its controls count.
 *   --out <file>       Also write the full JSON report to this file.
 *   --strict           Exit 2 if any tap target or contrast finding remains (the CI gate).
 *   --browser <path>   Chrome, Chromium, or Edge executable. Otherwise CHROME_PATH, then the
 *                      usual install locations on Windows, macOS, and Linux are tried.
 *
 * Needs Node 22+ (built-in fetch and WebSocket) and a Chromium-based browser; nothing to install.
 * In Git Bash on Windows, set MSYS_NO_PATHCONV=1 when passing --page, or the shell rewrites
 * "/calculator/..." into a Windows path. PowerShell, cmd, macOS, and Linux shells are unaffected.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const base = (opt('--base') ?? 'http://localhost:3000').replace(/\/$/, '');
const pages = args.flatMap((a, i) => (a === '--page' ? [args[i + 1]] : []));
if (pages.length === 0) pages.push('/calculator/maryland-private-sale-tax-calculator', '/');
const refineOpen = args.includes('--refine-open');
const outFile = opt('--out');
const strict = args.includes('--strict');

function findBrowser() {
  const explicit = opt('--browser') ?? process.env.CHROME_PATH;
  if (explicit) return explicit;
  const local = process.env.LOCALAPPDATA ?? '';
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    path.join(local, 'Google/Chrome/Application/chrome.exe'),
    path.join(local, 'Chromium/Application/chrome.exe'),
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
    '/usr/bin/microsoft-edge'
  ];
  const found = candidates.find((p) => p && fs.existsSync(p));
  if (!found) throw new Error('No Chrome, Chromium, or Edge found. Pass --browser <path> or set CHROME_PATH.');
  return found;
}

// Runs inside the page. Returns tap targets under 44px, contrast failures, and helper-text minimums.
function measure() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const rgbOf = (c) => {
    if (!c || c === 'transparent') return null;
    ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = 'rgba(0,0,0,0)'; ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return d[3] === 0 ? null : [d[0], d[1], d[2], d[3] / 255];
  };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const stopsOf = (bi) => [...bi.matchAll(/(lab\([^)]*\)|oklch\([^)]*\)|oklab\([^)]*\)|rgba?\([^)]*\))/gi)].map((m) => rgbOf(m[1])).filter(Boolean);
  const backgroundsFor = (el) => {
    const layers = []; let stops = null;
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage.includes('gradient')) { stops = stopsOf(cs.backgroundImage); if (stops.length) break; }
      const c = rgbOf(cs.backgroundColor);
      if (c) { layers.push(c); if (c[3] >= 0.999) break; }
    }
    const composite = (start) => layers.reduceRight((acc, [r, g, b, a]) => [r * a + acc[0] * (1 - a), g * a + acc[1] * (1 - a), b * a + acc[2] * (1 - a)], start);
    return stops && stops.length ? stops.map((s) => composite(s.slice(0, 3))) : [composite([255, 255, 255])];
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && !el.closest('[hidden]') && (el.offsetParent !== null || cs.position === 'fixed');
  };
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  const describe = (e) => (e.textContent || e.getAttribute('aria-label') || e.id || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  const where = (e) => e.closest('footer') ? 'footer' : e.closest('header') ? 'header' : e.closest('section') ? (e.closest('section').getAttribute('aria-labelledby') || e.closest('section').id || 'section') : (e.closest('[id]')?.id || 'main');

  const controls = [...document.querySelectorAll('a[href], button, select, input:not([type=hidden]), summary, [role=button]')].filter(visible);
  // Inline-link exception (see the header): text links in the flow of a paragraph, list item, or table cell.
  const inlineLink = (e) => e.matches('a[href]') && !e.matches('[role=button]') && getComputedStyle(e).display === 'inline'
    && Boolean(e.closest('p, li, td, th, dd, dt, figcaption, blockquote')) && !e.closest('nav, header, footer, [role=navigation]');
  const inlineLinks = controls.filter(inlineLink);
  const small = controls.filter((e) => !inlineLink(e)).map((e) => {
    const label = e.matches('input[type=checkbox],input[type=radio]') ? e.closest('label') : null;
    const r = (label || e).getBoundingClientRect();
    return { where: where(e), control: describe(e), w: Math.round(r.width), h: Math.round(r.height), viaLabel: Boolean(label) };
  }).filter((x) => x.w < 44 || x.h < 44);

  const texts = [...document.querySelectorAll('body *')].filter((el) => visible(el) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const contrastFails = []; const helperMin = {}; let decorative = 0;
  for (const el of texts) {
    if (el.closest('[aria-hidden="true"]')) { decorative++; continue; }
    const cs = getComputedStyle(el); const fg = rgbOf(cs.color); if (!fg) continue;
    const bgs = backgroundsFor(el);
    let worst = Infinity;
    for (const bg of bgs) worst = Math.min(worst, ratio([0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])), bg));
    const size = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight, 10) >= 700;
    const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    const cls = String(el.getAttribute('class') || '');
    const gray = (dark ? cls.match(/dark:(text-slate-(?:400|500|600))\b/) : null) ?? cls.match(/(?:^|\s)(text-slate-(?:400|500|600))\b/);
    if (gray) { const k = gray[1] + (bgs.length > 1 ? ' on gradient' : ''); helperMin[k] = Math.min(helperMin[k] ?? Infinity, +worst.toFixed(2)); }
    if (worst < need) contrastFails.push({ text: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 45), ratio: +worst.toFixed(2), need, gradient: bgs.length > 1, classes: (cls.match(/(dark:)?text-[a-z]+-\d+(\/\d+)?/g) || []).join(' ') });
  }
  return { controls: controls.length, under44: small, inlineLinks: inlineLinks.length, contrastFails, decorative, helperMin };
}

const browser = findBrowser();
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cartaxhub-a11y-'));
const port = 9300 + Math.floor(Math.random() * 600);
// --no-sandbox: Chrome refuses to start as root (containers, CI) without it; it only loads our own pages
const proc = spawn(browser, ['--headless=new', '--no-sandbox', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-gpu', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const done = (code) => { try { proc.kill(); } catch {} try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} process.exit(code); };

try {
  let target;
  for (let i = 0; i < 75 && !target; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
    if (!target) await sleep(200);
  }
  if (!target) throw new Error(`The browser did not open its debugging port (${browser}).`);
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
  let id = 0; const pending = new Map(); const events = [];
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } else if (d.method) events.push(d.method); });
  const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })); });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

  const report = [];
  for (const scheme of ['dark', 'light']) {
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }] });
    for (const page of pages) {
      events.length = 0;
      await send('Page.navigate', { url: base + page });
      for (let i = 0; i < 150 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
      await sleep(2500); // color transitions settle before reading colors
      if (refineOpen) { await send('Runtime.evaluate', { expression: "document.getElementById('refine-toggle')?.click()" }); await sleep(800); }
      const r = await send('Runtime.evaluate', { expression: `(${measure.toString()})()`, returnByValue: true });
      if (r.result.exceptionDetails) throw new Error(`Measuring ${page} failed: ${r.result.exceptionDetails.text}`);
      report.push({ page, scheme, viewport: '375x812', refineOpen, ...r.result.result.value });
    }
  }
  ws.close();

  console.log(`Accessibility measurement: ${base} (${path.basename(browser)})\n`);
  for (const r of report) {
    console.log(`${r.scheme.padEnd(5)} ${r.page}`);
    console.log(`  tap targets under 44px: ${r.under44.length} of ${r.controls} (inline links skipped: ${r.inlineLinks})`);
    for (const t of r.under44) console.log(`    ${t.where} | ${t.control} | ${t.w}x${t.h}${t.viaLabel ? ' (label)' : ''}`);
    console.log(`  text under WCAG AA contrast: ${r.contrastFails.length} (aria-hidden text skipped: ${r.decorative})`);
    for (const f of r.contrastFails) console.log(`    ${f.ratio}:1 (needs ${f.need}) "${f.text}" ${f.classes}${f.gradient ? ' [gradient]' : ''}`);
    console.log(`  lowest helper-text ratios: ${Object.entries(r.helperMin).map(([k, v]) => `${k} ${v}:1`).join(', ') || 'none'}\n`);
  }
  if (outFile) { fs.writeFileSync(outFile, JSON.stringify(report, null, 2)); console.log(`Full report: ${outFile}`); }
  const findings = report.reduce((n, r) => n + r.under44.length + r.contrastFails.length, 0);
  if (strict) console.log(findings ? `FAIL: ${findings} finding(s) above (--strict).` : 'PASS: no tap target or contrast findings (--strict).');
  done(strict && findings ? 2 : 0);
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  done(1);
}
