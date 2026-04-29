import React, { useState, useEffect } from 'react';
import productService from '../services/productService';
import '../styles/ProductDetail.css';

const ProductDetail = ({ productId, onBack }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productService.getProductById(productId);
        setProduct(response.data.product);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to load product');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          <button onClick={onBack} className="back-btn">← Back to Products</button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>Product not found</h2>
          <button onClick={onBack} className="back-btn">← Back to Products</button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    alert(`Added ${quantity} item(s) to cart!`);
    // In a real app, this would update a shopping cart in state
  };

  return (
    <div className="product-detail-page">
      <button onClick={onBack} className="back-btn">← Back to Products</button>

      <div className="product-detail-container">
        <div className="product-detail-image">
          <img
            src={product.image || 'https://via.placeholder.com/400x400?text=No+Image'}
            alt={product.name}
            className="detail-image"
          />
          {product.discount > 0 && (
            <div className="discount-badge">-{product.discount}%</div>
          )}
        </div>

        <div className="product-detail-info">
          <h1 className="product-title">{product.name}</h1>

          <div className="product-category-tag">{product.category}</div>

          <div className="product-rating">
            <span className="stars">
              {'★'.repeat(Math.round(product.rating || 0))}
              {'☆'.repeat(5 - Math.round(product.rating || 0))}
            </span>
            <span className="review-count">({product.reviewCount || 0} reviews)</span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-price-section">
            {product.discount > 0 ? (
              <>
                <span className="original-price">${product.price.toFixed(2)}</span>
                <span className="discount-price">${product.discountedPrice}</span>
                <span className="discount-percent">Save {product.discount}%!</span>
              </>
            ) : (
              <span className="price">${product.price.toFixed(2)}</span>
            )}
          </div>

          <div className="product-stock-info">
            <p className="stock-status">
              {product.inStock ? (
                <>
                  <span className="in-stock-indicator">✓ In Stock</span>
                  <span className="stock-quantity">({product.stock} available)</span>
                </>
              ) : (
                <span className="out-of-stock-indicator">✗ Out of Stock</span>
              )}
            </p>
          </div>

          {product.tags && product.tags.length > 0 && (
            <div className="product-tags">
              <h4>Tags:</h4>
              {product.tags.map((tag, idx) => (
                <span key={idx} className="tag">{tag}</span>
              ))}
            </div>
          )}

          {product.inStock && (
            <div className="product-actions">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                  max={product.stock}
                />
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
              </div>

              <button
                onClick={handleAddToCart}
                className="add-to-cart-btn"
                disabled={!product.inStock}
              >
                🛒 Add to Cart
              </button>
            </div>
          )}

          <div className="product-meta">
            <p><strong>SKU:</strong> {product.sku || 'N/A'}</p>
            <p><strong>Added:</strong> {new Date(product.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
