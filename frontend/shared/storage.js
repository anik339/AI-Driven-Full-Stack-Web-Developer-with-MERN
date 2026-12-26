/* Browser storage utilities used by the five standalone demo applications.
 * Purpose: a blocked, expired or malformed browser value must not crash the UI.
 * Keep existing keys and value formats so earlier valid demo data still works.
 * Learning: JSON serialization vs raw strings, defensive validation, fallbacks.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FrontendStorage = api;
})(typeof window === 'undefined' ? globalThis : window, function () {
  const clone = value => value === undefined ? undefined : JSON.parse(JSON.stringify(value));
  function compatible(value, fallback) {
    if (value == null) return false;
    if (Array.isArray(fallback)) return Array.isArray(value);
    if (fallback && typeof fallback === 'object') return typeof value === 'object' && !Array.isArray(value);
    return fallback === null || typeof value === typeof fallback;
  }

  // Pass storage as a function: even reading window.localStorage can throw.
  function readJSON(getStorage, key, fallback, itemValidator) {
    try {
      const value = JSON.parse(getStorage().getItem(key));
      if (!compatible(value, fallback)) return clone(fallback);
      if (Array.isArray(value) && itemValidator) return value.filter(itemValidator);
      if (fallback && typeof fallback === 'object' && !Array.isArray(fallback)) {
        // Merge only compatible, known settings; don't import arbitrary keys.
        return Object.fromEntries(Object.entries(fallback).map(([k, defaultValue]) => [
          k, Object.hasOwn(value, k) && compatible(value[k], defaultValue) ? value[k] : clone(defaultValue)
        ]));
      }
      return value;
    } catch {
      return clone(fallback);
    }
  }

  function writeJSON(getStorage, key, value) {
    try {
      getStorage().setItem(key, JSON.stringify(value));
      return true;
    }
    catch {
      return false;
    }
  }

  function readText(getStorage, key, fallback = '') {
    try {
      return getStorage().getItem(key) ?? fallback;
    }
    catch {
      return fallback;
    }
  }

  function writeText(getStorage, key, value) {
    try {
      getStorage().setItem(key, String(value));
      return true;
    }
    catch {
      return false;
    }
  }

  // Cart data persisted by an older version may reference removed products.
  // The ID allowlist and integer quantities also prevent HTML injection in cart rendering.
  function normalizeCart(cart, products, maximum = 99) {
    const ids = new Set(products.map(product => product.id));
    const totals = new Map();
    for (const item of Array.isArray(cart) ? cart : []) {
      if (!item || !ids.has(item.id) || !Number.isSafeInteger(item.quantity) || item.quantity < 1) continue;
      totals.set(item.id, Math.min(maximum, (totals.get(item.id) || 0 ) + item.quantity));
    }
    return [...totals].map(([id, quantity]) => ( { id, quantity }));
  }

  function normalizeWishlist(wishlist, products) {
    const ids = new Set(products.map(product => product.id));
    return [...new Set((Array.isArray(wishlist) ? wishlist : []).filter(id => ids.has(id)))];
  }
  return { readJSON, writeJSON, readText, writeText, normalizeCart, normalizeWishlist };
});
