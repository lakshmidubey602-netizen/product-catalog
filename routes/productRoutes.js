// Import Express and validation tools
const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const productController = require('../controllers/productController');

// Create router instance
const router = express.Router();

/**
 * VALIDATION RULES
 * Reusable validation middleware for different routes
 */

// Create/Update Product validation rules
const validateProduct = [
  body('name')
    .trim()
    .notEmpty().withMessage('Product name is required')
    .isLength({ min: 3, max: 100 }).withMessage('Product name must be between 3 and 100 characters'),
  body('description')
    .trim()
    .notEmpty().withMessage('Product description is required')
    .isLength({ min: 10, max: 1000 }).withMessage('Description must be between 10 and 1000 characters'),
  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn(['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Food', 'Other'])
    .withMessage('Invalid category'),
  body('stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('sku')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 }).withMessage('SKU must be between 1 and 50 characters'),
  body('discount')
    .optional()
    .isInt({ min: 0, max: 100 }).withMessage('Discount must be between 0 and 100'),
  body('image')
    .optional()
    .isURL().withMessage('Image must be a valid URL'),
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array')
];

// Update Product validation (less strict)
const validateProductUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Product name must be between 3 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 1000 }).withMessage('Description must be between 10 and 1000 characters'),
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category')
    .optional()
    .isIn(['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Food', 'Other'])
    .withMessage('Invalid category'),
  body('stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('discount')
    .optional()
    .isInt({ min: 0, max: 100 }).withMessage('Discount must be between 0 and 100')
];

/**
 * ROUTES
 */

// =====================================
// CREATE PRODUCT
// =====================================
/**
 * POST /api/products
 * Create a new product
 * Body: { name, description, price, category, stock, sku, image, discount }
 */
router.post('/', validateProduct, productController.createProduct);

// =====================================
// GET ALL PRODUCTS
// =====================================
/**
 * GET /api/products
 * Get all products with pagination, sorting, filtering
 * Query params: page, limit, sortBy, category, minPrice, maxPrice, search
 */
router.get('/', productController.getAllProducts);

// =====================================
// SEARCH PRODUCTS
// =====================================
/**
 * GET /api/products/search
 * Search products by name or description
 * Query params: query, page, limit
 */
router.get('/search', productController.searchProducts);

// =====================================
// GET CATEGORY STATISTICS
// =====================================
/**
 * GET /api/products/stats/categories
 * Get statistics for all categories
 */
router.get('/stats/categories', productController.getCategoryStats);

// =====================================
// GET BY CATEGORY
// =====================================
/**
 * GET /api/products/category/:category
 * Get products by category
 * Params: category
 * Query: page, limit, sortBy
 */
router.get('/category/:category', productController.getByCategory);

// =====================================
// GET BY PRICE RANGE
// =====================================
/**
 * GET /api/products/price
 * Get products by price range
 * Query: minPrice, maxPrice, page, limit, sortBy
 */
router.get('/price', productController.getByPriceRange);

// =====================================
// GET SINGLE PRODUCT BY ID
// =====================================
/**
 * GET /api/products/:id
 * Get a single product by ID
 * Params: id (MongoDB ObjectId)
 */
router.get('/:id', productController.getProductById);

// =====================================
// UPDATE PRODUCT
// =====================================
/**
 * PUT /api/products/:id
 * Update product by ID
 * Params: id (MongoDB ObjectId)
 * Body: { name, description, price, category, stock, discount, image, rating, tags }
 */
router.put('/:id', validateProductUpdate, productController.updateProduct);

// =====================================
// DELETE PRODUCT
// =====================================
/**
 * DELETE /api/products/:id
 * Delete (soft delete) product by ID
 * Params: id (MongoDB ObjectId)
 */
router.delete('/:id', productController.deleteProduct);

// Export router
module.exports = router;
