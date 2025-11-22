import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { 
  selectCartItems, 
  selectCartTotal, 
  selectCartItemCount,
  removeFromCart, 
  updateQuantity,
  addToCart,
  clearCart
} from '../store/slices/cartSlice';

export const Cart = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const itemCount = useAppSelector(selectCartItemCount);

  if (itemCount === 0) {
    return (
      <div className="container mt-4">
        <h2>Votre panier est vide</h2>
        <p>Parcourez nos produits pour ajouter des articles à votre panier.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Votre Panier ({itemCount} articles)</h2>
        <button 
          className="btn btn-outline-danger"
          onClick={() => dispatch(clearCart())}
        >
          Vider le panier
        </button>
      </div>
      
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Produit</th>
              <th className="text-center">Quantité</th>
              <th className="text-end">Prix unitaire</th>
              <th className="text-end">Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="d-flex align-items-center">
                    <img 
                      src={item.image} 
                      alt={item.nom} 
                      style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '15px' }}
                    />
                    <div>
                      <h6 className="mb-0">{item.nom}</h6>
                      <small className="text-muted">{item.categorie}</small>
                    </div>
                  </div>
                </td>
                <td className="text-center">
                  <div className="d-flex align-items-center justify-content-center">
                    <button 
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button 
                      className="btn btn-sm btn-outline-secondary ms-2"
                      onClick={() => dispatch(addToCart(item))}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="text-end">{item.prix} €</td>
                <td className="text-end">{(item.prix * item.quantity).toFixed(2)} €</td>
                <td className="text-end">
                  <button 
                    className="btn btn-link text-danger"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" className="text-end fw-bold">Total :</td>
              <td className="text-end fw-bold">{total.toFixed(2)} €</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
      
      <div className="d-flex justify-content-end mt-4">
        <button className="btn btn-primary btn-lg">
          Passer la commande
        </button>
      </div>
    </div>
  );
};

export default Cart;
