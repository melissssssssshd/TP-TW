import { get, post, put, del } from './apiService';

const API_URL = '/authors';

export const authorService = {
  // Récupérer tous les auteurs
  getAll: async () => {
    try {
      const response = await get(API_URL);
      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des auteurs');
      }
      return await response.json();
    } catch (error) {
      console.error('Erreur dans authorService.getAll:', error);
      throw error;
    }
  },

  // Récupérer un auteur par son ID
  getById: async (id) => {
    try {
      const response = await get(`${API_URL}/${id}`);
      if (!response.ok) {
        throw new Error(`Auteur avec l'ID ${id} non trouvé`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Erreur dans authorService.getById(${id}):`, error);
      throw error;
    }
  },

  // Créer un nouvel auteur
  create: async (authorData) => {
    try {
      const response = await post(API_URL, authorData);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Erreur lors de la création de l\'auteur');
      }
      return await response.json();
    } catch (error) {
      console.error('Erreur dans authorService.create:', error);
      throw error;
    }
  },

  // Mettre à jour un auteur
  update: async (id, authorData) => {
    try {
      const response = await put(`${API_URL}/${id}`, authorData);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `Erreur lors de la mise à jour de l'auteur ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Erreur dans authorService.update(${id}):`, error);
      throw error;
    }
  },

  // Supprimer un auteur
  delete: async (id) => {
    try {
      const response = await del(`${API_URL}/${id}`);
      if (!response.ok) {
        throw new Error(`Erreur lors de la suppression de l'auteur ${id}`);
      }
      return true;
    } catch (error) {
      console.error(`Erreur dans authorService.delete(${id}):`, error);
      throw error;
    }
  },

  // Rechercher des auteurs par nom
  searchByName: async (name) => {
    try {
      const response = await get(`${API_URL}?name=${encodeURIComponent(name)}`);
      if (!response.ok) {
        throw new Error('Erreur lors de la recherche des auteurs');
      }
      return await response.json();
    } catch (error) {
      console.error('Erreur dans authorService.searchByName:', error);
      throw error;
    }
  }
};

export default authorService;
