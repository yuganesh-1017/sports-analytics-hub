/**
 * CacheEntry Mongoose Model
 * Stores external API responses with a TTL index so MongoDB auto-expires stale entries.
 */

const mongoose = require('mongoose');

const cacheEntrySchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },   // e.g. "cricapi:players:india"
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    createdAt: { type: Date, default: Date.now, expires: 3600 }, // TTL: 1 hour
  }
);

module.exports = mongoose.model('CacheEntry', cacheEntrySchema);
