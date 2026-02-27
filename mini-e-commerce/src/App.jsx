import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import './App.css';

import Login from './pages/Login';
import Products from './pages/Products';
import Checkout from './pages/Checkout';
import Summary from './pages/Summary';

function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<Login />} />

            <Route 
              path="/products" 
              element={
                <ProtectedRoute>
                  <Products />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/checkout" 
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/summary" 
              element={
                <ProtectedRoute>
                  <Summary />
                </ProtectedRoute>
              } 
            />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          
        </div>
      </Router>
    </StoreProvider>
  );
}

export default App;