const { Sequelize } = require('sequelize');
const path = require('path');

// Configuration de la connexion à la base de données SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'),
  logging: console.log
});

async function checkTables() {
  try {
    // Vérifier la connexion
    await sequelize.authenticate();
    console.log('Connexion à la base de données établie avec succès.');
    
    // Récupérer la liste des tables
    const [results] = await sequelize.query(
      "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'"
    );
    
    console.log('\nTables dans la base de données :');
    if (results.length === 0) {
      console.log('Aucune table trouvée dans la base de données.');
    } else {
      results.forEach(table => {
        console.log(`- ${table.name}`);
      });
      
      // Vérifier le contenu de la table bouquets si elle existe
      if (results.some(t => t.name === 'bouquets')) {
        const bouquets = await sequelize.query('SELECT COUNT(*) as count FROM bouquets');
        console.log(`\nNombre de bouquets dans la base de données : ${bouquets[0][0].count}`);
        
        if (bouquets[0][0].count > 0) {
          const sampleBouquets = await sequelize.query('SELECT id, nom FROM bouquets LIMIT 5');
          console.log('\nExemple de bouquets :');
          sampleBouquets[0].forEach(b => console.log(`- ${b.id}: ${b.nom}`));
        }
      }
    }
    
  } catch (error) {
    console.error('Erreur lors de la vérification des tables :', error);
  } finally {
    await sequelize.close();
  }
}

checkTables();
