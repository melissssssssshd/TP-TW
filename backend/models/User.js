const { DataTypes, QueryTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

// Fonction utilitaire pour vérifier si une colonne existe
const columnExists = async (sequelize, tableName, columnName) => {
  try {
    const query = `PRAGMA table_info(${tableName})`;
    const results = await sequelize.query(query, { type: QueryTypes.SELECT });
    return results.some(column => column.name === columnName);
  } catch (error) {
    console.error('Erreur lors de la vérification de la colonne:', error);
    return false;
  }
};

const User = (sequelize) => {
  const UserModel = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: true, // Rendre le champ nullable
      unique: true,
      defaultValue: null,
      validate: {
        notEmpty: {
          msg: 'Le nom d\'utilisateur ne peut pas être vide'
        },
        len: {
          args: [3, 50],
          msg: 'Le nom d\'utilisateur doit contenir entre 3 et 50 caractères'
        }
      },
      set(value) {
        // Ne pas définir de valeur vide
        if (value === '' || value === null || value === undefined) {
          this.setDataValue('username', null);
        } else {
          this.setDataValue('username', value);
        }
      }
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
        notEmpty: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [6, 100]
      }
    },
    role: {
      type: DataTypes.ENUM('user', 'admin'),
      defaultValue: 'user'
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    last_login: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'users',
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    hooks: {
      beforeCreate: async (user) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
      beforeUpdate: async (user) => {
        if (user.changed('password')) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      }
    }
  });

  // Méthode pour vérifier le mot de passe
  UserModel.prototype.validPassword = async function(password) {
    return await bcrypt.compare(password, this.password);
  };

  // Définition des associations
  UserModel.associate = (models) => {
    UserModel.belongsToMany(models.Bouquet, {
      through: models.Like,
      as: 'likedBouquets',
      foreignKey: 'user_id',
      otherKey: 'bouquet_id'
    });

    UserModel.belongsToMany(models.Bouquet, {
      through: models.Achat,
      as: 'purchasedBouquets',
      foreignKey: 'user_id',
      otherKey: 'bouquet_id'
    });
  };

  // Ajout d'un hook afterSync pour gérer la colonne username
  UserModel.afterSync('checkUsernameColumn', async () => {
    try {
      const tableName = 'users';
      const columnName = 'username';
      const exists = await columnExists(sequelize, tableName, columnName);
      
      if (!exists) {
        console.log(`🔄 Ajout de la colonne ${columnName} à la table ${tableName}...`);
        
        // Utiliser une transaction pour assurer l'intégrité des données
        const transaction = await sequelize.transaction();
        
        try {
          // 1. Ajouter la colonne sans contrainte UNIQUE d'abord
          await sequelize.query(
            `ALTER TABLE ${tableName} ADD COLUMN ${columnName} VARCHAR(50)`, 
            { transaction }
          );
          
          // 2. Mettre à jour les valeurs existantes avec des valeurs uniques
          await sequelize.query(
            `UPDATE ${tableName} SET ${columnName} = 'user_' || id`,
            { transaction }
          );
          
          // 3. Ajouter la contrainte UNIQUE
          await sequelize.query(
            `CREATE UNIQUE INDEX users_username_unique ON ${tableName}(${columnName})`,
            { transaction }
          );
          
          // 4. Valider la transaction
          await transaction.commit();
          console.log(`✅ Colonne ${columnName} ajoutée avec succès`);
          
        } catch (error) {
          // En cas d'erreur, annuler la transaction
          await transaction.rollback();
          throw error;
        }
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de la colonne username:', error);
      // Ne pas bloquer le démarrage du serveur pour cette erreur
    }
  });

  return UserModel;
};

// Méthode de classe pour l'initialisation
User.initialize = (sequelize) => {
  return User(sequelize);
};

module.exports = User;
