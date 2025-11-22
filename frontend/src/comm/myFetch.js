import { API_CONFIG } from '../config/api';
import axios from 'axios';

/**
 * Wrapper pour les appels API qui peut basculer entre fetch et axios
 * @param {string} url - L'URL de l'endpoint
 * @param {Object} options - Les options de la requête
 * @returns {Promise} La réponse de l'API
 */
export const myFetch = async (url, options = {}) => {
  const { httpClient, baseURL, headers, timeout } = API_CONFIG;
  const fullUrl = url.startsWith('http') ? url : `${baseURL}${url}`;
  
  // Fusionner les headers
  const requestHeaders = {
    ...headers,
    ...(options.headers || {})
  };

  try {
    if (httpClient === 'axios') {
      const response = await axios({
        method: options.method || 'GET',
        url: fullUrl,
        data: options.body,
        headers: requestHeaders,
        timeout,
        ...options
      });
      return response.data;
    } else {
      // Utilisation de fetch par défaut
      const response = await fetch(fullUrl, {
        ...options,
        headers: requestHeaders,
        body: options.body ? JSON.stringify(options.body) : undefined
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Une erreur est survenue');
      }

      // Si la réponse est vide (comme pour les DELETE), on ne parse pas
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      return null;
    }
  } catch (error) {
    console.error('Erreur API:', error);
    throw error;
  }
};

// Méthodes HTTP utilitaires
export const http = {
  get: (url, options = {}) => myFetch(url, { ...options, method: 'GET' }),
  post: (url, data, options = {}) => 
    myFetch(url, { ...options, method: 'POST', body: data }),
  put: (url, data, options = {}) => 
    myFetch(url, { ...options, method: 'PUT', body: data }),
  delete: (url, options = {}) => 
    myFetch(url, { ...options, method: 'DELETE' }),
};
