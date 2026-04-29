import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import productService from '../services/productService';
import '../styles/ProductListing.css';

const ProductListing = ({ onProductClick }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false
  });
  const [filters, setFilters] = useState({
    category: '',
    sortBy: '-createdAt',
    search: ''
  });

  // Fetch products
  const fetchProducts = async (page = 1, appliedFilters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page,
        limit: pagination.limit,
        sortBy: appliedFilters.sortBy || filters.sortBy,
        ...appliedFilters
      };

      // Remove undefined values
      Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

      let response;
      if (appliedFilters.search) {
        response = await productService.searchProducts(
          appliedFilters.search,
          page,
          pagination.limit
        );
      } else if (appliedFilters.category) {
        response = await productService.getByCategory(
          appliedFilters.category,
          { page, limit: pagination.limit, sortBy: params.sortBy }
        );
      } else {
        response = await productService.getAllProducts(params);
      }

      setProducts(response.data.products);
      setPagination(response.pagination);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchProducts(1, filters);
  }, []);

  // Handle filter changes
  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    fetchProducts(1, newFilters);
  };

  // Handle search
  const handleSearch = (searchTerm) => {
    const newFilters = { ...filters, search: searchTerm };
    setFilters(newFilters);
    fetchProducts(1, newFilters);
  };

  // Handle pagination
  const handlePageChange = (newPage) => {
    fetchProducts(newPage, filters);
    window.scrollTo(0, 0);
  };

  return (
    <div className="product-listing-page">
      <div className="page-header">
        <h1>Product Catalog</h1>
        <p>Discover amazing products</p>
      </div>

      <SearchBar onSearch={handleSearch} onFilter={handleFilter} />

      {error && (
        <div className="error-message">
          <span>⚠️ {error}</span>
        </div>
      )}

      <div className="products-section">
        <div className="results-info">
          <p>Showing {products.length} of {pagination.total} products</p>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="products-grid">
              {products.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onProductClick={onProductClick}
                />
              ))}
            </div>

            {pagination.totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={!pagination.hasPrevPage}
                  className="pagination-btn"
                >
                  ← Previous
                </button>

                <span className="page-info">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>

                <button
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={!pagination.hasNextPage}
                  className="pagination-btn"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="no-products">
            <p>😢 No products found</p>
            <button onClick={() => handleFilter({})}>Clear filters and try again</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListing;
