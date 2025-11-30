const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');
const User = require('../models/User')(sequelize);

async function resetAdminPassword() {
  try {
    // Trouver l'utilisateur admin
    const admin = await User.findOne({ where: { login: 'admin@gmail.com' } });
    
    if (!admin) {
      console.log('❌ L\'utilisateur admin n\'existe pas');
      return;
    }

    // Mettre à jour le mot de passe
    const newPassword = 'root';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    
    await admin.update({ password: hashedPassword });
    
    console.log('✅ Mot de passe admin réinitialisé avec succès');
    console.log('Nouveau mot de passe:', newPassword);
  } catch (error) {
    console.error('❌ Erreur lors de la réinitialisation du mot de passe admin:', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

resetAdminPassword();
