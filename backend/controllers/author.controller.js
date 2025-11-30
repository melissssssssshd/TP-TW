const db = require("../models");
const Author = db.authors;
const Op = db.Sequelize.Op;

// Créer et sauvegarder un nouvel auteur
exports.create = (req, res) => {
  // Validation de la requête
  if (!req.body.name) {
    res.status(400).send({
      message: "Le nom ne peut pas être vide!"
    });
    return;
  }

  // Création d'un auteur
  const author = {
    name: req.body.name,
    email: req.body.email,
    // Ajoutez d'autres champs selon votre modèle
  };

  // Sauvegarde de l'auteur dans la base de données
  Author.create(author)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Une erreur est survenue lors de la création de l'auteur."
      });
    });
};

// Récupérer tous les auteurs de la base de données
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.like]: `%${name}%` } } : null;

  Author.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Une erreur est survenue lors de la récupération des auteurs."
      });
    });
};

// Trouver un auteur par son id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Author.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Impossible de trouver l'auteur avec l'id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Erreur lors de la récupération de l'auteur avec l'id=" + id
      });
    });
};

// Mettre à jour un auteur par son id
exports.update = (req, res) => {
  const id = req.params.id;

  Author.update(req.body, {
    where: { id: id },
    returning: true, // Pour retourner l'objet mis à jour
    individualHooks: true // Pour déclencher les hooks de mise à jour
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "L'auteur a été mis à jour avec succès."
        });
      } else {
        res.send({
          message: `Impossible de mettre à jour l'auteur avec l'id=${id}. Peut-être que l'auteur n'a pas été trouvé ou que la requête est vide!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Erreur lors de la mise à jour de l'auteur avec l'id=" + id
      });
    });
};

// Supprimer un auteur avec l'id spécifié
exports.delete = (req, res) => {
  const id = req.params.id;

  Author.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "L'auteur a été supprimé avec succès!"
        });
      } else {
        res.send({
          message: `Impossible de supprimer l'auteur avec l'id=${id}. Peut-être que l'auteur n'a pas été trouvé!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Impossible de supprimer l'auteur avec l'id=" + id
      });
    });
};

// Supprimer tous les auteurs de la base de données
exports.deleteAll = (req, res) => {
  Author.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Auteurs ont été supprimés avec succès!` });
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Une erreur est survenue lors de la suppression de tous les auteurs."
      });
    });
};
