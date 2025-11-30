require('dotenv').config();
const db = require('../models');

async function resetAdminPassword() {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Connexion réussie\n');

    // Trouver l'admin
    const admin = await db.User.findOne({
      where: { role: 'admin' }
    });

    if (!admin) {
      console.log('❌ Aucun admin trouvé');
      process.exit(1);
    }

    // Mettre à jour le mot de passe
    const newPassword = 'Admin123456';
    admin.password = newPassword; // Sera hashé par le hook beforeUpdate
    await admin.save();

    console.log('✅ Mot de passe de l\'admin réinitialisé avec succès!\n');
    console.log('📝 Nouveaux identifiants de connexion:');
    console.log(`   Nom d'utilisateur: ${admin.username}`);
    console.log(`   Email: ${admin.email}`);
    console.log(`   Mot de passe: ${newPassword}\n`);

  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  } finally {
    await db.sequelize.close();
    process.exit(0);
  }
}

resetAdminPassword();
