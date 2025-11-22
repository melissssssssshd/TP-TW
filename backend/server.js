const express = require('express');
const cors = require('cors');
const http = require('http');
const { setupWebSocket, getActiveTabsCount } = require('./websocket');
const requestTracker = require('./requestTracker');

const app = express();
const server = http.createServer(app);

// Configurer CORS pour les requêtes HTTP
const corsOptions = {
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  exposedHeaders: ['Content-Length', 'X-Foo', 'X-Bar']
};
app.use(cors(corsOptions));

// Gérer les requêtes OPTIONS pour CORS
app.options('*', cors(corsOptions));

// Middleware pour suivre les requêtes
app.use((req, res, next) => {
  requestTracker.increment();
  next();
});

app.use(express.json());

// Initialiser WebSocket
const io = setupWebSocket(server);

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

// Route pour obtenir les statistiques des requêtes
app.get('/api/stats', (req, res) => {
  res.json({
    current: requestTracker.getStats(),
    history: requestTracker.getHistoricalData(),
    activeTabs: getActiveTabsCount()
  });
});

// Route pour obtenir le nombre d'onglets actifs
app.get('/api/active-tabs', (req, res) => {
  res.json({
    activeTabs: getActiveTabsCount(),
    timestamp: new Date().toISOString()
  });
});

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

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`WebSocket server running on port ${PORT}`);
});
