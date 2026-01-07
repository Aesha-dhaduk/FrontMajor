# Restaurant Management Backend API Documentation

## Setup Instructions

### 1. Install Dependencies
```bash
npm install express mongoose cors dotenv bcryptjs jsonwebtoken multer
npm install -D nodemon
```

### 2. Environment Variables
Create a `.env` file in your backend root:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant_db
JWT_SECRET=your_jwt_secret_key_here
```

### 3. Database Schemas (MongoDB)

#### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  password: String, // hashed
  status: String, // 'active', 'inactive', 'pending'
  joinDate: Date,
  lastLogin: Date,
  avatar: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  category: String,
  price: Number,
  description: String,
  image: String,
  ingredients: [String],
  allergens: [String],
  spicy: Boolean,
  vegetarian: Boolean,
  available: Boolean,
  rating: Number,
  ordersCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

#### Reservations Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  date: Date,
  time: String,
  guests: Number,
  status: String, // 'pending', 'confirmed', 'cancelled'
  specialRequests: String,
  tableNumber: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### Contact Messages Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  category: String, // 'reservation', 'feedback', 'catering', 'dietary', 'employment', 'complaint', 'general'
  priority: String, // 'high', 'medium', 'low'
  status: String, // 'unread', 'read', 'replied'
  createdAt: Date,
  updatedAt: Date
}
```

#### Cart Items Collection
```javascript
{
  _id: ObjectId,
  productName: String,
  productId: ObjectId,
  category: String,
  price: Number,
  quantity: Number,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  addedAt: Date,
  specialInstructions: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 4. API Endpoints

#### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/recent-orders` - Get recent orders
- `GET /api/dashboard/popular-items` - Get popular menu items

#### Users
- `GET /api/users?page=1&limit=10&search=` - Get all users with pagination
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

#### Products
- `GET /api/products?page=1&limit=12&search=&category=` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product (supports image upload)
- `PUT /api/products/:id` - Update product (supports image upload)
- `DELETE /api/products/:id` - Delete product
- `PATCH /api/products/:id/toggle-availability` - Toggle product availability

#### Reservations
- `GET /api/reservations?page=1&limit=10&search=&status=` - Get all reservations
- `GET /api/reservations/:id` - Get reservation by ID
- `POST /api/reservations` - Create new reservation
- `PUT /api/reservations/:id` - Update reservation
- `PATCH /api/reservations/:id/confirm` - Confirm reservation
- `PATCH /api/reservations/:id/cancel` - Cancel reservation
- `DELETE /api/reservations/:id` - Delete reservation

#### Contact Messages
- `GET /api/messages?page=1&limit=10&search=&status=` - Get all messages
- `GET /api/messages/:id` - Get message by ID
- `PATCH /api/messages/:id/read` - Mark message as read
- `POST /api/messages/:id/reply` - Reply to message
- `DELETE /api/messages/:id` - Delete message

#### Cart Items
- `GET /api/cart?page=1&limit=10&search=` - Get all cart items
- `PATCH /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove cart item
- `DELETE /api/cart` - Clear cart

### 5. Sample Server Setup

```javascript
// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Routes
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/users', require('./routes/users'));
app.use('/api/products', require('./routes/products'));
app.use('/api/reservations', require('./routes/reservations'));
app.use('/api/messages', require('./routes/messages'));
app.use('/api/cart', require('./routes/cart'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### 6. Sample Response Formats

#### Dashboard Stats Response
```json
{
  "totalUsers": 1248,
  "totalProducts": 156,
  "totalReservations": 89,
  "totalOrders": 342
}
```

#### Users List Response
```json
{
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "phone": "+1234567890",
      "status": "active",
      "joinDate": "2024-01-15",
      "lastLogin": "2024-01-20T10:30:00.000Z",
      "avatar": "JD"
    }
  ],
  "total": 1248,
  "page": 1,
  "limit": 10
}
```

### 7. Authentication Middleware

```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = auth;
```

### 8. Frontend Environment Variables

Create a `.env` file in your frontend root:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### 9. Testing the API

Use Postman or curl to test endpoints:

```bash
# Get dashboard stats
curl -H "Authorization: Bearer <token>" http://localhost:5000/api/dashboard/stats

# Get users
curl -H "Authorization: Bearer <token>" http://localhost:5000/api/users?page=1&limit=10

# Create new user
curl -X POST -H "Content-Type: application/json" \
     -H "Authorization: Bearer <token>" \
     -d '{"name":"John Doe","email":"john@example.com","phone":"1234567890"}' \
     http://localhost:5000/api/users
```

This documentation provides a complete backend structure that integrates with your frontend admin panel.
