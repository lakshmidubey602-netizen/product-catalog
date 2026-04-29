# 🚀 Full-Stack Setup & Running Guide

## Project Overview

This is a complete **Product Catalog Management System** built with:
- **Backend**: Node.js + Express + MongoDB
- **Frontend**: React + Vite + Axios
- **Database**: MongoDB Atlas (Cloud)

---

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ Node.js v16+ installed
- ✅ npm v8+ installed
- ✅ MongoDB Atlas account with connection string
- ✅ VS Code or any code editor

---

## 🎯 Initial Setup (One-time)

### 1. Backend Setup

```bash
# Navigate to project root
cd "c:\Users\dell\OneDrive\Desktop\Product catalog"

# Create .env file in root directory
# Add these variables:
MONGODB_URI=mongodb+srv://lakshmi:lakshmi9855@cluster0.wvonzvv.mongodb.net/product-catalog?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development

# Install dependencies
npm install

# Verify installation
npm list
```

### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Verify installation
npm list
```

---

## ▶️ Running the Application

### Option 1: Run Both in Separate Terminals (Recommended for Development)

#### Terminal 1 - Backend Server
```bash
cd "c:\Users\dell\OneDrive\Desktop\Product catalog"
npm run dev
```
Expected output:
```
Server running on port 5000
MongoDB connected successfully
```

#### Terminal 2 - Frontend Development Server
```bash
cd "c:\Users\dell\OneDrive\Desktop\Product catalog\frontend"
npm run dev
```
Expected output:
```
VITE v5.0.0  ready in XXX ms

➜  Local:   http://localhost:3000/
```

### Option 2: Run Backend Only with npm

```bash
# Terminal 1: Start Backend
cd "c:\Users\dell\OneDrive\Desktop\Product catalog"
npm run dev

# Wait for "Server running on port 5000" message
```

Then open browser and navigate to: `http://localhost:3000` (after frontend is built)

---

## 📱 Accessing the Application

### Frontend
- **URL**: http://localhost:3000
- **Features**:
  - Browse products
  - Search functionality
  - Filter by category
  - Sort by price/rating
  - View product details
  - Add to cart

### Backend API
- **Base URL**: http://localhost:5000/api
- **Endpoints**:
  - GET /api/products - List all products
  - GET /api/products/:id - Get single product
  - POST /api/products - Create product
  - PUT /api/products/:id - Update product
  - DELETE /api/products/:id - Delete product
  - GET /api/products/search - Search products
  - GET /api/products/category/:category - Filter by category

---

## 🧪 Testing the API

### Using Postman

1. **Import Collection**:
   - Open Postman
   - Click "Import"
   - Select `postman_collection.json`
   - Collections will be imported

2. **Set Variables**:
   - Set `{{PRODUCT_ID}}` after creating a product
   - Or use sample IDs

3. **Test Endpoints**:
   - Create Product: POST /products
   - Get All: GET /products
   - Get One: GET /products/{id}
   - Update: PUT /products/{id}
   - Delete: DELETE /products/{id}
   - Search: GET /products/search
   - Filter: GET /products/category/Electronics

### Using cURL

```bash
# Get all products
curl http://localhost:5000/api/products

# Search products
curl "http://localhost:5000/api/products/search?query=laptop"

# Get by category
curl "http://localhost:5000/api/products/category/Electronics"

# Get product by ID
curl http://localhost:5000/api/products/{PRODUCT_ID}
```

### Using Frontend UI

1. Open http://localhost:3000 in browser
2. Search for products in search bar
3. Filter by category
4. Sort by price/rating/name
5. Click "View Details" on any product
6. See full product information

---

## 🔄 Development Workflow

### Making Backend Changes

1. **Edit backend files** (server.js, controllers, models, etc.)
2. **Save file** - nodemon auto-restarts server
3. **Check terminal** for "Server running" message
4. **Test in Postman** or frontend

### Making Frontend Changes

1. **Edit React components** in `frontend/src/`
2. **Save file** - Vite hot-reloads automatically
3. **Check browser** for changes (refresh if needed)
4. **No server restart needed**

---

## 📊 API Examples

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "High-end laptop",
    "price": 999.99,
    "category": "Electronics",
    "stock": 10,
    "sku": "LAP001",
    "rating": 4.5,
    "discount": 10
  }'
```

### Get All Products with Filters
```bash
# Get first 10 products
curl "http://localhost:5000/api/products?page=1&limit=10"

# Sort by price (low to high)
curl "http://localhost:5000/api/products?sortBy=price"

# Sort by price (high to low)
curl "http://localhost:5000/api/products?sortBy=-price"

# Filter by category
curl "http://localhost:5000/api/products?category=Electronics"

