// Import required modules
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Define PORT from .env or use default 5000
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// =====================================
// MIDDLEWARE CONFIGURATION
// =====================================

// 1. CORS Middleware - Allow cross-origin requests
app.use(cors({
  origin: process.env.API_URL || 'http://localhost:3000',
  credentials: true
}));

// 2. Body Parser Middleware - Parse JSON requests
app.use(express.json());

// 3. URL-encoded data parser
app.use(express.urlencoded({ extended: true }));

// =====================================
// ROUTES
// =====================================

// Import product routes (will be created in Step 7)
const productRoutes = require('./routes/productRoutes');

// Test route - Check if server is running
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running successfully!',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV
  });
});

// Welcome route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Product Catalog Management System API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      products: '/api/products',
      docs: '/api/docs'
    }
  });
});

// Product routes (uncomment after Step 7)
app.use('/api/products', productRoutes);

// =====================================
// ERROR HANDLING MIDDLEWARE
// =====================================

// 404 - Not Found route (must be AFTER all other routes)
app.use(notFoundHandler);

// Global error handler middleware (must be LAST)
app.use(errorHandler);

// =====================================
// START SERVER
// =====================================

app.listen(PORT, () => {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`🚀 Server started successfully!`);
  console.log(`📍 Environment: ${NODE_ENV}`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/api/health`);
  console.log(`${'='.repeat(50)}\n`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

module.exports = app;
