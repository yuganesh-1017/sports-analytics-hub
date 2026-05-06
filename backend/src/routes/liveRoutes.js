const express = require('express');
const router = express.Router();
const { getLiveMatches, getLiveMatchById } = require('../controllers/liveController');

router.get('/', getLiveMatches);
router.get('/:id', getLiveMatchById);

module.exports = router;
