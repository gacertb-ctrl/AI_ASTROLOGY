'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/aiController');
const { verifyToken } = require('../middleware/auth');
const limiter = require('../middleware/rateLimiter');

router.post('/chat', verifyToken, limiter.ai, ctrl.chat);

module.exports = router;
