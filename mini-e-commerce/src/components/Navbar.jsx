import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StoreContext from '../context/StoreContext';
import { LogOut } from 'lucide-react';

const Navbar = () => {
  const { state, dispatch } = useContext(StoreContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/login');
  };

  if (!state.isAuthenticated) return null;

  return (
    <nav className="navbar">
      <div className="nav-logo">Star Project</div>
      <div className="nav-links">
        <span className="text-gray text-sm">{state.user}</span>
        <Link to="/products">Products</Link>
        <Link to="/checkout">
          Checkout <span className="badge">{state.totalItems}</span>
        </Link>
        <button onClick={handleLogout} className="btn-logout">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;