# 🧪 POSTMAN API TESTING GUIDE
## Product Catalog Management System

---

## **Table of Contents**
1. [Postman Setup](#postman-setup)
2. [API Base URL](#api-base-url)
3. [Authentication Setup](#authentication-setup)
4. [API Endpoints](#api-endpoints)
5. [Testing Examples](#testing-examples)
6. [Response Examples](#response-examples)
7. [Error Handling](#error-handling)
8. [Best Practices](#best-practices)

---

## **Postman Setup**

### **Step 1: Download Postman**
- Visit: https://www.postman.com/downloads/
- Download for your OS (Windows/Mac/Linux)
- Install and launch Postman

### **Step 2: Import Collection**
1. Open Postman
2. Click **Import** (top-left)
3. Select **Upload Files** tab
4. Choose `postman_collection.json` from your project folder
5. Click **Import**

All API endpoints will be available in the left sidebar! ✅

### **Step 3: Set Environment Variables (Optional but Recommended)**
1. Click **Environments** (left sidebar)
2. Click **Create New Environment**
3. Name it: `Product Catalog Dev`
4. Add variables:
   ```
   base_url: http://localhost:5000
   token: (will be filled after login)
   product_id: (will be filled after creating a product)
   ```
5. Click **Save**
6. Select this environment from top-right dropdown

---

## **API Base URL**

```
http://localhost:5000
```

All endpoints are prefixed with `/api/products` unless stated otherwise.

---

## **Authentication Setup**

### **Current Setup (Without Authentication)**
For testing, endpoints are currently **open** (no authentication required).

### **To Enable JWT Authentication (Future)**
1. Uncomment authentication in `routes/productRoutes.js`:
   ```javascript
   const { authenticate } = require('../middleware/auth');
   router.use(authenticate); // Add this line
   ```

2. Generate a token (example):
   ```javascript
   const { generateToken } = require('./middleware/auth');
   const token = generateToken('user123', 'user@example.com');
   ```

3. Add to Postman request header:
   ```
   Authorization: Bearer <token>
   ```

---

## **API ENDPOINTS**

### **1. Health Check**
```
GET http://localhost:5000/api/health
```
**Response:**
```json
{
  "status": "success",
  "message": "Server is running successfully!",
  "timestamp": "2026-04-28T10:30:45.123Z",
  "environment": "development"
}
```

---

### **2. Create Product** ⭐
```
POST http://localhost:5000/api/products
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Wireless Bluetooth Headphones",
  "description": "High-quality wireless headphones with active noise cancellation and 30-hour battery life",
  "price": 199.99,
  "category": "Electronics",
  "stock": 50,
  "sku": "BT-HEAD-001",
  "image": "https://example.com/images/headphones.jpg",
  "discount": 10,
  "tags": ["wireless", "audio", "headphones"]
}
```

**Required Fields:** name, description, price, category, stock
**Optional Fields:** sku, image, discount, tags

**Success Response (201):**
```json
{
  "status": "success",
  "message": "Product created successfully",
  "data": {
    "product": {
      "_id": "660a1b2c3d4e5f6g7h8i9j0k",
      "name": "Wireless Bluetooth Headphones",
      "description": "High-quality wireless headphones...",
      "price": 199.99,
      "category": "Electronics",
      "stock": 50,
      "sku": "BT-HEAD-001",
      "discount": 10,
      "rating": 0,
      "reviewCount": 0,
      "isActive": true,
      "createdAt": "2026-04-28T10:30:45.123Z",
      "updatedAt": "2026-04-28T10:30:45.123Z"
    }
  }
}
```

---

### **3. Get All Products**
```
GET http://localhost:5000/api/products?page=1&limit=10&sortBy=-createdAt
```

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page (max 100) |
| sortBy | string | -createdAt | Sort field (prefix with `-` for descending) |
| category | string | - | Filter by category |
| minPrice | number | - | Minimum price filter |
| maxPrice | number | - | Maximum price filter |
| search | string | - | Full-text search |

**Response:**
```json
{
  "status": "success",
  "message": "Products retrieved successfully",
  "pagination": {
    "total": 25,
    "totalPages": 3,
    "currentPage": 1,
    "limit": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  },
  "data": {
    "products": [
      {
        "_id": "660a1b2c3d4e5f6g7h8i9j0k",
        "name": "Wireless Bluetooth Headphones",
        "price": 199.99,
        "category": "Electronics",
        "stock": 50,
        "rating": 0,
        "discount": 10,
        "discountedPrice": "179.99",
        "inStock": true,
        "createdAt": "2026-04-28T10:30:45.123Z"
      }
      // ... more products
    ]
  }
}
```

---

### **4. Get Single Product**
```
GET http://localhost:5000/api/products/:id
```

**URL Parameter:**
- `:id` - MongoDB ObjectId of the product

**Response (200):**
```json
{
  "status": "success",
  "message": "Product retrieved successfully",
  "data": {
    "product": {
      "_id": "660a1b2c3d4e5f6g7h8i9j0k",
      "name": "Wireless Bluetooth Headphones",
      "description": "High-quality wireless headphones...",
      "price": 199.99,
      "category": "Electronics",
      "stock": 50,
      "rating": 4.5,
      "reviewCount": 120,
      "discount": 10,
      "discountedPrice": "179.99",
      "inStock": true,
      "createdAt": "2026-04-28T10:30:45.123Z",
      "updatedAt": "2026-04-28T10:30:45.123Z"
    }
  }
}
```

---

### **5. Update Product**
```
PUT http://localhost:5000/api/products/:id
Content-Type: application/json
```

**Request Body (all fields optional):**
```json
{
  "name": "Updated Product Name",
  "price": 249.99,
  "stock": 75,
  "discount": 20,
  "rating": 4.5
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Product updated successfully",
  "data": {
    "product": {
      "_id": "660a1b2c3d4e5f6g7h8i9j0k",
      "name": "Updated Product Name",
      "price": 249.99,
      "stock": 75,
      "discount": 20,
      "rating": 4.5,
      "updatedAt": "2026-04-28T10:35:00.000Z"
    }
  }
}
```

---

### **6. Delete Product (Soft Delete)**
```
DELETE http://localhost:5000/api/products/:id
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Product deleted successfully",
  "data": {
    "product": {
      "_id": "660a1b2c3d4e5f6g7h8i9j0k",
      "name": "Wireless Bluetooth Headphones",
      "isActive": false,
      "updatedAt": "2026-04-28T10:40:00.000Z"
    }
  }
}
```

---

### **7. Search Products**
```
GET http://localhost:5000/api/products/search?query=headphones&page=1&limit=10
```

**Query Parameters:**
- `query` - Search term (required)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

---

### **8. Filter by Category**
```
GET http://localhost:5000/api/products/category/Electronics?page=1&limit=10&sortBy=-price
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

---

### **9. Filter by Price Range**
```
GET http://localhost:5000/api/products/price?minPrice=100&maxPrice=500&page=1&limit=10&sortBy=price
```

---

### **10. Get Category Statistics**
```
GET http://localhost:5000/api/products/stats/categories
```

**Response:**
```json
{
  "status": "success",
  "message": "Category statistics retrieved successfully",
  "data": {
    "stats": [
      {
        "_id": "Electronics",
        "totalProducts": 25,
        "avgPrice": 1250.50,
        "minPrice": 99.99,
        "maxPrice": 5999.99,
        "totalStock": 500,
        "avgRating": 4.2
      },
      {
        "_id": "Clothing",
        "totalProducts": 45,
        "avgPrice": 79.99,
        "minPrice": 19.99,
        "maxPrice": 299.99,
        "totalStock": 1200,
        "avgRating": 4.0
      }
    ]
  }
}
```

---

## **Testing Examples**

### **Example 1: Create Multiple Products**
1. Create Product 1 (Headphones) - See "Create Product 1" in collection
2. Create Product 2 (Camera) - See "Create Product 2" in collection
3. Create Product 3 (Sneakers) - See "Create Product 3" in collection

### **Example 2: Test Pagination**
```
GET http://localhost:5000/api/products?page=1&limit=5
GET http://localhost:5000/api/products?page=2&limit=5
GET http://localhost:5000/api/products?page=3&limit=5
```

### **Example 3: Test Sorting**
```
GET http://localhost:5000/api/products?sortBy=price        # Low to High
GET http://localhost:5000/api/products?sortBy=-price       # High to Low
GET http://localhost:5000/api/products?sortBy=-rating      # Highest Rated
GET http://localhost:5000/api/products?sortBy=-createdAt   # Newest First
```

### **Example 4: Test Advanced Filtering**
```
GET http://localhost:5000/api/products?category=Electronics&minPrice=100&maxPrice=5000&sortBy=-rating&limit=20
```

### **Example 5: Search with Filters**
```
GET http://localhost:5000/api/products?search=camera&category=Electronics&sortBy=-price
```

---

## **Response Examples**

### **Success Response (200, 201)**
```json
{
  "status": "success",
  "message": "Operation completed successfully",
  "data": {
    "products": []
  }
}
```

### **Pagination Response**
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
  "data": { "products": [] }
}
```

---

## **Error Handling**

### **400 - Validation Error**
```json
{
  "status": "error",
  "message": "Validation Error",
  "code": "VALIDATION_ERROR",
  "errors": [
    {
      "msg": "Product name must be at least 3 characters long",
      "param": "name"
    }
  ]
}
```

### **404 - Not Found**
```json
{
  "status": "error",
  "message": "Product not found",
  "code": "NOT_FOUND",
  "path": "/api/products/invalid_id"
}
```

### **409 - Conflict (Duplicate)**
```json
{
  "status": "error",
  "message": "Duplicate value for field: sku",
  "code": "DUPLICATE_ERROR",
  "field": "sku"
}
```

### **500 - Server Error**
```json
{
  "status": "error",
  "message": "Database Error",
  "code": "DATABASE_ERROR",
  "timestamp": "2026-04-28T10:30:45.123Z"
}
```

---

## **Best Practices**

### **1. Use Variables**
Set `{{base_url}}` in Postman environment:
```
GET {{base_url}}/api/products
```

### **2. Store Product IDs**
After creating a product, copy the `_id` and set:
```
Environment variable: product_id = 660a1b2c3d4e5f6g7h8i9j0k
Then use: {{product_id}} in URLs
```

### **3. Test Error Cases**
- ❌ Create product with missing fields
- ❌ Use invalid category
- ❌ Use negative price
- ❌ Use invalid product ID
- ❌ Try to access non-existent product

### **4. Validate Responses**
- Check `status` field is "success" or "error"
- Verify pagination metadata matches actual data
- Check timestamps are in ISO 8601 format

### **5. Performance Testing**
- Test with `limit=100` (max allowed)
- Test pagination with large page numbers
- Test search with common terms

### **6. Data Integrity**
- Create test data with various categories
- Test filters with boundary values (min/max price)
- Verify soft delete doesn't show products

---

## **Resume-Ready Tips**

### **Showcase These Features:**
1. **CRUD Operations** - Full create, read, update, delete
2. **Search & Filtering** - Full-text search with multiple filters
3. **Pagination** - Proper page-based pagination with metadata
4. **Sorting** - Multiple sort options (price, rating, date)
5. **Aggregation** - MongoDB aggregation pipeline for statistics
6. **Validation** - Comprehensive input validation
7. **Error Handling** - Consistent error responses
8. **Database Design** - Well-structured Mongoose schema with indexes

### **In Your Portfolio:**
```
Features:
✅ RESTful API with Express.js
✅ MongoDB with Mongoose ODM
✅ JWT Authentication & Authorization
✅ Input Validation (express-validator)
✅ Advanced Filtering & Search
✅ Pagination & Sorting
✅ MongoDB Aggregation Pipeline
✅ Error Handling Middleware
✅ Rate Limiting
✅ Soft Delete Implementation
✅ Database Indexing for Performance
✅ Production-ready Code Structure
```

---

## **Troubleshooting**

### **Server Not Running?**
```bash
npm run dev
```
Check terminal for errors.

### **MongoDB Connection Error?**
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify IP whitelist in MongoDB Atlas

### **CORS Error?**
Check `server.js` CORS configuration:
```javascript
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### **Validation Errors?**
Review request body against model schema in `models/productModel.js`

---

## **Next Steps**

1. ✅ Test all endpoints in Postman
2. ✅ Create sample data (10-15 products)
3. ✅ Test filtering combinations
4. ✅ Document API in README
5. ✅ Add frontend (React/Vue) to consume API
6. ✅ Deploy to production (Heroku/AWS)

---

**Happy Testing! 🚀**
