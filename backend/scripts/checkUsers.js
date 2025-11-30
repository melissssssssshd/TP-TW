require('dotenv').config();
const db = require('../models');

async function checkUsers() {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Connexion réussie\n');

    // Récupérer tous les utilisateurs
    const users = await db.User.findAll({
      attributes: ['id', 'username', 'email', 'role', 'is_active', 'created_at'],
      raw: true
    });

    console.log('📋 Utilisateurs dans la base de données:\n');
    console.table(users);

    if (users.length === 0) {
      console.log('\n⚠️  Aucun utilisateur trouvé. Création d\'un admin...\n');
      const newAdmin = await db.User.create({
        username: 'admin',
        email: 'admin@fleurs.com',
        password: 'Admin123', // Sera hashé automatiquement
        role: 'admin',
        is_active: true
      });

      console.log('✅ Admin créé avec succès!');
      console.log('\n📝 Identifiants de connexion:');
      console.log('   Nom d\'utilisateur: admin');
      console.log('   Email: admin@fleurs.com');
      console.log('   Mot de passe: Admin123\n');
    }

  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  } finally {
    await db.sequelize.close();
    process.exit(0);
  }
}

checkUsers();
