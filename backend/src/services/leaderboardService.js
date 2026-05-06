/**
 * Leaderboard Service
 * Computes player rankings by sport, category, and season.
 */

const Player = require('../models/Player');
const AppError = require('../utils/AppError');

/**
 * Map of leaderboard category → MongoDB sort field.
 */
const CRICKET_CATEGORIES = {
  runs: 'cricketStats.runs',
  average: 'cricketStats.battingAverage',
  strikeRate: 'cricketStats.strikeRate',
  wickets: 'cricketStats.wickets',
  centuries: 'cricketStats.centuries',
  matches: 'totalMatches',
};

const FOOTBALL_CATEGORIES = {
  goals: 'footballStats.goals',
  assists: 'footballStats.assists',
  rating: 'footballStats.rating',
  passAccuracy: 'footballStats.passAccuracy',
  matches: 'totalMatches',
};

/**
 * Get leaderboard rankings.
 * @param {object} options - { sport, category, season, limit }
 * @returns {Promise<Array>}
 */
const getLeaderboard = async ({ sport, category = 'runs', season, limit = 20 } = {}) => {
  if (!sport) throw new AppError('sport parameter is required', 400);

  const categoryMap = sport === 'cricket' ? CRICKET_CATEGORIES : FOOTBALL_CATEGORIES;
  const sortField = categoryMap[category];

  if (!sortField) {
    throw new AppError(
      `Invalid category "${category}" for sport "${sport}". Valid: ${Object.keys(categoryMap).join(', ')}`,
      400
    );
  }

  const query = { sport };

  // If season filter provided, only include players who have that season in seasonStats
  if (season) {
    query['seasonStats.season'] = season;
  }

  const players = await Player.find(query)
    .sort({ [sortField]: -1 })
    .limit(Number(limit))
    .lean();

  // Attach rank and the specific stat value for display
  return players.map((player, index) => {
    const statValue = sortField.split('.').reduce((obj, key) => obj?.[key], player);
    return {
      rank: index + 1,
      ...player,
      displayStat: statValue ?? 0,
      displayCategory: category,
    };
  });
};

/**
 * Get top performers across multiple categories (MVP section).
 * @param {string} sport
 * @returns {Promise<object>}
 */
const getTopPerformers = async (sport) => {
  if (!sport) throw new AppError('sport parameter is required', 400);

  const isCricket = sport === 'cricket';

  const [topScorer, topAverage, topWickets] = await Promise.all([
    Player.findOne({ sport }).sort({ [isCricket ? 'cricketStats.runs' : 'footballStats.goals']: -1 }).lean(),
    Player.findOne({ sport }).sort({ [isCricket ? 'cricketStats.battingAverage' : 'footballStats.rating']: -1 }).lean(),
    isCricket
      ? Player.findOne({ sport }).sort({ 'cricketStats.wickets': -1 }).lean()
      : Player.findOne({ sport }).sort({ 'footballStats.assists': -1 }).lean(),
  ]);

  return {
    topScorer,
    topAverage,
    topWickets,
  };
};

module.exports = { getLeaderboard, getTopPerformers };
