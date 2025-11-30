const { ValidationError: SequelizeValidationError } = require('sequelize');
const { isCelebrateError } = require('celebrate');

/**
 * Classe de base pour les erreurs personnalisées
 */
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Middleware de gestion des erreurs global
 * @param {Error} err - L'erreur survenue
 * @param {Object} req - L'objet requête Express
 * @param {Object} res - L'objet réponse Express
 * @param {Function} next - La fonction next() pour passer au middleware suivant
 */
const errorHandler = (err, req, res, next) => {
  // Valeurs par défaut
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Journalisation en développement
  if (process.env.NODE_ENV === 'development') {
    console.error('❌ Erreur:', {
      message: err.message,
      stack: err.stack,
      name: err.name,
      ...err
    });
  }

  // Gestion des erreurs de validation Sequelize
  if (err instanceof SequelizeValidationError) {
    return res.status(400).json({
      success: false,
      message: 'Erreur de validation des données',
      errors: err.errors.map(e => ({
        field: e.path,
        message: e.message,
        type: e.type,
        value: e.value
      }))
    });
  }
  
  // Gestion des erreurs de validation Joi (celebrate)
  if (isCelebrateError(err)) {
    const errors = {};
    for (const [segment, joiError] of err.details.entries()) {
      errors[segment] = joiError.details.map(detail => ({
        message: detail.message,
        path: detail.path.join('.'),
        type: detail.type
      }));
    }
    
    return res.status(400).json({
      success: false,
      message: 'Erreur de validation des données',
      errors
    });
  }

  // Gestion des erreurs JWT
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Session expirée ou invalide. Veuillez vous reconnecter.'
    });
  }

  // Gestion des erreurs 404
  if (err.statusCode === 404) {
    return res.status(404).json({
      success: false,
      message: err.message || 'Ressource non trouvée'
    });
  }

  // Erreur inattendue en production
  if (process.env.NODE_ENV === 'production') {
    // En production, ne pas envoyer les détails de l'erreur au client
    return res.status(500).json({
      success: false,
      message: 'Une erreur est survenue sur le serveur'
    });
  }

  // En développement, envoyer plus de détails sur l'erreur
  res.status(err.statusCode).json({
    success: false,
    message: err.message,
    stack: err.stack,
    error: err
  });
};

// Classes d'erreur personnalisées
class ValidationError extends AppError {
  constructor(message = 'Erreur de validation') {
    super(message, 400);
    this.name = 'ValidationError';
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Non autorisé') {
    super(message, 401);
    this.name = 'UnauthorizedError';
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Accès refusé') {
    super(message, 403);
    this.name = 'ForbiddenError';
  }
}

class NotFoundError extends AppError {
  constructor(resource = 'Ressource') {
    super(`${resource} non trouvé(e)`, 404);
    this.name = 'NotFoundError';
  }
}

module.exports = {
  errorHandler,
  AppError,
  ValidationError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError
};
