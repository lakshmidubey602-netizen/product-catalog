# Product Catalog Management System

A complete **production-ready REST API** for managing a product catalog using **Node.js**, **Express.js**, and **MongoDB**. Includes advanced features like search, filtering, pagination, sorting, and aggregation.

## ✨ Features

### Core Features
- ✅ **CRUD Operations** - Create, Read, Update, Delete products
- ✅ **JWT Authentication** - Secure API endpoints with tokens
- ✅ **Full-Text Search** - Search by product name and description
- ✅ **Advanced Filtering** - Filter by category, price range, and more
- ✅ **Pagination** - Efficient data retrieval with page-based pagination
- ✅ **Sorting** - Multiple sort options (price, rating, date, etc.)
- ✅ **Input Validation** - Express-validator for comprehensive validation
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **Soft Delete** - Mark products inactive instead of permanent deletion
- ✅ **Rate Limiting** - Protect API from abuse

### Advanced Features
- 🚀 **MongoDB Aggregation** - Pipeline for statistics and analytics
- 🗂️ **Database Indexing** - Optimized queries for performance
- 🔐 **Password Hashing** - Bcrypt for secure password storage
- 📊 **Category Statistics** - Aggregated data by category
- 🏷️ **Product Tags** - Tag-based organization
- 💰 **Discount System** - Calculate discounted prices automatically
- 📦 **Stock Management** - Inventory tracking
- ⭐ **Rating System** - Product ratings and review counts

## 📁 Project Structure

```
product-catalog/
├── config/
│   └── database.js                 # MongoDB connection
├── controllers/
│   └── productController.js        # Business logic for products
├── middleware/
│   ├── auth.js                    # JWT authentication & authorization
│   └── errorHandler.js            # Global error handling
├── models/
│   └── productModel.js            # Mongoose schema with validation
├── routes/
│   └── productRoutes.js           # API route definitions
├── .env                           # Environment variables
├── .gitignore                     # Git ignore file
├── package.json                   # Project dependencies
├── server.js                      # Main server entry point
├── README.md                      # This file
├── POSTMAN_TESTING_GUIDE.md      # Detailed API testing guide
├── API_QUICK_REFERENCE.md        # Quick reference for endpoints
└── postman_collection.json       # Postman collection for import
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB (Local or Atlas) - [Download](https://www.mongodb.com/try/download/community)
- Postman (Optional but recommended) - [Download](https://www.postman.com/downloads/)

### Installation

1. **Clone/Navigate to project**
```bash
cd "Product catalog"
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create or update `.env` file:
```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/product-catalog

# JWT
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRY=7d

# Server
API_URL=http://localhost:5000
```

4. **Start the server**
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server will start on: `http://localhost:5000` ✅

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Health Check
```
GET /health
```

### Product Endpoints

#### Create Product
```
POST /products
Content-Type: application/json

{
  "name": "Product Name",
  "description": "Product description (min 10 chars)",
  "price": 99.99,
  "category": "Electronics",
  "stock": 50,
  "sku": "UNIQUE-SKU",
  "discount": 10,
  "image": "https://...",
  "tags": ["tag1", "tag2"]
}
```

#### Get All Products
```
GET /products?page=1&limit=10&sortBy=-createdAt&category=Electronics&minPrice=100&maxPrice=5000
```

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 10, max: 100) |
| sortBy | string | Sort field (prefix with `-` for descending) |
| category | string | Filter by category |
| minPrice | number | Minimum price filter |
| maxPrice | number | Maximum price filter |
| search | string | Full-text search |

#### Get Single Product
```
GET /products/:id
```

#### Update Product
```
PUT /products/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "price": 149.99,
  "stock": 100,
  "discount": 20
}
```

#### Delete Product
```
DELETE /products/:id
```

#### Search Products
```
GET /products/search?query=headphones&page=1&limit=10
```

#### Filter by Category
```
GET /products/category/Electronics?page=1&limit=10&sortBy=-price
```

**Valid Categories:**
- Electronics
- Clothing
- Books
- Home & Garden
- Sports
- Toys
- Food
- Other

#### Filter by Price Range
```
GET /products/price?minPrice=100&maxPrice=500&sortBy=price
```

#### Get Category Statistics
```
GET /products/stats/categories
```

## 🧪 Testing with Postman

### Import Collection
1. Open Postman
2. Click **Import**
3. Select `postman_collection.json` from project root
4. All endpoints will be available in the left sidebar

### Quick Test
1. Create a product (POST /products)
2. Get all products (GET /products)
3. Get single product (GET /products/:id)
4. Update product (PUT /products/:id)
5. Delete product (DELETE /products/:id)

### Detailed Testing Guide
See [POSTMAN_TESTING_GUIDE.md](POSTMAN_TESTING_GUIDE.md) for comprehensive testing instructions.

## 🔐 Authentication

### Enable JWT Authentication (Optional)

1. Uncomment in `routes/productRoutes.js`:
```javascript
const { authenticate } = require('../middleware/auth');
router.use(authenticate);  // Add this line
```

2. Generate token (example):
```javascript
const { generateToken } = require('./middleware/auth');
const token = generateToken('user123', 'user@example.com');
```

