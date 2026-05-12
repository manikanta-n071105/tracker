const express = require('express');
const router = express.Router();
const { getProgress, updateProgress, getStats } = require('../controllers/progressController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken); // All progress routes require auth

router.get('/', getProgress);
router.put('/:topicId', updateProgress);
router.get('/stats', getStats);

module.exports = router;
