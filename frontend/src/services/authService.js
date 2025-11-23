import api from './api';

const authService = {
  /**
   * Connecte un utilisateur
   * @param {Object} credentials - Les identifiants de connexion
   * @returns {Promise<Object>} - L'utilisateur connecté et le token
   */
  login: async (credentials) => {
    try {
      const response = await api.login(credentials);
      if (response.token) {
        localStorage.setItem('token', response.token);
        // Stocker les informations de l'utilisateur dans le localStorage
        if (response.user) {
          localStorage.setItem('user', JSON.stringify(response.user));
        }
      }
      return response;
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      throw error;
    }
  },

  /**
   * Inscrit un nouvel utilisateur
   * @param {Object} userData - Les données de l'utilisateur
   * @returns {Promise<Object>} - L'utilisateur créé
   */
  register: async (userData) => {
    try {
      const response = await api.register(userData);
      return response;
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error);
      throw error;
    }
  },

  /**
   * Déconnecte l'utilisateur
   */
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Rediriger vers la page de connexion
    window.location.href = '/login';
  },

  /**
   * Vérifie si l'utilisateur est connecté
   * @returns {boolean} - Vrai si l'utilisateur est connecté
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  /**
   * Récupère le token d'authentification
   * @returns {string|null} - Le token ou null
   */
  getToken: () => {
    return localStorage.getItem('token');
  },

  /**
   * Récupère les informations de l'utilisateur connecté
   * @returns {Object|null} - Les informations de l'utilisateur ou null
   */
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

export default authService;