3. Add to Postman header:
```
Authorization: Bearer <token>
```

## 📝 Response Format

### Success Response
```json
{
  "status": "success",
  "message": "Operation completed",
  "data": {
    "products": []
  }
}
```

### Pagination Response
```json
{
  "status": "success",
  "message": "Products retrieved successfully",
  "pagination": {
    "total": 50,
    "totalPages": 5,
    "currentPage": 1,
    "limit": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  },
  "data": {
    "products": []
  }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error description",
  "code": "ERROR_CODE",
  "timestamp": "2026-04-28T10:30:45.123Z"
}
```

## 🏆 Key Achievements

1. **Complete CRUD System** - Full create, read, update, delete functionality
2. **Advanced Search** - Full-text search with MongoDB text indexes
3. **Smart Filtering** - Multiple filter options combined
4. **Efficient Pagination** - Page-based pagination with metadata
5. **Dynamic Sorting** - Sort by any field ascending/descending
6. **Data Validation** - Comprehensive input validation with express-validator
7. **Error Handling** - Consistent, informative error responses
8. **Database Design** - Well-structured schema with indexes
9. **Aggregation Pipeline** - MongoDB aggregation for statistics
10. **Production Ready** - Industry-standard code practices

## 💡 Code Quality

- ✅ Clean, readable code
- ✅ Comprehensive comments
- ✅ Error handling on every endpoint
- ✅ Input validation on all requests
- ✅ Consistent naming conventions
- ✅ Modular architecture
- ✅ DRY (Don't Repeat Yourself) principles
- ✅ Best practices for security
- ✅ Performance optimizations (indexes, pagination)
- ✅ Production-ready structure

## 🔧 Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 5000 | Server port |
| NODE_ENV | development | Environment mode |
| MONGODB_URI | localhost:27017 | MongoDB connection string |
| JWT_SECRET | secret | JWT signing key |
| JWT_EXPIRY | 7d | Token expiration time |
| API_URL | http://localhost:5000 | API base URL |

## 🧠 MongoDB Schema

### Product Schema
```javascript
{
  name: String (required, indexed),
  description: String (required),
  price: Number (required),
  category: String (required, enum, indexed),
  stock: Number (required),
  sku: String (unique, indexed),
  rating: Number (0-5),
  reviewCount: Number,
  tags: [String],
  image: String,
  isActive: Boolean (indexed),
  discount: Number (0-100),
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- Text index on name and description
- Compound index on category and price
- Index on isActive and stock
- Index on sku (unique)

## 📊 Examples

### Example 1: Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Headphones",
    "description": "High-quality wireless headphones with noise cancellation",
    "price": 199.99,
    "category": "Electronics",
    "stock": 50
  }'
```

### Example 2: Filter and Sort
```bash
# Get Electronics products under $500, sorted by price
curl "http://localhost:5000/api/products?category=Electronics&maxPrice=500&sortBy=price&limit=20"
```

### Example 3: Search
```bash
# Search for headphones
curl "http://localhost:5000/api/products/search?query=headphones"
```

### Example 4: Get Statistics
```bash
# Get category statistics
curl http://localhost:5000/api/products/stats/categories
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `.env` MONGODB_URI
- Verify IP whitelist if using Atlas

### Validation Error
- Check request body format
- Ensure all required fields are present
- Review field length/type requirements

### Port Already in Use
```bash
# Change PORT in .env or run on different port
PORT=3001 npm run dev
```

## 📚 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Guide](https://mongoosejs.com/)
- [REST API Best Practices](https://restfulapi.net/)
- [JWT Authentication](https://jwt.io/introduction)

## 🎓 Resume Ready

This project demonstrates:
- ✅ Full-stack Node.js development
- ✅ RESTful API design
- ✅ Database design and optimization
- ✅ Input validation and error handling
- ✅ Authentication and authorization
- ✅ Code organization and best practices
- ✅ API documentation
- ✅ Testing and debugging skills
- ✅ Performance optimization
- ✅ Production-ready code

**Add to your portfolio:**
- Link to GitHub repository
- Live API endpoint (if deployed)
- API documentation link
- Postman collection
- Performance metrics

## 🚀 Deployment

### Deploy to Heroku
```bash
heroku create your-app-name
git push heroku main
heroku config:set MONGODB_URI=your_connection_string
```

### Deploy to AWS/GCP
- Use EC2/Compute Engine instances
- Set environment variables
- Use RDS/MongoDB Atlas for database
- Set up CI/CD pipeline

## 📄 License

This project is open source and available under the ISC License.

## 👤 Author

Your Name - [Your GitHub](https://github.com)

## 🙏 Acknowledgments

- MongoDB documentation
- Express.js community
- Stack Overflow community

---

**Version:** 1.0.0  
**Last Updated:** April 28, 2026  
**Status:** Production Ready ✅

For detailed testing instructions, see [POSTMAN_TESTING_GUIDE.md](POSTMAN_TESTING_GUIDE.md)  
For quick API reference, see [API_QUICK_REFERENCE.md](API_QUICK_REFERENCE.md)
