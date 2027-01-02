// @vitest-environment node
import { describe, it, expect, vi } from 'vitest';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import { launchBrowser } from '../scripts/launch-browser.mjs';

const page = { type: 'page', webSocketDebuggerUrl: 'ws://127.0.0.1/page' };

/** A fake browser: opens its port on the given attempt, or never. */
function fakeBrowser(opensOnAttempt: number) {
  const launches: { port: string; profile: string; kill: ReturnType<typeof vi.fn> }[] = [];
  const start = vi.fn((_browser: string, args: string[]) => {
    const value = (flag: string) => args.find((a) => a.startsWith(flag))!.slice(flag.length);
    const proc = Object.assign(new EventEmitter(), { kill: vi.fn() });
    launches.push({ port: value('--remote-debugging-port='), profile: value('--user-data-dir='), kill: proc.kill });
    return proc;
  });
  const find = async () => (launches.length === opensOnAttempt ? page : undefined);
  return { launches, options: { start: start as never, find: find as never, polls: 2, pollMs: 1, log: vi.fn() } };
}

describe('Accessibility audit browser launch', () => {
  it('starts once when the browser opens its port', async () => {
    const { launches, options } = fakeBrowser(1);
    const { target, close } = await launchBrowser('chrome', options);
    expect(target).toEqual(page);
    expect(launches).toHaveLength(1);
    expect(options.log).not.toHaveBeenCalled();
    expect(launches[0].kill).not.toHaveBeenCalled();
    close();
    expect(launches[0].kill).toHaveBeenCalledOnce();
    expect(fs.existsSync(launches[0].profile)).toBe(false);
  });

  it('retries with a new profile, closes the failed one, and logs the failure', async () => {
    const { launches, options } = fakeBrowser(3);
    const { target, close } = await launchBrowser('chrome', options);
    expect(target).toEqual(page);
    expect(launches).toHaveLength(3);
    expect(new Set(launches.map((l) => l.profile)).size).toBe(3);
    expect(launches[0].kill).toHaveBeenCalledOnce();
    expect(fs.existsSync(launches[0].profile)).toBe(false);
    expect(options.log).toHaveBeenCalledTimes(2);
    expect(options.log).toHaveBeenCalledWith(expect.stringContaining('attempt 1 of 3'));
    close();
  });

  it('still fails after three attempts, leaving nothing behind', async () => {
    const { launches, options } = fakeBrowser(99);
    await expect(launchBrowser('chrome', options)).rejects.toThrow('after 3 attempts');
    expect(launches).toHaveLength(3);
    for (const l of launches) {
      expect(l.kill).toHaveBeenCalledOnce();
      expect(fs.existsSync(l.profile)).toBe(false);
    }
  });

  it('a missing browser fails at once, without retrying', async () => {
    const log = vi.fn();
    await expect(launchBrowser('no-such-browser-here', { find: (async () => undefined) as never, polls: 50, pollMs: 10, log })).rejects.toThrow('could not be started');
    expect(log).not.toHaveBeenCalled();
  });
});
