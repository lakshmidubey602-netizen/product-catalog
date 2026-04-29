// Import required modules
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

/**
 * JWT AUTHENTICATION MIDDLEWARE
 * 
 * Provides functions for:
 * - Generating JWT tokens
 * - Verifying JWT tokens
 * - Protecting routes with authentication
 * - Hashing passwords
 */

// =====================================
// GENERATE JWT TOKEN
// =====================================
/**
 * Generate a JWT token
 * @param {String} userId - User ID or product ID
 * @param {String} email - User email
 * @returns {String} - JWT token
 */
const generateToken = (userId, email) => {
  try {
    const token = jwt.sign(
      { userId, email },
      process.env.JWT_SECRET || 'your_jwt_secret_key_change_this_in_production',
      { expiresIn: process.env.JWT_EXPIRY || '7d' }
    );
    return token;
  } catch (error) {
    console.error('Error generating token:', error);
    throw new Error('Token generation failed');
  }
};

// =====================================
// VERIFY JWT TOKEN
// =====================================
/**
 * Verify JWT token validity
 * @param {String} token - JWT token
 * @returns {Object} - Decoded token data
 */
const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your_jwt_secret_key_change_this_in_production'
    );
    return decoded;
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token has expired');
    }
    if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid token');
    }
    throw error;
  }
};

// =====================================
// AUTHENTICATE MIDDLEWARE
// =====================================
/**
 * Middleware to verify JWT token from request headers
 * Protects routes - only authenticated users can access
 * 
 * Usage: app.use(authenticate) or router.use(authenticate)
 * 
 * Expected header format:
 * Authorization: Bearer <token>
 */
const authenticate = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    // Check if Authorization header exists
    if (!authHeader) {
      return res.status(401).json({
        status: 'error',
        message: 'Authorization header is missing',
        code: 'NO_AUTH_HEADER'
      });
    }

    // Extract token from "Bearer <token>" format
    const tokenParts = authHeader.split(' ');
    
    if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid authorization header format. Use: Bearer <token>',
        code: 'INVALID_AUTH_FORMAT'
      });
    }

    const token = tokenParts[1];

    // Verify token
    const decoded = verifyToken(token);

    // Attach user info to request object for use in controllers
    req.user = {
      userId: decoded.userId,
      email: decoded.email
    };

    // Continue to next middleware/route handler
    next();

  } catch (error) {
    console.error('Authentication error:', error.message);
    
    res.status(401).json({
      status: 'error',
      message: error.message || 'Authentication failed',
      code: 'AUTH_FAILED'
    });
  }
};

// =====================================
// OPTIONAL AUTHENTICATION MIDDLEWARE
// =====================================
/**
 * Optional authentication - doesn't fail if token is missing
 * Useful for endpoints that can be accessed both with and without auth
 * 
 * Usage: router.get('/endpoint', optionalAuth, controller)
 */
const optionalAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      // No token provided - continue without setting user
      return next();
    }

    const tokenParts = authHeader.split(' ');
    
    if (tokenParts.length === 2 && tokenParts[0] === 'Bearer') {
      const token = tokenParts[1];
      try {
        const decoded = verifyToken(token);
        req.user = {
          userId: decoded.userId,
          email: decoded.email
        };
      } catch (error) {
        // Invalid token - continue without user (don't fail)
        console.warn('Optional auth warning:', error.message);
      }
    }

    next();

  } catch (error) {
    console.error('Optional authentication error:', error.message);
    next(); // Continue even on error
  }
};

// =====================================
// HASH PASSWORD
// =====================================
/**
 * Hash a password using bcrypt
 * @param {String} password - Plain text password
 * @returns {Promise<String>} - Hashed password
 */
const hashPassword = async (password) => {
  try {
    // Generate salt with 10 rounds
    const salt = await bcrypt.genSalt(10);
    
    // Hash password with salt
    const hashedPassword = await bcrypt.hash(password, salt);
    
    return hashedPassword;
  } catch (error) {
    console.error('Error hashing password:', error);
    throw new Error('Password hashing failed');
  }
};

// =====================================
// COMPARE PASSWORD
// =====================================
/**
 * Compare plain text password with hashed password
 * @param {String} password - Plain text password
 * @param {String} hashedPassword - Hashed password from database
 * @returns {Promise<Boolean>} - True if passwords match
 */
const comparePassword = async (password, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (error) {
    console.error('Error comparing passwords:', error);
    throw new Error('Password comparison failed');
  }
};

// =====================================
// ROLE-BASED ACCESS CONTROL (RBAC)
// =====================================
/**
 * Middleware for role-based authorization
 * @param {String|Array} allowedRoles - Role(s) that are allowed
 * @returns {Function} - Middleware function
 * 
 * Usage: router.delete('/products/:id', authorize('admin'), controller)
 */
const authorize = (allowedRoles) => {
  return (req, res, next) => {
    try {
      // Check if user is authenticated
      if (!req.user) {
        return res.status(401).json({
          status: 'error',
          message: 'Authentication required for authorization',
          code: 'NOT_AUTHENTICATED'
        });
      }

      // Normalize allowedRoles to array
      const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

      // Check if user has required role (role would be stored in token)
      // For now, we'll assume role is in req.user.role
      if (!req.user.role || !roles.includes(req.user.role)) {
        return res.status(403).json({
          status: 'error',
          message: 'You do not have permission to access this resource',
          code: 'FORBIDDEN',
          requiredRoles: roles
        });
      }

      next();

    } catch (error) {
      console.error('Authorization error:', error.message);
      res.status(500).json({
        status: 'error',
        message: 'Authorization check failed',
        code: 'AUTH_ERROR'
      });
    }
  };
};

// =====================================
// RATE LIMITING HELPER
// =====================================
/**
 * Simple rate limiting store
 * In production, use Redis or similar
 */
const rateLimitStore = new Map();

/**
 * Rate limiting middleware
 * @param {Number} maxRequests - Max requests allowed
 * @param {Number} windowMs - Time window in milliseconds
 * @returns {Function} - Middleware function
 * 
 * Usage: router.post('/login', rateLimit(5, 15*60*1000), controller)
 */
const rateLimit = (maxRequests = 100, windowMs = 15 * 60 * 1000) => {
  return (req, res, next) => {
    try {
      const ip = req.ip;
      const now = Date.now();

      // Clean up old entries
      for (const [key, data] of rateLimitStore.entries()) {
        if (now - data.startTime > windowMs) {
          rateLimitStore.delete(key);
        }
      }

      // Get or create rate limit entry
      if (!rateLimitStore.has(ip)) {
        rateLimitStore.set(ip, { count: 1, startTime: now });
        return next();
      }

      const data = rateLimitStore.get(ip);

      // Check if within time window
      if (now - data.startTime < windowMs) {
        if (data.count >= maxRequests) {
          return res.status(429).json({
            status: 'error',
            message: 'Too many requests. Please try again later.',
            code: 'RATE_LIMIT_EXCEEDED',
            retryAfter: Math.ceil((data.startTime + windowMs - now) / 1000)
          });
        }
        data.count++;
      } else {
        // Reset window
        rateLimitStore.set(ip, { count: 1, startTime: now });
      }

      next();

    } catch (error) {
      console.error('Rate limit error:', error);
      next(); // Continue on error
    }
  };
};

// Export all middleware functions
module.exports = {
  generateToken,
  verifyToken,
  authenticate,
  optionalAuth,
  hashPassword,
  comparePassword,
  authorize,
  rateLimit
};
