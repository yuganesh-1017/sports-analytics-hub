const express = require('express');
const router = express.Router();
const { getAllPlayers, getFeaturedPlayers, comparePlayers, getPlayerById } = require('../controllers/playerController');

router.get('/', getAllPlayers);
router.get('/featured', getFeaturedPlayers);
router.get('/compare', comparePlayers);
router.get('/:id', getPlayerById);

module.exports = router;
