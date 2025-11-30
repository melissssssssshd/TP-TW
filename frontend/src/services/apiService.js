import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Créer une instance axios avec une configuration de base
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 10000 // Timeout de 10 secondes
});

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, config.data || '');
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Gestion des réponses et des erreurs
api.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.status} ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    const errorMessage = error.response?.data?.error || error.message;
    const errorDetails = error.response?.data?.details;
    
    console.error('[API Error]', {
      status: error.response?.status,
      message: errorMessage,
      url: error.config?.url,
      details: errorDetails
    });

    // Gestion spécifique des erreurs
    if (error.response?.status === 401) {
      // Rediriger vers la page de connexion si non authentifié
      localStorage.removeItem('token');
      // Éviter les boucles de redirection
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    // Renvoyer une erreur plus descriptive
    return Promise.reject({
      message: errorMessage,
      status: error.response?.status,
      details: errorDetails,
      originalError: process.env.NODE_ENV === 'development' ? error : undefined
    });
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
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      params: options.params,
      responseType: options.responseType || 'json'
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
