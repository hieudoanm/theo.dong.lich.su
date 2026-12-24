export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogRecord {
  timestamp: string;
  level: LogLevel;
  scope: string;
  message: string;
}

interface LoggerOptions {
  minLevel?: LogLevel;
  useColor?: boolean;
  now?: () => Date;
}

export interface Logger {
  debug: (message: string, ...details: unknown[]) => void;
  info: (message: string, ...details: unknown[]) => void;
  warn: (message: string, ...details: unknown[]) => void;
  error: (message: string, ...details: unknown[]) => void;
  child: (scope: string) => Logger;
}

const LEVEL_WEIGHT: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const LEVEL_LABEL: Record<LogLevel, string> = {
  debug: 'DEBUG',
  info: 'INFO',
  warn: 'WARN',
  error: 'ERROR',
};

const ANSI_COLORS: Record<LogLevel | 'timestamp' | 'scope', string> = {
  debug: '\u001b[90m',
  info: '\u001b[36m',
  warn: '\u001b[33m',
  error: '\u001b[31m',
  timestamp: '\u001b[90m',
  scope: '\u001b[35m',
};

const BROWSER_COLORS: Record<LogLevel | 'timestamp' | 'scope', string> = {
  debug: '#737373',
  info: '#2563eb',
  warn: '#ca8a04',
  error: '#dc2626',
  timestamp: '#737373',
  scope: '#7c3aed',
};

const ANSI_RESET = '\u001b[0m';

const colorize = (value: string, color: string, enabled: boolean): string =>
  enabled ? `${color}${value}${ANSI_RESET}` : value;

export const formatTimestamp = (date: Date): string => date.toISOString();

export const formatNodeLine = (record: LogRecord, useColor = true): string => {
  const timestamp = colorize(record.timestamp, ANSI_COLORS.timestamp, useColor);
  const level = colorize(
    LEVEL_LABEL[record.level],
    ANSI_COLORS[record.level],
    useColor
  );
  const scope = colorize(`[${record.scope}]`, ANSI_COLORS.scope, useColor);
  return `${timestamp} ${level} ${scope} ${record.message}`;
};

export const formatBrowserLine = (
  record: LogRecord,
  useColor = true
): [string, ...string[]] => {
  const level = LEVEL_LABEL[record.level];
  const color = (key: LogLevel | 'timestamp' | 'scope') =>
    useColor ? `color: ${BROWSER_COLORS[key]}` : 'color: inherit';

  return [
    '%c%s %c%s %c%s %c%s',
    color('timestamp'),
    record.timestamp,
    `${color(record.level)}; font-weight: 600`,
    level,
    color('scope'),
    `[${record.scope}]`,
    'color: inherit',
    record.message,
  ];
};

const isBrowserConsole = (): boolean =>
  typeof window !== 'undefined' && typeof document !== 'undefined';

const supportsAnsiColor = (): boolean => {
  if (typeof process === 'undefined') return false;
  if (process.env.NO_COLOR) return false;
  if (process.env.FORCE_COLOR) return true;
  return Boolean(process.stdout?.isTTY);
};

export const createLogger = (
  scope = 'app',
  options: LoggerOptions = {}
): Logger => {
  const minLevel = options.minLevel ?? 'debug';
  const now = options.now ?? (() => new Date());

  const write = (level: LogLevel, message: string, details: unknown[]) => {
    if (LEVEL_WEIGHT[level] < LEVEL_WEIGHT[minLevel]) return;

    const record: LogRecord = {
      timestamp: formatTimestamp(now()),
      level,
      scope,
      message,
    };

    const useColor = options.useColor ?? true;
    if (isBrowserConsole()) {
      const [format, ...values] = formatBrowserLine(record, useColor);
      console[level](format, ...values, ...details);
      return;
    }

    const ansiColor = options.useColor ?? supportsAnsiColor();
    console[level](formatNodeLine(record, ansiColor), ...details);
  };

  return {
    debug: (message, ...details) => write('debug', message, details),
    info: (message, ...details) => write('info', message, details),
    warn: (message, ...details) => write('warn', message, details),
    error: (message, ...details) => write('error', message, details),
    child: (childScope) => createLogger(`${scope}:${childScope}`, options),
  };
};

export const logger = createLogger('theo-dong-lich-su');
