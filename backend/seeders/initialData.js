const { Bouquet, Fleur, BouquetFleur } = require('../models');

const seedDatabase = async () => {
  try {
    console.log('Début de la création des données de test...');
    
    // Vider les tables existantes
    console.log('Vidage des tables existantes...');
    await BouquetFleur.destroy({ where: {} });
    await Bouquet.destroy({ where: {} });
    await Fleur.destroy({ where: {} });

    // Créer des fleurs
    console.log('Création des fleurs...');
    const fleurs = await Fleur.bulkCreate([
      { nom: 'Rose rouge', couleur: 'Rouge', prix: 2.5, stock: 100 },
      { nom: 'Tulipe', couleur: 'Jaune', prix: 1.8, stock: 150 },
      { nom: 'Orchidée', couleur: 'Blanc', prix: 12.9, stock: 30 },
      { nom: 'Lys', couleur: 'Blanc', prix: 3.5, stock: 80 },
      { nom: 'Pivoine', couleur: 'Rose', prix: 4.2, stock: 60 }
    ]);

    // Créer des bouquets
    console.log('Création des bouquets...');
    const bouquets = await Bouquet.bulkCreate([
      { 
        nom: 'Romantique', 
        description: 'Un magnifique bouquet romantique', 
        prix: 39.99,
        image_url: '/images/bouquet-romantique.jpg',
        est_en_vedette: true
      },
      { 
        nom: 'Élégance', 
        description: 'Un bouquet élégant pour toutes occasions', 
        prix: 49.99,
        image_url: '/images/bouquet-elegance.jpg',
        est_en_vedette: true
      },
      { 
        nom: 'Printanier', 
        description: 'Un bouquet frais et coloré pour le printemps', 
        prix: 35.50,
        image_url: '/images/bouquet-printanier.jpg',
        est_en_vedette: false
      }
    ]);

    // Associer les fleurs aux bouquets
    console.log('Association des fleurs aux bouquets...');
    await BouquetFleur.bulkCreate([
      // Bouquet Romantique
      { bouquet_id: bouquets[0].id, fleur_id: fleurs[0].id, quantite: 5 }, // Roses rouges
      { bouquet_id: bouquets[0].id, fleur_id: fleurs[2].id, quantite: 2 }, // Orchidées
      { bouquet_id: bouquets[0].id, fleur_id: fleurs[3].id, quantite: 3 }, // Lys
      
      // Bouquet Élégance
      { bouquet_id: bouquets[1].id, fleur_id: fleurs[2].id, quantite: 3 }, // Orchidées
      { bouquet_id: bouquets[1].id, fleur_id: fleurs[1].id, quantite: 4 }, // Tulipes
      
      // Bouquet Printanier
      { bouquet_id: bouquets[2].id, fleur_id: fleurs[1].id, quantite: 6 }, // Tulipes
      { bouquet_id: bouquets[2].id, fleur_id: fleurs[4].id, quantite: 4 }, // Pivoines
      { bouquet_id: bouquets[2].id, fleur_id: fleurs[3].id, quantite: 2 }  // Lys
    ]);

    console.log('✅ Données de test créées avec succès !');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors de la création des données de test :', error);
    process.exit(1);
  }
};

// Exécuter le script
seedDatabase();
