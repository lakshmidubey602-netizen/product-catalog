// Import Product model
const Product = require('../models/productModel');
const { validationResult } = require('express-validator');

/**
 * PRODUCT CONTROLLER
 * Handles all business logic for product operations
 * Includes CRUD operations, search, filter, and pagination
 */

// =====================================
// CREATE PRODUCT
// =====================================
/**
 * Create a new product
 * POST /api/products
 */
exports.createProduct = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Extract data from request body
    const { name, description, price, category, stock, sku, image, discount } = req.body;

    // Check if product with same SKU already exists
    if (sku) {
      const existingProduct = await Product.findOne({ sku });
      if (existingProduct) {
        return res.status(409).json({
          status: 'error',
          message: 'Product with this SKU already exists'
        });
      }
    }

    // Create new product
    const product = new Product({
      name,
      description,
      price,
      category,
      stock,
      sku,
      image,
      discount: discount || 0
    });

    // Save product to database
    await product.save();

    // Return success response
    res.status(201).json({
      status: 'success',
      message: 'Product created successfully',
      data: {
        product
      }
    });

  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error creating product',
      error: error.message
    });
  }
};

// =====================================
// GET ALL PRODUCTS (with pagination, sorting, filtering)
// =====================================
/**
 * Get all products with pagination, sorting, and filtering
 * GET /api/products?page=1&limit=10&sortBy=-price&category=Electronics&minPrice=100&maxPrice=5000
 */
exports.getAllProducts = async (req, res) => {
  try {
    // Extract query parameters
    const { page = 1, limit = 10, sortBy = '-createdAt', category, minPrice, maxPrice, search } = req.query;

    // Validate pagination parameters
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10)); // Max 100 items per page
    const skip = (pageNum - 1) * limitNum;

    // Build filter object
    let filter = { isActive: true };

    // Filter by category
    if (category) {
      filter.category = category;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    // Search by name or description
    if (search) {
      filter.$text = { $search: search };
    }

    // Build sort object
    let sortObj = {};
    if (sortBy) {
      sortBy.split(',').forEach(field => {
        const fieldName = field.trim().startsWith('-') 
          ? field.trim().substring(1) 
          : field.trim();
        const direction = field.trim().startsWith('-') ? -1 : 1;
        sortObj[fieldName] = direction;
      });
    }

    // Execute query with pagination and sorting
    const products = await Product.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);

    // Get total count for pagination metadata
    const total = await Product.countDocuments(filter);
    const totalPages = Math.ceil(total / limitNum);

    // Return success response with pagination metadata
    res.status(200).json({
      status: 'success',
      message: 'Products retrieved successfully',
      pagination: {
        total,
        totalPages,
        currentPage: pageNum,
        limit: limitNum,
        hasNextPage: pageNum < totalPages,
        hasPrevPage: pageNum > 1
      },
      data: {
        products
      }
    });

  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching products',
      error: error.message
    });
  }
};

// =====================================
// GET SINGLE PRODUCT
// =====================================
/**
 * Get product by ID
 * GET /api/products/:id
 */
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product ID format'
      });
    }

    // Find product by ID
    const product = await Product.findById(id);

    // Check if product exists
    if (!product || !product.isActive) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Return success response
    res.status(200).json({
      status: 'success',
      message: 'Product retrieved successfully',
      data: {
        product
      }
    });

  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching product',
      error: error.message
    });
  }
};

// =====================================
// UPDATE PRODUCT
// =====================================
/**
 * Update product by ID
 * PUT /api/products/:id
 */
exports.updateProduct = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product ID format'
      });
    }

    // Extract updateable fields from request body
    const updateData = {};
    const allowedFields = ['name', 'description', 'price', 'category', 'stock', 'image', 'discount', 'rating', 'tags'];
    
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // Update product with new data
    const product = await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    // Check if product exists
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Return success response
    res.status(200).json({
      status: 'success',
      message: 'Product updated successfully',
      data: {
        product
      }
    });

  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating product',
      error: error.message
    });
  }
};

// =====================================
// DELETE PRODUCT (Soft Delete)
// =====================================
/**
 * Soft delete product by ID (mark as inactive)
 * DELETE /api/products/:id
 */
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product ID format'
      });
    }

    // Soft delete: Mark product as inactive instead of deleting
    const product = await Product.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    // Check if product exists
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Return success response
    res.status(200).json({
      status: 'success',
      message: 'Product deleted successfully',
      data: {
        product
      }
    });

  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error deleting product',
      error: error.message
    });
  }
};

// =====================================
// SEARCH PRODUCTS
// =====================================
/**
 * Search products by name or description
 * GET /api/products/search?query=laptop&limit=10&page=1
 */
