const { Fleur, Bouquet } = require('../models');
const { Op } = require('sequelize');

// Récupérer toutes les fleurs
exports.getAllFleurs = async (req, res, next) => {
  try {
    const fleurs = await Fleur.findAll({
      order: [['nom', 'ASC']]
    });

    res.json({
      success: true,
      count: fleurs.length,
      fleurs
    });
  } catch (error) {
    next(error);
  }
};

// Récupérer une fleur par son ID
exports.getFleurById = async (req, res, next) => {
  try {
    const fleur = await Fleur.findByPk(req.params.id, {
      include: [{
        model: Bouquet,
        as: 'bouquets',
        through: { attributes: ['quantite'] }
      }]
    });

    if (!fleur) {
      return res.status(404).json({
        success: false,
        error: 'Fleur non trouvée'
      });
    }

    res.json({
      success: true,
      fleur
    });
  } catch (error) {
    next(error);
  }
};

// Créer une nouvelle fleur (admin seulement)
exports.createFleur = async (req, res, next) => {
  try {
    const { nom, description, couleur, prix, stock, image_url } = req.body;

    const fleur = await Fleur.create({
      nom,
      description,
      couleur,
      prix,
      stock: stock || 0,
      image_url
    });

    res.status(201).json({
      success: true,
      fleur
    });
  } catch (error) {
    next(error);
  }
};

// Mettre à jour une fleur (admin seulement)
exports.updateFleur = async (req, res, next) => {
  try {
    const { nom, description, couleur, prix, stock, image_url } = req.body;
    const fleur = await Fleur.findByPk(req.params.id);

    if (!fleur) {
      return res.status(404).json({
        success: false,
        error: 'Fleur non trouvée'
      });
    }

    // Mise à jour des champs
    if (nom) fleur.nom = nom;
    if (description !== undefined) fleur.description = description;
    if (couleur) fleur.couleur = couleur;
    if (prix) fleur.prix = prix;
    if (stock !== undefined) fleur.stock = stock;
    if (image_url !== undefined) fleur.image_url = image_url;

    await fleur.save();

    res.json({
      success: true,
      fleur
    });
  } catch (error) {
    next(error);
  }
};

// Supprimer une fleur (admin seulement)
exports.deleteFleur = async (req, res, next) => {
  try {
    const fleur = await Fleur.findByPk(req.params.id);

    if (!fleur) {
      return res.status(404).json({
        success: false,
        error: 'Fleur non trouvée'
      });
    }

    await fleur.destroy();

    res.json({
      success: true,
      message: 'Fleur supprimée avec succès'
    });
  } catch (error) {
    next(error);
  }
};

// Rechercher des fleurs par couleur
exports.searchFleursByColor = async (req, res, next) => {
  try {
    const { couleur } = req.params;

    const fleurs = await Fleur.findAll({
      where: { couleur },
      order: [['prix', 'ASC']]
    });

    res.json({
      success: true,
      count: fleurs.length,
      fleurs
    });
  } catch (error) {
    next(error);
  }
};

// Mettre à jour le stock d'une fleur
exports.updateStock = async (req, res, next) => {
  try {
    const { quantite } = req.body;
    const fleur = await Fleur.findByPk(req.params.id);

    if (!fleur) {
      return res.status(404).json({
        success: false,
        error: 'Fleur non trouvée'
      });
    }

    // Vérifier que la quantité est un nombre valide
    const newStock = fleur.stock + parseInt(quantite);
    if (isNaN(newStock) || newStock < 0) {
      return res.status(400).json({
        success: false,
        error: 'Quantité invalide'
      });
    }

    fleur.stock = newStock;
    await fleur.save();

    res.json({
      success: true,
      fleur: {
        id: fleur.id,
        nom: fleur.nom,
        stock: fleur.stock
      }
    });
  } catch (error) {
    next(error);
  }
};
