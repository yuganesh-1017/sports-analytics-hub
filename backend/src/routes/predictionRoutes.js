const express = require('express');
const router = express.Router();
const { predictMatch } = require('../controllers/predictionController');

router.get('/', predictMatch);

module.exports = router;
