const { sequelize } = require('../config/database');
const User = require('../models/User')(sequelize);
const bcrypt = require('bcryptjs');

async function createAdmin() {
  try {
    console.log('🔍 Vérification de l\'existence du compte admin...');
    
    // Vérifier si l'utilisateur admin existe déjà
    const existingAdmin = await User.findOne({ where: { login: 'admin@gmail.com' } });
    
    if (existingAdmin) {
      console.log('ℹ️ Le compte administrateur existe déjà');
      console.log('Email: admin@gmail.com');
      process.exit(0);
    }

    console.log('🔑 Hachage du mot de passe...');
    // Hacher le mot de passe
    const hashedPassword = await bcrypt.hash('root', 10);

    console.log('👤 Création du compte administrateur...');
    // Créer l'utilisateur admin
    const admin = await User.create({
      login: 'admin@gmail.com',
      password: hashedPassword,
      full_name: 'Administrateur',
      role: 'admin'
    });

    console.log('✅ Compte administrateur créé avec succès!');
    console.log('==============================');
    console.log('🔑 Identifiants de connexion :');
    console.log('Email: admin@gmail.com');
    console.log('Mot de passe: root');
    console.log('==============================');
    console.log('⚠️ Pensez à changer ce mot de passe après votre première connexion!');
  } catch (error) {
    console.error('❌ Erreur lors de la création du compte administrateur:');
    console.error(error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

// Démarrer le processus
console.log('🚀 Démarrage de la création du compte administrateur...');
createAdmin();
