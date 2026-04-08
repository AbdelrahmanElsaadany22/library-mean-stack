# Troubleshooting Guide

## 🔧 Common Issues & Solutions

### 1. Backend Won't Start

#### Error: `EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change port in .env
PORT=5001
```

---

#### Error: `MongoDB connection error`

**Solution:**
```bash
# Check if MongoDB is running
# On Mac:
brew services list | grep mongodb

# On Linux:
systemctl status mongod

# Start MongoDB:
# On Mac:
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod

# Verify connection string in .env
MONGODB_URI=mongodb://localhost:27017/library

# Test connection:
mongo mongodb://localhost:27017/library
```

---

#### Error: `Cannot find module 'express'`

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force
```

---

#### Error: `TypeScript compilation error`

**Solution:**
```bash
# Check tsconfig.json
cat tsconfig.json

# Rebuild TypeScript
npm run build

# Run in dev mode with auto-reload
npm run dev
```

---

### 2. Frontend Won't Start

#### Error: `ng: command not found`

**Solution:**
```bash
# Install Angular CLI globally
npm install -g @angular/cli

# Or use npx
npx ng serve

# Or run from node_modules
cd frontend
npx ng serve
```

---

#### Error: `Port 4200 already in use`

**Solution:**
```bash
# Kill process using port 4200
lsof -i :4200
kill -9 <PID>

# Or use different port
ng serve --port 4300
```

---

#### Error: `Cannot find module '@angular/...'`

**Solution:**
```bash
cd frontend

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Verify Angular version (should be 17+)
ng version
```

---

#### Error: `CORS error - blocked by CORS policy`

**Solution - Backend:**
```typescript
// In src/index.ts or main Express setup:
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true,
  optionsSuccessStatus: 200
}));
```

---

### 3. Authentication Issues

#### Issue: `401 Unauthorized` on protected routes

**Solution:**
```bash
# Check if token is in localStorage
# Open Chrome DevTools Console:
localStorage.getItem('token')

# If empty, user needs to login again
# Clear and restart:
localStorage.clear()
```

#### Issue: `Token expired` error

**Solution - Frontend:**
```typescript
// In auth interceptor, refresh token or redirect to login
if (error.status === 401) {
  localStorage.removeItem('token');
  // Navigate to login
  this.router.navigate(['/login']);
}
```

#### Issue: `Invalid JWT token`

**Solution:**
```bash
# Check JWT_SECRET in .env matches between requests
# Verify token format: "Bearer <token>"
# Test token at jwt.io

# In .env:
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```

---

### 4. Database Issues

#### Issue: `Cannot connect to MongoDB`

**Solution:**
```bash
# Verify MongoDB is running
ps aux | grep mongod

# Check connection string
# Development:
MONGODB_URI=mongodb://localhost:27017/library

# Production (MongoDB Atlas):
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/library

# Test connection with Compass (GUI):
# Download: https://www.mongodb.com/products/compass
```

#### Issue: `Database size too large`

**Solution:**
```bash
# Clear database
mongo mongodb://localhost:27017/library
> db.dropDatabase()

# Or remove specific collection
> db.books.deleteMany({})

# Re-seed database
npm run seed
```

#### Issue: `Duplicate key error`

**Solution:**
```bash
# Remove duplicate entries
mongo mongodb://localhost:27017/library
> db.categories.deleteMany({ name: "Fiction" })

# Or increase the seed check logic
```

---

### 5. API Endpoint Issues

#### Issue: `404 Not Found` on API call

**Solution:**
```bash
# Verify endpoint exists
# Check backend routes in /src/routers/v1.routes.ts

# Test with curl:
curl http://localhost:5000/v1/Book

# Verify spelling (case-sensitive):
# Correct: /v1/Category
# Wrong: /v1/category
```

#### Issue: `500 Internal Server Error`

**Solution:**
```bash
# Check backend console for error messages
# Look for stack trace in terminal where backend is running

# Verify request body format (case-sensitive)
# Check Content-Type header: application/json

# Add logging to controller:
console.log('Request body:', req.body);
console.log('Request params:', req.params);
```

#### Issue: `400 Bad Request`

**Solution:**
```bash
# Usually validation error
# Check error message in response body:
{
  "error": {
    "details": [
      {
        "message": "name is required"
      }
    ]
  }
}

# Verify request data matches Joi schema
# Check Content-Type header: application/json
# Verify JSON syntax in request body
```

---

### 6. Frontend Component Issues

#### Issue: `Component not loading / blank page`

**Solution:**
```bash
# Check browser console for errors
# Open Chrome DevTools → Console tab

# Verify component is imported in route
# Check app.routes.ts has correct component reference

# Verify component selector matches HTML template
# Check component.ts for any console errors

# Test in incognito window (clears cache)
```

#### Issue: `No data displaying in component`

**Solution:**
```typescript
// Add debug logging:
export class BooksComponent {
  books = signal([]);
  
  constructor(private bookService: BookService) {
    this.bookService.getBooks().subscribe({
      next: (data) => {
        console.log('Books received:', data); // Debug
        this.books.set(data);
      },
      error: (err) => console.error('Error:', err),
    });
  }
}

// Check:
// 1. Service URL is correct
// 2. Backend API is running
// 3. Data is returned from backend
// 4. Template displays data: {{ books() }}
```

