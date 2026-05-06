/**
 * Team Controller
 */

const teamService = require('../services/teamService');

/** GET /api/teams */
const getAllTeams = async (req, res, next) => {
  try {
    const { sport, country, league, search } = req.query;
    const teams = await teamService.getTeams({ sport, country, league, search });
    res.json({ success: true, count: teams.length, data: teams });
  } catch (err) {
    next(err);
  }
};

/** GET /api/teams/featured */
const getFeaturedTeams = async (req, res, next) => {
  try {
    const { sport } = req.query;
    const teams = await teamService.getFeaturedTeams(sport);
    res.json({ success: true, data: teams });
  } catch (err) {
    next(err);
  }
};

/** GET /api/teams/compare?ids=id1,id2 */
const compareTeams = async (req, res, next) => {
  try {
    const ids = req.query.ids ? req.query.ids.split(',') : [];
    const teams = await teamService.compareTeams(ids);
    res.json({ success: true, data: teams });
  } catch (err) {
    next(err);
  }
};

/** GET /api/teams/:id */
const getTeamById = async (req, res, next) => {
  try {
    const team = await teamService.getTeamById(req.params.id);
    res.json({ success: true, data: team });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllTeams, getFeaturedTeams, compareTeams, getTeamById };
