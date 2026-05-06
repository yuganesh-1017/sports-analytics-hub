const express = require('express');
const router = express.Router();
const { getLeaderboard, getTopPerformers } = require('../controllers/leaderboardController');

router.get('/', getLeaderboard);
router.get('/top-performers', getTopPerformers);

module.exports = router;
