/**
 * Player Controller
 * Handles HTTP requests for player endpoints and delegates to PlayerService.
 */

const playerService = require('../services/playerService');

/** GET /api/players */
const getAllPlayers = async (req, res, next) => {
  try {
    const { sport, country, role, search } = req.query;
    const players = await playerService.getPlayers({ sport, country, role, search });
    res.json({ success: true, count: players.length, data: players });
  } catch (err) {
    next(err);
  }
};

/** GET /api/players/featured */
const getFeaturedPlayers = async (req, res, next) => {
  try {
    const { sport } = req.query;
    const players = await playerService.getFeaturedPlayers(sport);
    res.json({ success: true, data: players });
  } catch (err) {
    next(err);
  }
};

/** GET /api/players/compare?ids=id1,id2,id3 */
const comparePlayers = async (req, res, next) => {
  try {
    const ids = req.query.ids ? req.query.ids.split(',') : [];
    const players = await playerService.comparePlayers(ids);
    res.json({ success: true, data: players });
  } catch (err) {
    next(err);
  }
};

/** GET /api/players/:id */
const getPlayerById = async (req, res, next) => {
  try {
    const player = await playerService.getPlayerById(req.params.id);
    res.json({ success: true, data: player });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllPlayers, getFeaturedPlayers, comparePlayers, getPlayerById };
