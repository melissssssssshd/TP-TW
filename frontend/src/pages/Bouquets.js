import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Bouquet from "../components/Bouquet";
import { toggleLike, updateLikes, selectAllProducts } from '../store/slices/productsSlice';
import { webSocketService } from '../services/websocketService';

export default function Bouquets() {
  const dispatch = useDispatch();
  const bouquets = useSelector(selectAllProducts);

  useEffect(() => {
    // Se connecter au WebSocket
    webSocketService.connect();
    
    // Nettoyer la connexion lors du démontage
    return () => {
      webSocketService.disconnect();
    };
  }, []);

  const handleLike = (id) => {
    console.log('Toggling like for bouquet:', id);
    const bouquet = bouquets.find(b => b.id === id);
    if (bouquet) {
      const newLikedState = !bouquet.liked;
      
      // Mettre à jour l'état local immédiatement pour un retour visuel rapide
      dispatch(toggleLike(id));
      
      // Envoyer la mise à jour au serveur
      webSocketService.sendLike(id, newLikedState, (response) => {
        console.log('Server response:', response);
        if (response && response.success) {
          console.log('Server confirmed like update:', response);
          // Mettre à jour le store avec la réponse du serveur
          dispatch(updateLikes({
            bouquetId: response.bouquetId,
            likes: response.likes,
            liked: response.liked
          }));
        } else {
          // En cas d'erreur, annuler le changement
          dispatch(toggleLike(id));
          console.error('Error updating like:', response?.error);
        }
      });
    }
  };

  const handleAddToCart = (bouquet) => {
    // Logique pour ajouter au panier
    console.log('Ajout au panier:', bouquet);
  };

  if (!Array.isArray(bouquets)) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">Nos Bouquets</h2>
        <p className="lead text-muted">Découvrez notre collection de bouquets raffinés, conçus pour toutes les occasions.</p>
      </div>
      <div className="row g-4">
        {bouquets.map((bouquet) => {
          console.log('Rendering bouquet in Bouquets:', {
            id: bouquet.id,
            nom: bouquet.nom,
            liked: bouquet.liked,
            likes: bouquet.likes
          });
          return (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={bouquet.id}>
              <Bouquet 
                bouquet={{
                  ...bouquet,
                  liked: !!bouquet.liked, // S'assurer que c'est un booléen
                  likes: bouquet.likes || 0 // S'assurer qu'il y a toujours un nombre
                }}
                ajouterAuPanier={() => handleAddToCart(bouquet)}
                toggleLikeBouquet={() => handleLike(bouquet.id)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}