require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const { sequelize } = require('./models');
const { errorHandler } = require('./middleware/errorHandler');

// Initialisation de l'application Express
const app = express();

// Configuration CORS
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
    // Ajoutez d'autres origines autorisées ici
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Accept',
    'X-Session-ID'
  ],
  credentials: true,
  exposedHeaders: ['Content-Length', 'X-Total-Count']
};

// Middlewares de base
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuration des logs en développement
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Servir les fichiers statiques du frontend en production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/build')));
}

// Routes de l'API
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/bouquets', require('./routes/bouquets'));
app.use('/api/fleurs', require('./routes/fleurs'));
// Ajoutez d'autres routes ici
// app.use('/api/users', require('./routes/user.routes'));

// Route racine
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Bienvenue sur l\'API de la boutique de fleurs',
    version: '1.0.0',
    documentation: '/api-docs',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login',
        register: 'POST /api/auth/register',
        profile: 'GET /api/auth/me',
        updateProfile: 'PUT /api/auth/profile'
      },
      bouquets: {
        getAll: 'GET /api/bouquets',
        getFeatured: 'GET /api/bouquets/featured',
        getById: 'GET /api/bouquets/:id',
        search: 'GET /api/bouquets/search',
        like: 'POST /api/bouquets/:id/like',
        unlike: 'DELETE /api/bouquets/:id/like',
        purchase: 'POST /api/bouquets/:id/purchase'
      }
    }
  });
});

// Route de base API
app.get('/api', (req, res) => {
  res.redirect('/');
});

// Gestion des routes non trouvées
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route non trouvée',
    path: req.originalUrl
  });
});

// Gestionnaire d'erreurs global
app.use(errorHandler);

// Configuration du port
const PORT = process.env.PORT || 5000;

