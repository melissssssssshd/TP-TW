const { Server } = require('socket.io');
const { updateLikes, getLikes } = require('./likesStore');

// Stocker les connexions actives
const bouquetRooms = new Map(); // bouquetId -> Set de socketIds
const connectedUsers = new Map(); // socketId -> userId
const activeTabs = new Map(); // userId -> { count, lastSeen }

// Fonction pour obtenir le nombre d'onglets actifs
function getActiveTabsCount() {
  let count = 0;
  const now = Date.now();
  const TEN_MINUTES = 10 * 60 * 1000; // 10 minutes d'inactivité avant de considérer une déconnexion
  
  // Nettoyer les connexions inactives
  for (const [userId, data] of activeTabs.entries()) {
    if (now - data.lastSeen > TEN_MINUTES) {
      activeTabs.delete(userId);
    } else {
      count += data.count;
    }
  }
  
  return count;
}

function setupWebSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: ["http://localhost:3000", "http://localhost:3001"],
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  io.on('connection', (socket) => {
    console.log('=== NOUVELLE CONNEXION WEBSOCKET ===');
    console.log('Socket ID:', socket.id);
    console.log('Headers:', socket.handshake.headers);
    console.log('Query:', socket.handshake.query);
    
    // Récupérer l'ID utilisateur de la requête
    const userId = socket.handshake.query.userId || `anon_${socket.id}`;
    
    // Enregistrer l'utilisateur connecté
    connectedUsers.set(socket.id, userId);
    
    // Mettre à jour le compteur d'onglets actifs
    if (!activeTabs.has(userId)) {
      activeTabs.set(userId, { count: 0, lastSeen: Date.now() });
    }
    activeTabs.get(userId).count++;
    activeTabs.get(userId).lastSeen = Date.now();
    
    console.log(`Utilisateur connecté: ${userId} (${activeTabs.get(userId).count} onglets)`);
    console.log('Onglets actifs totaux:', getActiveTabsCount());
    console.log('Liste des utilisateurs actifs:', Array.from(activeTabs.entries()));
    console.log('==============================');

    // Gérer l'abonnement aux mises à jour d'un bouquet
    socket.on('subscribeToBouquet', (bouquetId) => {
      if (!bouquetId) {
        console.error('ID de bouquet manquant pour la souscription');
        return;
      }

      if (!bouquetRooms.has(bouquetId)) {
        bouquetRooms.set(bouquetId, new Set());
      }
      
      bouquetRooms.get(bouquetId).add(socket.id);
      socket.join(`bouquet_${bouquetId}`);
      
      console.log(`Socket ${socket.id} s'est abonné au bouquet ${bouquetId}`);
    });

    // Gérer le désabonnement d'un bouquet
    socket.on('unsubscribeFromBouquet', (bouquetId) => {
      if (bouquetId && bouquetRooms.has(bouquetId)) {
        bouquetRooms.get(bouquetId).delete(socket.id);
        socket.leave(`bouquet_${bouquetId}`);
        console.log(`Socket ${socket.id} s'est désabonné du bouquet ${bouquetId}`);
      }
    });


    // Gérer les likes
    socket.on('like', async (data, callback) => {
      const { bouquetId, liked } = data;
      const userId = connectedUsers.get(socket.id) || socket.id; // Utiliser l'ID de socket comme identifiant utilisateur par défaut
      
      if (!bouquetId) {
        console.error('ID de bouquet manquant pour le like');
        if (callback) callback({ success: false, error: 'ID de bouquet manquant' });
        return;
      }
      
      console.log(`Like reçu pour le bouquet ${bouquetId} de l'utilisateur ${userId}: ${liked ? 'aimé' : 'non aimé'}`);
      
      try {
        // Mettre à jour les likes dans le stockage
        const result = await updateLikes(bouquetId, userId, liked);
        
        // Préparer les données de mise à jour
        const updateData = {
          bouquetId: parseInt(bouquetId),
          likes: result.count,
          liked: liked,
          timestamp: new Date().toISOString()
        };
        
        console.log('Diffusion de la mise à jour:', updateData);
        
        // Diffuser la mise à jour à tous les clients abonnés à ce bouquet
        io.to(`bouquet_${bouquetId}`).emit('likeUpdated', updateData);
        
        // Répondre à l'émetteur
        if (callback) callback({ success: true, ...updateData });
        
      } catch (error) {
        console.error('Erreur lors de la mise à jour des likes:', error);
        if (callback) callback({ success: false, error: error.message });
      }
    });

    // Nettoyage lors de la déconnexion
    socket.on('disconnect', () => {
      const userId = connectedUsers.get(socket.id);
      console.log(`Déconnexion WebSocket: ${socket.id} (utilisateur: ${userId || 'inconnu'})`);
      
      // Nettoyer les abonnements
      bouquetRooms.forEach((sockets, bouquetId) => {
        if (sockets.has(socket.id)) {
          sockets.delete(socket.id);
          socket.leave(`bouquet_${bouquetId}`);
        }
      });
      
      // Mettre à jour le compteur d'onglets actifs
      if (userId && activeTabs.has(userId)) {
        activeTabs.get(userId).count--;
        if (activeTabs.get(userId).count <= 0) {
          activeTabs.delete(userId);
        }
      }
      
      connectedUsers.delete(socket.id);
      console.log(`Onglets actifs: ${getActiveTabsCount()}`);
    });
  });

  return io;
}

module.exports = { 
  setupWebSocket,
  getActiveTabsCount
};
