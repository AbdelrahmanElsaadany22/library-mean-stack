# 🚀 Quick Start Guide

## Installation & Setup

### **Prerequisites**
- Node.js v16+ 
- MongoDB running locally or connection string
- npm or yarn

---

## **Backend Setup**

### 1. Navigate to project root
```bash
cd library
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create `.env` file in root:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/library
JWT_SECRET=your_secret_key_here
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
NODE_ENV=development
```

### 4. Start backend server
```bash
npm start
```

✅ Backend runs on: **http://localhost:5000**

---

## **Frontend Setup**

### 1. Navigate to frontend directory
```bash
cd library/frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start frontend server
```bash
ng serve
```

✅ Frontend runs on: **http://localhost:4200**

---

## **Quick Test**

### Test Backend
```bash
# Get all books
curl http://localhost:5000/v1/Book

# Get all categories
curl http://localhost:5000/v1/Category
```

### Test Frontend
```bash
# Open in browser
http://localhost:4200
```

---

## **Default Routes**

| URL | Page | Type |
|-----|------|------|
| `http://localhost:4200` | Home | Public |
| `http://localhost:4200/login` | Login | Public |
| `http://localhost:4200/signup` | Signup | Public |
| `http://localhost:4200/categories` | Categories | Public |
| `http://localhost:4200/books` | Books | Protected |
| `http://localhost:4200/cart` | Cart | Protected |
| `http://localhost:4200/dashboard` | Dashboard | Protected |
| `http://localhost:4200/profile` | Profile | Protected |

---

## **API Base URL**

All API calls use: **`http://localhost:5000/v1`**

### Example Requests

**Get all books:**
```bash
GET /v1/Book
```

**Get all categories:**
```bash
GET /v1/Category
```

**Create category (admin only):**
```bash
POST /v1/Category
Content-Type: application/json

{
  "name": "Fiction",
  "description": "Fiction books",
  "icon": "📚",
  "color": "#5d3a1a"
}
```

**Add to cart:**
```bash
POST /v1/Cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "bookId": "book_id",
  "quantity": 2
}
```

---

## **Project Structure**

```
library/
├── src/                          (Backend)
│   ├── modules/
│   │   ├── book/
│   │   ├── cart/
│   │   ├── category/            ⭐ NEW
│   │   ├── review/
│   │   ├── loan/
│   │   └── user/
│   ├── auth/
│   ├── routers/
│   └── index.ts                 (Entry point)
│
├── frontend/                     (Frontend)
│   └── src/app/
│       ├── features/
│       │   ├── auth/
│       │   ├── home/            ⭐ NEW
│       │   ├── dashboard/       ⭐ NEW
│       │   └── profile/         ⭐ NEW
│       ├── component/
│       │   ├── books-component/
│       │   ├── categories/      ⭐ NEW
│       │   ├── cart/            ⭐ UPDATED
│       │   └── navbar/
│       └── app.routes.ts        ⭐ UPDATED
│
├── package.json
├── PROJECT_COMPLETION.md        ⭐ NEW
└── SETUP.md                     ⭐ NEW
```

---

## **Key Features**

### ✅ **Completed**
- User authentication & authorization
- Book browsing & filtering
- **Categories management**
- Shopping cart system
- Order management
- User profiles
- Book reviews & ratings
- Responsive design
- Professional UI/UX

### 🔄 **Ready for Enhancement**
- Payment gateway
- Email notifications
- Advanced analytics
- Recommendations engine
- Social features

---

## **Common Commands**

### Backend
```bash
npm start              # Start server
npm run dev           # Dev mode with auto-reload
npm test              # Run tests (if configured)
```

### Frontend
```bash
ng serve              # Dev server
ng build              # Production build
ng test               # Run tests
ng lint               # Check linting
```

---

## **Troubleshooting**

### Backend won't start
```bash
# Check if port is in use
lsof -i :5000

# Check MongoDB connection
mongo mongodb://localhost:27017/library
```

### Frontend errors
```bash
# Clear Angular cache
ng cache clean

# Rebuild
ng serve --poll=2000
```

### Module not found errors
```bash
# Reinstall node_modules
rm -rf node_modules
npm install
```

---

## **Environment Variables**

### Backend (.env)
```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/library

# Security
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# Cloud Storage (Cloudinary)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## **Testing the API**

### Using cURL

**Get all categories:**
```bash
curl -X GET http://localhost:5000/v1/Category \
  -H "Content-Type: application/json"
```

**Create a category (need admin token):**
```bash
curl -X POST http://localhost:5000/v1/Category \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mystery",
    "description": "Mystery novels",
    "icon": "🔍",
    "color": "#DDA0DD"
  }'
```

### Using Postman
1. Import API endpoints from documentation
2. Set Authorization header with JWT token
3. Use provided request templates

---

## **Production Deployment**

### Frontend
```bash
ng build --configuration production
# Deploy dist/library/frontend to hosting
```

### Backend
```bash
npm run build
# Deploy to hosting platform (Heroku, AWS, DigitalOcean, etc.)
```

---

## **Support Resources**

- 📖 [Angular Docs](https://angular.io)
- 📖 [Express Docs](https://expressjs.com)
- 📖 [MongoDB Docs](https://docs.mongodb.com)
- 📖 [Project Docs](./PROJECT_COMPLETION.md)

---

**Status**: ✅ Ready for Development & Deployment

Need help? Check the PROJECT_COMPLETION.md for detailed documentation!
