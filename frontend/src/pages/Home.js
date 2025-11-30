
import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import './Home.css'; // Import du style personnalisé

// Données des slides du carrousel
const slides = [
  {
    id: 1,
    image: "/images/beautiful-jasmine-and-tulip-flower-bouquet-bright-.jpg",
    title: "Bienvenue chez Melyshop",
    description: "Découvrez notre collection de bouquets artisanaux et de fleurs fraîches",
    buttonText: "Découvrir nos bouquets",
    link: "/bouquets"
  },
  {
    id: 2,
    image: "/images/bouquet-roses-peonies.jpg",
    title: "Bouquets Romantiques",
    description: "Des roses et des pivoines pour exprimer vos sentiments les plus profonds",
    buttonText: "Voir la collection",
    link: "/bouquets"
  },
  {
    id: 3,
    image: "/images/mediterranean-jasmine-flower-bouquet-elegant.jpg",
    title: "Fleurs Méditerranéennes",
    description: "Jasmin et fleurs exotiques pour une touche d'élégance",
    buttonText: "Explorer nos fleurs",
    link: "/fleurs"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Fonction pour passer à la diapositive suivante
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Fonction pour passer à la diapositive précédente
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Changement automatique des slides
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-page">
      {/* Nouveau Carousel Hero Section */}
      <div className="custom-carousel">
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="carousel-content">
              <h1 className="carousel-title">{slide.title}</h1>
              <p className="carousel-description">{slide.description}</p>
              <Link to={slide.link} className="carousel-button">
                {slide.buttonText}
              </Link>
            </div>
          </div>
        ))}
        
        <button className="carousel-control prev" onClick={prevSlide}>
          <span className="carousel-control-icon">&#10094;</span>
        </button>
        <button className="carousel-control next" onClick={nextSlide}>
          <span className="carousel-control-icon">&#10095;</span>
        </button>
        
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Aller au slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="container my-5 py-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold" style={{ color: '#e88bb1' }}>Pourquoi Nous Choisir</h2>
          <p className="text-muted">Des services de qualité pour vos moments précieux</p>
        </div>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card feature-card h-100 text-center p-4">
              <div className="card-body">
                <div className="mb-3">
                  <i className="bi bi-truck feature-icon"></i>
                </div>
                <h5 className="fw-bold">Livraison Rapide</h5>
                <p className="text-muted mb-0">Livraison dans toutes les grandes villes en 24h</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card feature-card h-100 text-center p-4">
              <div className="card-body">
                <div className="mb-3">
                  <i className="bi bi-flower1 feature-icon"></i>
                </div>
                <h5 className="fw-bold">Fleurs Fraîches</h5>
                <p className="text-muted mb-0">Sélection quotidienne de fleurs de qualité premium</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card feature-card h-100 text-center p-4">
              <div className="card-body">
                <div className="mb-3">
                  <i className="bi bi-heart feature-icon"></i>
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