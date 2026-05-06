/**
 * Cache Service
 * Wraps MongoDB CacheEntry model to provide simple get/set caching
 * for external API responses. Entries expire automatically via TTL index.
 */

const CacheEntry = require('../models/CacheEntry');

/**
 * Retrieve a cached value by key.
 * @param {string} key - Cache key
 * @returns {Promise<any|null>} Cached data or null if not found / expired
 */
const get = async (key) => {
  try {
    const entry = await CacheEntry.findOne({ key });
    return entry ? entry.data : null;
  } catch {
    return null; // Cache miss on error — degrade gracefully
  }
};

/**
 * Store a value in the cache.
 * @param {string} key - Cache key
 * @param {any} data - Data to cache
 * @returns {Promise<void>}
 */
const set = async (key, data) => {
  try {
    await CacheEntry.findOneAndUpdate(
      { key },
      { key, data, createdAt: new Date() },
      { upsert: true, new: true }
    );
  } catch (err) {
    console.warn(`[Cache] Failed to set key "${key}":`, err.message);
  }
};

module.exports = { get, set };
