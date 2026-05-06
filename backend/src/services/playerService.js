/**
 * Player Service
 * Business logic for player data retrieval, filtering, and comparison.
 */

const Player = require('../models/Player');
const AppError = require('../utils/AppError');

/**
 * Get all players with optional filters.
 * @param {object} filters - { sport, country, role, search }
 * @returns {Promise<Array>}
 */
const getPlayers = async (filters = {}) => {
  const query = {};

  if (filters.sport) query.sport = filters.sport;
  if (filters.country) query.country = new RegExp(filters.country, 'i');
  if (filters.role) query.role = filters.role;
  if (filters.search) {
    query.$or = [
      { name: new RegExp(filters.search, 'i') },
      { team: new RegExp(filters.search, 'i') },
      { country: new RegExp(filters.search, 'i') },
    ];
  }

  return Player.find(query).sort({ totalMatches: -1 }).lean();
};

/**
 * Get a single player by ID.
 * @param {string} id - MongoDB ObjectId string
 * @returns {Promise<object>}
 */
const getPlayerById = async (id) => {
  const player = await Player.findById(id).lean();
  if (!player) throw new AppError('Player not found', 404);
  return player;
};

/**
 * Compare multiple players by their IDs.
 * Returns players in the same order as the provided IDs array.
 * @param {string[]} ids - Array of player ID strings
 * @returns {Promise<Array>}
 */
const comparePlayers = async (ids) => {
  if (!ids || ids.length < 2) {
    throw new AppError('At least 2 player IDs are required for comparison', 400);
  }
  const players = await Player.find({ _id: { $in: ids } }).lean();
  if (players.length < 2) throw new AppError('One or more players not found', 404);
  // Preserve requested order
  return ids.map((id) => players.find((p) => p._id.toString() === id)).filter(Boolean);
};

/**
 * Get featured / trending players for the home page.
 * @param {string} sport - Optional sport filter
 * @returns {Promise<Array>}
 */
const getFeaturedPlayers = async (sport) => {
  const query = { isFeatured: true };
  if (sport) query.sport = sport;
  return Player.find(query).limit(8).lean();
};

module.exports = { getPlayers, getPlayerById, comparePlayers, getFeaturedPlayers };
