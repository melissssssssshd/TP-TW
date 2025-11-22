import { http } from '../comm/myFetch';

/**
 * Service pour gérer les opérations liées aux bouquets de fleurs
 */
export const bouquetService = {
  /**
   * Récupère tous les bouquets
   * @returns {Promise<Array>} Liste des bouquets
   */
  getAllBouquets: async () => {
    return await http.get('/bouquets');
  },

  /**
   * Récupère un bouquet par son ID
   * @param {number} id - L'ID du bouquet
   * @returns {Promise<Object>} Le bouquet demandé
   */
  getBouquetById: async (id) => {
    return await http.get(`/bouquets/${id}`);
  },

  /**
   * Crée un nouveau bouquet
   * @param {Object} bouquetData - Les données du nouveau bouquet
   * @returns {Promise<Object>} Le bouquet créé
   */
  createBouquet: async (bouquetData) => {
    return await http.post('/bouquets', bouquetData);
  },

  /**
   * Met à jour un bouquet existant
   * @param {number} id - L'ID du bouquet à mettre à jour
   * @param {Object} bouquetData - Les nouvelles données du bouquet
   * @returns {Promise<Object>} Le bouquet mis à jour
   */
  updateBouquet: async (id, bouquetData) => {
    return await http.put(`/bouquets/${id}`, bouquetData);
  },

  /**
   * Supprime un bouquet
   * @param {number} id - L'ID du bouquet à supprimer
   * @returns {Promise<void>}
   */
  deleteBouquet: async (id) => {
    return await http.delete(`/bouquets/${id}`);
  }
};

export default bouquetService;
