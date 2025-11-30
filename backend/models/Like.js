const { DataTypes } = require('sequelize');

const Like = (sequelize) => {
  const LikeModel = sequelize.define('Like', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    bouquet_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'bouquets',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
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
    tableName: 'likes',
    timestamps: true,
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        unique: true,
        fields: ['user_id', 'bouquet_id'] // Un utilisateur ne peut liker un bouquet qu'une seule fois
      }
    ]
  });

  // Définition des associations
  LikeModel.associate = (models) => {
    LikeModel.belongsTo(models.User, {
      foreignKey: 'user_id',
      as: 'user'
    });
    
    LikeModel.belongsTo(models.Bouquet, {
      foreignKey: 'bouquet_id',
      as: 'bouquet'
    });
  };

  return LikeModel;
};

// Méthode de classe pour l'initialisation
Like.initialize = (sequelize) => {
  return Like(sequelize);
};

module.exports = Like;
