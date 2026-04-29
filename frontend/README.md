# 🎨 Frontend Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Frontend will run on: `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
```

## 📋 Project Structure

```
frontend/
├── public/                    # Static files
├── src/
│   ├── components/           # Reusable React components
│   │   ├── ProductCard.jsx   # Product card component
│   │   └── SearchBar.jsx     # Search and filter component
│   ├── pages/               # Page components
│   │   ├── ProductListing.jsx # Product listing page
│   │   └── ProductDetail.jsx  # Product detail page
│   ├── services/            # API services
│   │   └── productService.js # API calls to backend
│   ├── styles/              # CSS files
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── ProductListing.css
│   │   ├── ProductCard.css
│   │   ├── SearchBar.css
│   │   └── ProductDetail.css
│   ├── App.jsx              # Main App component
│   ├── main.jsx             # Entry point
│   └── ...
├── index.html               # HTML template
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies
└── .env                    # Environment variables
```

## 🚀 Features

### Product Listing Page
- ✅ Display all products in grid layout
- ✅ Real-time search functionality
- ✅ Filter by category
- ✅ Sort by price, rating, date, name
- ✅ Pagination support
- ✅ Product discount badge
- ✅ Stock status indicator
- ✅ Responsive design

### Product Detail Page
- ✅ Detailed product information
- ✅ Product images
- ✅ Price calculation with discounts
- ✅ Stock status
- ✅ Quantity selector
- ✅ Add to cart functionality
- ✅ Product ratings and reviews
- ✅ Product tags

### Search & Filter
- ✅ Full-text search
- ✅ Category filter
- ✅ Price range filter
- ✅ Multiple sort options
- ✅ Combine multiple filters

### Responsive Design
- ✅ Mobile-friendly
- ✅ Tablet optimized
- ✅ Desktop layout
- ✅ Touch-friendly buttons

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| React | ^18.2.0 | UI library |
| ReactDOM | ^18.2.0 | React rendering |
| Axios | ^1.6.0 | HTTP client |
| React Router | ^6.17.0 | Routing (optional) |
| Vite | ^5.0.0 | Build tool |

## 🔧 Configuration

### Environment Variables (.env)

```
VITE_API_URL=http://localhost:5000/api
VITE_API_BASE_URL=http://localhost:5000
```

### API Proxy (vite.config.js)

The frontend is configured to proxy API requests to the backend:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true
  }
}
```

## 🎯 How It Works

### 1. ProductListing Component
- Fetches products from API using productService
- Displays products in grid layout
- Handles search, filtering, and pagination
- Calls API with applied filters

### 2. ProductDetail Component
- Fetches single product by ID
- Shows detailed information
- Allows quantity selection
- Has "Add to Cart" button

### 3. ProductService
- Centralized API communication
- Handles all product endpoints
- Error handling and axios configuration

### 4. Styling
- Modern, responsive CSS
- CSS Grid for layouts
- Flexbox for components
- Smooth transitions and animations

## 🔗 API Integration

### Service Methods Available

```javascript
productService.getAllProducts(filters)     // Get all products
productService.getProductById(id)          // Get single product
productService.searchProducts(query)       // Search products
productService.getByCategory(category)     // Filter by category
productService.getByPriceRange(min, max)   // Filter by price
productService.getCategoryStats()          // Get statistics
```

## 📱 Responsive Breakpoints

```css
@media (max-width: 1024px) { /* Tablet */ }
@media (max-width: 768px) { /* Medium devices */ }
@media (max-width: 480px) { /* Mobile */ }
```

## 🎨 Color Scheme

- Primary: #007bff (Blue)
- Secondary: #6c757d (Gray)
- Success: #28a745 (Green)
- Danger: #dc3545 (Red)
- Light Background: #f8f9fa

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop 'dist' folder to Netlify
```

### Deploy to GitHub Pages
Update vite.config.js:
```javascript
export default {
  base: '/repository-name/',
  // ... other config
}
```

## 🐛 Troubleshooting

### API Connection Error
- Ensure backend is running on port 5000
- Check VITE_API_BASE_URL in .env
- Check browser network tab

### CSS Not Loading
- Clear browser cache
- Check CSS file paths
- Verify CSS import in components

### Products Not Displaying
- Check browser console for errors
- Verify API is returning data
- Check network tab in DevTools

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Axios Documentation](https://axios-http.com)
- [CSS-Tricks Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

## 🎯 Next Steps

1. ✅ Test all features locally
2. ✅ Add more components (header, footer, navbar)
3. ✅ Implement shopping cart
4. ✅ Add user authentication
5. ✅ Add checkout page
6. ✅ Implement reviews and ratings
7. ✅ Add filters for price range
8. ✅ Deploy to production

---

**Frontend Ready!** 🎉
