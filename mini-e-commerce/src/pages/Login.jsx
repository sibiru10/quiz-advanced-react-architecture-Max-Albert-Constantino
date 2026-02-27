import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import StoreContext from '../context/StoreContext';
import { VALID_USER } from '../data/products';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { dispatch } = useContext(StoreContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === VALID_USER.email && password === VALID_USER.password) {
      dispatch({ type: 'LOGIN', payload: email });
      navigate('/products');
    } else {
      setError('Invalid credentials. Use test@example.com / password123');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="subtitle">Welcome Back</div>
        <h1>Sign in to<br/>your account</h1>
        <p className="text-gray text-sm" style={{ marginBottom: '2rem' }}>
          Access your cart and continue shopping.
        </p>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="test@example.com"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn-primary">
            Sign In →
          </button>
        </form>
        <p className="text-gray text-sm" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          Use {VALID_USER.email} + {VALID_USER.password} to sign in.
        </p>
      </div>
    </div>
  );
};

export default Login;