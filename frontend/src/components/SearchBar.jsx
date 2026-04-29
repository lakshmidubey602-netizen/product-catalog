import React, { useState } from 'react';
import '../styles/SearchBar.css';

const SearchBar = ({ onSearch, onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('-createdAt');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Food', 'Other'];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  const handleFilter = () => {
    onFilter({
      category: category || undefined,
      sortBy,
      search: searchTerm || undefined
    });
  };

  const handleCategoryChange = (e) => {
    const selected = e.target.value;
    setCategory(selected);
    onFilter({
      category: selected || undefined,
      sortBy,
      search: searchTerm || undefined
    });
  };

  const handleSortChange = (e) => {
    const selected = e.target.value;
    setSortBy(selected);
    onFilter({
      category: category || undefined,
      sortBy: selected,
      search: searchTerm || undefined
    });
  };

  const handleReset = () => {
    setSearchTerm('');
    setCategory('');
    setSortBy('-createdAt');
    onFilter({
      category: undefined,
      sortBy: '-createdAt',
      search: undefined
    });
  };

  return (
    <div className="search-bar-container">
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-btn">🔍 Search</button>
        <button
          type="button"
          className="filter-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          ⚙️ Filters
        </button>
      </form>

      {showFilters && (
        <div className="filters-panel">
          <div className="filter-group">
            <label>Category</label>
            <select value={category} onChange={handleCategoryChange}>
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select value={sortBy} onChange={handleSortChange}>
              <option value="-createdAt">Newest First</option>
              <option value="-rating">Highest Rated</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <button className="reset-btn" onClick={handleReset}>Clear Filters</button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
