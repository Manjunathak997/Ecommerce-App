# Trendcart — Full Stack E-Commerce Application

**Trendcart** is a complete full-stack e-commerce application built with a **Node.js/Express** backend and a **React**, **Vite** frontend. Supports product browsing, 
cart management, order placement, and multiple payment gateways — with a built-in admin panel for store management.

---

### Node.js + Express REST API

A RESTful API server built with by Node.js, Express, MongoDB, JWT authentication, Cloudinary image hosting, and dual payment gateway support (Stripe & Razorpay).

### Features

✅ User Registration and Login  
✅ JWT-based Authentication  
✅ Admin Authentication (separate token)  
✅ Password Hashing with bcrypt  
✅ Product Management with Multi-Image Upload  
✅ Cloudinary Integration for Image Storage  
✅ Cart Management (Add, Update, Retrieve)  
✅ Order Placement (COD, Stripe, Razorpay)   
✅ MongoDB Integration via Mongoose   
✅ Vercel Deployment Ready 

---

### API Endpoints

#### User Routes (`/api/user`)

##### Public Routes
- `POST /api/user/register` - Register a new user
- `POST /api/user/login` - Login user
- `POST /api/user/admin` - Admin login

#### Product Routes (`/api/product`)

##### Public Routes
- `POST /api/product/single` - Get a single product by ID
- `GET /api/product/list` - Get all products

##### Admin Routes (Require Admin Token)
- `POST /api/product/add` - Add a new product (with images)
- `POST /api/product/remove` - Remove a product

#### Cart Routes (`/api/cart`)

##### Protected Routes (Require User Token)
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/update` - Update item quantity
- `POST /api/cart/get` - Get user's cart

#### Order Routes (`/api/order`)

##### Protected Routes (Require User Token)
- `POST /api/order/place` - Place order (Cash on Delivery)
- `POST /api/order/stripe` - Place order via Stripe
- `POST /api/order/razorpay` - Place order via Razorpay
- `POST /api/order/verifyStripe` - Verify Stripe payment
- `POST /api/order/verifyRazorpay` - Verify Razorpay payment
- `POST /api/order/userorders` - Get orders for logged-in user

##### Admin Routes (Require Admin Token)
- `POST /api/order/list` - Get all orders
- `POST /api/order/status` - Update order status

#### Other Routes
- `GET /` - API health check

---

### Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Server
PORT=4000

# Database
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/trencart

# JWT
JWT_SECRET=your-super-secret-jwt-key

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_key

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Admin
ADMIN_EMAIL=admin@trencart.com
ADMIN_PASSWORD=your_admin_password
```

---

### Installation

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start development server (with auto-reload)
npm run server

# Start production server
npm start
```

---

### Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcrypt**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cloudinary**: Image cloud storage
- **multer**: File/image upload handling
- **stripe**: Stripe payment gateway
- **razorpay**: Razorpay payment gateway
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management

---

## Frontend

### React + Vite Storefront

A modern, responsive e-commerce storefront built with React 18, Vite, and Tailwind CSS. Includes an integrated admin panel for managing products and orders.

### Features

✅ Browse and Search Products  
✅ Filter by Category and Sub-Category  
✅ Product Detail Page with Size Selection  
✅ Shopping Cart with Quantity Management  
✅ User Authentication (Login / Register)  
✅ Checkout & Order Placement  
✅ Multiple Payment Methods (COD, Stripe, Razorpay)  
✅ Order History Page  
✅ Best Sellers and Latest Collection Sections  
✅ Admin Panel (Products & Orders Management)  
✅ Context API for Global State Management  

---

### ⚙️ **Tech Stack**

- **React** + **Vite**
- **Tailwind CSS**
- **React Router DOM**
- **Axios**
- **React Toastify**
- **Context API**

---


### Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_BACKEND_URL=http://localhost:4000
```

---

### Installation

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---
