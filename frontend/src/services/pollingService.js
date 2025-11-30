// frontend/src/services/pollingService.js
import { get } from './apiService';
import { appConfig } from '../config/appConfig';

class PollingService {
  constructor() {
    this.pollingInterval = appConfig.pollingInterval || 60000; // par défaut 1 min
    this.polling = null;
    this.callback = null;
    this.endpoint = '/bouquets'; // par défaut
    this.isActive = false;
  }

  /**
   * Lance le polling
   * @param {Function} callback - fonction exécutée à chaque mise à jour
   * @param {string} endpoint - URL à interroger (ex: '/stats')
   */
  startPolling(callback, endpoint = '/bouquets') {
    // Empêche les doublons
    if (this.polling) {
      this.stopPolling();
    }

    this.callback = callback;
    this.endpoint = endpoint;
    this.isActive = true;

    // Appel immédiat
    this.fetchData();

    // Boucle automatique
    this.polling = setInterval(() => {
      if (this.isActive) {
        this.fetchData();
      }
    }, this.pollingInterval);
  }

  /**
   * Stoppe complètement le polling
   */
  stopPolling() {
    if (this.polling) {
      clearInterval(this.polling);
      this.polling = null;
    }
    this.isActive = false;
    this.callback = null;
  }

  /**
   * Met le polling en pause temporairement
   */
  pause() {
    this.isActive = false;
  }

  /**
   * Relance le polling s’il était en pause
   */
  resume() {
    if (!this.isActive && this.callback) {
      this.isActive = true;
      this.fetchData();
    }
  }

  /**
   * Change l’intervalle entre deux requêtes
   */
  setInterval(interval) {
    if (interval > 0) {
      this.pollingInterval = interval;
      if (this.polling && this.callback) {
        const cb = this.callback;
        const ep = this.endpoint;
        this.stopPolling();
        this.startPolling(cb, ep);
      }
    }
  }

  /**
   * Fonction interne de récupération des données
   */
  async fetchData() {
    if (!this.isActive) return;

    try {
      // Utilise la fonction get exportée
      const data = await get(this.endpoint);

      if (this.callback && typeof this.callback === 'function') {
        this.callback(data);
      }
      return data;
    } catch (error) {
      console.error('⚠️ Erreur lors du polling:', error);

      if (this.callback && typeof this.callback === 'function') {
        this.callback({ 
          error: error.response?.data?.message || error.message || 'Erreur inconnue',
          status: error.response?.status
        });
      }

      // Réessaye après 5 secondes seulement pour les erreurs réseau
      if (this.isActive && !error.response) {
        setTimeout(() => this.fetchData(), 5000);
      }
    }
  }
}

const pollingService = new PollingService();

export { pollingService };

export default pollingService;
