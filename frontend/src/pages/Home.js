
import React from 'react';
/*import { Link } from 'react-router-dom';


export default function Home() {
return (
<div className="text-center py-5">
<h1 className="display-5 fw-bold">Bienvenue sur BouquetApp</h1>
<p className="lead text-muted mb-4">Des bouquets locaux, faits avec amour. Parcourez notre sélection.</p>
<Link to="/bouquets" className="btn btn-lg btn-primary me-2">Voir les bouquets</Link>
<Link to="/fleurs" className="btn btn-lg btn-outline-secondary">Nos fleurs</Link>


<div className="mt-5">
<div className="row g-3 justify-content-center">
<div className="col-md-6">
<div className="card border-0 shadow-sm">
<div className="card-body">
<h5>Livraison rapide</h5>
<p className="mb-0 text-muted">Nous livrons dans toutes les grandes villes.</p>
</div>
</div>
</div>
</div>
</div>
</div>
);
}*/


import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* Carousel Hero Section */}
      <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div
              className="carousel-slide"
              style={{
                backgroundImage:
                  " url(/images/lilyyy.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "600px",
              }}
            >
              <div className="container h-100">
                <div className="row h-100 align-items-center">
                  <div className="col-lg-8 text-white">
                    <h1 className="display-3 fw-bold mb-4">Bienvenue chez Melyshop</h1>
                    <p className="lead mb-4 fs-4">
                      Découvrez notre collection de bouquets artisanaux et de fleurs fraîches
                    </p>
                    <Link to="/bouquets" className="btn btn-light btn-lg px-5 py-3">
                    
                      <i className="bi bi-flower2 me-2"></i>
                      Découvrir nos bouquets
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div
              className="carousel-slide"
              style={{
                backgroundImage:
                  " url(/images/bouquet-red-roses.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "600px",
              }}
            >
              <div className="container h-100">
                <div className="row h-100 align-items-center">
                  <div className="col-lg-8 text-white">
                    <h1 className="display-3 fw-bold mb-4">Bouquets Romantiques</h1>
                    <p className="lead mb-4 fs-4">
                      Des roses et des lys pour exprimer vos sentiments les plus profonds
                    </p>
                    <Link to="/bouquets" className="btn btn-light btn-lg px-5 py-3">
                      <i className="bi bi-heart me-2"></i>
                      Voir la collection
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div
              className="carousel-slide"
              style={{
                backgroundImage:
                  " url(/images/peony-flower-pink-romantic.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "600px",
               
              }}
            >
              <div className="container h-100">
                <div className="row h-100 align-items-center">
                  <div className="col-lg-8 text-white">
                    <h1 className="display-3 fw-bold mb-4">Fleurs Méditerranéennes</h1>
                    <p className="lead mb-4 fs-4">Jasmin et fleurs exotiques pour une touche d'élégance</p>
                    <Link to="/fleurs" className="btn btn-light btn-lg px-5 py-3">
                      <i className="bi bi-flower1 me-2"></i>
                      Explorer nos fleurs
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Précédent</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Suivant</span>
        </button>
      </div>

      {/* Features Section */}
      <div className="container my-5 py-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold" style={{ color: '#e88bb1' }}>Pourquoi Nous Choisir</h2>
          <p className="text-muted">Des services de qualité pour vos moments précieux</p>
        </div>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 text-center p-4" style={{ transition: 'transform 0.3s ease' }}>
              <div className="card-body">
                <div className="mb-3">
                  <i className="bi bi-truck fs-1" style={{ color: '#e88bb1' }}></i>
                </div>
                <h5 className="fw-bold">Livraison Rapide</h5>
                <p className="text-muted mb-0">Livraison dans toutes les grandes villes en 24h</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 text-center p-4" style={{ transition: 'transform 0.3s ease' }}>
              <div className="card-body">
                <div className="mb-3">
                  <i className="bi bi-flower1 fs-1" style={{ color: '#c96c90' }}></i>
                </div>
                <h5 className="fw-bold">Fleurs Fraîches</h5>
                <p className="text-muted mb-0">Sélection quotidienne de fleurs de qualité premium</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 text-center p-4" style={{ transition: 'transform 0.3s ease' }}>
              <div className="card-body">
                <div className="mb-3">
                  <i className="bi bi-heart fs-1" style={{ color: '#e88bb1' }}></i>
                </div>
                <h5 className="fw-bold">Fait avec Amour</h5>
                <p className="text-muted mb-0">Chaque bouquet est créé avec passion et soin</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About  */}
      <div className="py-5" style={{ backgroundColor: '#fff5f8' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="position-relative">
                <img
                  src="/images/mmm.jpg"
                  alt="Notre atelier floral"
                  className="img-fluid rounded-3 shadow-lg"
                  style={{
                    border: '3px solid #fde7ef',
                    boxShadow: '0 8px 25px rgba(232, 139, 177, 0.18)'
                  }}
                />
                {/* Badge décoratif */}
                <div 
                  className="position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill text-white fw-bold"
                  style={{
                    backgroundColor: 'rgba(201, 108, 144, 0.9)',
                    fontSize: '0.85rem',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  🌸 Depuis 2022
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="ps-lg-4">
                <h2 className="fw-bold mb-4 display-5">
                  <span style={{ color: '#e88bb1' }}>Notre Passion,</span> 
                  <span className="d-block text-dark mt-1">Votre Bonheur</span>
                </h2>
                
                <p className="text-muted mb-4 fs-5 lh-lg">
                  Depuis plus de 10 ans, nous créons des arrangements floraux uniques pour toutes vos occasions spéciales.
                  Mariages, anniversaires, événements d'entreprise ou simplement pour faire plaisir.
                </p>
                
                <div className="mb-4">
                  <div className="d-flex align-items-center mb-3">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '32px',
                        height: '32px',
                        backgroundColor: '#e88bb1',
                        flexShrink: 0
                      }}
                    >
                      <i className="bi bi-check-lg text-white"></i>
                    </div>
                    <span className="text-dark fw-medium">Bouquets personnalisés sur mesure</span>
                  </div>
                  
                  <div className="d-flex align-items-center mb-3">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '32px',
                        height: '32px',
                        backgroundColor: '#e88bb1',
                        flexShrink: 0
                      }}
                    >
                      <i className="bi bi-check-lg text-white"></i>
                    </div>
                    <span className="text-dark fw-medium">Conseils d'experts floraux dédiés</span>
                  </div>
                  
                  <div className="d-flex align-items-center mb-3">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '32px',
                        height: '32px',
                        backgroundColor: '#e88bb1',
                        flexShrink: 0
                      }}
                    >
                      <i className="bi bi-check-lg text-white"></i>
                    </div>
                    <span className="text-dark fw-medium">Prix transparents et compétitifs</span>
                  </div>
                </div>
                
                <Link 
                  to="/about" 
                  className="btn btn-lg mt-3 px-4 py-3 fw-bold"
                  style={{
                    backgroundColor: '#e88bb1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50px',
                    boxShadow: '0 4px 15px rgba(232, 139, 177, 0.3)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Découvrir notre histoire
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      
    </div>
  );
}