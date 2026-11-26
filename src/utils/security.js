import DOMPurify from 'dompurify';

const MAX_SEARCH_LENGTH = 80;
const SAFE_URL_PROTOCOLS = new Set(['http:', 'https:']);
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function sanitizeText(value, maxLength = 200) {
  if (typeof value !== 'string') return '';

  const stripped = DOMPurify.sanitize(value, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });

  return stripped
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeSearchQuery(query) {
  return sanitizeText(query, MAX_SEARCH_LENGTH).replace(/\s+/g, ' ');
}

export function sanitizeUrl(url, fallback = '/') {
  if (typeof url !== 'string') return fallback;

  const trimmed = url.trim();
  if (!trimmed) return fallback;

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed, window.location.origin);
    if (SAFE_URL_PROTOCOLS.has(parsed.protocol)) {
      return parsed.href;
    }
  } catch {
    return fallback;
  }

  return fallback;
}

export function isExternalUrl(url) {
  if (typeof url !== 'string') return false;
  return /^https?:\/\//i.test(url.trim());
}

export function validateProductId(rawId) {
  if (typeof rawId !== 'string' && typeof rawId !== 'number') return null;
  const normalized = String(rawId).trim();
  if (!/^[1-9]\d{0,5}$/.test(normalized)) return null;
  return Number(normalized);
}

export function stripPrototypeKeys(input) {
  if (Array.isArray(input)) {
    return input.map(stripPrototypeKeys);
  }
  if (input && typeof input === 'object') {
    const clean = Object.create(null);
    for (const [key, val] of Object.entries(input)) {
      if (!FORBIDDEN_KEYS.has(key)) {
        clean[key] = stripPrototypeKeys(val);
      }
    }
    return clean;
  }
  return input;
}

export function createRateLimiter(limit = 5, windowMs = 4000) {
  const timestamps = [];

  return function allowRequest() {
    const now = Date.now();
    while (timestamps.length > 0 && now - timestamps[0] > windowMs) {
      timestamps.shift();
    }
    if (timestamps.length >= limit) {
      return false;
    }
    timestamps.push(now);
    return true;
  };
}
