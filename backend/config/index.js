require('dotenv').config({ path: '.env', silent: true });

const config = {
  // Paramètres du serveur
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  
  // Base de données
  db: {
    dialect: 'sqlite',
    storage: process.env.DB_STORAGE || './database.sqlite',
    logging: false,
  },
  
  // Sécurité
  security: {
    cors: {
      origins: ['http://localhost:3000', 'http://localhost:3001'],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
      credentials: true
    },
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 1000
    }
  },
  
  // JWT (si utilisé)
  jwt: {
    secret: process.env.JWT_SECRET || 'votre_secret_tres_secret',
    expiresIn: '24h'
  }
};

module.exports = config;
