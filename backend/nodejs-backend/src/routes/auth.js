'use strict';

const router = require('express').Router();
const ctrl = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth');
const limiter = require('../middleware/rateLimiter');

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, name]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */
router.post('/register', limiter.auth, ctrl.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login to an account
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post('/login', limiter.auth, ctrl.login);
router.post('/refresh', limiter.auth, ctrl.refreshToken);
router.post('/logout', verifyToken, ctrl.logout);
router.get('/me', verifyToken, ctrl.getMe);
router.patch('/profile', verifyToken, ctrl.updateProfile);

module.exports = router;
