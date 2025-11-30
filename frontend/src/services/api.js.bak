import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Créer une instance axios avec une configuration de base
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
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
    if (error.response?.status === 401) {
      // Rediriger vers la page de connexion si non authentifié
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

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
      headers: options.headers,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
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
  login: (credentials) => post('/auth/login', credentials),
  register: (userData) => post('/auth/register', userData),
  getProfile: () => get('/auth/me'),

  // Bouquets
  getBouquets: () => get('/bouquets'),
  getBouquet: (id) => get(`/bouquets/${id}`),
  createBouquet: (data) => post('/bouquets', data),
  updateBouquet: (id, data) => put(`/bouquets/${id}`, data),
  deleteBouquet: (id) => del(`/bouquets/${id}`),
  likeBouquet: (id) => post(`/bouquets/${id}/like`),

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
