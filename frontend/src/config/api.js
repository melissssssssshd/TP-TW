// Configuration de l'API
export const API_CONFIG = {
  // Choisir entre 'fetch' ou 'axios'
  httpClient: 'fetch',
  
  // URL de base de l'API - Mettre à jour le port à 5000
  baseURL: 'http://localhost:5000/api',
  
  // Timeout des requêtes (en millisecondes)
  timeout: 10000,
  
  // Headers par défaut
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};