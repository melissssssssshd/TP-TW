const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

// Configuration de la connexion à la base de données
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'),
  logging: console.log
});

// Modèle Bouquet
const Bouquet = sequelize.define('Bouquet', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nom: DataTypes.STRING,
  description: DataTypes.TEXT,
  prix: DataTypes.FLOAT,
  image_url: DataTypes.STRING,
  est_en_vedette: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'bouquets',
  timestamps: true,
  underscored: true
});

// Images disponibles
const availableImages = [
  'beautiful-flower-bouquet-arrangement-colorful.jpg',
  'bouquet-red-roses.jpg',
  'bouquet-roses-peonies.jpg',
  'bouquet-spring-mix.jpg',
  'bouquet-wedding-white.jpg',
  'card-bouquet-1.jpg',
  'card-bouquet-2.jpg',
  'card-bouquet-3.jpg',
  'card-bouquet-4.jpg',
  'romantic-red-roses-bouquet-with-baby-breath.jpg',
  'roses-and-lily-flower-bouquet-colorful.jpg',
  'spring-flower-bouquet-tulips-daffodils-colorful.jpg',
  'wildflower-meadow-bouquet-rustic-natural.jpg'
];

async function updateImagePaths() {
  try {
    await sequelize.authenticate();
    console.log('Connexion à la base de données établie avec succès.');

    // Récupérer tous les bouquets
    const bouquets = await Bouquet.findAll();
    console.log(`\n${bouquets.length} bouquets trouvés.`);

    // Mettre à jour les chemins d'images
    for (let i = 0; i < bouquets.length; i++) {
      const bouquet = bouquets[i];
      const imageIndex = i % availableImages.length;
      const newImagePath = `/images/${availableImages[imageIndex]}`;
      
      console.log(`Mise à jour du bouquet ${bouquet.id} (${bouquet.nom}) :`);
      console.log(`Ancien chemin : ${bouquet.image_url}`);
      console.log(`Nouveau chemin : ${newImagePath}`);
      
      // Mettre à jour le chemin de l'image
      await bouquet.update({ image_url: newImagePath });
    }

    console.log('\nMise à jour des chemins d\'images terminée avec succès !');
  } catch (error) {
    console.error('Erreur lors de la mise à jour des chemins d\'images :', error);
  } finally {
    await sequelize.close();
  }
}

// Exécuter le script
updateImagePaths();
