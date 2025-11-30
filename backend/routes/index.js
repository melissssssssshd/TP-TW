const express = require('express');
const router = express.Router();

// Import des routes
const authRoutes = require('./auth');
const bouquetRoutes = require('./bouquets');
const fleurRoutes = require('./fleurs');
const authorRoutes = require('./author.routes');

// Montage des routes
router.use('/auth', authRoutes);
router.use('/bouquets', bouquetRoutes);
router.use('/fleurs', fleurRoutes);
router.use('/authors', authorRoutes);

module.exports = router;
