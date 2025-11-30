const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const { User } = require('../models');
const { AppError } = require('../middleware/errorHandler');

/**
 * Inscription d'un nouvel utilisateur
 * @route POST /api/auth/register
 * @access Public
 */
exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    
    // Validation des champs requis
    if (!username || !email || !password) {
      throw new AppError('Tous les champs sont obligatoires', 400);
    }

    // Vérification de l'unicité de l'email et du nom d'utilisateur
    const existingUser = await User.findOne({
      where: {
        [Op.or]: [
          { email },
          { username }
        ]
      }
    });

    if (existingUser) {
      if (existingUser.email === email) {
        throw new AppError('Un utilisateur avec cet email existe déjà', 400);
      } else {
        throw new AppError('Ce nom d\'utilisateur est déjà pris', 400);
      }
    }

    // Création de l'utilisateur
    const user = await User.create({
      username,
      email,
      password, // Le mot de passe est hashé par le hook beforeCreate
      role: 'user' // Par défaut, les nouveaux utilisateurs ont le rôle 'user'
    });

    // Génération du token JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Réponse sans le mot de passe
    const { password: _, ...userWithoutPassword } = user.get({ plain: true });
    
    res.status(201).json({
      success: true,
      message: 'Inscription réussie',
      user: userWithoutPassword,
      token
    });

  } catch (error) {
    console.error('❌ Erreur lors de la connexion:', error.message);
    if (error.errors) {
      console.error('Détails des erreurs:', error.errors);
    }
    next(error);
  }
};

/**
 * Connexion d'un utilisateur
 * @route POST /api/auth/login
 * @access Public
 */
exports.login = async (req, res, next) => {
  try {
    console.log('🔍 Tentative de connexion - Données reçues:', JSON.stringify(req.body, null, 2));
    const { login, password } = req.body;
    
    // Validation des champs requis
    if (!login || !password) {
      console.log('❌ Erreur: Email/mot de passe manquant');
      throw new AppError('Identifiants requis', 400);
    }

    // Recherche de l'utilisateur par email ou nom d'utilisateur
    console.log(`🔎 Recherche de l'utilisateur avec login: ${login}`);
    const user = await User.findOne({
      where: {
        [Op.or]: [
          { email: login },
          { username: login }
        ]
      },
      raw: true
    });
    
    console.log('Résultat de la recherche utilisateur:', JSON.stringify(user, null, 2));

    if (!user) {
      console.log('❌ Aucun utilisateur trouvé avec ces identifiants');
      throw new AppError('Identifiants invalides', 401);
    }

    // Vérification du mot de passe
    console.log('🔑 Vérification du mot de passe...');
    const userInstance = await User.findByPk(user.id);
    const isPasswordValid = await userInstance.validPassword(password);
    
    if (!isPasswordValid) {
      console.log('❌ Mot de passe incorrect');
      throw new AppError('Identifiants invalides', 401);
    }
    
    console.log('✅ Mot de passe valide');

    // Mise à jour de la date de dernière connexion
    console.log('🕒 Mise à jour de la date de dernière connexion');
    await userInstance.update({ last_login: new Date() });

    // Génération du token JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Réponse sans le mot de passe
    const { password: _, ...userWithoutPassword } = user;
    
    console.log('✅ Connexion réussie pour l\'utilisateur:', {
      id: user.id,
      email: user.email,
      role: user.role
    });
    
    res.json({
      success: true,
      message: 'Connexion réussie',
      user: userWithoutPassword,
      token
    });

  } catch (error) {
    console.error('❌ Erreur lors de la connexion:', error.message);
    if (error.errors) {
      console.error('Détails des erreurs:', error.errors);
    }
    next(error);
  }
};

/**
 * Récupération du profil utilisateur
 * @route GET /api/auth/me
 * @access Privé
 */
exports.getProfile = async (req, res, next) => {
  try {
    // L'utilisateur est disponible dans req.user grâce au middleware d'authentification
    const user = req.user;
    
    // Réponse sans le mot de passe
    const { password, ...userWithoutPassword } = user.get({ plain: true });
    
    res.json({
      success: true,
      user: userWithoutPassword
    });
    
  } catch (error) {
    console.error('❌ Erreur lors de la connexion:', error.message);
    if (error.errors) {
      console.error('Détails des erreurs:', error.errors);
    }
    next(error);
  }
};

/**
 * Mise à jour du profil utilisateur
 * @route PUT /api/auth/profile
 * @access Privé
 */
exports.updateProfile = async (req, res, next) => {
  try {
    const { username, email, currentPassword, newPassword } = req.body;
    const user = req.user;
    
    // Vérifier si l'utilisateur tente de changer son email
    if (email && email !== user.email) {
      // Vérifier si le nouvel email est déjà utilisé
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        throw new AppError('Cet email est déjà utilisé par un autre compte', 400);
      }
    }
    
    // Vérifier si l'utilisateur tente de changer son mot de passe
    if (currentPassword && newPassword) {
      const isPasswordValid = await user.validPassword(currentPassword);
      if (!isPasswordValid) {
        throw new AppError('Le mot de passe actuel est incorrect', 400);
      }
      user.password = newPassword; // Le hook beforeUpdate va hasher le nouveau mot de passe
    }
    
    // Mettre à jour les champs de l'utilisateur
    if (username) user.username = username;
    if (email) user.email = email;
    
    // Sauvegarder les modifications
    await user.save();
    
    // Générer un nouveau token si l'email a été mis à jour
    let token;
    if (email && email !== user.email) {
      token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );
    }
    
    // Réponse sans le mot de passe
    const { password, ...userWithoutPassword } = user.get({ plain: true });
    
    const response = {
      success: true,
      message: 'Profil mis à jour avec succès',
      user: userWithoutPassword
    };
    
    // Ajouter le nouveau token à la réponse si nécessaire
    if (token) {
      response.token = token;
    }
    
    res.json(response);
    
  } catch (error) {
    console.error('❌ Erreur lors de la connexion:', error.message);
    if (error.errors) {
      console.error('Détails des erreurs:', error.errors);
    }
    next(error);
  }
};
