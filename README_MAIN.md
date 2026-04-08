# 📚 Library Management System

A complete, production-ready full-stack web application for managing a digital library with book browsing, shopping cart, user authentication, and more.

![Status](https://img.shields.io/badge/Status-Production%20Ready-green)
![Backend](https://img.shields.io/badge/Backend-Express.js%20%2B%20Node-blue)
![Frontend](https://img.shields.io/badge/Frontend-Angular%2017%2B-red)
![Database](https://img.shields.io/badge/Database-MongoDB-green)

---

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login with JWT tokens
- Role-based access control (admin/user)
- Protected routes and endpoints
- Secure password hashing with bcrypt

### 📖 Book Management
- Browse all books with details
- Filter books by category
- View book reviews and ratings
- Search functionality

### 🏷️ Categories ⭐ NEW
- Organize books by categories
- Auto-generated category slugs
- Colorful category cards
- Easy filtering and browsing

### 🛒 Shopping Cart
- Add/remove books from cart
- Manage quantities
- Calculate totals with tax
- Persistent cart storage

### 👤 User Profiles
- View and edit profile information
- Manage preferences
- Track orders and history
- Membership information

### 📊 Dashboard
- User statistics overview
- Recent activity timeline
- Quick access to key metrics

### 💬 Reviews & Ratings
- Create book reviews
- Rate books
- View community reviews
- Comment on books

### 📋 Loan System
- Borrow books from library
- Track due dates
- Return books
- View borrowing history

### 🎨 Beautiful Design
- Library-themed color palette
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Professional UI/UX

---

## 🏗️ Tech Stack

| Layer | Technologies |
|-------|---------------|
| **Backend** | Node.js, Express.js, TypeScript |
| **Frontend** | Angular 17+, TypeScript, RxJS Signals |
| **Database** | MongoDB, Mongoose |
| **Authentication** | JWT, bcrypt |
| **Image Storage** | Cloudinary |
| **Validation** | Joi (backend), Angular Validators |
| **Styling** | CSS3, CSS Variables, Responsive Design |

---

## 📁 Project Structure

```
library/
├── src/                          (Backend)
│   ├── modules/
│   │   ├── auth/                (Authentication)
│   │   ├── book/                (Books)
│   │   ├── category/            (Categories) ⭐ NEW
│   │   ├── cart/                (Shopping Cart)
│   │   ├── review/              (Reviews)
│   │   ├── loan/                (Loans)
│   │   ├── purchase/            (Purchases)
│   │   └── user/                (Users)
│   ├── routers/
│   ├── db/
│   ├── middleware/
│   └── index.ts
│
├── frontend/                     (Frontend)
│   └── src/app/
│       ├── features/
│       │   ├── auth/            (Login, Signup)
│       │   ├── home/            (Home Page) ⭐ NEW
│       │   ├── dashboard/       (Dashboard) ⭐ NEW
│       │   └── profile/         (Profile) ⭐ NEW
│       ├── component/
│       │   ├── books-component/ (Books Grid)
│       │   ├── categories/      (Categories) ⭐ NEW
│       │   ├── cart/            (Cart) ⭐ UPDATED
│       │   └── navbar/          (Navigation)
│       └── core/
│           ├── guards/
│           ├── services/
│           └── interceptors/
│
├── Documentation
├── SETUP.md                    (Quick Start)
├── ARCHITECTURE.md             (Architecture & Patterns)
├── API_REFERENCE.md            (API Endpoints)
├── TROUBLESHOOTING.md          (Common Issues)
├── DEPLOYMENT.md               (Production Guide)
└── README.md                   (This file)
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+ 
- MongoDB running
- npm or yarn

### Installation

```bash
# 1. Clone repository
git clone https://github.com/yourusername/library.git
cd library

# 2. Backend setup
npm install
cp .env.example .env
# Edit .env with your configuration

# 3. Frontend setup
cd frontend
npm install
cd ..

# 4. Start backend
npm run dev

# 5. Start frontend (in new terminal)
npm run dev:frontend

# 6. Seed database (optional)
npm run seed
```

**Open**: `http://localhost:4200`

**Backend API**: `http://localhost:5000/v1`

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| [SETUP.md](./SETUP.md) | Installation & quick start |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Architecture, patterns, development workflow |
| [API_REFERENCE.md](./API_REFERENCE.md) | All API endpoints with examples |
| [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) | Common issues & solutions |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Production deployment guide |

---

## 🔌 API Endpoints

### Authentication
```
POST   /auth/register        Register new user
POST   /auth/login           Login user
```

### Books
```
GET    /Book                 Get all books
GET    /Book/:id             Get book by ID
POST   /Book                 Create book (admin)
PUT    /Book/:id             Update book (admin)
DELETE /Book/:id             Delete book (admin)
```

### Categories ⭐ NEW
```
GET    /Category             Get all categories
GET    /Category/:id         Get by ID
GET    /Category/slug/:slug  Get by slug
POST   /Category             Create (admin)
PUT    /Category/:id         Update (admin)
DELETE /Category/:id         Delete (admin)
```

### Cart
```
GET    /Cart                 Get user cart
POST   /Cart/add             Add to cart
PUT    /Cart/:id             Update quantity
DELETE /Cart/:id             Remove from cart
```

### Users
```
GET    /User/:id             Get profile
PUT    /User/:id             Update profile
GET    /User/:id/orders      Get orders
```

See [API_REFERENCE.md](./API_REFERENCE.md) for complete API documentation.

---

## 🎨 Design System

### Color Palette
```css
Primary:    #5d3a1a  (Dark Brown)
Secondary:  #d4af37  (Gold)
Accent:     #f5ede3  (Cream)
Error:      #C41E3A  (Red)
Success:    #2d5016  (Green)
```

### Responsive Design
- **Desktop**: 1200px+
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

---

## 🔐 Authentication Flow

```
Registration/Login
    ↓
Validate Credentials
    ↓
Generate JWT Token
    ↓
Store in localStorage
    ↓
Include in API Requests
    ↓
Backend Validates Token
    ↓
Grant/Deny Access
```

---

## 📊 Database Schema

### Users
```json
{
  "_id": ObjectId,
  "name": string,
  "email": string,
  "password": string (hashed),
  "role": "user|admin",
  "address": string,
  "createdAt": Date
}
```

### Books
```json
{
  "_id": ObjectId,
  "title": string,
  "author": string,
  "price": number,
  "stock": number,
  "category": ObjectId,
  "description": string,
  "coverImage": string,
  "rating": number,
  "createdAt": Date
}
```

### Categories ⭐ NEW
```json
{
  "_id": ObjectId,
  "name": string,
  "description": string,
  "icon": string,
  "color": string,
  "slug": string (auto-generated),
  "createdAt": Date
}
```

---

## 🚦 Development Checklist

Before committing code:

- [ ] Run `npm run build` (backend)
- [ ] Run `ng build` (frontend)
- [ ] No console.log() in production code
- [ ] All error handling implemented
- [ ] TypeScript types properly defined
- [ ] CSS responsive design tested
- [ ] API endpoints tested
- [ ] Security checks passed

---

## 🧪 Testing

### Backend Testing
```bash
# Test API endpoints
curl http://localhost:5000/v1/Book

# Test authentication
curl -X POST http://localhost:5000/v1/Auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test"}'
```

### Frontend Testing
- Open http://localhost:4200
- Test login/signup flow
- Test navigation
- Test responsive design (use Chrome DevTools)
- Test cart functionality

See [API_REFERENCE.md](./API_REFERENCE.md) for comprehensive testing examples.

---

## 🐛 Troubleshooting

**Issue**: MongoDB connection error
```bash
# Make sure MongoDB is running:
brew services start mongodb-community  # Mac
sudo systemctl start mongod            # Linux
```

**Issue**: Port already in use
```bash
# Kill process on port 5000:
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

**Issue**: Module not found
```bash
# Reinstall dependencies:
rm -rf node_modules package-lock.json
npm install
```

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for more solutions.

---

## 📦 Deployment

### Production Checklist
```bash
# 1. Build backend
npm run build

# 2. Build frontend
cd frontend && ng build --configuration production

# 3. Set environment variables
export NODE_ENV=production
export JWT_SECRET=your_secret_key

# 4. Start server
npm start

# 5. Monitor logs
pm2 logs library-api
```

### Deploy To
- **Heroku**: Simple, free tier available
- **DigitalOcean**: Affordable, reliable
- **AWS**: Scalable, enterprise-grade
- **Vercel** (Frontend): Fast, optimized

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

---

## 🔗 Useful Commands

### Backend
```bash
npm install              # Install dependencies
npm run dev             # Start dev server
npm run build           # Build TypeScript
npm start               # Start production build
npm run seed            # Seed database
```

### Frontend
```bash
cd frontend
npm install              # Install dependencies
ng serve                # Start dev server
ng build                # Build for production
ng lint                 # Check linting
ng test                 # Run tests
```

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/new-feature`
2. Make your changes
3. Test thoroughly
4. Commit: `git commit -m "feat: add new feature"`
5. Push: `git push origin feature/new-feature`
6. Create Pull Request

---

## 📝 Code Standards

### TypeScript
- Use strict type checking
- Define interfaces for all data models
- Avoid any types
- Use consistent naming conventions

### Error Handling
- Always handle promise rejections
- Use try-catch in async functions
- Log errors appropriately

### Comments
- Comment complex logic
- Keep comments updated with code
- Use meaningful commit messages

---

## 🎯 Future Enhancements

- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Advanced search & filters
- [ ] Wishlist feature
- [ ] Social sharing
- [ ] Recommendation engine
- [ ] Admin dashboard
- [ ] Analytics

---

## 📞 Support

For issues or questions:

1. Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. Review [ARCHITECTURE.md](./ARCHITECTURE.md)
3. Check [API_REFERENCE.md](./API_REFERENCE.md)
4. Open an issue on GitHub

---

## 📄 License

ISC License - Feel free to use this project

---

## 🙏 Acknowledgments

- Express.js for backend framework
- Angular for frontend framework
- MongoDB for database
- Community for contributions

---

## 📊 Project Status

✅ **Production Ready**

All core features implemented and tested. Ready for deployment and production use!

---

**Last Updated**: January 2024
**Version**: 1.0.0
**Maintainer**: Your Name

---

## 🎉 Get Started Now!

```bash
# Clone
git clone your-repo-url

# Setup
npm install && cd frontend && npm install && cd ..

# Run
npm run dev  # Terminal 1 (backend)
npm run dev:frontend  # Terminal 2 (frontend)

# Open
http://localhost:4200
```

**Happy Coding! 🚀**
