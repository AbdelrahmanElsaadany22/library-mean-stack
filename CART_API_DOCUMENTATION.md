# Cart API Documentation

## Overview
The Cart module allows users to manage their shopping cart by adding, removing, updating, and viewing books.

## Base URL
`/v1/Cart`

## Authentication
All endpoints require authentication via the `authenticate` middleware. Users can access their own cart, and admins have full access.

---

## Endpoints

### 1. Get User's Cart
**Description**: Retrieve the complete cart for the authenticated user.

**Endpoint**: `GET /`

**Auth**: Required (authenticate, authorize)

**Request Body**:
```json
{
  "userId": "optional - defaults to authenticated user"
}
```

**Response** (Success - 200):
```json
{
  "message": "Cart retrieved successfully",
  "cart": {
    "_id": "cart_id",
    "userId": "user_id",
    "items": [
      {
        "_id": "item_id",
        "bookId": "book_id",
        "bookName": "Book Title",
        "quantity": 2,
        "price": 25.99,
        "addedAt": "2024-04-04T10:30:00Z"
      }
    ],
    "totalPrice": 51.98,
    "totalItems": 2,
    "createdAt": "2024-04-04T10:00:00Z",
    "updatedAt": "2024-04-04T10:30:00Z"
  }
}
```

**Response** (Error - 404):
```json
{
  "message": "Cart not found"
}
```

---

### 2. Add Book to Cart
**Description**: Add a book to the user's cart or increase quantity if already exists.

**Endpoint**: `POST /add`

**Auth**: Required (authenticate, authorize)

**Request Body**:
```json
{
  "bookId": "book_id",
  "quantity": 1,
  "userId": "optional - defaults to authenticated user"
}
```

**Response** (Success - 200):
```json
{
  "message": "Book added to cart successfully",
  "cart": {
    "_id": "cart_id",
    "userId": "user_id",
    "items": [
      {
        "_id": "item_id",
        "bookId": "book_id",
        "bookName": "Book Title",
        "quantity": 1,
        "price": 25.99,
        "addedAt": "2024-04-04T10:30:00Z"
      }
    ],
    "totalPrice": 25.99,
    "totalItems": 1
  }
}
```

**Response** (Error - 400):
```json
{
  "message": "Insufficient quantity. Available: 5"
}
```

**Response** (Error - 404):
```json
{
  "message": "Book not found"
}
```

---

### 3. Remove Book from Cart
**Description**: Remove a book from the user's cart.

**Endpoint**: `POST /remove`

**Auth**: Required (authenticate, authorize)

**Request Body**:
```json
{
  "bookId": "book_id",
  "userId": "optional - defaults to authenticated user"
}
```

**Response** (Success - 200):
```json
{
  "message": "Book removed from cart successfully",
  "cart": {
    "_id": "cart_id",
    "userId": "user_id",
    "items": [],
    "totalPrice": 0,
    "totalItems": 0
  }
}
```

**Response** (Error - 404):
```json
{
  "message": "Book not found in cart"
}
```

---

### 4. Update Cart Item Quantity
**Description**: Update the quantity of a book in the cart.

**Endpoint**: `PUT /update-quantity`

**Auth**: Required (authenticate, authorize)

**Request Body**:
```json
{
  "bookId": "book_id",
  "quantity": 5,
  "userId": "optional - defaults to authenticated user"
}
```

**Response** (Success - 200):
```json
{
  "message": "Cart quantity updated successfully",
  "cart": {
    "_id": "cart_id",
    "userId": "user_id",
    "items": [
      {
        "_id": "item_id",
        "bookId": "book_id",
        "bookName": "Book Title",
        "quantity": 5,
        "price": 25.99,
        "addedAt": "2024-04-04T10:30:00Z"
      }
    ],
    "totalPrice": 129.95,
    "totalItems": 5
  }
}
```

**Response** (Error - 400):
```json
{
  "message": "Quantity must be at least 1"
}
```

---

