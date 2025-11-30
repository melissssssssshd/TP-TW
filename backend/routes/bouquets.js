const express = require('express');
const router = express.Router();
const bouquetController = require('../controllers/bouquetController');
const { authenticate, isAdmin } = require('../middleware/auth');

// Routes publiques
router.get('/', bouquetController.getAllBouquets);
router.get('/featured', bouquetController.getFeaturedBouquets);
router.get('/search', bouquetController.searchBouquets);
router.get('/:id', bouquetController.getBouquetById);

// Routes protégées (authentification requise)
router.use(authenticate);

// Routes pour les utilisateurs authentifiés
router.post('/:id/like', bouquetController.likeBouquet);
router.delete('/:id/like', bouquetController.unlikeBouquet);
router.post('/:id/purchase', bouquetController.purchaseBouquet);

// Routes réservées aux administrateurs
router.use(isAdmin);
router.post('/', bouquetController.createBouquet);
router.put('/:id', bouquetController.updateBouquet);
router.delete('/:id', bouquetController.deleteBouquet);

module.exports = router;