const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticate, isAdmin } = require('../middleware/auth');

// Toutes les routes sont protégées par authentification
router.use(authenticate);

// Routes accessibles par tous les utilisateurs authentifiés
router.get('/me', userController.getProfile);

// Routes réservées aux administrateurs
router.use(isAdmin);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
