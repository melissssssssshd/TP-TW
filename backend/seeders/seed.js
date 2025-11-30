const { Fleur, Bouquet, User, BouquetFleur, sequelize } = require('../models');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    // Vérifier si des données existent déjà
    const fleurCount = await Fleur.count();
    if (fleurCount > 0) {
      console.log('✅ Des données existent déjà, pas d\'insertion nécessaire');
      return;
    }

    // Créer les fleurs
    const fleurs = await Fleur.bulkCreate([
      { 
        nom: 'Rose Rouge', 
        description: 'La rose rouge, symbole d\'amour et de passion',
        couleur: 'rouge',
        prix: 2.5,
        stock: 100
      },
      { 
        nom: 'Tulipe Jaune', 
        description: 'La tulipe jaune, symbole d\'amitié et de joie',
        couleur: 'jaune',
        prix: 1.8,
        stock: 150
      },
      { 
        nom: 'Lys Blanc', 
        description: 'Le lys blanc, symbole de pureté et de noblesse',
        couleur: 'blanc',
        prix: 3.2,
        stock: 80
      },
      { 
        nom: 'Orchidée', 
        description: 'Une fleur élégante et raffinée',
        couleur: 'violet',
        prix: 5.0,
        stock: 50
      },
      { 
        nom: 'Tournesol', 
        description: 'Le tournesol, symbole de joie et de chaleur',
        couleur: 'jaune',
        prix: 2.0,
        stock: 120
      }
    ]);

    // Créer les bouquets
    const bouquets = await Bouquet.bulkCreate([
      {
        nom: 'Bouquet Romantique',
        description: 'Un magnifique bouquet de roses rouges pour déclarer votre flamme',
        image_url: '/images/bouquet-romantique.jpg',
        est_en_vedette: true,
        prix: 35.0
      },
      {
        nom: 'Composition Printanière',
        description: 'Un mélange coloré de fleurs de saison',
        image_url: '/images/composition-printaniere.jpg',
        est_en_vedette: true,
        prix: 42.0
      },
      {
        nom: 'Bouquet Champêtre',
        description: 'Un bouquet champêtre pour une touche naturelle',
        image_url: '/images/bouquet-champetre.jpg',
        est_en_vedette: false,
        prix: 28.0
      }
    ]);

    // Associer les fleurs aux bouquets
    await BouquetFleur.bulkCreate([
      { bouquet_id: 1, fleur_id: 1, quantite: 12 }, // 12 roses rouges
      { bouquet_id: 2, fleur_id: 2, quantite: 5 },  // 5 tulipes jaunes
      { bouquet_id: 2, fleur_id: 3, quantite: 3 },  // 3 lys blancs
      { bouquet_id: 3, fleur_id: 5, quantite: 8 },  // 8 tournesols
      { bouquet_id: 3, fleur_id: 2, quantite: 4 }   // 4 tulipes jaunes
    ]);

    // Créer un utilisateur admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      login: 'admin',
      password: hashedPassword,
      full_name: 'Administrateur',
      role: 'admin'
    });

    // Créer un utilisateur test
    const userPassword = await bcrypt.hash('user123', 10);
    await User.create({
      login: 'user',
      password: userPassword,
      full_name: 'Utilisateur Test',
      role: 'user'
    });

    console.log('✅ Données de test insérées avec succès');
  } catch (error) {
    console.error('❌ Erreur lors de l\'insertion des données de test :', error);
    throw error;
  }
};

module.exports = seedDatabase;
