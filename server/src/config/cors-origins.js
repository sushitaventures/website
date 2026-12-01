import { env } from './env.js';

const configuredOrigins = [
  env.SITE_URL,
  ...env.CLIENT_ORIGIN.split(',').map((origin) => origin.trim()).filter(Boolean),
  ...(env.isProduction ? [] : ['http://localhost:5173', 'http://127.0.0.1:5173'])
];

const toOrigin = (origin) => {
  try {
    return new URL(origin).origin;
  } catch {
    console.warn(`[Config] Ignoring invalid origin "${origin}" (expected a full URL like https://example.com).`);
    return null;
  }
};

export const allowedOrigins = [...new Set(configuredOrigins.map(toOrigin).filter(Boolean))];
export const allowedHosts = [...new Set(allowedOrigins.map((origin) => new URL(origin).host))];
