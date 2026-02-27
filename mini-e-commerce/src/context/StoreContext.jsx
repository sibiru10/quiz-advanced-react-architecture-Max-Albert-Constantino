import React, { createContext, useReducer, useEffect } from 'react';

const initialState = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  isAuthenticated: !!localStorage.getItem('user'),
  cart: JSON.parse(localStorage.getItem('cart')) || [],
  totalItems: parseInt(localStorage.getItem('totalItems')) || 0,
  totalPrice: parseFloat(localStorage.getItem('totalPrice')) || 0,
};

const StoreContext = createContext();
const storeReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return { 
        ...state, 
        user: action.payload, 
        isAuthenticated: true 
      };

    case 'LOGOUT':
      localStorage.clear();
      return { 
        ...state, 
        user: null, 
        isAuthenticated: false, 
        cart: [], 
        totalItems: 0, 
        totalPrice: 0 
      };

    case 'ADD_TO_CART': {
      const product = action.payload;
      const existingItemIndex = state.cart.findIndex(item => item.id === product.id);
      let newCart = [...state.cart];

      if (existingItemIndex >= 0) {
        newCart[existingItemIndex] = {
          ...newCart[existingItemIndex],
          quantity: newCart[existingItemIndex].quantity + 1
        };
      } else {
        newCart.push({ ...product, quantity: 1 });
      }

      return {
        ...state,
        cart: newCart,
        totalItems: state.totalItems + 1,
        totalPrice: state.totalPrice + product.price
      };
    }

    case 'REMOVE_FROM_CART': {
      const itemToRemove = state.cart.find(item => item.id === action.payload);
      if (!itemToRemove) return state;

      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
        totalItems: state.totalItems - itemToRemove.quantity,
        totalPrice: state.totalPrice - (itemToRemove.price * itemToRemove.quantity)
      };
    }

    case 'CLEAR_CART':
      return { 
        ...state, 
        cart: [], 
        totalItems: 0, 
        totalPrice: 0 
      };

    default:
      return state;
  }
};

export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(storeReducer, initialState);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem('user', JSON.stringify(state.user));
    }
    localStorage.setItem('cart', JSON.stringify(state.cart));
    localStorage.setItem('totalItems', state.totalItems);
    localStorage.setItem('totalPrice', state.totalPrice);
  }, [state]);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContext;