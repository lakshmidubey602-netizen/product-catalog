# 🚀 API TESTING QUICK REFERENCE

## **Commonly Used Endpoints**

### **Create a Product**
```
POST http://localhost:5000/api/products
Body: {
  "name": "Product Name",
  "description": "Product Description (min 10 chars)",
  "price": 99.99,
  "category": "Electronics",
  "stock": 50
}
```

### **Get All Products**
```
GET http://localhost:5000/api/products?page=1&limit=10&sortBy=-createdAt
```

### **Search Products**
```
GET http://localhost:5000/api/products/search?query=headphones
```

### **Filter by Category**
```
GET http://localhost:5000/api/products/category/Electronics
```

### **Filter by Price**
```
GET http://localhost:5000/api/products/price?minPrice=100&maxPrice=500
```

### **Get Single Product**
```
GET http://localhost:5000/api/products/PRODUCT_ID
```

### **Update Product**
```
PUT http://localhost:5000/api/products/PRODUCT_ID
Body: {
  "price": 129.99,
  "stock": 100,
  "discount": 15
}
```

### **Delete Product**
```
DELETE http://localhost:5000/api/products/PRODUCT_ID
```

---

## **Sorting Options**

| Command | Result |
|---------|--------|
| `sortBy=price` | Low to High |
| `sortBy=-price` | High to Low |
| `sortBy=-rating` | Highest Rated |
| `sortBy=-createdAt` | Newest First |
| `sortBy=name` | A to Z |
| `sortBy=-stock` | Most Stock |

---

## **Valid Categories**

```
Electronics, Clothing, Books, Home & Garden, Sports, Toys, Food, Other
```

---

## **Test Data - Copy & Paste**

### **Product 1 - Headphones**
```json
{
  "name": "Wireless Bluetooth Headphones",
  "description": "High-quality wireless headphones with active noise cancellation and 30-hour battery life",
  "price": 199.99,
  "category": "Electronics",
  "stock": 50,
  "sku": "BT-HEAD-001",
  "discount": 10
}
```

### **Product 2 - Camera**
```json
{
  "name": "Professional DSLR Camera",
  "description": "Canon EOS 5D Mark IV with 30.4 megapixel full-frame CMOS sensor and 4K video recording",
  "price": 3299.99,
  "category": "Electronics",
  "stock": 15,
  "sku": "CANON-5D-IV",
  "discount": 5
}
```

### **Product 3 - Sneakers**
```json
{
  "name": "Nike Air Max 90 Sneakers",
  "description": "Classic Nike Air Max 90 sneakers with cushioned sole and premium materials",
  "price": 129.99,
  "category": "Clothing",
  "stock": 120,
  "sku": "NIKE-AIR-MAX-90",
  "discount": 15
}
```

### **Product 4 - Book**
```json
{
  "name": "The Art of Computer Programming",
  "description": "Comprehensive guide to computer algorithms and programming techniques by Donald Knuth",
  "price": 89.99,
  "category": "Books",
  "stock": 200,
  "sku": "BOOK-TAOCP",
  "discount": 0
}
```

### **Product 5 - Coffee Maker**
```json
{
  "name": "Smart Coffee Maker with WiFi",
  "description": "Programmable coffee maker with WiFi connectivity and mobile app control",
  "price": 149.99,
  "category": "Home & Garden",
  "stock": 80,
  "sku": "COFFEE-SMART-001",
  "discount": 20
}
```

---

## **HTTP Status Codes**

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | GET request successful |
| 201 | Created | Product created successfully |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing auth token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Product doesn't exist |
| 409 | Conflict | Duplicate SKU |
| 500 | Server Error | Database error |

---

## **Testing Workflow**

1. **Create Products**
   - POST to create 5-10 products with different categories
   - Note down PRODUCT_IDs

2. **Test Retrieval**
   - GET all products
   - GET single product by ID
   - Verify data matches what was created

3. **Test Filtering**
   - Filter by category
   - Filter by price range
   - Combine filters

4. **Test Search**
   - Search by product name
   - Search by keywords

