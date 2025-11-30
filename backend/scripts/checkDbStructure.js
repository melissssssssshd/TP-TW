const { Sequelize } = require('sequelize');
const path = require('path');

// Configuration de la base de données
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: console.log
});

async function checkDatabase() {
  try {
    console.log('🔍 Vérification de la structure de la base de données...');
    
    // Vérifier les tables existantes
    const [tables] = await sequelize.query("SELECT name FROM sqlite_master WHERE type='table'");
    console.log('\n📋 Tables existantes :');
    console.table(tables);
    
    // Vérifier la structure de la table users
    try {
      const [usersColumns] = await sequelize.query('PRAGMA table_info(users)');
      console.log('\n📊 Structure de la table users :');
      console.table(usersColumns);
      
      // Afficher les utilisateurs existants
      const [users] = await sequelize.query('SELECT * FROM users');
      console.log('\n👥 Utilisateurs existants :');
      console.table(users);
      
    } catch (err) {
      console.log('\n❌ La table users n\'existe pas ou a un nom différent');
    }
    
  } catch (error) {
    console.error('\n❌ Erreur lors de la vérification de la base de données :', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

checkDatabase();
