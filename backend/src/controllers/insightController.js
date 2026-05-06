/**
 * Insight Controller
 */

const insightService = require('../services/insightService');

/** GET /api/insights/player/:id */
const getPlayerInsights = async (req, res, next) => {
  try {
    const insights = await insightService.getPlayerInsights(req.params.id);
    res.json({ success: true, data: insights });
  } catch (err) {
    next(err);
  }
};

/** GET /api/insights/team/:id */
const getTeamInsights = async (req, res, next) => {
  try {
    const insights = await insightService.getTeamInsights(req.params.id);
    res.json({ success: true, data: insights });
  } catch (err) {
    next(err);
  }
};

module.exports = { getPlayerInsights, getTeamInsights };
