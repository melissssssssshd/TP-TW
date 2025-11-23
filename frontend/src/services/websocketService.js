import { io } from 'socket.io-client';
//Communication en temps réel
class WebSocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  // Générer un ID utilisateur stable basé sur l'empreinte du navigateur
  generateStableUserId() {
    // Essayer de récupérer l'ID existant
    let userId = localStorage.getItem('userId');
    
    // Si aucun ID n'existe, en créer un nouveau basé sur des caractéristiques du navigateur
    if (!userId) {
      const navigatorInfo = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        hardwareConcurrency: navigator.hardwareConcurrency || 'unknown',
        deviceMemory: navigator.deviceMemory || 'unknown'
      };
      
      // Créer un hachage des informations du navigateur
      const hash = btoa(JSON.stringify(navigatorInfo))
        .replace(/[^a-zA-Z0-9]/g, '')
        .substring(0, 16);
      
      userId = `user_${hash}`;
      localStorage.setItem('userId', userId);
    }
    
    return userId;
  }
  
  connect() {
    if (!this.socket) {
      const userId = this.generateStableUserId();
      
      this.socket = io('http://localhost:5000', {
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        withCredentials: true,
        transports: ['websocket', 'polling'],
        query: { userId } // Envoyer l'ID utilisateur dans les paramètres de connexion
      });
      
      this.socket.on('connect', () => {
        console.log('Connected to WebSocket server');
        
        // Authentifier l'utilisateur
        if (userId) {
          this.authenticate(userId);
        }
        
        // S'abonner à nouveau aux événements après reconnexion
        if (this.listeners.has('likeUpdated')) {
          this.listeners.get('likeUpdated').forEach(callback => {
            this.socket.on('likeUpdated', callback);
          });
        }
      });

      this.socket.on('disconnect', (reason) => {
        console.log('Disconnected from WebSocket server:', reason);
        if (reason === 'io server disconnect') {
          // Reconnexion si le serveur déconnecte
          this.socket.connect();
        }
      });

      this.socket.on('connect_error', (error) => {
        console.error('WebSocket connection error:', error);
      });

      // Écouter les événements de like
      this.socket.on('likeUpdated', (data) => {
        console.log('Received like update:', data);
        const callbacks = this.listeners.get('likeUpdated') || [];
        callbacks.forEach(callback => callback(data));
      });
    }
  }

  // S'abonner aux mises à jour de likes
  subscribeToLikes(callback) {
    if (!this.listeners.has('likeUpdated')) {
      this.listeners.set('likeUpdated', new Set());
    }
    
    // Ajouter le callback
    this.listeners.get('likeUpdated').add(callback);
    
    // Si le socket est déjà connecté, s'abonner immédiatement
    if (this.socket) {
      this.socket.on('likeUpdated', callback);
    }
    
    // Retourner une fonction de nettoyage
    return () => {
      if (this.listeners.has('likeUpdated')) {
        this.listeners.get('likeUpdated').delete(callback);
      }
      if (this.socket) {
        this.socket.off('likeUpdated', callback);
      }
    };
  }

  // Authentifier l'utilisateur
  authenticate(userId) {
    if (this.socket) {
      this.socket.emit('authenticate', userId);
      console.log('Authentication sent for user:', userId);
    }
  }

  // Émettre un événement de like
  sendLike(bouquetId, liked, callback) {
    if (this.socket) {
      console.log('Sending like for bouquet:', bouquetId, 'liked:', liked);
      this.socket.emit('like', { bouquetId, liked }, (response) => {
        console.log('Server response:', response);
        if (callback) callback(response);
      });
    } else {
      console.error('WebSocket is not connected');
      if (callback) callback({ success: false, error: 'WebSocket not connected' });
    }
  }

  // Se déconnecter du serveur WebSocket
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.listeners.clear();
    }
  }

}

export const webSocketService = new WebSocketService();
