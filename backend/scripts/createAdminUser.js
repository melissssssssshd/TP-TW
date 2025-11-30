require('dotenv').config();
const db = require('../models');

async function createAdmin() {
  try {
    console.log('🔌 Connexion à la base de données...');
    await db.sequelize.authenticate();
    console.log('✅ Connexion réussie');

    // Synchroniser les modèles
    console.log('📊 Synchronisation des modèles...');
    await db.sequelize.sync({ alter: { drop: false } });
    console.log('✅ Modèles synchronisés');

    // Vérifier si un admin existe déjà
    console.log('🔍 Vérification des administrateurs existants...');
    const adminUser = await db.User.findOne({
      where: { role: 'admin' }
    });

    if (adminUser) {
      console.log('✅ Un utilisateur admin existe déjà:');
      console.log({
        id: adminUser.id,
        username: adminUser.username,
        email: adminUser.email,
        role: adminUser.role
      });
      return;
    }

    // Créer un nouvel admin
    console.log('👤 Création d\'un nouvel administrateur...');
    const newAdmin = await db.User.create({
      username: 'admin',
      email: 'admin@fleurs.com',
      password: 'admin123', // Le mot de passe sera hashé par le hook beforeCreate
      role: 'admin',
      is_active: true
    });

    console.log('✅ Administrateur créé avec succès:');
    console.log({
      id: newAdmin.id,
      username: newAdmin.username,
      email: newAdmin.email,
      role: newAdmin.role,
      created_at: newAdmin.created_at
    });
    
    console.log('\n📝 Identifiants de connexion:');
    console.log('   Nom d\'utilisateur: admin');
    console.log('   Email: admin@fleurs.com');
    console.log('   Mot de passe: admin123');

  } catch (error) {
    console.error('❌ Erreur lors de la création de l\'admin:', error.message);
    if (error.errors) {
      console.error('Détails:', error.errors);
    }
    process.exit(1);
  } finally {
    if (db.sequelize) {
      await db.sequelize.close();
      console.log('\n✅ Déconnexion de la base de données');
    }
    process.exit(0);
  }
}

createAdmin();
