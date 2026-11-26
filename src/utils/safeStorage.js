import { stripPrototypeKeys } from './security';

const MAX_PAYLOAD_BYTES = 16 * 1024;

export function safeGetItem(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw || raw.length > MAX_PAYLOAD_BYTES) return fallback;
    const parsed = JSON.parse(raw);
    return stripPrototypeKeys(parsed);
  } catch {
    return fallback;
  }
}

export function safeSetItem(key, value) {
  try {
    const serialized = JSON.stringify(stripPrototypeKeys(value));
    if (serialized.length > MAX_PAYLOAD_BYTES) return false;
    window.localStorage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}
