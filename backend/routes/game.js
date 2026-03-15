const express = require('express');
const router = express.Router();
const { getRandomLocation, checkGuess } = require('../controllers/GameController');

router.get('/random', getRandomLocation);
router.post('/check', checkGuess);

module.exports = router;
