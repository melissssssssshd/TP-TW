import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts, selectAllProducts } from '../store/slices/productsSlice';
import { addToCart, selectCartItems } from '../store/slices/cartSlice';

export const ProductList = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectAllProducts);
  const cartItems = useAppSelector(selectCartItems);
  const status = useAppSelector(state => state.products.status);
  const error = useAppSelector(state => state.products.error);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <div className="text-center my-5">Chargement des produits...</div>;
  }

  if (status === 'failed') {
    return <div className="alert alert-danger">Erreur: {error}</div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Nos Bouquets</h2>
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <img 
                src={product.image} 
                className="card-img-top" 
                alt={product.nom} 
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.nom}</h5>
                <p className="card-text">{product.descr}</p>
                <p className="card-text"><strong>{product.prix} €</strong></p>
                <button 
                  className="btn btn-primary mt-auto"
                  onClick={() => dispatch(addToCart(product))}
                  disabled={cartItems.some(item => item.id === product.id)}
                >
                  {cartItems.some(item => item.id === product.id) 
                    ? 'Déjà au panier' 
                    : 'Ajouter au panier'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
