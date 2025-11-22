// Configuration de l'application
export const appConfig = {
  // URL de base de l'API
  apiBaseUrl: 'http://localhost:5000/api',
  
  // Configuration du WebSocket
  websocketUrl: 'http://localhost:5000',
  
  // Configuration du polling (en millisecondes)
  pollingInterval: 60000, // 1 minute
  
  // Configuration de l'interface utilisateur
  ui: {
    theme: 'light', // 'light' ou 'dark'
    language: 'fr', // Code de langue par défaut
    showStats: true, // Afficher les statistiques
  },
  
  // Configuration des fonctionnalités
  features: {
    realtimeUpdates: true, // Activer les mises à jour en temps réel
    offlineMode: false, // Mode hors ligne
    analytics: false, // Suivi analytique
  },
  
  // Configuration de l'API
  api: {
    useAxios: false, // Utiliser axios au lieu de fetch
    timeout: 10000, // Timeout des requêtes en ms
    retryAttempts: 3, // Nombre de tentatives en cas d'échec
  },
};

// Configuration des langues disponibles
export const languages = {
  fr: {
    code: 'fr',
    name: 'Français',
    flag: '🇫🇷',
  },
  en: {
    code: 'en',
    name: 'English',
    flag: '🇬🇧',
  },
  // Ajoutez d'autres langues si nécessaire
};

// Configuration des thèmes
export const themes = {
  light: {
    name: 'Clair',
    className: 'theme-light',
  },
  dark: {
    name: 'Sombre',
    className: 'theme-dark',
  },
};

export default {
  ...appConfig,
  languages,
  themes,
};
