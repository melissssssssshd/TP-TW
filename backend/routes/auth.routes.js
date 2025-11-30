const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth');

// Routes d'authentification
router.post('/register', authController.register);
router.post('/login', authController.login);

// Routes protégées nécessitant une authentification
router.get('/profile', authenticate, authController.getProfile);
router.put('/profile', authenticate, authController.updateProfile);

module.exports = router;
