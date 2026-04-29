# ⚡ Quick Start Guide - 2 Minutes

## 🎯 Start Here

### For Windows Users

**Option 1: Click and Run (Easiest)**
```
Double-click: startup.bat
```

This will automatically open both servers in separate windows.

**Option 2: Manual Setup**
```powershell
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

### For Mac/Linux Users

```bash
# Make script executable
chmod +x startup.sh

# Run script
./startup.sh
```

Or manually:
```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

---

## ✅ What to See

### Backend Terminal (Port 5000)
```
> product-catalog@1.0.0 dev
> nodemon server.js

[nodemon] 3.1.14 watching all files
[nodemon] starting `node server.js`
Server running on port 5000
MongoDB connected successfully
```

### Frontend Terminal (Port 3000)
```
VITE v5.0.0  ready in 234 ms

➜  Local:   http://localhost:3000/
```

---

## 🌐 Open in Browser

- **Frontend**: http://localhost:3000
- **API**: http://localhost:5000/api

---

## 📝 First Test

### Option A: Using Frontend UI
1. Open http://localhost:3000
2. Type in search box and hit Search
3. Try filters and sorting
4. Click on a product to see details

### Option B: Using cURL
```bash
# Get all products
curl http://localhost:5000/api/products

# Search
curl "http://localhost:5000/api/products/search?query=laptop"

# By category
curl "http://localhost:5000/api/products/category/Electronics"
```

### Option C: Using Postman
- Import `postman_collection.json`
- Start testing endpoints

---

## ⚙️ First Setup (One-time Only)

```bash
# Backend dependencies
npm install

# Frontend dependencies
cd frontend
npm install
```

---

## 🔑 Credentials

**MongoDB Connection:**
- User: `lakshmi`
- Database: `product-catalog`
- Cluster: `Cluster0`

---

## 🚫 If Something Goes Wrong

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000

# Mac/Linux
lsof -i :5000
```

### MongoDB Connection Failed
1. Check .env has MONGODB_URI
2. Verify MongoDB Atlas IP whitelist
3. Check internet connection

### Frontend Not Loading
1. Verify backend is running
2. Clear browser cache (Ctrl+F5)
3. Check browser console for errors

---

## 📚 Full Documentation

- **[GETTING_STARTED.md](GETTING_STARTED.md)** - Detailed setup guide
- **[README.md](README.md)** - Project overview
- **[POSTMAN_TESTING_GUIDE.md](POSTMAN_TESTING_GUIDE.md)** - API testing
- **[API_QUICK_REFERENCE.md](API_QUICK_REFERENCE.md)** - API endpoints

---

## 🎉 You're Ready!

Both servers are running. Start exploring the product catalog! 🛍️
