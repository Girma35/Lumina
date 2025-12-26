# Backend Requirements for Lumina E-commerce

This document outlines the API requirements for the Lumina E-commerce frontend.

## Tech Stack Recommendations
- **Runtime**: Node.js with Express or any backend framework
- **Database**: MongoDB, PostgreSQL, or MySQL
- **Auth**: JWT-based authentication

---

## API Endpoints Required

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user, return JWT token |
| POST | `/auth/logout` | Invalidate token |
| GET | `/auth/me` | Get current user (requires auth) |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | List products with filters |
| GET | `/products/:id` | Get single product |
| GET | `/products/categories` | List all categories |

**Query params for GET /products:**
- `category` - Filter by category
- `search` - Search by name
- `minPrice` / `maxPrice` - Price range
- `sort` - Sort option (price-low, price-high, rating, newest)
- `page` / `limit` - Pagination

### Cart (Requires Auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cart` | Get user's cart |
| POST | `/cart/items` | Add item to cart |
| PATCH | `/cart/items/:productId` | Update quantity |
| DELETE | `/cart/items/:productId` | Remove item |
| DELETE | `/cart` | Clear cart |

### Orders (Requires Auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/orders` | Get user's orders |
| GET | `/orders/:id` | Get single order |
| POST | `/orders` | Create new order |

### Admin (Requires Admin Role)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/stats` | Dashboard statistics |
| GET | `/admin/orders` | All orders |
| PATCH | `/admin/orders/:id` | Update order status |
| POST | `/admin/products` | Create product |
| PUT | `/admin/products/:id` | Update product |
| DELETE | `/admin/products/:id` | Delete product |
| GET | `/admin/users` | List all users |

---

## Data Models

### Product
```json
{
  "id": "string",
  "name": "string",
  "price": "number",
  "description": "string",
  "category": "string",
  "image": "string (URL)",
  "rating": "number (0-5)",
  "reviewsCount": "number",
  "isBestSeller": "boolean (optional)",
  "isNewArrival": "boolean (optional)"
}
```

### User
```json
{
  "id": "string",
  "email": "string",
  "name": "string",
  "role": "user | admin",
  "avatar": "string (URL)"
}
```

### Order
```json
{
  "id": "string",
  "userId": "string",
  "items": [{ "...product fields", "quantity": "number" }],
  "total": "number",
  "status": "pending | processing | shipped | delivered | cancelled",
  "date": "string (ISO date)",
  "shippingInfo": {
    "firstName": "string",
    "lastName": "string",
    "address": "string",
    "city": "string",
    "zip": "string"
  }
}
```

---

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

---

## Authentication

- Use JWT tokens
- Send token in header: `Authorization: Bearer <token>`
- Token should include user ID and role
- Recommended expiry: 1-24 hours

---

## CORS

Enable CORS for:
- `http://localhost:5173` (Vite dev server)
- Production frontend URL

---

## Current Mock Data

The frontend currently uses mock data in `constants.tsx`. Reference this for sample data structure when seeding your database.

---

## Frontend Files to Update

When backend is ready, update these files:

1. **`.env.local`** - Set `VITE_API_BASE_URL`
2. **`context/AuthContext.tsx`** - Replace mock login with API call
3. **`context/CartContext.tsx`** - Sync cart with server for logged-in users
4. **`pages/ProductListing.tsx`** - Fetch products from API
5. **`pages/Checkout.tsx`** - Create order via API
6. **`pages/Admin.tsx`** - Fetch real stats and orders
