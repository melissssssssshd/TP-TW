const { DataTypes } = require('sequelize');

const BouquetFleur = (sequelize) => {
  const BouquetFleurModel = sequelize.define('BouquetFleur', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    bouquet_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'bouquets', // Nom de la table en minuscules
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    fleur_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'fleurs', // Nom de la table en minuscules
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    quantite: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        isInt: true,
        min: 1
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
    tableName: 'bouquet_fleurs', // Nom de la table en snake_case
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        unique: true,
        fields: ['bouquet_id', 'fleur_id'] // Contrainte d'unicité sur la paire (bouquet_id, fleur_id)
      }
    ]
  });

  // Définition des associations
  BouquetFleurModel.associate = (models) => {
    BouquetFleurModel.belongsTo(models.Bouquet, {
      foreignKey: 'bouquet_id',
      as: 'bouquet'
    });
    
    BouquetFleurModel.belongsTo(models.Fleur, {
      foreignKey: 'fleur_id',
      as: 'fleur'
    });
  };

  return BouquetFleurModel;
};

// Méthode de classe pour l'initialisation
BouquetFleur.initialize = (sequelize) => {
  return BouquetFleur(sequelize);
};

module.exports = BouquetFleur;
