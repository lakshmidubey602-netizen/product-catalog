import React, { useState, useEffect } from 'react';
import '../styles/ProductCard.css';

const ProductCard = ({ product, onProductClick }) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        {!imageError ? (
          <img
            src={product.image || 'https://via.placeholder.com/250x250?text=No+Image'}
            alt={product.name}
            className="product-image"
            onError={handleImageError}
          />
        ) : (
          <div className="placeholder-image">
            <span>No Image</span>
          </div>
        )}
        {product.discount > 0 && (
          <div className="discount-badge">-{product.discount}%</div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        
        <p className="product-category">{product.category}</p>

        <div className="product-rating">
          <span className="stars">
            {'★'.repeat(Math.round(product.rating || 0))}
            {'☆'.repeat(5 - Math.round(product.rating || 0))}
          </span>
          <span className="review-count">({product.reviewCount || 0})</span>
        </div>

        <div className="product-prices">
          {product.discount > 0 ? (
            <>
              <span className="original-price">${product.price.toFixed(2)}</span>
              <span className="discount-price">${product.discountedPrice}</span>
            </>
          ) : (
            <span className="price">${product.price.toFixed(2)}</span>
          )}
        </div>

        <div className="product-stock">
          {product.inStock ? (
            <span className="in-stock">In Stock</span>
          ) : (
            <span className="out-of-stock">Out of Stock</span>
          )}
          <span className="stock-qty">({product.stock} left)</span>
        </div>

        <button
          className="product-btn"
          onClick={() => onProductClick(product._id)}
          disabled={!product.inStock}
        >
          {product.inStock ? 'View Details' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
