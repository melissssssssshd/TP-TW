import axios from 'axios';

// Configuration par défaut
const config = {
  useAxios: false, // Basculer à true pour utiliser axios au lieu de fetch
  baseURL: 'http://localhost:5000/api',
  defaultHeaders: {
    'Content-Type': 'application/json',
  },
};

/**
 * Fonction myFetch qui peut basculer entre fetch et axios
 * @param {string} url - L'URL à appeler
 * @param {Object} options - Les options de la requête (method, headers, body, etc.)
 * @returns {Promise<Object>} - La réponse de l'API
 */
export const myFetch = async (url, options = {}) => {
  const { useAxios, baseURL, defaultHeaders } = config;
  const fullUrl = url.startsWith('http') ? url : `${baseURL}${url.startsWith('/') ? '' : '/'}${url}`;
  
  // Options par défaut
  const defaultOptions = {
    method: 'GET',
    headers: { ...defaultHeaders, ...(options.headers || {}) },
    credentials: 'include', // Important pour les cookies d'authentification
  };

  try {
    if (useAxios) {
      // Utilisation d'axios
      const axiosOptions = {
        method: options.method || 'GET',
        url: fullUrl,
        headers: defaultOptions.headers,
        data: options.body ? JSON.parse(options.body) : undefined,
        withCredentials: true,
      };
      
      const response = await axios(axiosOptions);
      return {
        ok: true,
        status: response.status,
        statusText: response.statusText,
        json: async () => response.data,
        text: async () => JSON.stringify(response.data),
        headers: response.headers,
      };
    } else {
      // Utilisation de fetch
      const response = await fetch(fullUrl, {
        ...defaultOptions,
        ...options,
        body: options.body ? JSON.stringify(options.body) : undefined,
      });

      // Créer une réponse étendue avec les méthodes json() et text()
      const extendedResponse = {
        ...response,
        json: async () => {
          const data = await response.json();
          return data;
        },
        text: async () => {
          const text = await response.text();
          return text;
        },
      };

      return extendedResponse;
    }
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Méthodes HTTP utilitaires
export const get = (url, options = {}) => myFetch(url, { ...options, method: 'GET' });
export const post = (url, data, options = {}) => 
  myFetch(url, { ...options, method: 'POST', body: JSON.stringify(data) });
export const put = (url, data, options = {}) => 
  myFetch(url, { ...options, method: 'PUT', body: JSON.stringify(data) });
export const del = (url, options = {}) => myFetch(url, { ...options, method: 'DELETE' });

// Configuration
export const configure = (newConfig) => {
  Object.assign(config, newConfig);
};

export default {
  myFetch,
  get,
  post,
  put,
  delete: del,
  configure,
};
