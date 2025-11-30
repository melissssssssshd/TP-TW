const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');
const User = require('../models/User')(sequelize);

async function checkAndCreateAdmin() {
  try {
    // Vérifier si l'utilisateur admin existe déjà
    const admin = await User.findOne({ where: { login: 'admin@gmail.com' } });
    
    if (admin) {
      console.log('✅ L\'utilisateur admin existe déjà :', {
        id: admin.id,
        login: admin.login,
        role: admin.role
      });
      return;
    }

    // Créer un nouvel utilisateur admin
    const hashedPassword = await bcrypt.hash('root', 10);
    const newAdmin = await User.create({
      login: 'admin@gmail.com',
      password: hashedPassword,
      full_name: 'Administrateur',
      role: 'admin'
    });

    console.log('✅ Nouvel utilisateur admin créé avec succès :', {
      id: newAdmin.id,
      login: newAdmin.login,
      role: newAdmin.role
    });
  } catch (error) {
    console.error('❌ Erreur lors de la vérification/création de l\'admin :', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

checkAndCreateAdmin();
