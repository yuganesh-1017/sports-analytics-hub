/**
 * Prediction Controller
 */

const predictionService = require('../services/predictionService');

/** GET /api/prediction?team1=id1&team2=id2&team1IsHome=true */
const predictMatch = async (req, res, next) => {
  try {
    const { team1, team2, team1IsHome } = req.query;
    const isHome = team1IsHome !== 'false'; // default true
    const result = await predictionService.predictMatch(team1, team2, isHome);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

module.exports = { predictMatch };
