const express = require('express');
const router = express.Router();
const { getAllTeams, getFeaturedTeams, compareTeams, getTeamById } = require('../controllers/teamController');

router.get('/', getAllTeams);
router.get('/featured', getFeaturedTeams);
router.get('/compare', compareTeams);
router.get('/:id', getTeamById);

module.exports = router;
