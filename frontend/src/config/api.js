// Configuration de l'API
export const API_CONFIG = {
  // Choisir entre 'fetch' ou 'axios'
  httpClient: 'fetch',
  
  // URL de base de l'API
  baseURL: 'http://localhost:3001/api',
  
  // Timeout des requêtes (en millisecondes)
  timeout: 10000,
  
  // Headers par défaut
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};
