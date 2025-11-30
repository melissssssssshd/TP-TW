import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import ImageModal from "./ImageModal"
import { useDispatch } from 'react-redux';
import { updateLikes } from '../store/slices/productsSlice';
import { webSocketService } from '../services/websocketService';

export default function Bouquet({ bouquet, ajouterAuPanier, toggleLikeBouquet }) {
  const { id, nom, descr, image, prix, categorie, liked = false, likes = 0 } = bouquet || {};
  
  // Utilisation directe des props pour éviter les incohérences
  const isLiked = !!liked;
  const likeCount = likes || 0;
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)
  const dispatch = useDispatch()

  useEffect(() => {
    // Se connecter au WebSocket
    webSocketService.connect();
    console.log('Bouquet component mounted, bouquetId:', id, 'current likes:', likes);

    // Fonction de gestion des mises à jour de likes
    const handleLikeUpdate = (data) => {
      console.log('Received like update in component:', data);
      if (data.bouquetId === id) {
        console.log('Updating likes for bouquet:', id, 'new likes:', data.likes);
        dispatch(updateLikes({ bouquetId: id, likes: data.likes, liked: data.liked }));
      }
    };

    // S'abonner aux mises à jour de likes
    const unsubscribe = webSocketService.subscribeToLikes(handleLikeUpdate);

    // S'abonner explicitement aux mises à jour pour ce bouquet
    if (webSocketService.socket) {
      webSocketService.socket.emit('subscribeToBouquet', id);
    }

    // Nettoyer l'abonnement lors du démontage du composant
    return () => {
      console.log('Cleaning up WebSocket subscriptions for bouquet:', id);
      unsubscribe();
      // Se désabonner des mises à jour pour ce bouquet
      if (webSocketService.socket) {
        webSocketService.socket.emit('unsubscribeFromBouquet', id);
      }
    };
  }, [id, dispatch, likes]);

  console.log('Rendering Bouquet:', { id, nom, liked, likes });

  return (
    <div
      className="card h-100 shadow-sm"
      style={{ transition: "transform 0.3s ease" }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <div className="position-relative overflow-hidden">
        <div 
          className="position-relative" 
          style={{ height: "250px", cursor: "zoom-in" }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsImageModalOpen(true);
          }}
        >
          <img
            src={image || "/images/placeholder.svg"}
            className="w-100 h-100"
            alt={nom}
            style={{ objectFit: "cover" }}
          />
        </div>
        {isImageModalOpen && (
          <ImageModal 
            imageUrl={image} 
            alt={nom} 
            onClose={() => setIsImageModalOpen(false)} 
          />
        )}
        <button
          type="button"
          className="position-absolute top-0 end-0 m-2 p-2"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            // Appeler la fonction parente pour gérer le like
            toggleLikeBouquet && toggleLikeBouquet(id);
          }}
          aria-label={isLiked ? "Retirer le like" : "Liker"}
          title={isLiked ? "Retirer le like" : "Liker"}
          style={{
            background: "rgba(255, 255, 255, 0.9)",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 11.25 9 11.25s9-4.03 9-11.25z"
              fill={isLiked ? "#dc3545" : "none"}
              stroke="#dc3545"
              strokeWidth="2.0"
              style={{
                transition: 'fill 0.3s ease',
                fill: isLiked ? "#dc3545" : "none"
              }}
            />
          </svg>
        </button>
        <span className="position-absolute top-0 start-0 m-3 badge bg-dark">{categorie}</span>
        <div className="position-absolute bottom-0 start-0 m-2 d-flex align-items-center">
          <span className="badge bg-danger me-1">
            <i className="bi bi-heart-fill"></i>
          </span>
          <span className="text-white fw-bold" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
            {likeCount}
          </span>
        </div>
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold text-primary-rose">{nom}</h5>
        <p className="card-text text-muted flex-grow-1">{descr}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="fs-5 fw-bold text-success">{prix.toFixed(2)} DA</span>
          <div className="btn-group">
            <Link to={`/product/bouquet/${id}`} className="btn btn-outline-success btn-sm">
              <i className="bi bi-eye me-1"></i>
              Voir
            </Link>
            <button className="btn btn-success btn-sm" onClick={() => ajouterAuPanier(bouquet, "bouquet")}>
              <i className="bi bi-cart-plus me-1"></i>
              Acheter
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}