#### Issue: `Styles not applied`

**Solution:**
```bash
# Clear Angular cache
ng cache clean

# Rebuild
ng serve --poll=2000

# Check:
# 1. CSS file referenced in component
# 2. CSS class names match template
# 3. CSS specificity (use !important as last resort)
# 4. Browser cache (Ctrl+Shift+Delete)
```

---

### 7. TypeScript Errors

#### Error: `Parameter implicitly has an 'any' type`

**Solution:**
```typescript
// Add type annotation:
const sum = items.reduce((total: number, item: IItem) => {
  return total + item.price;
}, 0);

// Or use 'as' type assertion:
(array as IItem[]).reduce((sum, item) => sum + item.price, 0);
```

#### Error: `Cannot find name 'ICategory'`

**Solution:**
```typescript
// Import the interface:
import { ICategory } from '../path/to/interface';

// Or define it:
interface ICategory {
  _id?: string;
  name: string;
  description: string;
}
```

#### Error: `Object is possibly 'null' or 'undefined'`

**Solution:**
```typescript
// Add null check:
if (user && user.name) {
  console.log(user.name);
}

// Or use optional chaining:
console.log(user?.name);

// Or type assertion:
const userName = (user as IUser).name;
```

---

### 8. Network/HTTP Issues

#### Issue: `Network request times out`

**Solution:**
```typescript
// Add timeout to HTTP request:
import { timeout } from 'rxjs/operators';

this.http.get(url).pipe(
  timeout(5000) // 5 seconds
).subscribe(...);
```

#### Issue: `CORS error in browser`

**Solution - Backend:**
```typescript
// In main Express file:
import cors from 'cors';

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true,
}));
```

#### Issue: `Request body is empty`

**Solution:**
```bash
# Verify Content-Type header:
# Headers: { 'Content-Type': 'application/json' }

# Verify request body is valid JSON:
JSON.stringify(data)

# Verify API receives data:
console.log('Body:', req.body);
```

---

### 9. Deployment Issues

#### Issue: `Cannot find NODE_ENV variable`

**Solution:**
```bash
# Set environment variable:
# Linux/Mac:
export NODE_ENV=production

# Windows:
set NODE_ENV=production

# Or in .env:
NODE_ENV=production
```

#### Issue: `Cloudinary upload fails`

**Solution:**
```bash
# Verify Cloudinary credentials in .env:
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Get credentials from:
# https://cloudinary.com/console/settings/api-keys
```

---

### 10. Performance Issues

#### Issue: `Slow API response`

**Solution:**
```typescript
// Add indexes to MongoDB (in model):
const schema = new Schema({
  name: { type: String, index: true },
  bookId: { type: Schema.Types.ObjectId, index: true },
});

// Check API logs for slow queries
// Use database monitoring tools
```

#### Issue: `Frontend slow to load`

**Solution:**
```bash
# Build optimized production bundle:
ng build --configuration production

# Check Network tab in Chrome DevTools
# Lazy load components
# Use onPush change detection strategy
```

---

## 📋 Quick Diagnostics

### Backend Health Check

```bash
# Test API is running
curl http://localhost:5000/v1/Book

# Expected response: JSON array (even if empty)
[]

# If error, backend is not running
# Start with: npm run dev
```

### Frontend Health Check

```bash
# Test frontend is running
curl http://localhost:4200

# Expected response: HTML page content

# If error, frontend is not running
# Start with: npm run dev:frontend (from frontend folder)
```

### Database Health Check

```bash
# Test MongoDB connection
mongo mongodb://localhost:27017/library

# Expected: Connected to MongoDB

# Check collections:
> show collections

# If error, MongoDB is not running
# Start with: brew services start mongodb-community (Mac)
```

---

## 🆘 Getting Help

### When reporting issues, include:

1. **Error message** (exact text)
2. **Where it occurred** (backend/frontend, file, line)
3. **Steps to reproduce**
4. **Environment** (Node version, OS, etc.)
5. **Logs** (console output, stack trace)

### Example Issue Report:

```
Backend: Cannot connect to MongoDB
Location: src/db/connection.ts:15
Steps: 
  1. npm install
  2. npm run dev
Error: MongoNetworkError: connection refused
Node: v16.13.0, OS: Mac
Solution Tried: Restarting MongoDB
```

---

## 🔗 Useful Commands

```bash
# View Node version
node --version

# View npm version
npm --version

# View MongoDB version
mongosh --version

# Clear npm cache
npm cache clean --force

# Check all open ports
netstat -ano (Windows) or lsof -i (Mac/Linux)

# Check git status
git status

# View environment variables
echo $NODE_ENV
```

---

**Need more help?** Check:
- [SETUP.md](./SETUP.md) - Installation guide
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Architecture overview
- [PROJECT_COMPLETION.md](./PROJECT_COMPLETION.md) - Feature documentation
