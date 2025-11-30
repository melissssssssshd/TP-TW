const { Bouquet, Fleur, User, BouquetFleur, Like, Achat, sequelize } = require('../models');
const { Op } = require('sequelize');

// Récupérer tous les bouquets
exports.getAllBouquets = async (req, res, next) => {
  // Définir les en-têtes de cache pour 1 minute (60 secondes)
  res.set('Cache-Control', 'public, max-age=60');
  res.set('Vary', 'Authorization'); // Le contenu peut varier selon l'authentification
  
  try {
    if (!Bouquet) {
      return res.status(500).json({ error: 'Erreur de configuration du serveur' });
    }
    
    const bouquets = await Bouquet.findAll({
      include: [
        {
          model: Fleur,
          as: 'fleurs',
          through: { attributes: ['quantite'] }
        },
        {
          model: User,
          as: 'likedByUsers',
          attributes: ['id'],
          through: { attributes: [] }
        }
      ],
      order: [['est_en_vedette', 'DESC'], ['nom', 'ASC']]
    });

    res.json({
      success: true,
      count: bouquets.length,
      bouquets: bouquets.map(bouquet => ({
        ...bouquet.toJSON(),
        isLiked: req.user ? bouquet.likedByUsers.some(user => user.id === req.user.id) : false,
        likesCount: bouquet.likedByUsers ? bouquet.likedByUsers.length : 0
      }))
    });
  } catch (error) {
    next(error);
  }
};

// Récupérer les bouquets en vedette
exports.getFeaturedBouquets = async (req, res, next) => {
  // Définir les en-têtes de cache pour 5 minutes (300 secondes) car les bouquets en vedette changent moins souvent
  res.set('Cache-Control', 'public, max-age=300');
  res.set('Vary', 'Authorization');
  
  try {
    const bouquets = await Bouquet.findAll({
      where: { est_en_vedette: true },
      include: [{
        model: Fleur,
        as: 'fleurs',
        through: { attributes: ['quantite'] }
      }],
      limit: 6,
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      count: bouquets.length,
      bouquets
    });
  } catch (error) {
    next(error);
  }
};

// Récupérer un bouquet par son ID
exports.getBouquetById = async (req, res, next) => {
  // Définir les en-têtes de cache pour 5 minutes (300 secondes)
  res.set('Cache-Control', 'public, max-age=300');
  res.set('Vary', 'Authorization');
  
  try {
    const bouquet = await Bouquet.findByPk(req.params.id, {
      include: [
        {
          model: Fleur,
          as: 'fleurs',
          through: { attributes: ['quantite'] }
        },
        {
          model: User,
          as: 'likedByUsers',
          attributes: ['id'],
          through: { attributes: [] }
        }
      ]
    });

    if (!bouquet) {
      return res.status(404).json({
        success: false,
        error: 'Bouquet non trouvé'
      });
    }

    const response = {
      ...bouquet.toJSON(),
      isLiked: req.user ? bouquet.likedByUsers.some(user => user.id === req.user.id) : false,
      likesCount: bouquet.likedByUsers ? bouquet.likedByUsers.length : 0
    };
    
    delete response.likedByUsers;

    res.json({
      success: true,
      bouquet: response
    });
  } catch (error) {
    next(error);
  }
};

// Créer un nouveau bouquet (admin seulement)
exports.createBouquet = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { nom, description, prix, est_en_vedette, image_url, fleurs } = req.body;

    // Créer le bouquet
    const bouquet = await Bouquet.create({
      nom,
      description,
      prix,
      est_en_vedette: est_en_vedette || false,
      image_url
    }, { transaction });

    // Ajouter les fleurs au bouquet
    if (fleurs && Array.isArray(fleurs)) {
      for (const fleur of fleurs) {
        await BouquetFleur.create({
          bouquet_id: bouquet.id,
          fleur_id: fleur.id,
          quantite: fleur.quantite || 1
        }, { transaction });
      }
    }

    await transaction.commit();

    // Récupérer le bouquet avec les fleurs associées
    const bouquetWithFleurs = await Bouquet.findByPk(bouquet.id, {
      include: [{
        model: Fleur,
        as: 'fleurs',
        through: { attributes: ['quantite'] }
      }]
    });

    res.status(201).json({
      success: true,
      bouquet: bouquetWithFleurs
    });

  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

// Mettre à jour un bouquet (admin seulement)
exports.updateBouquet = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { nom, description, prix, est_en_vedette, image_url, fleurs } = req.body;
    const bouquet = await Bouquet.findByPk(req.params.id, { transaction });

    if (!bouquet) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        error: 'Bouquet non trouvé'
      });
    }

    // Mise à jour des champs
    if (nom) bouquet.nom = nom;
    if (description !== undefined) bouquet.description = description;
    if (prix) bouquet.prix = prix;
    if (est_en_vedette !== undefined) bouquet.est_en_vedette = est_en_vedette;
    if (image_url !== undefined) bouquet.image_url = image_url;

    await bouquet.save({ transaction });

    // Mise à jour des fleurs du bouquet
    if (fleurs && Array.isArray(fleurs)) {
      // Supprimer les anciennes associations
      await BouquetFleur.destroy({
        where: { bouquet_id: bouquet.id },
        transaction
      });

      // Ajouter les nouvelles associations
      for (const fleur of fleurs) {
        await BouquetFleur.create({
          bouquet_id: bouquet.id,
          fleur_id: fleur.id,
          quantite: fleur.quantite || 1
        }, { transaction });
      }
    }

    await transaction.commit();

    // Récupérer le bouquet mis à jour avec les fleurs
    const updatedBouquet = await Bouquet.findByPk(bouquet.id, {
      include: [{
        model: Fleur,
        as: 'fleurs',
        through: { attributes: ['quantite'] }
      }]
    });

    res.json({
      success: true,
      bouquet: updatedBouquet
    });

  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

