import axios from 'axios';
import { API_CONFIG } from '../config/api';

// Créer une instance axios avec la configuration de base
const api = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    ...API_CONFIG.headers,
  },
  withCredentials: true, // Important pour les cookies de session
});

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Gestion des erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    
    if (status === 401) {
      // Rediriger vers la page de connexion si non authentifié
      localStorage.removeItem('token');
      window.location.href = '/login';
    } else if (status === 403) {
      // Accès refusé
      console.error('Accès refusé :', error.response?.data?.message || 'Droits insuffisants');
    } else if (status === 404) {
      console.error('Ressource non trouvée :', error.config.url);
    } else if (status >= 500) {
      console.error('Erreur serveur :', error.response?.data?.message || 'Erreur interne du serveur');
    }
    
    return Promise.reject(error.response?.data || error.message);
  }
);

/**
 * Fonction utilitaire pour effectuer des requêtes HTTP
 * @param {string} url - L'URL à appeler
 * @param {Object} options - Options de la requête
 * @returns {Promise<Object>} - Les données de la réponse
 */
/**
 * Fonction utilitaire pour effectuer des requêtes HTTP
 * @param {string} url - L'URL à appeler
 * @param {Object} options - Options de la requête
 * @returns {Promise<Object>} - Les données de la réponse
 */
const request = async (url, options = {}) => {
  try {
    const response = await api({
      url,
      method: options.method || 'GET',
      data: options.body,
      headers: {
        ...options.headers,
      },
      withCredentials: options.withCredentials || false,
      params: options.params,
    });
    return response.data;
  } catch (error) {
    // L'erreur est déjà traitée par l'intercepteur
    throw error;
  }
};

// Méthodes HTTP utilitaires
export const get = (url, options = {}) => 
  request(url, { ...options, method: 'GET' });

export const post = (url, data, options = {}) => 
  request(url, { ...options, method: 'POST', body: data });

export const put = (url, data, options = {}) => 
  request(url, { ...options, method: 'PUT', body: data });

export const del = (url, options = {}) => 
  request(url, { ...options, method: 'DELETE' });

// Export des méthodes d'API
const apiService = {
  // Authentification
  login: (credentials) => post('/auth/login', credentials, { withCredentials: true }),
  register: (userData) => post('/auth/register', userData, { withCredentials: true }),
  getProfile: () => get('/auth/me', {}, { withCredentials: true }),

  // Bouquets
  getBouquets: () => get('/bouquets'),
  getBouquet: (id) => get(`/bouquets/${id}`),
  createBouquet: (data) => post('/bouquets', data, { withCredentials: true }),
  updateBouquet: (id, data) => put(`/bouquets/${id}`, data, { withCredentials: true }),
  deleteBouquet: (id) => del(`/bouquets/${id}`, {}, { withCredentials: true }),
  likeBouquet: (id) => post(`/bouquets/${id}/like`, {}, { withCredentials: true }),
  unlikeBouquet: (id) => del(`/bouquets/${id}/like`, {}, { withCredentials: true }),

  // Fleurs
  getFleurs: () => get('/fleurs'),
  getFleur: (id) => get(`/fleurs/${id}`),
  
  // Méthodes utilitaires
  request,
  get,
  post,
  put,
  del,
};

export default apiService;
