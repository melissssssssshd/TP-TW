/**
 * Middleware pour logger les requêtes HTTP
 * @param {Object} req - L'objet requête Express
 * @param {Object} res - L'objet réponse Express
 * @param {Function} next - La fonction next() pour passer au middleware suivant
 */
const requestLogger = (req, res, next) => {
  // Ignorer les requêtes pour les fichiers statiques
  if (req.path.startsWith('/uploads/')) {
    return next();
  }

  const start = Date.now();
  const { method, originalUrl, ip, headers } = req;
  const userAgent = headers['user-agent'] || '';
  const authHeader = headers['authorization'] ? '🔑' : '🔓';

  // Capturer la réponse pour enregistrer le statut et le temps de traitement
  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;
    const contentLength = res.get('content-length') || 0;
    
    // Déterminer l'icône et la couleur en fonction du code de statut
    let statusIcon = '🔵'; // Par défaut
    if (statusCode >= 500) statusIcon = '🔴'; // Erreur serveur
    else if (statusCode >= 400) statusIcon = '🟠'; // Erreur client
    else if (statusCode >= 300) statusIcon = '🔵'; // Redirection
    else if (statusCode >= 200) statusIcon = '🟢'; // Succès
    
    // Afficher le log formaté
    console.log(
      `${statusIcon} ${authHeader} ${method} ${originalUrl} ${statusCode} ${contentLength} - ${duration}ms - ${userAgent} - ${ip}`
    );
  });

  next();
};

module.exports = requestLogger;