exports.searchProducts = async (req, res) => {
  try {
    const { query = '', page = 1, limit = 10 } = req.query;

    // Validate search query
    if (!query.trim()) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a search query'
      });
    }

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    // Perform text search
    const products = await Product.find(
      { $text: { $search: query }, isActive: true },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(limitNum);

    const total = await Product.countDocuments({
      $text: { $search: query },
      isActive: true
    });

    const totalPages = Math.ceil(total / limitNum);

    // Return success response
    res.status(200).json({
      status: 'success',
      message: 'Search results retrieved successfully',
      pagination: {
        total,
        totalPages,
        currentPage: pageNum,
        limit: limitNum
      },
      data: {
        products
      }
    });

  } catch (error) {
    console.error('Error searching products:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error searching products',
      error: error.message
    });
  }
};

// =====================================
// FILTER BY CATEGORY
// =====================================
/**
 * Get products by category
 * GET /api/products/category/:category?page=1&limit=10&sortBy=price
 */
exports.getByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 10, sortBy = '-createdAt' } = req.query;

    // Validate category
    const validCategories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Food', 'Other'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        status: 'error',
        message: `Invalid category. Valid categories: ${validCategories.join(', ')}`
      });
    }

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    // Build sort object
    let sortObj = {};
    if (sortBy) {
      const fieldName = sortBy.startsWith('-') ? sortBy.substring(1) : sortBy;
      const direction = sortBy.startsWith('-') ? -1 : 1;
      sortObj[fieldName] = direction;
    }

    // Find products by category
    const products = await Product.find({ category, isActive: true })
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);

    const total = await Product.countDocuments({ category, isActive: true });
    const totalPages = Math.ceil(total / limitNum);

    // Return success response
    res.status(200).json({
      status: 'success',
      message: `Products in ${category} category retrieved successfully`,
      pagination: {
        total,
        totalPages,
        currentPage: pageNum,
        limit: limitNum
      },
      data: {
        products
      }
    });

  } catch (error) {
    console.error('Error fetching products by category:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching products by category',
      error: error.message
    });
  }
};

// =====================================
// FILTER BY PRICE RANGE
// =====================================
/**
 * Get products within price range
 * GET /api/products/price?minPrice=100&maxPrice=5000&page=1&limit=10&sortBy=price
 */
exports.getByPriceRange = async (req, res) => {
  try {
    const { minPrice = 0, maxPrice = 999999, page = 1, limit = 10, sortBy = 'price' } = req.query;

    // Validate price inputs
    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);

    if (isNaN(min) || isNaN(max)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid price values'
      });
    }

    if (min > max) {
      return res.status(400).json({
        status: 'error',
        message: 'minPrice cannot be greater than maxPrice'
      });
    }

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    // Build sort object
    let sortObj = {};
    if (sortBy) {
      const fieldName = sortBy.startsWith('-') ? sortBy.substring(1) : sortBy;
      const direction = sortBy.startsWith('-') ? -1 : 1;
      sortObj[fieldName] = direction;
    }

    // Find products within price range
    const products = await Product.find({
      price: { $gte: min, $lte: max },
      isActive: true
    })
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);

    const total = await Product.countDocuments({
      price: { $gte: min, $lte: max },
      isActive: true
    });

    const totalPages = Math.ceil(total / limitNum);

    // Return success response
    res.status(200).json({
      status: 'success',
      message: `Products in price range $${min}-$${max} retrieved successfully`,
      pagination: {
        total,
        totalPages,
        currentPage: pageNum,
        limit: limitNum
      },
      data: {
        products
      }
    });

  } catch (error) {
    console.error('Error fetching products by price range:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching products by price range',
      error: error.message
    });
  }
};

// =====================================
// GET CATEGORY STATISTICS
// =====================================
/**
 * Get statistics for all categories
 * GET /api/products/stats/categories
 */
exports.getCategoryStats = async (req, res) => {
  try {
    // Use MongoDB aggregation pipeline for statistics
    const stats = await Product.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$category',
          totalProducts: { $sum: 1 },
          avgPrice: { $avg: '$price' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' },
          totalStock: { $sum: '$stock' },
          avgRating: { $avg: '$rating' }
        }
      },
      { $sort: { totalProducts: -1 } }
    ]);

    // Return success response
    res.status(200).json({
      status: 'success',
      message: 'Category statistics retrieved successfully',
      data: {
        stats
      }
    });

  } catch (error) {
    console.error('Error fetching category statistics:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching category statistics',
      error: error.message
    });
  }
};