### 5. Clear Entire Cart
**Description**: Remove all items from the user's cart.

**Endpoint**: `DELETE /clear`

**Auth**: Required (authenticate, authorize)

**Request Body**:
```json
{
  "userId": "optional - defaults to authenticated user"
}
```

**Response** (Success - 200):
```json
{
  "message": "Cart cleared successfully",
  "cart": {
    "_id": "cart_id",
    "userId": "user_id",
    "items": [],
    "totalPrice": 0,
    "totalItems": 0,
    "createdAt": "2024-04-04T10:00:00Z",
    "updatedAt": "2024-04-04T10:35:00Z"
  }
}
```

---

### 6. Get Cart Summary
**Description**: Retrieve summary information (totals) about the user's cart.

**Endpoint**: `GET /summary`

**Auth**: Required (authenticate, authorize)

**Request Body**:
```json
{
  "userId": "optional - defaults to authenticated user"
}
```

**Response** (Success - 200):
```json
{
  "message": "Cart summary retrieved successfully",
  "summary": {
    "totalItems": 5,
    "totalPrice": 129.95,
    "itemCount": 2
  }
}
```

**Response** (Error - 404):
```json
{
  "message": "Cart not found"
}
```

---

## Error Handling

All cart endpoints include comprehensive error handling:

- **400 Bad Request**: Missing or invalid parameters
- **404 Not Found**: Cart, book, or item not found
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: Authorization failed

---

## Features

✅ **Automatic Total Calculation**: Totals are automatically calculated before saving
✅ **Book Quantity Validation**: Ensures requested quantity is available
✅ **Duplicate Prevention**: Adding an existing book increases its quantity instead of creating duplicates
✅ **User-Specific**: Each user has their own isolated cart
✅ **Authentication Required**: All endpoints are protected by authentication middleware
✅ **Request Validation**: All inputs are validated using Joi schemas

---

## Example Usage

### Adding Books to Cart
```bash
curl -X POST http://localhost:5000/v1/Cart/add \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "507f1f77bcf86cd799439011",
    "quantity": 2
  }'
```

### Getting Cart
```bash
curl -X GET http://localhost:5000/v1/Cart \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json"
```

### Updating Quantity
```bash
curl -X PUT http://localhost:5000/v1/Cart/update-quantity \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "507f1f77bcf86cd799439011",
    "quantity": 5
  }'
```

### Removing Item
```bash
curl -X POST http://localhost:5000/v1/Cart/remove \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "507f1f77bcf86cd799439011"
  }'
```

### Clearing Cart
```bash
curl -X DELETE http://localhost:5000/v1/Cart/clear \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json"
```

### Getting Cart Summary
```bash
curl -X GET http://localhost:5000/v1/Cart/summary \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json"
```

---

## Technical Details

### Cart Model (cart.model.ts)
- **Collections**: Cart (contains user carts with book items)
- **Fields**:
  - `userId`: Reference to User (unique per user)
  - `items`: Array of cart items with book details
  - `totalPrice`: Automatically calculated sum of all item costs
  - `totalItems`: Automatically calculated total quantity
  - `timestamps`: createdAt and updatedAt

### Cart Controller (cart.controller.ts)
- `getCart`: Retrieves user's cart with populated book details
- `addToCart`: Adds books or updates quantity if exists
- `removeFromCart`: Removes specific book from cart
- `updateCartQuantity`: Updates quantity for a cart item
- `clearCart`: Empties the entire cart
- `getCartSummary`: Returns totals only

### Validation (cart.validations.ts)
- Joi schemas for all endpoints
- Validates required fields and data types
- Ensures quantity is at least 1

---

## Database Schema

```
Cart Collection:
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  items: [
    {
      bookId: ObjectId (reference to Book),
      bookName: String,
      quantity: Number,
      price: Number,
      addedAt: Date
    }
  ],
  totalPrice: Number,
  totalItems: Number,
  createdAt: Date,
  updatedAt: Date
}
```
