import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from 'react';
import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Bouquets from "./pages/Bouquets";
import Fleurs from "./pages/Fleurs";
import MonCompte from "./pages/MonCompte";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { Cart } from "./components/Cart";
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchProducts } from './store/slices/productsSlice';
import { webSocketService } from './services/websocketService';
import pollingService from './services/pollingService';

// Désactiver le hot-reload
if (module.hot) {
  module.hot.decline();
}

function App() {
  const dispatch = useAppDispatch();

  // Chargement initial et configuration du polling et WebSocket
  useEffect(() => {
    // Charger les produits au démarrage
    dispatch(fetchProducts())
      .unwrap()
      .catch(error => console.error('Erreur lors du chargement des produits:', error));
    
    // Démarrer le polling uniquement si nécessaire
    const handlePollingData = (data) => {
      if (data && !data.error) {
        dispatch({ type: 'products/updateBouquets', payload: data });
      } else if (data?.error) {
        console.warn('Erreur du serveur:', data.error);
      }
    };
    
    // Démarrer le polling avec gestion d'erreur
    try {
      pollingService.startPolling(handlePollingData, '/bouquets');
    } catch (error) {
      console.error('Erreur lors du démarrage du polling:', error);
    }
    
    // Initialiser la connexion WebSocket
    webSocketService.connect();
    
    // Nettoyage à la déconnexion
    return () => {
      try {
        webSocketService.disconnect();
        pollingService.stopPolling();
      } catch (error) {
        console.error('Erreur lors du nettoyage:', error);
      }
    };
  }, [dispatch]);

  const bouquets = useAppSelector((state) => state.products.items);
  const fleurs = []; // Vous devrez ajouter la logique pour les fleurs

  const ajouterAuPanier = (item) => {
    // Logique pour ajouter au panier
    console.log('Ajout au panier:', item);
  };

  const toggleLikeBouquet = (id) => {
    // Logique pour aimer un bouquet
    console.log('Toggle like pour le bouquet:', id);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />
      <main className="flex-grow-1 py-4">
        <div className="container">
          <Routes>
            {/* Pages publiques */}
            <Route path="/" element={<Home />} />
            <Route 
              path="/bouquets" 
              element={
                <Bouquets 
                  bouquets={bouquets} 
                  ajouterAuPanier={ajouterAuPanier}
                  toggleLikeBouquet={toggleLikeBouquet}
                />
              } 
            />
            <Route 
              path="/fleurs" 
              element={
                <Fleurs 
                  fleurs={fleurs}
                  ajouterAuPanier={ajouterAuPanier}
                />
              }
            />
            <Route path="/a-propos" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Authentification */}
            <Route path="/connexion" element={<Login />} />
            <Route path="/inscription" element={<Register />} />
            <Route path="/mot-de-passe-oublie" element={<ForgotPassword />} />
            
            {/* Pages protégées */}
            <Route 
              path="/mon-compte" 
              element={
                <ProtectedRoute>
                  <MonCompte />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/panier" 
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              } 
            />
            
            {/* Admin */}
            <Route 
              path="/admin/*" 
              element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Redirections */}
            <Route path="/login" element={<Navigate to="/connexion" replace />} />
            <Route path="/register" element={<Navigate to="/inscription" replace />} />
            <Route path="/about" element={<Navigate to="/a-propos" replace />} />
            <Route path="/cart" element={<Navigate to="/panier" replace />} />
            
            {/* 404 - Page non trouvée */}
            <Route path="*" element={
              <div className="text-center py-5">
                <h1>404 - Page non trouvée</h1>
                <p className="lead">La page que vous recherchez n'existe pas ou a été déplacée.</p>
                <a href="/" className="btn btn-primary mt-3">Retour à l'accueil</a>
              </div>
            } />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
