const { DataTypes } = require('sequelize');

const Achat = (sequelize) => {
  const AchatModel = sequelize.define('Achat', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users', // Nom de la table en minuscules
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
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
    date_achat: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'date_achat'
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
    prix_unitaire: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: true,
        min: 0
      }
    },
    montant_total: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.getDataValue('quantite') * this.getDataValue('prix_unitaire');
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
    tableName: 'achats',
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['user_id']
      },
      {
        fields: ['bouquet_id']
      },
      {
        fields: ['date_achat']
      }
    ]
  });

  // Définition des associations
  AchatModel.associate = (models) => {
    AchatModel.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user'
    });
    
    AchatModel.belongsTo(models.Bouquet, {
      foreignKey: 'bouquet_id',
      as: 'bouquet'
    });
  };

  // Hook pour mettre à jour le prix unitaire avant la création
  AchatModel.beforeCreate(async (achat) => {
    if (!achat.prix_unitaire) {
      const bouquet = await sequelize.models.Bouquet.findByPk(achat.bouquet_id);
      if (bouquet) {
        achat.prix_unitaire = bouquet.prix;
      }
    }
  });

  return AchatModel;
};

// Méthode de classe pour l'initialisation
Achat.initialize = (sequelize) => {
  return Achat(sequelize);
};

module.exports = Achat;
