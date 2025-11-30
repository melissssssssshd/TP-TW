const { User, Bouquet } = require('../models');

// Récupérer le profil de l'utilisateur connecté
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Bouquet,
          as: 'likedBouquets',
          attributes: ['id', 'nom', 'prix', 'image_url']
        },
        {
          model: Bouquet,
          as: 'purchasedBouquets',
          attributes: ['id', 'nom', 'prix', 'image_url'],
          through: { attributes: ['quantite', 'date_achat'] }
        }
      ]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Utilisateur non trouvé'
      });
    }

    res.json({
      success: true,
      user
    });

  } catch (error) {
    next(error);
  }
};

// Récupérer tous les utilisateurs (admin seulement)
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    next(error);
  }
};

// Récupérer un utilisateur par son ID
exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Bouquet,
          as: 'likedBouquets',
          attributes: ['id', 'nom', 'prix', 'image_url']
        },
        {
          model: Bouquet,
          as: 'purchasedBouquets',
          attributes: ['id', 'nom', 'prix', 'image_url'],
          through: { attributes: ['quantite', 'date_achat'] }
        }
      ]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Utilisateur non trouvé'
      });
    }

    res.json({
      success: true,
      user
    });

  } catch (error) {
    next(error);
  }
};

// Mettre à jour un utilisateur
exports.updateUser = async (req, res, next) => {
  try {
    const { full_name, role } = req.body;
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Utilisateur non trouvé'
      });
    }

    // Seul un admin peut changer le rôle d'un utilisateur
    if (role && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Non autorisé à modifier le rôle'
      });
    }

    // Mise à jour des champs
    if (full_name) user.full_name = full_name;
    if (role) user.role = role;

    await user.save();

    // Ne pas renvoyer le mot de passe
    const userResponse = user.toJSON();
    delete userResponse.password;

    res.json({
      success: true,
      user: userResponse
    });

  } catch (error) {
    next(error);
  }
};

// Supprimer un utilisateur
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Utilisateur non trouvé'
      });
    }

    // Un utilisateur ne peut pas se supprimer lui-même
    if (user.id === req.user.id) {
      return res.status(400).json({
        success: false,
        error: 'Vous ne pouvez pas supprimer votre propre compte'
      });
    }

    await user.destroy();

    res.json({
      success: true,
      message: 'Utilisateur supprimé avec succès'
    });

  } catch (error) {
    next(error);
  }
};
