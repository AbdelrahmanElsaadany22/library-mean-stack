# 📚 Library Management System

A production-ready full-stack web application for managing a digital library with book browsing, shopping cart, user authentication, and administrative features.

![Status Badge](https://img.shields.io/badge/Status-Production%20Ready-brightgreen?style=for-the-badge)
![Backend Badge](https://img.shields.io/badge/Backend-Express.js%20%2B%20Node-blue?style=for-the-badge)
![Frontend Badge](https://img.shields.io/badge/Frontend-Angular%2017%2B-red?style=for-the-badge)
![Database Badge](https://img.shields.io/badge/Database-MongoDB-green?style=for-the-badge)

---

## 🎯 Quick Links

| Document | Purpose |
|----------|---------|
| [📖 **SETUP.md**](./SETUP.md) | ⚡ Get started in 5 minutes |
| [🏗️ **ARCHITECTURE.md**](./ARCHITECTURE.md) | 🛠️ System design & development guide |
| [🔌 **API_REFERENCE.md**](./API_REFERENCE.md) | 📡 Complete API endpoint documentation |
| [🐛 **TROUBLESHOOTING.md**](./TROUBLESHOOTING.md) | 🔧 Common issues & solutions |
| [🚀 **DEPLOYMENT.md**](./DEPLOYMENT.md) | 🌐 Production deployment guide |

---

## ✨ Key Features

### 🔐 Authentication & Authorization
- Secure JWT-based authentication
- Role-based access control (admin/user)
- Protected routes and endpoints
- Secure password hashing

### 📖 Book Management
- Browse and search books
- Filter by category
- View ratings and reviews
- Admin book creation/editing

### 🏷️ Categories ⭐ NEW
- Organize books by categories
- Auto-generated slugs
- Colorful category cards
- Easy filtering

### 🛒 Shopping Cart
- Add/remove books
- Manage quantities
- Calculate totals with tax
- Persistent storage

### 👤 User Features
- User profiles
- Order history
- Preferences management
- Membership tracking

### 📊 Dashboard
- Statistics overview
- Activity timeline
- Key metrics
- Quick access

### 💬 Community Features
- Book reviews & ratings
- User recommendations
- Loan management
- Purchase history

---

## 🚀 Quick Start (5 Minutes)

### Prerequisites
```bash
Node.js v16+  │  MongoDB  │  npm/yarn
```

### Installation

```bash
# 1. Clone & enter directory
git clone <your-repo>
cd library

# 2. Install backend dependencies
npm install

# 3. Install frontend dependencies
cd frontend && npm install && cd ..

# 4. Create .env file
cp .env.example .env

# 5. Start backend (Terminal 1)
npm run dev

# 6. Start frontend (Terminal 2)
npm run dev:frontend
```

**Open**: `http://localhost:4200`

✅ **Done!** Your app is ready!

---

## 📊 Tech Stack

```
┌─────────────────────────────────────┐
│         FRONTEND (4200)             │
│   Angular 17+ | TypeScript | RxJS  │
└──────────────┬──────────────────────┘
               │
           HTTPS/REST
               │
┌──────────────▼──────────────────────┐
│         BACKEND (5000)              │
│   Express.js | Node | TypeScript    │
└──────────────┬──────────────────────┘
               │
           Mongoose/Drivers
               │
┌──────────────▼──────────────────────┐
│         DATABASE                    │
│      MongoDB (Local/Atlas)          │
└─────────────────────────────────────┘
```

---

## 📁 Project Structure

```
library/
├── src/                          ← Backend
│   ├── modules/
│   │   ├── auth/                (Authentication)
│   │   ├── book/                (Books)
│   │   ├── category/            (Categories) ⭐ NEW
│   │   ├── cart/                (Cart)
│   │   ├── review/              (Reviews)
│   │   ├── loan/                (Loans)
│   │   └── user/                (Users)
│   ├── routers/v1.routes.ts    (API routes)
│   └── index.ts                 (Entry point)
│
├── frontend/                     ← Frontend
│   └── src/app/
│       ├── features/
│       │   ├── auth/            (Login/Signup)
│       │   ├── home/            (Home Page) ⭐ NEW
│       │   ├── dashboard/       (Dashboard) ⭐ NEW
│       │   └── profile/         (Profile) ⭐ NEW
│       ├── component/
│       │   ├── books-component/
│       │   ├── categories/      (Categories) ⭐ NEW
│       │   ├── cart/            (Cart) ⭐ UPDATED
│       │   └── navbar/          (Navigation)
│       └── core/
│           ├── guards/
│           ├── services/
│           └── interceptors/
│
└── 📚 Documentation
    ├── SETUP.md                 ⚡ Quick start
    ├── ARCHITECTURE.md          🏗️  Architecture
    ├── API_REFERENCE.md         🔌 API docs
    ├── TROUBLESHOOTING.md       🐛 Issues
    └── DEPLOYMENT.md            🚀 Production

```

---

## 🔌 API Overview

### Base URL
```
http://localhost:5000/v1
```

### Main Endpoints

```
🔐 Auth
  POST   /Auth/register
  POST   /Auth/login

📚 Books
  GET    /Book
  POST   /Book              (Admin)

🏷️ Categories ⭐ NEW
  GET    /Category
  POST   /Category          (Admin)
  GET    /Category/slug/:slug

🛒 Cart
  GET    /Cart
  POST   /Cart/add
  PUT    /Cart/:id
  DELETE /Cart/:id

👤 Users
  GET    /User/:id
  PUT    /User/:id
  GET    /User/:id/orders
```

**See [API_REFERENCE.md](./API_REFERENCE.md) for complete documentation**

---

## 🎨 Design System

### Color Palette (Library Theme)
```css
Primary:    #5d3a1a  (Dark Brown)
Secondary:  #d4af37  (Gold)
Accent:     #f5ede3  (Cream)
Error:      #C41E3A  (Red)
Success:    #2d5016  (Green)
```

### Responsive Design
```
Mobile    (<768px)   │  Tablet (768-1024px)  │  Desktop (1200px+)
```

---

## 🧪 Testing the API

### Simple Test

```bash
# Get all books
curl http://localhost:5000/v1/Book

# Get all categories
curl http://localhost:5000/v1/Category

# Login
curl -X POST http://localhost:5000/v1/Auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass"}'
```

**Full API testing guide**: See [API_REFERENCE.md](./API_REFERENCE.md)

---

## 📖 Full Documentation

### For Getting Started
👉 **[SETUP.md](./SETUP.md)** - Installation, configuration, test endpoints

### For Development
👉 **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Code patterns, workflows, standards

### For API Usage
👉 **[API_REFERENCE.md](./API_REFERENCE.md)** - All endpoints with curl examples

### For Troubleshooting
👉 **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Common issues & solutions

### For Production
👉 **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deploy to Heroku, AWS, etc.

---

## 🚀 Commands

### Backend
```bash
npm install              # Install dependencies
npm run dev             # Dev server with auto-reload
npm run build           # Build TypeScript
npm start               # Production build
npm run seed            # Populate database
```

### Frontend
```bash
cd frontend
npm install              # Install dependencies
ng serve                # Dev server (port 4200)
ng build                # Production build
ng lint                 # Check code style
```

---

## 📋 Features Completed

| Feature | Status | Notes |
|---------|--------|-------|
| User Authentication | ✅ | JWT-based with roles |
| Book Management | ✅ | CRUD for books |
| Categories | ✅ | New - with auto-slugs |
| Shopping Cart | ✅ | Full cart management |
| Reviews | ✅ | Rate and comment |
| Loans | ✅ | Borrow/return books |
| User Profiles | ✅ | Account management |
| Dashboard | ✅ | Stats and activity |
| Responsive Design | ✅ | Mobile, tablet, desktop |
| Payment Integration | ⏳ | Future enhancement |

---

## 🔐 Security Features

- ✅ JWT Authentication
- ✅ Password hashing (bcrypt)
- ✅ Role-based access control
- ✅ Protected routes
- ✅ Input validation (Joi)
- ✅ CORS configuration
- ✅ Error handling
- ✅ Environment variables

---

## 📈 Performance

- Responsive frontend components
- Database indexes on frequently accessed fields
- Error handling with retry logic
- Lazy loading of components
- Production-optimized builds
- Caching ready

---

## 🐛 Troubleshooting

### Backend won't start?
```bash
# Check MongoDB
mongo mongodb://localhost:27017/library

# Kill port 5000
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Reinstall dependencies
rm -rf node_modules && npm install
```

### Frontend not loading?
```bash
# Clear cache & rebuild
ng cache clean
ng serve --poll=2000
```

**Full troubleshooting guide**: See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

---

## 📚 Next Steps

1. **Read**: [SETUP.md](./SETUP.md) for installation
2. **Understand**: [ARCHITECTURE.md](./ARCHITECTURE.md) for structure
3. **Test**: [API_REFERENCE.md](./API_REFERENCE.md) for endpoints
4. **Deploy**: [DEPLOYMENT.md](./DEPLOYMENT.md) for production

---

## 🎯 Development Workflow

```
1. Create feature branch
   git checkout -b feature/new-feature

2. Make changes
   Add files, write code

3. Test thoroughly
   npm run build
   ng build
   Manual testing

4. Commit & Push
   git commit -m "feat: new feature"
   git push origin feature/new-feature

5. Create PR
   Get review, merge to main
```

---

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing`
3. Test your changes
4. Commit: `git commit -m "feat: add amazing feature"`
5. Push: `git push origin feature/amazing`
6. Create Pull Request

---

## 📄 License

ISC License - Open source and free to use

---

## 🙏 Acknowledgments

- Express.js & Node.js community
- Angular team
- MongoDB
- All contributors

---

## 📞 Support & Help

**Documentation**: All answers in our [4 main guides](./SETUP.md)

**Common Issues**: Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

**API Questions**: See [API_REFERENCE.md](./API_REFERENCE.md)

**Architecture Questions**: Review [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 📊 Project Status

```
Status:    ✅ PRODUCTION READY
Backend:   ✅ Complete & Tested
Frontend:  ✅ Complete & Responsive
Database:  ✅ Optimized & Secured
Docs:      ✅ Comprehensive
Deployment: ✅ Ready
```

**All core features implemented and production-ready!**

---

## 🎉 Get Started Now!

```bash
# 30 seconds to running code:

git clone <repo>
cd library
npm install
cd frontend && npm install && cd ..

# Terminal 1:
npm run dev

# Terminal 2:
npm run dev:frontend

# Open http://localhost:4200
```

**Questions?** Check [SETUP.md](./SETUP.md) →

**Happy Coding! 🚀**

---

**Version**: 1.0.0 | **Last Updated**: January 2024 | **Maintained**: Actively

    PORT=number 
    
    ## Prisma URI
    DB_STRING=connection-string   
    
    ## JWT access token
    SECRET=secret string
    SALT=number
## Project Structure
 ```
  library/src/
  ├─ auth/
  │  ├─ auth.controller.ts
  │  ├─ auth.middleware.ts
  │  ├─ auth.routes.ts
  │  └─ auth.validate.ts
  ├─ db/
  │  └─ connection.ts
  ├─ middlwares/
  │  └─ validate.ts
  ├─ modules/
  │  ├─ book/
  │  │  ├─ controller/
  │  │  │  └─ book.controller.ts
  │  │  ├─ model/
  │  │  │  └─ book.model.ts
  │  │  ├─ routers/
  │  │  │  └─ book.routes.ts
  │  │  └─ validations/
  │  │     └─ book.validations.ts
  │  ├─ loan/
  │  │  ├─ controller/
  │  │  │  └─ loan.controller.ts
  │  │  ├─ model/
  │  │  │  └─ loan.model.ts
  │  │  ├─ routers/
  │  │  │  └─ loan.routes.ts
  │  │  └─ validations/
  │  │     └─ loan.validations.ts
  │  ├─ review/
  │  │  ├─ controller/
  │  │  │  └─ review.controller.ts
  │  │  ├─ model/
  │  │  │  └─ review.model.ts
  │  │  ├─ routers/
  │  │  │  └─ review.routes.ts
  │  │  └─ validations/
  │  │     └─ review.validations.ts
  │  └─ user/
  │     ├─ controller/
  │     │  └─ user.controller.ts
  │     ├─ model/
  │     │  └─ user.model.ts
  │     ├─ routers/
  │     │  └─ user.routes.ts
  │     └─ validations/
  │        └─ user.validate.ts
  ├─ purchase/
  │  ├─ controller/
  │  │  └─ purchase.controller.ts
  │  ├─ model/
  │  │  └─ purchase.model.ts
  │  ├─ routers/
  │  │  └─ purcahse.routes.ts
  │  └─ validations/
  │     └─ purchase.validate.ts
  ├─ routers/
  │  └─ v1.routes.ts
  ├─ types/
  │  └─ express.d.ts
  ├─ utils/
  │  ├─ error.handler.js
  │  └─ error.handler.ts
  ├─ bootstrab.ts
  └─ index.ts
.env.example
README.md
tsconfig.json

```