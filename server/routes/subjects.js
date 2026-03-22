const express = require('express');
const router = express.Router();
const { getSubjectTopics } = require('../controllers/chatController');

router.get('/', getSubjectTopics);

module.exports = router;
