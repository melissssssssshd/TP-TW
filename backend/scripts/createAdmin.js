const { Sequelize, DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const path = require('path');

// Configuration de la base de données
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false
});

// Définition du modèle User basé sur la structure exacte de la table
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: true,
    defaultValue: null
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  role: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: 'user'
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  last_login: {
    type: DataTypes.DATE,
    allowNull: true
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false
  },
  updated_at: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  underscored: true
});

async function createAdmin() {
  try {
    console.log('🚀 Démarrage de la création du compte administrateur...');
    
    // Synchroniser les modèles avec la base de données
    await sequelize.sync();
    
    console.log('🔍 Vérification de l\'existence d\'un administrateur...');
    
    // Vérifier si un admin existe déjà
    const adminExists = await User.findOne({ where: { role: 'admin' } });
    
    if (adminExists) {
      console.log('\nℹ️ Un administrateur existe déjà :');
      console.log(`ID: ${adminExists.id}`);
      console.log(`Email: ${adminExists.email}`);
      console.log(`Nom d'utilisateur: ${adminExists.username || 'Non défini'}`);
      console.log(`Rôle: ${adminExists.role}`);
      console.log('\nSi vous avez oublié le mot de passe, vous pouvez le réinitialiser.');
      process.exit(0);
    }

    console.log('\n🔑 Hachage du mot de passe...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    console.log('👤 Création du compte administrateur...');
    // Créer l'administrateur
    const admin = await User.create({
      email: 'admin@example.com',
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
      is_active: true,
      created_at: new Date(),
      updated_at: new Date()
    });

    console.log('\n✅ Administrateur créé avec succès !');
    console.log('==================================');
    console.log('🔑 Identifiants de connexion :');
    console.log(`📧 Email: ${admin.email}`);
    console.log(`👤 Nom d'utilisateur: ${admin.username}`);
    console.log(`🔑 Mot de passe: admin123`);
    console.log('==================================');
    console.log('\n⚠️ IMPORTANT: Changez ce mot de passe après votre première connexion !');

  } catch (error) {
    console.error('\n Erreur lors de la création de l\'administrateur :', error.message);
    if (error.errors) {
      console.error('Détails des erreurs :', error.errors.map(e => e.message).join(', '));
    }
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

// Démarrer le processus de création d'administrateur
createAdmin();
