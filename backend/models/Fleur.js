const { DataTypes } = require('sequelize');

const Fleur = (sequelize) => {
  const FleurModel = sequelize.define('Fleur', {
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
    couleur: {
      type: DataTypes.ENUM('rouge', 'blanc', 'jaune', 'rose', 'violet', 'bleu', 'orange'),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    prix: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: true,
        min: 0
      }
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isInt: true,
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
    tableName: 'fleurs',
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  // Définition des associations
  FleurModel.associate = (models) => {
    FleurModel.belongsToMany(models.Bouquet, {
      through: models.BouquetFleur,
      as: 'bouquets',
      foreignKey: 'fleur_id',
      otherKey: 'bouquet_id'
    });
  };

  return FleurModel;
};

// Méthode de classe pour l'initialisation
Fleur.initialize = (sequelize) => {
  return Fleur(sequelize);
};

module.exports = Fleur;
