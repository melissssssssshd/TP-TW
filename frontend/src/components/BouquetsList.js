import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './BouquetsList.css';

function BouquetsList() {
  const [bouquets, setBouquets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBouquets = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/bouquets');
        setBouquets(response.data.data || []);
      } catch (err) {
        console.error('Erreur lors du chargement des bouquets:', err);
        setError('Impossible de charger les bouquets. Veuillez réessayer plus tard.');
      } finally {
        setLoading(false);
      }
    };

    fetchBouquets();
  }, []);

  if (loading) return <div className="loading">Chargement des bouquets...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="bouquets-container">
      <h1>Nos Bouquets</h1>
      {bouquets.length > 0 ? (
        <div className="bouquets-grid">
          {bouquets.map((bouquet) => (
            <div key={bouquet.id} className="bouquet-card">
              <div className="bouquet-image-container">
                <img 
                  src={bouquet.image_url || '/images/default-bouquet.jpg'} 
                  alt={bouquet.nom} 
                  className="bouquet-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/default-bouquet.jpg';
                  }}
                />
                {bouquet.est_en_vedette && (
                  <span className="featured-badge">En vedette</span>
                )}
              </div>
              <div className="bouquet-info">
                <h3>{bouquet.nom}</h3>
                <p className="bouquet-description">{bouquet.description}</p>
                <div className="bouquet-footer">
                  <span className="bouquet-price">{bouquet.prix.toFixed(2)} €</span>
                  <button className="add-to-cart">
                    <i className="fas fa-shopping-cart"></i> Ajouter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-bouquets">Aucun bouquet disponible pour le moment.</p>
      )}
    </div>
  );
}

export default BouquetsList;
