export const logger = {
  log: (...args: unknown[]) => console.log(...args),
  warn: (...args: unknown[]) => console.warn(...args),
  error: (...args: unknown[]) => console.error(...args),
  info: (...args: unknown[]) => console.info(...args),
  trace: (...args: unknown[]) => console.trace(...args),
  debug: (...args: unknown[]) => {
    if (typeof process !== "undefined" && process.env?.NODE_ENV === "development") {
      console.debug(...args);
    }
  },
};
