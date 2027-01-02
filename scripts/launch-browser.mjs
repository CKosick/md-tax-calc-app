/**
 * Starts the headless browser for a11y-audit.mjs and waits for its debugging port.
 * On CI, Chrome sometimes never opens the port. Only that launch is retried, each time with a new
 * process, port, and profile. Nothing measured on a page is retried.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function findPage(port) {
  try { return (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch { return undefined; }
}

/** Resolves to { target, close }; throws when every attempt fails. Each attempt waits polls x pollMs (15 s). */
export async function launchBrowser(browser, { attempts = 3, polls = 75, pollMs = 200, start = spawn, find = findPage, log = console.error } = {}) {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cartaxhub-a11y-'));
    const port = 9300 + Math.floor(Math.random() * 600);
    // --no-sandbox: Chrome refuses to start as root (containers, CI) without it; it only loads our own pages
    const proc = start(browser, ['--headless=new', '--no-sandbox', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-gpu', 'about:blank'], { stdio: 'ignore' });
    const close = () => { try { proc.kill(); } catch {} try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} };
    let startError;
    proc.on('error', (err) => { startError = err; });

    let target;
    for (let i = 0; i < polls && !target && !startError; i++) {
      target = await find(port);
      if (!target) await sleep(pollMs);
    }
    if (target) return { target, close };
    close();
    // A missing or unusable executable will not fix itself
    if (startError) throw new Error(`The browser could not be started (${browser}): ${startError.message}`);
    log(`The browser did not open its debugging port (${browser}), attempt ${attempt} of ${attempts}.`);
  }
  throw new Error(`The browser did not open its debugging port after ${attempts} attempts (${browser}).`);
}
