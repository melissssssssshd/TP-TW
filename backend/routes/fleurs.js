const express = require('express');
const router = express.Router();
const fleurController = require('../controllers/fleurController');
const { authenticate, isAdmin } = require('../middleware/auth');

// Routes publiques
router.get('/', fleurController.getAllFleurs);
router.get('/:id', fleurController.getFleurById);
router.get('/couleur/:couleur', fleurController.searchFleursByColor);

// Routes protégées (authentification requise)
router.use(authenticate);

// Routes réservées aux administrateurs
router.use(isAdmin);
router.post('/', fleurController.createFleur);
router.put('/:id', fleurController.updateFleur);
router.patch('/:id/stock', fleurController.updateStock);
router.delete('/:id', fleurController.deleteFleur);

module.exports = router;