# Combine filters
curl "http://localhost:5000/api/products?category=Electronics&sortBy=price&page=1"
```

### Search Products
```bash
curl "http://localhost:5000/api/products/search?query=laptop&page=1&limit=10"
```

---

## 🔧 Troubleshooting

### Backend Issues

#### Port 5000 Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env to 5001
```

#### MongoDB Connection Error
1. Check .env file has MONGODB_URI
2. Verify MongoDB Atlas whitelist includes your IP
3. Check internet connection
4. Verify credentials in connection string

#### nodemon Not Auto-restarting
```bash
# Manually restart
npm run dev
```

### Frontend Issues

#### Port 3000 Already in Use
```bash
# Change port in vite.config.js
# server: { port: 3001 }

# Or kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

#### API Not Connecting
1. Verify backend is running (`http://localhost:5000/api/health`)
2. Check VITE_API_BASE_URL in .env
3. Check browser network tab for error details
4. Check CORS settings in backend

#### Styles Not Loading
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm run dev
```

---

## 📦 Project Structure

```
Product catalog/
├── server.js                          # Main Express app
├── package.json                       # Backend dependencies
├── .env                              # Environment variables
├── config/
│   └── database.js                   # MongoDB connection
├── controllers/
│   └── productController.js          # Business logic
├── models/
│   └── productModel.js               # Mongoose schema
├── routes/
│   └── productRoutes.js              # API routes
├── middleware/
│   ├── auth.js                       # JWT, password hashing
│   └── errorHandler.js               # Error handling
├── frontend/                         # React app
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductCard.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── pages/
│   │   │   ├── ProductListing.jsx
│   │   │   └── ProductDetail.jsx
│   │   ├── services/
│   │   │   └── productService.js
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── App.css
│   │   │   ├── ProductListing.css
│   │   │   ├── ProductCard.css
│   │   │   ├── SearchBar.css
│   │   │   └── ProductDetail.css
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── ...
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── .env
│   └── README.md
├── README.md                         # Main documentation
├── POSTMAN_TESTING_GUIDE.md         # Testing guide
├── API_QUICK_REFERENCE.md           # API reference
└── postman_collection.json          # Postman collection
```

---

## ✅ Verification Checklist

Before deploying, verify:

- [ ] Backend runs: `npm run dev` shows "Server running on port 5000"
- [ ] Frontend runs: `npm run dev` (in frontend folder) shows local URL
- [ ] Can access frontend: http://localhost:3000 loads without errors
- [ ] Can search products: Search bar works and returns results
- [ ] Can filter products: Category dropdown filters correctly
- [ ] Can view details: Clicking product shows detail page
- [ ] Can sort products: Sort dropdown changes product order
- [ ] Pagination works: "Next" button shows more products
- [ ] API responds: `curl http://localhost:5000/api/products` returns data
- [ ] No console errors: Check browser console for JavaScript errors

---

## 🚀 Production Deployment

### Backend Deployment (Heroku/Railway)

```bash
# Create production build
npm run build

# Push to hosting platform
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)

```bash
# Build frontend
cd frontend
npm run build

# Deploy dist folder
# Vercel: vercel --prod
# Netlify: Drag dist folder
```

---

## 📞 Support & Debugging

### Check Backend Health
```bash
curl http://localhost:5000/api/health
# Should return: { "status": "ok" }
```

### View Backend Logs
```bash
# Check terminal where "npm run dev" is running
# Should show all API calls and database operations
```

### Check Frontend Errors
```bash
# Open browser DevTools: F12
# Go to Console tab
# Check for any JavaScript errors
```

### Test Connection Between Frontend and Backend
```javascript
// In browser console:
fetch('http://localhost:5000/api/products')
  .then(r => r.json())
  .then(data => console.log(data))
```

---

## 🎯 Next Steps

1. **Local Development**: Run both servers and test features
2. **Add Features**: Implement shopping cart, checkout, user auth
3. **Database**: Add sample products via Postman
4. **Testing**: Use Postman to test all API endpoints
5. **Styling**: Customize CSS to match your brand
6. **Deployment**: Deploy to production hosting

---

## 📚 Documentation Files

- **[README.md](README.md)** - Project overview and features
- **[POSTMAN_TESTING_GUIDE.md](POSTMAN_TESTING_GUIDE.md)** - Complete API testing guide
- **[API_QUICK_REFERENCE.md](API_QUICK_REFERENCE.md)** - Quick API reference with examples
- **[frontend/README.md](frontend/README.md)** - Frontend-specific documentation

---

**Happy Coding!** 🎉

For more help, refer to individual documentation files or check the comments in source code.
