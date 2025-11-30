import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

const ProtectedRoute = ({ adminOnly = false, children }) => {
  const { isAuthenticated, user } = useAppSelector(state => state.auth);
  
  // Si l'utilisateur n'est pas connecté
  if (!isAuthenticated) {
    return <Navigate to="/connexion" replace />;
  }
  
  // Si la route est réservée aux administrateurs et que l'utilisateur n'est pas admin
  if (adminOnly && (!user || user.role !== 'admin')) {
    return <Navigate to="/" replace />;
  }
  
  // Si tout est bon, affiche les enfants ou le composant correspondant à la route
  return children ? children : <Outlet />;
};

export default ProtectedRoute;
