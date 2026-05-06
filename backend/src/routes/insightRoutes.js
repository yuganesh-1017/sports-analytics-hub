const express = require('express');
const router = express.Router();
const { getPlayerInsights, getTeamInsights } = require('../controllers/insightController');

router.get('/player/:id', getPlayerInsights);
router.get('/team/:id', getTeamInsights);

module.exports = router;
