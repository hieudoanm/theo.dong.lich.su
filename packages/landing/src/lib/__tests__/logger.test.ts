import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createLogger,
  formatBrowserLine,
  formatNodeLine,
  formatTimestamp,
  type LogRecord,
} from '../logger';

const record: LogRecord = {
  timestamp: '2026-01-02T03:04:05.006Z',
  level: 'error',
  scope: 'test',
  message: 'something failed',
};

describe('logger formatting', () => {
  it('formats an ISO timestamp', () => {
    expect(formatTimestamp(new Date('2026-01-02T03:04:05.006Z'))).toBe(
      record.timestamp
    );
  });

  it('formats a plain Node line with timestamp, level, scope, and message', () => {
    expect(formatNodeLine(record, false)).toBe(
      '2026-01-02T03:04:05.006Z ERROR [test] something failed'
    );
  });

  it('adds ANSI colors to Node lines when enabled', () => {
    const line = formatNodeLine(record, true);
    expect(line).toContain('\u001b[90m2026-01-02T03:04:05.006Z\u001b[0m');
    expect(line).toContain('\u001b[31mERROR\u001b[0m');
    expect(line).toContain('\u001b[35m[test]\u001b[0m');
    expect(line).toContain('something failed');
  });

  it('formats browser console lines with CSS colors', () => {
    const [format, ...values] = formatBrowserLine(record);
    expect(format).toBe('%c%s %c%s %c%s %c%s');
    expect(values).toContain(record.timestamp);
    expect(values).toContain('ERROR');
    expect(values).toContain('[test]');
    expect(values).toContain('something failed');
    expect(values.join(' ')).toContain('color: #dc2626');
  });

  it('can disable browser colors while keeping the structured output', () => {
    const [, ...values] = formatBrowserLine(record, false);
    expect(values.join(' ')).not.toContain('color: #dc2626');
    expect(values).toContain('ERROR');
    expect(values).toContain('[test]');
  });
});

describe('createLogger', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('writes timestamped browser console output with details', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const log = createLogger('test', {
      now: () => new Date('2026-01-02T03:04:05.006Z'),
    });

    log.error('something failed', { reason: 'test' });

    expect(spy).toHaveBeenCalledOnce();
    expect(spy.mock.calls[0][0]).toBe('%c%s %c%s %c%s %c%s');
    expect(spy.mock.calls[0]).toContain('2026-01-02T03:04:05.006Z');
    expect(spy.mock.calls[0]).toContain('ERROR');
    expect(spy.mock.calls[0]).toContain('[test]');
    expect(spy.mock.calls[0]).toContain('something failed');
    expect(spy.mock.calls[0].at(-1)).toEqual({ reason: 'test' });
  });

  it('respects the minimum level', () => {
    const debugSpy = vi
      .spyOn(console, 'debug')
      .mockImplementation(() => undefined);
    const warnSpy = vi
      .spyOn(console, 'warn')
      .mockImplementation(() => undefined);
    const log = createLogger('test', { minLevel: 'warn' });

    log.debug('hidden');
    log.warn('visible');

    expect(debugSpy).not.toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalledOnce();
  });

  it('creates nested scopes', () => {
    const spy = vi.spyOn(console, 'info').mockImplementation(() => undefined);
    const log = createLogger('test').child('game');

    log.info('started');

    expect(spy.mock.calls[0]).toContain('[test:game]');
  });
});
