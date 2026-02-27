import React, { useContext } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import StoreContext from '../context/StoreContext';
import { Check } from 'lucide-react';

const Summary = () => {
  const { state } = useContext(StoreContext);
  const location = useLocation();
  const orderData = location.state;

  if (!orderData) return <Navigate to="/products" replace />;

  return (
    <div className="page-container summary-page">
      <div className="success-icon">
        <Check size={40} strokeWidth={3} />
      </div>
      
      <h1>Order Confirmed!</h1>
      <p className="text-gray">
        Thank you <span style={{ color: '#000', fontWeight: 'bold' }}>{state.user}</span>.<br/>
        Your order has been placed successfully.
      </p>

      <div className="stats-row">
        <div className="stat-box">
          <p className="subtitle" style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Items</p>
          <h2>{orderData.items}</h2>
        </div>
        <div className="stat-box">
          <p className="subtitle" style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Total Paid</p>
          <h2 className="text-yellow">${orderData.price.toFixed(2)}</h2>
        </div>
        <div className="stat-box">
          <p className="subtitle" style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Status</p>
          <h2 style={{ color: '#22c55e' }}>Processing</h2>
        </div>
      </div>

      <Link to="/products" className="btn-primary" style={{ width: 'auto', padding: '1rem 2rem' }}>
        Continue Shopping →
      </Link>
    </div>
  );
};

export default Summary;