# API Testing Reference

## 🔌 Quick Start

**Base URL**: `http://localhost:5000/v1`

All examples use `curl`. You can also use Postman, Insomnia, or VS Code REST Client.

---

## 🔐 Authentication Endpoints

### Register User
```bash
curl -X POST http://localhost:5000/v1/Auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123!",
    "role": "user"
  }'
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### Login User
```bash
curl -X POST http://localhost:5000/v1/Auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123!"
  }'
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Save the token for protected routes:**
```bash
TOKEN="your_token_here"
```

---

## 📚 Book Endpoints

### Get All Books
```bash
curl http://localhost:5000/v1/Book
```

### Get Book by ID
```bash
curl http://localhost:5000/v1/Book/507f1f77bcf86cd799439011
```

### Create Book (Admin Only)
```bash
curl -X POST http://localhost:5000/v1/Book \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "price": 12.99,
    "description": "A fantasy adventure",
    "stock": 20,
    "category": "Fiction",
    "coverImage": "https://via.placeholder.com/300x400"
  }'
```

### Update Book (Admin Only)
```bash
curl -X PUT http://localhost:5000/v1/Book/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 14.99,
    "stock": 15
  }'
```

### Delete Book (Admin Only)
```bash
curl -X DELETE http://localhost:5000/v1/Book/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🏷️ Category Endpoints

### Get All Categories
```bash
curl http://localhost:5000/v1/Category
```

### Get Category by ID
```bash
curl http://localhost:5000/v1/Category/507f1f77bcf86cd799439011
```

### Get Category by Slug
```bash
curl http://localhost:5000/v1/Category/slug/fiction
```

### Create Category (Admin Only)
```bash
curl -X POST http://localhost:5000/v1/Category \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mystery",
    "description": "Mystery novels",
    "icon": "🔍",
    "color": "#8B4513"
  }'
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Mystery",
  "description": "Mystery novels",
  "icon": "🔍",
  "color": "#8B4513",
  "slug": "mystery",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Update Category (Admin Only)
```bash
curl -X PUT http://localhost:5000/v1/Category/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mystery Thriller",
    "color": "#8B0000"
  }'
```

### Delete Category (Admin Only)
```bash
curl -X DELETE http://localhost:5000/v1/Category/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🛒 Cart Endpoints

### Get User Cart
```bash
curl http://localhost:5000/v1/Cart \
  -H "Authorization: Bearer $TOKEN"
```

### Add to Cart
```bash
curl -X POST http://localhost:5000/v1/Cart/add \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "507f1f77bcf86cd799439011",
    "quantity": 2
  }'
```

### Update Cart Item Quantity
```bash
curl -X PUT http://localhost:5000/v1/Cart/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 5
  }'
```

### Remove from Cart
```bash
curl -X DELETE http://localhost:5000/v1/Cart/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

### Clear Cart
```bash
curl -X DELETE http://localhost:5000/v1/Cart \
  -H "Authorization: Bearer $TOKEN"
```

---

## 👤 User Endpoints

### Get User Profile
```bash
curl http://localhost:5000/v1/User/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

### Update User Profile
```bash
curl -X PUT http://localhost:5000/v1/User/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "address": "123 Main St"
  }'
```

### Get User Orders
```bash
curl http://localhost:5000/v1/User/507f1f77bcf86cd799439011/orders \
  -H "Authorization: Bearer $TOKEN"
```

---

## ⭐ Review Endpoints

### Get Reviews for Book
```bash
curl http://localhost:5000/v1/Review/book/507f1f77bcf86cd799439011
```

### Create Review (Protected)
```bash
curl -X POST http://localhost:5000/v1/Review \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "507f1f77bcf86cd799439011",
    "rating": 5,
    "comment": "Great book!"
  }'
```

### Update Review (Protected)
```bash
curl -X PUT http://localhost:5000/v1/Review/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 4,
    "comment": "Good book, very engaging"
  }'
```

### Delete Review (Protected)
```bash
curl -X DELETE http://localhost:5000/v1/Review/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📋 Loan Endpoints

### Get User Loans
```bash
curl http://localhost:5000/v1/Loan/user/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

### Create Loan (Borrow Book)
```bash
curl -X POST http://localhost:5000/v1/Loan \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "507f1f77bcf86cd799439011",
    "dueDate": "2024-02-15"
  }'
```

### Return Book
```bash
curl -X PUT http://localhost:5000/v1/Loan/507f1f77bcf86cd799439011/return \
  -H "Authorization: Bearer $TOKEN"
```

---

## 💳 Purchase Endpoints

### Create Purchase
```bash
curl -X POST http://localhost:5000/v1/Purchase \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookIds": ["507f1f77bcf86cd799439011"],
    "totalPrice": 12.99,
    "paymentMethod": "credit_card"
  }'
```

### Get User Purchases
```bash
curl http://localhost:5000/v1/Purchase/user/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🧪 Complete Test Flow

### 1. Register/Login
```bash
# Register
curl -X POST http://localhost:5000/v1/Auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test123!"
  }' > response.json

# Extract and save token
TOKEN=$(jq -r '.token' response.json)
echo $TOKEN
```

### 2. Create Category (if admin)
```bash
curl -X POST http://localhost:5000/v1/Category \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Category",
    "description": "Test",
    "icon": "📚",
    "color": "#5d3a1a"
  }' > category.json
```

### 3. View Categories
```bash
curl http://localhost:5000/v1/Category | jq
```

### 4. Add to Cart
```bash
# Get a book ID first
curl http://localhost:5000/v1/Book | jq '.[0]._id'

# Add to cart
curl -X POST http://localhost:5000/v1/Cart/add \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "book_id_here",
    "quantity": 1
  }'
```

### 5. View Cart
```bash
curl http://localhost:5000/v1/Cart \
  -H "Authorization: Bearer $TOKEN" | jq
```

---

## 💡 Tips & Tricks

### Save Token to Variable
```bash
TOKEN="eyJhbGciOiJIUzI1NiIs..."
```

### Use Pretty Print with jq
```bash
curl http://localhost:5000/v1/Book | jq '.'

# Get specific field:
jq '.[] | {title, author, price}'
```

### Save Response to File
```bash
curl http://localhost:5000/v1/Book > books.json
```

### Check Status Code Only
```bash
curl -o /dev/null -s -w "%{http_code}" http://localhost:5000/v1/Book
```

### Add Custom Headers
```bash
curl -H "X-Custom-Header: value" \
  -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/v1/Cart
```

### View Request/Response Headers
```bash
curl -i http://localhost:5000/v1/Book
```

---

## 📊 Common Response Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 403 | Forbidden - No permission |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Backend error |

---

## 🔗 Related Documentation

- [SETUP.md](./SETUP.md) - Installation & quick start
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Project architecture
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Common issues
- [PROJECT_COMPLETION.md](./PROJECT_COMPLETION.md) - Full feature list

---

**Tip**: For better UI testing, use [Postman](https://www.postman.com/) or [Insomnia](https://insomnia.rest/) to organize and save API requests!
