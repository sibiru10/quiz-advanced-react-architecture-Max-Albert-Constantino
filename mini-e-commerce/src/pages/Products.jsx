import React, { useContext } from 'react';
import StoreContext from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

const Products = () => {
  const { dispatch } = useContext(StoreContext);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="subtitle">Our Collection</div>
        <h1>Featured Products</h1>
        <p className="text-gray">Handpicked tech essentials for the discerning professional.</p>
      </div>

      <div className="products-grid">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="product-card">
            {product.tag && <span className="product-tag">{product.tag}</span>}
            <div className="product-img">{product.image}</div>
            <div className="product-info">
              <div>
                <h3>{product.name}</h3>
                <p className="product-price">
                  ${product.price.toFixed(2)} <span className="text-gray text-sm" style={{fontWeight: 'normal'}}>USD</span>
                </p>
              </div>
              <button onClick={() => addToCart(product)} className="btn-primary">
                + Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;