import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import StoreContext from '../context/StoreContext';

const Checkout = () => {
  const { state, dispatch } = useContext(StoreContext);
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    const orderData = { items: state.totalItems, price: state.totalPrice };
    dispatch({ type: 'CLEAR_CART' });
    navigate('/summary', { state: orderData });
  };

  if (state.cart.length === 0) {
    return (
      <div className="page-container empty-cart">
        <h2>Your cart is empty</h2>
        <p className="text-gray">Add some products before checking out.</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="subtitle">Checkout</div>
        <h1>Your Cart</h1>
        <p className="text-gray">{state.totalItems} items ready for purchase</p>
      </div>

      <div className="checkout-layout">
        <div className="cart-items">
          {state.cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-details">
                <div className="cart-item-img">{item.image}</div>
                <div>
                  <h3>{item.name}</h3>
                  <p className="text-gray text-sm">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="cart-item-actions">
                <p style={{ fontWeight: 'bold', color: '#fbbf24' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button 
                  onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
                  className="btn-remove"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="summary-box">
          <h2>Order Summary</h2>
          <div style={{ marginBottom: '1.5rem' }}>
            {state.cart.map(item => (
              <div key={`summary-${item.id}`} className="summary-row">
                <span className="text-gray">{item.name} <span className="text-yellow">×{item.quantity}</span></span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="summary-row" style={{ borderTop: '1px solid #374151', paddingTop: '1rem' }}>
              <span className="text-gray">Shipping</span>
              <span className="text-yellow" style={{ fontWeight: 'bold' }}>Free</span>
            </div>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span style={{ fontSize: '1.5rem', color: '#fbbf24' }}>${state.totalPrice.toFixed(2)}</span>
          </div>

          <button onClick={handlePlaceOrder} className="btn-primary" style={{ backgroundColor: '#fbbf24', color: '#000' }}>
            Place Order →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;