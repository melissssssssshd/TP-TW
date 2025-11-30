const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');
const User = require('../models/User')(sequelize);

async function fixAdminPassword() {
  try {
    // Trouver l'utilisateur admin
    const admin = await User.findOne({ where: { login: 'admin@gmail.com' } });
    
    if (!admin) {
      console.log('❌ L\'utilisateur admin n\'existe pas');
      return;
    }

    console.log('Ancien hash du mot de passe:', admin.password);
    
    // Forcer la mise à jour du mot de passe avec un nouveau hash
    const newPassword = 'root';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    
    // Mettre à jour directement avec la méthode update
    await User.update(
      { password: hashedPassword },
      { where: { id: admin.id } }
    );
    
    // Vérifier que le mot de passe est valide
    const updatedAdmin = await User.findByPk(admin.id);
    const isPasswordValid = await bcrypt.compare(newPassword, updatedAdmin.password);
    
    console.log('✅ Mot de passe admin mis à jour avec succès');
    console.log('Nouveau hash:', updatedAdmin.password);
    console.log('Vérification du mot de passe:', isPasswordValid ? '✅ Valide' : '❌ Invalide');
    
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour du mot de passe admin:', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

fixAdminPassword();
