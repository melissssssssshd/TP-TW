const { DataTypes } = require('sequelize');

const Bouquet = (sequelize) => {
  const BouquetModel = sequelize.define('Bouquet', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nom: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    prix: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: true,
        min: 0
      }
    },
    image_url: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: {
        isUrl: true
      }
    },
    est_en_vedette: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'bouquets',
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  // Définition des associations
  BouquetModel.associate = (models) => {
    BouquetModel.belongsToMany(models.Fleur, {
      through: models.BouquetFleur,
      as: 'fleurs',
      foreignKey: 'bouquet_id',
      otherKey: 'fleur_id'
    });

    BouquetModel.belongsToMany(models.User, {
      through: models.Like,
      as: 'likedByUsers',
      foreignKey: 'bouquet_id',
      otherKey: 'user_id'
    });

    BouquetModel.belongsToMany(models.User, {
      through: models.Achat,
      as: 'purchasedByUsers',
      foreignKey: 'bouquet_id',
      otherKey: 'user_id'
    });
  };

  return BouquetModel;
};

// Méthode de classe pour l'initialisation
Bouquet.initialize = (sequelize) => {
  return Bouquet(sequelize);
};

module.exports = Bouquet;
