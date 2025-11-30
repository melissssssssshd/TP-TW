module.exports = app => {
  // Importation du contrôleur
  const authors = require("../controllers/authorController");

  // Création d'un routeur Express
  var router = require("express").Router();

  // Définition des routes

  // Créer un nouvel auteur
  router.post("/", authors.create);

  // Récupérer tous les auteurs
  router.get("/", authors.findAll);

  // Récupérer un auteur par son id
  router.get("/:id", authors.findOne);

  // Mettre à jour un auteur par son id
  router.put("/:id", authors.update);

  // Supprimer un auteur par son id
  router.delete("/:id", authors.delete);

  // Supprimer tous les auteurs
  router.delete("/", authors.deleteAll);

  // Préfixe de l'URL pour toutes les routes
  app.use('/api/authors', router);
};
