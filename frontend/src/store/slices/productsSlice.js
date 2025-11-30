import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { bouquetService } from '../../services/bouquetService';

// Fonction utilitaire pour charger les favoris depuis le localStorage
const loadFavoritesFromStorage = () => {
  try {
    const favorites = localStorage.getItem('bouquetFavorites');
    return favorites ? new Set(JSON.parse(favorites)) : new Set();
  } catch (error) {
    console.error('Erreur lors du chargement des favoris:', error);
    return new Set();
  }
};

// Fonction utilitaire pour sauvegarder les favoris dans le localStorage
const saveFavoritesToStorage = (favorites) => {
  try {
    localStorage.setItem('bouquetFavorites', JSON.stringify(Array.from(favorites)));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des favoris:', error);
  }
};

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await bouquetService.getAllBouquets();
      const bouquets = response.bouquets || [];
      const favorites = loadFavoritesFromStorage();
      
      return bouquets.map(bouquet => ({
        ...bouquet,
        liked: favorites.has(bouquet.id)
      }));
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  status: 'idle',
  error: null
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    toggleLike: (state, action) => {
      const productId = action.payload;
      const product = state.items.find(p => p.id === productId);
      if (product) {
        console.log('Toggling like for product:', { 
          id: productId, 
          currentLiked: product.liked,
          currentLikes: product.likes
        });
        
        // Inverser l'état de like pour un retour visuel immédiat
        const newLikedState = !product.liked;
        product.liked = newLikedState;
        
        // Mettre à jour le compteur de likes localement
        if (newLikedState) {
          product.likes = (product.likes || 0) + 1;
        } else {
          product.likes = Math.max(0, (product.likes || 1) - 1);
        }
        
        console.log('After toggle:', { 
          id: productId, 
          newLiked: product.liked,
          newLikes: product.likes 
        });
        
        // Mettre à jour les favoris dans le localStorage
        const favorites = new Set(
          state.items
            .filter(item => item.liked)
            .map(item => item.id)
        );
        saveFavoritesToStorage(favorites);
      }
    },
    updateLikes: (state, action) => {
      const { bouquetId, likes, liked } = action.payload;
      const product = state.items.find(p => p.id === bouquetId);
      if (product) {
        console.log('Updating product in store:', { 
          id: bouquetId, 
          oldLikes: product.likes, 
          newLikes: likes, 
          oldLiked: product.liked, 
          newLiked: liked 
        });
        
        // Mettre à jour le nombre de likes
        if (likes !== undefined) {
          product.likes = parseInt(likes, 10);
        }
        
        // Mettre à jour l'état du like
        if (liked !== undefined) {
          product.liked = !!liked;
        }
        
        console.log('Product after update:', { 
          id: bouquetId, 
          likes: product.likes, 
          liked: product.liked 
        });
      } else {
        console.warn('Product not found for updateLikes:', bouquetId);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const selectAllProducts = (state) => state.products.items;
export const selectProductById = (state, productId) =>
  state.products.items.find(product => product.id === productId);
export const selectFavoriteProducts = (state) => 
  state.products.items.filter(product => product.liked);

export const { toggleLike, updateLikes } = productsSlice.actions;
export default productsSlice.reducer;
