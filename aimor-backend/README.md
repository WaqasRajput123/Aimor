# AIMOR Backend API

REST API for the **AIMOR** clothing brand e-commerce platform.  
Built with **Node.js · Express · MongoDB · JWT · Cloudinary**

---

## Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Runtime      | Node.js (ES Modules)              |
| Framework    | Express.js                        |
| Database     | MongoDB + Mongoose                |
| Auth         | JWT (httpOnly cookies)            |
| File Upload  | Multer + Cloudinary               |
| Security     | Helmet, Rate Limiting, Mongo Sanitize |

---

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js               MongoDB connection
│   │   └── cloudinary.js       Cloudinary config
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── categoryController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js    JWT protect middleware
│   │   ├── adminMiddleware.js   Admin role guard
│   │   ├── errorMiddleware.js   Global error handler
│   │   └── uploadMiddleware.js  Multer + Cloudinary
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Category.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── generateToken.js    JWT token + cookie
│   │   └── apiFeatures.js      Search/filter/sort/paginate
│   └── app.js                  Express app setup
├── server.js                   Entry point
├── package.json
├── .env.example
└── README.md
```

---

## Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd backend

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# → Edit .env with your credentials

# 4. Start the server
npm run dev        # Development (nodemon)
npm start          # Production
```

---

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000

MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/aimor

JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

---

## API Endpoints

All routes are prefixed with `/api/v1`

### Auth  `POST /api/v1/auth`

| Method | Endpoint            | Access  | Description           |
|--------|---------------------|---------|-----------------------|
| POST   | `/register`         | Public  | Register new user     |
| POST   | `/login`            | Public  | Login & get token     |
| POST   | `/logout`           | Private | Clear token cookie    |
| GET    | `/me`               | Private | Get own profile       |
| PUT    | `/me`               | Private | Update profile        |
| PUT    | `/change-password`  | Private | Change password       |

### Categories  `/api/v1/categories`

| Method | Endpoint  | Access | Description          |
|--------|-----------|--------|----------------------|
| GET    | `/`       | Public | Get all categories   |
| GET    | `/:id`    | Public | Get single category  |
| POST   | `/`       | Admin  | Create category      |
| PUT    | `/:id`    | Admin  | Update category      |
| DELETE | `/:id`    | Admin  | Delete category      |

### Products  `/api/v1/products`

| Method | Endpoint          | Access  | Description              |
|--------|-------------------|---------|--------------------------|
| GET    | `/`               | Public  | Get all products         |
| GET    | `/featured`       | Public  | Get featured products    |
| GET    | `/:id`            | Public  | Get single product       |
| POST   | `/`               | Admin   | Create product           |
| PUT    | `/:id`            | Admin   | Update product           |
| DELETE | `/:id`            | Admin   | Delete product           |
| POST   | `/:id/reviews`    | Private | Add/update review        |

#### Product Query Parameters

```
GET /api/v1/products?keyword=hoodie
GET /api/v1/products?category=<categoryId>
GET /api/v1/products?price[gte]=500&price[lte]=3000
GET /api/v1/products?sort=price         (ascending)
GET /api/v1/products?sort=-price        (descending)
GET /api/v1/products?sort=-createdAt    (latest)
GET /api/v1/products?featured=true
GET /api/v1/products?page=2&limit=8
```

### Orders  `/api/v1/orders`

| Method | Endpoint       | Access  | Description                 |
|--------|----------------|---------|-----------------------------|
| POST   | `/`            | Private | Place new order             |
| GET    | `/my-orders`   | Private | Get my orders               |
| GET    | `/:id`         | Private | Get single order            |
| GET    | `/`            | Admin   | Get all orders              |
| PUT    | `/:id/status`  | Admin   | Update order status         |

### Users  `/api/v1/users`

| Method | Endpoint             | Access  | Description           |
|--------|----------------------|---------|-----------------------|
| PUT    | `/avatar`            | Private | Upload avatar         |
| GET    | `/admin/dashboard`   | Admin   | Dashboard stats       |
| GET    | `/`                  | Admin   | Get all users         |
| GET    | `/:id`               | Admin   | Get single user       |
| PUT    | `/:id/role`          | Admin   | Update user role      |
| DELETE | `/:id`               | Admin   | Delete user           |

---

## Response Format

All responses follow this structure:

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation error: Price cannot be negative"
}
```

---

## Order Status Flow

```
Pending → Processing → Shipped → Delivered
                   ↘ Cancelled
```

---

## Authentication

JWT is stored as an **httpOnly cookie** (secure in production).

For API clients (mobile/Postman), also accepted as:
```
Authorization: Bearer <token>
```

---

## Admin Setup

To make a user an admin, use the update role endpoint:

```
PUT /api/v1/users/:id/role
Body: { "role": "admin" }
```

Or directly in MongoDB:
```js
db.users.updateOne({ email: "admin@aimor.com" }, { $set: { role: "admin" } })
```
