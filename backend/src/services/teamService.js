/**
 * Team Service
 * Business logic for team data retrieval, filtering, and comparison.
 */

const Team = require('../models/Team');
const AppError = require('../utils/AppError');

/**
 * Get all teams with optional filters.
 * @param {object} filters - { sport, country, league, search }
 * @returns {Promise<Array>}
 */
const getTeams = async (filters = {}) => {
  const query = {};

  if (filters.sport) query.sport = filters.sport;
  if (filters.country) query.country = new RegExp(filters.country, 'i');
  if (filters.league) query.league = new RegExp(filters.league, 'i');
  if (filters.search) {
    query.$or = [
      { name: new RegExp(filters.search, 'i') },
      { shortName: new RegExp(filters.search, 'i') },
      { country: new RegExp(filters.search, 'i') },
    ];
  }

  return Team.find(query).sort({ winPercentage: -1 }).lean();
};

/**
 * Get a single team by ID, populating squad players.
 * @param {string} id
 * @returns {Promise<object>}
 */
const getTeamById = async (id) => {
  const team = await Team.findById(id).populate('squad', 'name role sport country').lean();
  if (!team) throw new AppError('Team not found', 404);
  return team;
};

/**
 * Compare multiple teams by their IDs.
 * @param {string[]} ids
 * @returns {Promise<Array>}
 */
const compareTeams = async (ids) => {
  if (!ids || ids.length < 2) {
    throw new AppError('At least 2 team IDs are required for comparison', 400);
  }
  const teams = await Team.find({ _id: { $in: ids } }).lean();
  if (teams.length < 2) throw new AppError('One or more teams not found', 404);
  return ids.map((id) => teams.find((t) => t._id.toString() === id)).filter(Boolean);
};

/**
 * Get featured teams for the home page.
 * @param {string} sport
 * @returns {Promise<Array>}
 */
const getFeaturedTeams = async (sport) => {
  const query = { isFeatured: true };
  if (sport) query.sport = sport;
  return Team.find(query).limit(6).lean();
};

module.exports = { getTeams, getTeamById, compareTeams, getFeaturedTeams };
