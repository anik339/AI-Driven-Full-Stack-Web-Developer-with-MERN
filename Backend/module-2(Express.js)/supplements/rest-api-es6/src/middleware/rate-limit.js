// Teaching limiter only: one process, fixed windows, no distributed guarantee.
// Real deployment needs an edge/shared-store limiter and trusted proxy setup.
export function createLimiter({ limit = 30, windowMs = 60_000, maxKeys = 1000, now = Date.now } = {}) {
  const entries = new Map();
  return key => {
    const time = now();
    let entry = entries.get(key);
    if (!entry || entry.until <= time) {
      if (entries.size >= maxKeys) {
        for (const [id, record] of entries) {
          if (record.until <= time) entries.delete(id);
        }
        if (!entries.has(key) && entries.size >= maxKeys) {
          return { allowed: false, retryAfter: Math.ceil(windowMs / 1000) };
        }
      }
      entry = { count: 0, until: time + windowMs };
      entries.set(key, entry);
    }
    entry.count += 1;
    return { allowed: entry.count <= limit, retryAfter: Math.max(1, Math.ceil((entry.until - time) / 1000)) };
  };
}

export function rateLimit(options) {
  const check = createLimiter(options);
  return (req, res, next) => {
    const result = check(req.ip);
    if (!result.allowed) {
      return res.set('Retry-After', String(result.retryAfter)).status(429).json({ error: 'Too many requests' });
    }
    next();
  };
}