// Supprimer un bouquet (admin seulement)
exports.deleteBouquet = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const bouquet = await Bouquet.findByPk(req.params.id, { transaction });

    if (!bouquet) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        error: 'Bouquet non trouvé'
      });
    }

    // Supprimer les associations avec les fleurs
    await BouquetFleur.destroy({
      where: { bouquet_id: bouquet.id },
      transaction
    });

    // Supprimer les likes associés
    await Like.destroy({
      where: { bouquet_id: bouquet.id },
      transaction
    });

    // Supprimer le bouquet
    await bouquet.destroy({ transaction });

    await transaction.commit();

    res.json({
      success: true,
      message: 'Bouquet supprimé avec succès'
    });

  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

// Ajouter un like à un bouquet
exports.likeBouquet = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Vérifier si le like existe déjà
    const existingLike = await Like.findOne({
      where: {
        user_id: userId,
        bouquet_id: id
      }
    });

    if (existingLike) {
      return res.status(400).json({
        success: false,
        error: 'Vous avez déjà aimé ce bouquet'
      });
    }

    // Ajouter le like
    await Like.create({
      user_id: userId,
      bouquet_id: id
    });

    // Mettre à jour le compteur de likes
    const bouquet = await Bouquet.findByPk(id);
    if (bouquet) {
      bouquet.nb_likes = (bouquet.nb_likes || 0) + 1;
      await bouquet.save();
    }

    res.json({
      success: true,
      message: 'Bouquet aimé avec succès'
    });

  } catch (error) {
    next(error);
  }
};

// Retirer un like d'un bouquet
exports.unlikeBouquet = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Supprimer le like
    const deleted = await Like.destroy({
      where: {
        user_id: userId,
        bouquet_id: id
      }
    });

    if (deleted === 0) {
      return res.status(400).json({
        success: false,
        error: 'Vous n\'avez pas aimé ce bouquet'
      });
    }

    // Mettre à jour le compteur de likes
    const bouquet = await Bouquet.findByPk(id);
    if (bouquet && bouquet.nb_likes > 0) {
      bouquet.nb_likes -= 1;
      await bouquet.save();
    }

    res.json({
      success: true,
      message: 'Like retiré avec succès'
    });

  } catch (error) {
    next(error);
  }
};

// Acheter un bouquet
exports.purchaseBouquet = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { id } = req.params;
    const { quantite = 1 } = req.body;
    const userId = req.user.id;

    // Vérifier que la quantité est valide
    if (quantite < 1) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        error: 'La quantité doit être supérieure à 0'
      });
    }

    // Vérifier que le bouquet existe
    const bouquet = await Bouquet.findByPk(id, {
      include: [{
        model: Fleur,
        as: 'fleurs',
        through: { attributes: ['quantite'] }
      }],
      transaction
    });

    if (!bouquet) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        error: 'Bouquet non trouvé'
      });
    }

    // Vérifier le stock pour chaque fleur
    for (const fleur of bouquet.fleurs) {
      const quantiteNecessaire = fleur.BouquetFleur.quantite * quantite;
      
      if (fleur.stock < quantiteNecessaire) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          error: `Stock insuffisant pour la fleur: ${fleur.nom}`
        });
      }
    }

    // Mettre à jour le stock des fleurs
    for (const fleur of bouquet.fleurs) {
      const quantiteNecessaire = fleur.BouquetFleur.quantite * quantite;
      fleur.stock -= quantiteNecessaire;
      await fleur.save({ transaction });
    }

    // Enregistrer l'achat
    await Achat.create({
      user_id: userId,
      bouquet_id: bouquet.id,
      quantite,
      prix_unitaire: bouquet.prix
    }, { transaction });

    await transaction.commit();

    res.status(201).json({
      success: true,
      message: 'Achat effectué avec succès',
      achat: {
        bouquet: bouquet.nom,
        quantite,
        prix_unitaire: bouquet.prix,
        montant_total: bouquet.prix * quantite
      }
    });

  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

// Rechercher des bouquets par nom ou description
exports.searchBouquets = async (req, res, next) => {
  // Pas de cache pour les résultats de recherche car ils peuvent varier fréquemment
  res.set('Cache-Control', 'no-store');
  
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        error: 'Le paramètre de recherche est requis'
      });
    }

    const bouquets = await Bouquet.findAll({
      where: {
        [Op.or]: [
          { nom: { [Op.like]: `%${q}%` } },
          { description: { [Op.like]: `%${q}%` } }
        ]
      },
      include: [{
        model: Fleur,
        as: 'fleurs',
        through: { attributes: ['quantite'] }
      }],
      order: [['nom', 'ASC']]
    });

    res.json({
      success: true,
      count: bouquets.length,
      bouquets
    });
  } catch (error) {
    next(error);
  }
};
