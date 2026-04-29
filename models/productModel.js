// Import Mongoose
const mongoose = require('mongoose');

/**
 * Product Schema
 * 
 * Defines the structure of a product document in MongoDB
 * Includes validation, indexes, and default values for production-ready system
 */
const productSchema = new mongoose.Schema(
  {
    // Product name - Required, trimmed, with min/max length
    name: {
      type: String,
      required: [true, 'Please provide a product name'],
      trim: true,
      minlength: [3, 'Product name must be at least 3 characters long'],
      maxlength: [100, 'Product name cannot exceed 100 characters'],
      index: true // Index for faster search queries
    },

    // Product description - Required, with min length
    description: {
      type: String,
      required: [true, 'Please provide a product description'],
      minlength: [10, 'Description must be at least 10 characters long'],
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },

    // Product price - Required, positive number
    price: {
      type: Number,
      required: [true, 'Please provide a product price'],
      min: [0, 'Price cannot be negative'],
      max: [999999.99, 'Price cannot exceed 999999.99']
    },

    // Product category - Required, indexed for filtering
    category: {
      type: String,
      required: [true, 'Please provide a product category'],
      trim: true,
      enum: {
        values: ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Food', 'Other'],
        message: 'Please select a valid category'
      },
      index: true // Index for category filtering
    },

    // Stock/Inventory quantity - Required, non-negative
    stock: {
      type: Number,
      required: [true, 'Please provide stock quantity'],
      min: [0, 'Stock cannot be negative'],
      default: 0
    },

    // Product SKU (Stock Keeping Unit) - Unique identifier
    sku: {
      type: String,
      unique: true,
      sparse: true, // Allow null values (optional field)
      trim: true
    },

    // Product rating - Average rating from 0 to 5
    rating: {
      type: Number,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot be more than 5'],
      default: 0
    },

    // Number of reviews
    reviewCount: {
      type: Number,
      default: 0,
      min: [0, 'Review count cannot be negative']
    },

    // Product tags for search and filtering
    tags: {
      type: [String],
      default: []
    },

    // Product image URL
    image: {
      type: String,
      default: null
    },

    // Active status - For soft delete functionality
    isActive: {
      type: Boolean,
      default: true,
      index: true // Index for faster filtering of active products
    },

    // Discount percentage (0-100)
    discount: {
      type: Number,
      min: [0, 'Discount cannot be less than 0'],
      max: [100, 'Discount cannot exceed 100'],
      default: 0
    }
  },
  {
    // Enable automatic createdAt and updatedAt timestamps
    timestamps: true,
    // Ensure virtual properties are included in JSON output
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

/**
 * VIRTUAL PROPERTIES
 * These fields are computed and not stored in the database
 */

// Calculate discounted price
productSchema.virtual('discountedPrice').get(function () {
  return (this.price * (1 - this.discount / 100)).toFixed(2);
});

// Check if product is in stock
productSchema.virtual('inStock').get(function () {
  return this.stock > 0;
});

/**
 * INDEXES
 * Improve query performance for common searches
 */
// Composite index for category and price range queries
productSchema.index({ category: 1, price: 1 });

// Compound index for filtering by active status and stock
productSchema.index({ isActive: 1, stock: 1 });

/**
 * METHODS
 */

/**
 * Reduce stock quantity when a product is purchased
 * @param {Number} quantity - Quantity to reduce
 */
productSchema.methods.reduceStock = function (quantity) {
  if (this.stock < quantity) {
    throw new Error('Insufficient stock available');
  }
  this.stock -= quantity;
  return this.save();
};

/**
 * Increase stock quantity when order is cancelled
 * @param {Number} quantity - Quantity to increase
 */
productSchema.methods.increaseStock = function (quantity) {
  this.stock += quantity;
  return this.save();
};

/**
 * Apply discount to product
 * @param {Number} discountPercentage - Discount percentage
 */
productSchema.methods.applyDiscount = function (discountPercentage) {
  if (discountPercentage < 0 || discountPercentage > 100) {
    throw new Error('Discount must be between 0 and 100');
  }
  this.discount = discountPercentage;
  return this.save();
};

/**
 * STATIC METHODS
 */

/**
 * Get products by category
 * @param {String} category - Product category
 * @param {Object} options - Pagination and sorting options
 */
productSchema.statics.getByCategory = function (category, options = {}) {
  const { limit = 10, page = 1, sortBy = '-createdAt' } = options;
  const skip = (page - 1) * limit;

  return this.find({ category, isActive: true })
    .limit(limit)
    .skip(skip)
    .sort(sortBy);
};

/**
 * Search products by name or description
 * @param {String} searchTerm - Search term
 * @param {Object} options - Pagination and filtering options
 */
productSchema.statics.searchProducts = function (searchTerm, options = {}) {
  const { limit = 10, page = 1 } = options;
  const skip = (page - 1) * limit;

  return this.find(
    {
      $text: { $search: searchTerm },
      isActive: true
    },
    { score: { $meta: 'textScore' } }
  )
    .sort({ score: { $meta: 'textScore' } })
    .limit(limit)
    .skip(skip);
};

/**
 * Get products within price range
 * @param {Number} minPrice - Minimum price
 * @param {Number} maxPrice - Maximum price
 */
productSchema.statics.getPriceRange = function (minPrice, maxPrice) {
  return this.find({
    price: { $gte: minPrice, $lte: maxPrice },
    isActive: true
  });
};

/**
 * TEXT INDEX
 * Enable full-text search on name and description
 */
productSchema.index({ name: 'text', description: 'text' });

// Create and export the Product model
const Product = mongoose.model('Product', productSchema);

module.exports = Product;
