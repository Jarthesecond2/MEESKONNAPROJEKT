const express = require('express');
const path = require('path');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Secret key (in production, use environment variables)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-me';

/**
 * @swagger
 * /auth/login-page:
 *   get:
 *     summary: Get login page
 *     tags:
 *       - Authentication
 *     responses:
 *       200:
 *         description: HTML login page
 *     security: []
 */
router.get('/login-page', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login and get JWT token
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: user
 *               password:
 *                 type: string
 *                 example: qwerty
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       401:
 *         description: Invalid credentials
 *     security: []
 */
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Simple validation - in production, verify against database
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  // Demo validation (in production, hash and check against DB)
  if (username === 'user' && password === 'qwerty') {
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
    return res.json({ token });
  }

  res.status(401).json({ error: 'Invalid credentials' });
});

module.exports = router;