5. **Test Sorting**
   - Sort by price (ascending/descending)
   - Sort by rating
   - Sort by newest

6. **Test Pagination**
   - Page 1, limit 5
   - Page 2, limit 5
   - Page 3, limit 5

7. **Test Update**
   - Update product price
   - Update product stock
   - Update rating

8. **Test Delete**
   - Delete a product
   - Verify it's marked inactive
   - It shouldn't appear in GET requests

9. **Test Error Cases**
   - Create with missing fields
   - Create with negative price
   - Search with invalid ID
   - Invalid category

10. **Test Statistics**
    - Get category statistics
    - Verify totals

---

## **Postman Pro Tips**

### **Tip 1: Pre-request Scripts**
Auto-generate timestamps or UUIDs:
```javascript
pm.environment.set("timestamp", new Date().toISOString());
```

### **Tip 2: Tests (Assertions)**
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response is success", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.status).to.eql("success");
});
```

### **Tip 3: Reuse Variables**
```
Environment variable: base_url = http://localhost:5000
Then use: {{base_url}}/api/products
```

### **Tip 4: Chain Requests**
After creating product, extract ID:
```javascript
var jsonData = pm.response.json();
pm.environment.set("product_id", jsonData.data.product._id);
```

---

## **Common Query Combinations**

### **Get Top 10 Most Expensive Products**
```
GET http://localhost:5000/api/products?sortBy=-price&limit=10
```

### **Get Cheapest Products in Electronics**
```
GET http://localhost:5000/api/products?category=Electronics&sortBy=price&limit=10
```

### **Get Best Rated Products**
```
GET http://localhost:5000/api/products?sortBy=-rating&limit=10
```

### **Get Recently Added Products**
```
GET http://localhost:5000/api/products?sortBy=-createdAt&limit=10
```

### **Get Mid-Range Electronics**
```
GET http://localhost:5000/api/products?category=Electronics&minPrice=500&maxPrice=3000&limit=20
```

### **Search and Filter**
```
GET http://localhost:5000/api/products?search=camera&category=Electronics&minPrice=1000
```

---

## **Batch Testing Script**

Run these requests sequentially:

1. **Health Check**
   ```
   GET /api/health
   ```

2. **Create Products** (run 5 times with different data)
   ```
   POST /api/products
   ```

3. **Get All**
   ```
   GET /api/products
   ```

4. **Search**
   ```
   GET /api/products/search?query=test
   ```

5. **Filter by Category**
   ```
   GET /api/products/category/Electronics
   ```

6. **Statistics**
   ```
   GET /api/products/stats/categories
   ```

7. **Update** (use product_id from step 2)
   ```
   PUT /api/products/{{product_id}}
   ```

8. **Get Single**
   ```
   GET /api/products/{{product_id}}
   ```

9. **Delete**
   ```
   DELETE /api/products/{{product_id}}
   ```

---

## **Expected Responses Summary**

### **Create Success**
- Status: 201
- Body contains created product with `_id`, timestamps

### **Get All Success**
- Status: 200
- Body contains pagination metadata
- Body contains products array

### **Search Success**
- Status: 200
- Products sorted by relevance score
- Includes pagination

### **Update Success**
- Status: 200
- Returns updated product

### **Delete Success**
- Status: 200
- Product marked as `isActive: false`

### **Error Response**
- Status: 400, 404, 409, or 500
- Body contains `status: "error"` and `message`
- May contain `errors` array for validation

---

## **Resume Points to Mention**

When discussing this project:

✅ "Built RESTful API with 10+ endpoints"
✅ "Implemented advanced search with full-text indexing"
✅ "Created pagination with metadata (total, pages, hasNext)"
✅ "Added multiple sorting options (price, rating, date)"
✅ "Used MongoDB aggregation pipeline for analytics"
✅ "Implemented comprehensive input validation"
✅ "Created global error handling middleware"
✅ "Soft delete pattern for data preservation"
✅ "Database indexing for query optimization"
✅ "Production-ready error responses"

---

**Last Updated: April 28, 2026**
**API Version: 1.0.0**
