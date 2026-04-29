/**
 * ERROR HANDLING MIDDLEWARE
 * 
 * Centralized error handling for the entire application
 * Catches all errors and returns consistent error responses
 */

// =====================================
// CUSTOM ERROR CLASS
// =====================================
/**
 * Custom error class for application-specific errors
 */
class AppError extends Error {
  constructor(message, statusCode, code = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.timestamp = new Date().toISOString();

    // Capture stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

// =====================================
// ERROR HANDLING MIDDLEWARE
// =====================================
/**
 * Global error handler middleware
 * Must be placed AFTER all other middleware and routes
 * 
 * Usage: app.use(errorHandler)
 */
const errorHandler = (err, req, res, next) => {
  // Set default error values
  const status = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';
  const code = err.code || 'INTERNAL_ERROR';

  // Log error based on status
  if (status >= 500) {
    console.error('❌ [ERROR]', {
      status,
      message,
      code,
      timestamp: new Date().toISOString(),
      path: req.path,
      method: req.method,
      stack: err.stack
    });
  } else if (status >= 400) {
    console.warn('⚠️  [WARNING]', {
      status,
      message,
      code,
      path: req.path,
      method: req.method
    });
  }

  // Prepare error response
  const errorResponse = {
    status: 'error',
    message,
    code,
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method
  };

  // Include stack trace only in development
  if (process.env.NODE_ENV === 'development') {
    errorResponse.stack = err.stack;
  }

  // Handle specific error types
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      ...errorResponse,
      message: 'Validation Error',
      code: 'VALIDATION_ERROR',
      errors: err.errors || err.details
    });
  }

  if (err.name === 'MongoError' || err.name === 'MongoServerError') {
    // MongoDB duplicate key error
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      return res.status(409).json({
        ...errorResponse,
        message: `Duplicate value for field: ${field}`,
        code: 'DUPLICATE_ERROR',
        field
      });
    }

    // Other MongoDB errors
    return res.status(500).json({
      ...errorResponse,
      message: 'Database Error',
      code: 'DATABASE_ERROR'
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      ...errorResponse,
      message: `Invalid ${err.path}: ${err.value}`,
      code: 'CAST_ERROR'
    });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      ...errorResponse,
      message: 'Invalid token',
      code: 'INVALID_TOKEN'
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      ...errorResponse,
      message: 'Token expired',
      code: 'TOKEN_EXPIRED',
      expiredAt: err.expiredAt
    });
  }

  // Generic error response
  res.status(status).json(errorResponse);
};

// =====================================
// ASYNC ERROR WRAPPER
// =====================================
/**
 * Wrap async route handlers to catch errors
 * 
 * Usage:
 * router.get('/products', asyncHandler(async (req, res) => {
 *   const products = await Product.find();
 *   res.json(products);
 * }))
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// =====================================
// COMMON ERROR FUNCTIONS
// =====================================

/**
 * Not Found Error (404)
 */
const notFoundError = (req, res, next) => {
  const error = new AppError(
    `Route ${req.originalUrl} not found`,
    404,
    'NOT_FOUND'
  );
  next(error);
};

/**
 * Create a validation error
 */
const validationError = (message, errors = []) => {
  const error = new AppError(message, 400, 'VALIDATION_ERROR');
  error.errors = errors;
  return error;
};

/**
 * Create an authentication error
 */
const authenticationError = (message = 'Authentication failed') => {
  return new AppError(message, 401, 'AUTHENTICATION_ERROR');
};

/**
 * Create an authorization error
 */
const authorizationError = (message = 'Not authorized to access this resource') => {
  return new AppError(message, 403, 'AUTHORIZATION_ERROR');
};

/**
 * Create a conflict error (e.g., duplicate entry)
 */
const conflictError = (message = 'Resource already exists') => {
  return new AppError(message, 409, 'CONFLICT_ERROR');
};

/**
 * Create a database error
 */
const databaseError = (message = 'Database operation failed') => {
  return new AppError(message, 500, 'DATABASE_ERROR');
};

/**
 * Create a server error
 */
const serverError = (message = 'Internal server error') => {
  return new AppError(message, 500, 'INTERNAL_ERROR');
};

/**
 * Create a bad request error
 */
const badRequestError = (message = 'Bad request') => {
  return new AppError(message, 400, 'BAD_REQUEST');
};

// =====================================
// 404 HANDLER - MUST BE AFTER ALL ROUTES
// =====================================
/**
 * Handle routes that don't exist
 * Place this AFTER all route definitions
 * 
 * Usage: app.use(notFoundHandler)
 */
const notFoundHandler = (req, res, next) => {
  const error = new AppError(
    `Cannot ${req.method} ${req.originalUrl}`,
    404,
    'ROUTE_NOT_FOUND'
  );
  next(error);
};

// =====================================
// ERROR RESPONSE HELPERS
// =====================================

/**
 * Send error response with consistent format
 * Can be used in controllers
 */
const sendErrorResponse = (res, error, customStatus = null) => {
  const status = customStatus || error.statusCode || 500;
  
  res.status(status).json({
    status: 'error',
    message: error.message,
    code: error.code || 'ERROR',
    timestamp: new Date().toISOString()
  });
};

/**
 * Validate and throw error
 */
const validateAndThrow = (condition, message, statusCode = 400, code = 'VALIDATION_ERROR') => {
  if (!condition) {
    throw new AppError(message, statusCode, code);
  }
};

// Export error handling utilities
module.exports = {
  AppError,
  errorHandler,
  asyncHandler,
  notFoundError,
  notFoundHandler,
  validationError,
  authenticationError,
  authorizationError,
  conflictError,
  databaseError,
  serverError,
  badRequestError,
  sendErrorResponse,
  validateAndThrow
};