// Fonction pour démarrer le serveur
const startServer = async () => {
  try {
    // Tester la connexion à la base de données
    await sequelize.authenticate();
    console.log('✅ Connexion à la base de données établie avec succès.');

    // Synchroniser les modèles avec la base de données
    const syncOptions = {};
    
    if (process.env.NODE_ENV === 'development') {
      // En développement, on utilise alter: true mais avec des précautions
      syncOptions.alter = { drop: false }; // Ne pas supprimer les colonnes existantes
      console.log('🔧 Mode développement : synchronisation des modèles avec alter...');
    } else {
      // En production, on utilise sync() sans options pour éviter les modifications de schéma
      console.log('🚀 Mode production : synchronisation des modèles...');
    }
    
    // Désactiver temporairement les contraintes de clé étrangère
    await sequelize.query('PRAGMA foreign_keys = OFF');
    
    // Synchroniser les modèles
    await sequelize.sync(syncOptions);
    
    // Réactiver les contraintes de clé étrangère
    await sequelize.query('PRAGMA foreign_keys = ON');
    
    console.log('✅ Modèles synchronisés avec la base de données.');

    // Démarrer le serveur
    const server = app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur le port ${PORT}`);
      console.log(`🔌 Mode: ${process.env.NODE_ENV || 'development'}`);
      console.log(`📊 Base de données: ${process.env.DB_STORAGE || 'memory'}`);
    });

    // Gestion de la fermeture propre du serveur
    const gracefulShutdown = () => {
      console.log('\n🛑 Arrêt du serveur en cours...');
      server.close(async () => {
        console.log('✅ Serveur arrêté avec succès.');
        await sequelize.close();
        console.log('✅ Connexion à la base de données fermée.');
        process.exit(0);
      });
    };

    // Gestion des signaux d'arrêt
    process.on('SIGTERM', gracefulShutdown);
    process.on('SIGINT', gracefulShutdown);

  } catch (error) {
    console.error('❌ Erreur lors du démarrage du serveur:', error);
    process.exit(1);
  }
};

// Démarrer l'application
startServer();

// WebSocket désactivé
// const io = setupWebSocket(server);

// Sample data (can be replaced with DB later)
const bouquets = [
  {
    id: 1,
    nom: "Bouquet de Tunis",
    descr:
      "Un dosage parfait de jasmins et de tulipes, des couleurs éclatantes et du soleil toute l'année chez vous.",
    image: "/images/4.jpg",
    prix: 1500.0,
    categorie: "Premium",
  },
  {
    id: 2,
    nom: "Bouquet d'Alger",
    descr:
      "Un mélange merveilleux de jasmins et de senteurs méditerranéennes, des odeurs éclatantes pour égayer votre bureau.",
    image: "/images/5.jpg",
    prix: 2000.0,
    categorie: "Luxe",
  },
  {
    id: 3,
    nom: "Bouquet d'Oran",
    descr:
      "Un mélange merveilleux de roses et de lys, des odeurs et des couleurs.",
    image: "/images/1111.jpg",
    prix: 2000.0,
    categorie: "Luxe",
  },
  {
    id: 4,
    nom: "Bouquet Romantique",
    descr:
      "Des roses rouges passionnées accompagnées de gypsophile pour une déclaration d'amour parfaite.",
    image: "/images/romantic-red-roses-bouquet-with-baby-breath.jpg",
    prix: 2500.0,
    categorie: "Romance",
  },
  {
    id: 5,
    nom: "Bouquet Printanier",
    descr:
      "Un assortiment coloré de tulipes, jonquilles et iris pour célébrer le printemps.",
    image: "/images/spring-flower-bouquet-tulips-daffodils-colorful.jpg",
    prix: 1800.0,
    categorie: "Saison",
  },
  {
    id: 6,
    nom: "Bouquet Champêtre",
    descr:
      "Un mélange rustique de fleurs des champs pour une ambiance naturelle et authentique.",
    image: "/images/wildflower-meadow-bouquet-rustic-natural.jpg",
    prix: 1200.0,
    categorie: "Naturel",
  },
   
];

// In-memory store of liked bouquet IDs
const likedIds = new Set();

const fleurs = [
  { id: 1, nom: "Rose Rouge", descr: "Symbole d'amour et de passion", image: "images/single-red-rose-flower.jpg", prix: 150.0 },
  { id: 2, nom: "Tulipe", descr: "Élégance printanière", image: "/images/single-tulip-flower-colorful.jpg", prix: 100.0 },
  { id: 3, nom: "Lys Blanc", descr: "Pureté et raffinement", image: "/images/white-lily-flower-elegant.jpg", prix: 200.0 },
  { id: 4, nom: "Jasmin", descr: "Parfum envoûtant", image: "/images/jasmine-flower-white-fragrant.jpg", prix: 120.0 },
  { id: 5, nom: "Orchidée", descr: "Exotisme et luxe", image: "/images/orchid-flower-exotic-purple.jpg", prix: 300.0 },
  { id: 6, nom: "Tournesol", descr: "Joie et vitalité", image: "/images/sunflower-bright-yellow.jpg", prix: 80.0 },
  { id: 7, nom: "Pivoine", descr: "Romantisme délicat", image: "/images/peony-flower-pink-romantic.jpg", prix: 250.0 },
  { id: 8, nom: "Gerbera", descr: "Couleurs vives et gaieté", image: "/images/gerbera-daisy-colorful-bright.jpg", prix: 90.0 },
];

// Routes de statistiques désactivées pour réduire les logs
// app.get('/api/stats', (req, res) => {
//   res.json({
//     current: { requests: 0, timestamp: new Date().toISOString() },
//     history: [],
//     activeTabs: 0
//   });
// });

// app.get('/api/active-tabs', (req, res) => {
//   res.json({
//     activeTabs: 0,
//     timestamp: new Date().toISOString()
//   });
// });

app.get('/api/bouquets', (req, res) => {
  // Return bouquets with backend-liked status
  const withLiked = bouquets.map((b) => ({ ...b, liked: likedIds.has(b.id) }));
  res.json(withLiked);
});

app.get('/api/fleurs', (req, res) => {
  res.json(fleurs);
});

// Simple like endpoint
app.get('/like', (req, res) => {
  const id = Number(req.query.id);
  if (!id) {
    return res.status(400).json({ ok: false, error: 'missing id' });
  }
  likedIds.add(id);
  console.log(`[like] bouquet id=${id}`);
  res.json({ ok: true, id });
});

// Optional: allow unliking from frontend
app.get('/unlike', (req, res) => {
  const id = Number(req.query.id);
  if (!id) {
    return res.status(400).json({ ok: false, error: 'missing id' });
  }
  likedIds.delete(id);
  console.log(`[unlike] bouquet id=${id}`);
  res.json({ ok: true, id });
});

// Root route (optional): simple status message
app.get('/', (req, res) => {
  res.send('Bouquets API is running. Try GET /api/bouquets');
});

// Le serveur est maintenant démarré après la synchronisation des modèles
