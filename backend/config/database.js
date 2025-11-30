const { Sequelize } = require('sequelize');
const config = require('./config'); // Assurez-vous que ce fichier existe

// Configuration de la base de données
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // Chemin relatif au fichier de la base de données
  logging: false, // Désactive les logs SQL en production
  define: {
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    charset: 'utf8',
    collate: 'utf8_general_ci'
  },
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

// Fonction pour tester la connexion
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Connexion à la base de données établie');
    return true;
  } catch (error) {
    console.error('❌ Erreur de connexion à la base de données:', error.message);
    return false;
  }
};

// Synchronisation des modèles
const syncModels = async (options = { force: false }) => {
  try {
    await sequelize.sync({ ...options, logging: false });
    console.log(options.force 
      ? '✅ Tous les modèles ont été recréés' 
      : '✅ Modèles synchronisés avec succès');
    return true;
  } catch (error) {
    console.error('❌ Erreur de synchronisation des modèles:', error.message);
    return false;
  }
};

module.exports = {
  sequelize,
  testConnection,
  syncModels,
  DataTypes: Sequelize
};