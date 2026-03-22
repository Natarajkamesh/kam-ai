const express = require('express');
const router = express.Router();
const { askKAM, getSubjectTopics } = require('../controllers/chatController');
const { protect } = require('../middleware/auth');

router.post('/ask', protect, askKAM);
router.get('/topics', protect, getSubjectTopics);

module.exports = router;
