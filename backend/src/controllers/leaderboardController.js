/**
 * Leaderboard Controller
 */

const leaderboardService = require('../services/leaderboardService');

/** GET /api/leaderboard?sport=cricket&category=runs&season=2023&limit=20 */
const getLeaderboard = async (req, res, next) => {
  try {
    const { sport, category, season, limit } = req.query;
    const data = await leaderboardService.getLeaderboard({ sport, category, season, limit });
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    next(err);
  }
};

/** GET /api/leaderboard/top-performers?sport=cricket */
const getTopPerformers = async (req, res, next) => {
  try {
    const { sport } = req.query;
    const data = await leaderboardService.getTopPerformers(sport);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

module.exports = { getLeaderboard, getTopPerformers };
