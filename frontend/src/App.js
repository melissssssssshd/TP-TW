import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Bouquets from "./pages/Bouquets";
import Fleurs from "./pages/Fleurs";
import MonCompte from "./pages/MonCompte";
import { Cart } from "./components/Cart";
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchProducts } from './store/slices/productsSlice';
import { webSocketService } from './services/websocketService';
import pollingService from './services/pollingService';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  const dispatch = useAppDispatch();
  const [requestStats, setRequestStats] = useState({ 
    current: { 
      requests: 0, 
      activeTabs: 0 
    }, 
    history: [] 
  });
  const [windowCount, setWindowCount] = useState(1);

  // Chargement initial et configuration du polling et WebSocket
  useEffect(() => {
    // Charger les produits au démarrage
    dispatch(fetchProducts());
    
    // Démarrer le polling
    pollingService.startPolling((data) => {
      dispatch({ type: 'products/updateBouquets', payload: data });
    });
    
    // Initialiser la connexion WebSocket
    webSocketService.connect();
    
    // Mettre à jour le nombre d'onglets (simulation)
    const updateWindowCount = () => {
      const count = window.performance.navigation.type === 1 ? 1 : 
                   Math.floor(Math.random() * 10) + 1;
      setWindowCount(count);
    };
    
    const windowCheck = setInterval(updateWindowCount, 5000);
    updateWindowCount();

    // Nettoyage à la déconnexion
    return () => {
      webSocketService.disconnect();
      pollingService.stopPolling();
      clearInterval(windowCheck);
    };
  }, [dispatch]);

  // Surveiller les statistiques des requêtes et les onglets actifs
  useEffect(() => {
    const checkStats = async () => {
      try {
        // Récupérer les statistiques des requêtes
        const [statsResponse, tabsResponse] = await Promise.all([
          fetch('http://localhost:5000/api/stats'),
          fetch('http://localhost:5000/api/active-tabs')
        ]);
        
        const statsData = await statsResponse.json();
        const tabsData = await tabsResponse.json();
        
        // Mettre à jour l'état avec les données des onglets actifs
        setRequestStats({
          ...statsData,
          current: {
            ...statsData.current,
            activeTabs: tabsData.activeTabs
          }
        });
      } catch (error) {
        console.error('Erreur lors de la récupération des statistiques:', error);
      }
    };

    const statsInterval = setInterval(checkStats, 1000);
    return () => clearInterval(statsInterval);
  }, []);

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
          {/* Panneau de statistiques */}
          <div className="stats-panel mb-4">
            <h2>Statistiques des requêtes</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Onglets actifs</h3>
                <p className="stat-value">{requestStats.current.activeTabs || 0}</p>
              </div>
              <div className="stat-card">
                <h3>Requêtes/min</h3>
                <p className="stat-value">{requestStats.current.requests}</p>
              </div>
            </div>
            
            <div className="history">
              <h3>Historique (dernières minutes)</h3>
              <div className="history-grid">
                {!requestStats.history || requestStats.history.length === 0 ? (
                  <div className="text-muted">Aucune donnée d'historique disponible</div>
                ) : (
                  requestStats.history.slice(-5).map((stat, index) => (
                    <div key={index} className="history-item">
                      <span>{new Date(stat.timestamp).toLocaleTimeString()}</span>
                      <span>{stat.requests} req/min</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
          <Routes>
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
            <Route path="/mon-compte" element={<MonCompte />} />
            <Route path="/panier" element={<Cart />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
