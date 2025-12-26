<p align="center">
  <img src="https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

<h1 align="center">✨ Lumina E-Commerce</h1>

<p align="center">
  <strong>A modern, premium e-commerce frontend built with React & TypeScript</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#project-structure">Structure</a> •
  <a href="#backend-integration">Backend Integration</a> •
  <a href="#screenshots">Screenshots</a>
</p>

---

## 🌟 Overview

**Lumina** is a beautifully designed e-commerce frontend application featuring a sleek, modern UI with smooth animations and intuitive user experience. Built with React 19, TypeScript, and Vite for lightning-fast performance.

Currently runs with mock data, ready to be connected to any backend API.

---

## ✨ Features

### 🛍️ Customer Features
- **Product Catalog** - Browse products with filtering, sorting, and search
- **Product Details** - Detailed product pages with reviews and ratings
- **Shopping Cart** - Add, update, remove items with persistent storage
- **Checkout Flow** - Complete purchase with shipping and payment forms
- **User Authentication** - Login/Register with protected routes
- **User Profile** - View and manage account details
- **Order History** - Track previous orders and status

### 👨‍💼 Admin Features
- **Dashboard** - Overview with stats and charts (Recharts)
- **Product Management** - Add, edit, delete products
- **Order Management** - View and update order statuses
- **User Management** - View registered users

### 🎨 UI/UX Highlights
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Modern glassmorphism elements
- ✅ Intuitive navigation with React Router
- ✅ Beautiful icons with Lucide React

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Framework |
| **TypeScript** | Type Safety |
| **Vite** | Build Tool & Dev Server |
| **React Router 7** | Client-side Routing |
| **Recharts** | Dashboard Charts |
| **Lucide React** | Icon Library |
| **Google Gemini AI** | AI-powered features |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lumina.git
   cd lumina/Client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   VITE_API_BASE_URL=http://localhost:3001/api
   API_KEY=your_gemini_api_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 📁 Project Structure

```
Client/
├── components/          # Reusable UI components
│   ├── Layout.tsx       # Main layout wrapper
│   └── ProductCard.tsx  # Product card component
│
├── context/             # React Context providers
│   ├── AuthContext.tsx  # Authentication state
│   └── CartContext.tsx  # Shopping cart state
│
├── pages/               # Page components
│   ├── Home.tsx         # Landing page
│   ├── ProductListing.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── Auth.tsx         # Login/Register
│   ├── Profile.tsx
│   └── Admin.tsx        # Admin dashboard
│
├── services/            # API and external services
│   ├── api.ts           # API configuration & helpers
│   └── geminiService.ts # Google AI integration
│
├── types.ts             # TypeScript type definitions
├── constants.tsx        # Mock data & constants
├── App.tsx              # Main app component
├── index.tsx            # Entry point
└── index.html           # HTML template
```

---

## 🔌 Backend Integration

This frontend is **backend-ready**! See [`BACKEND_REQUIREMENTS.md`](./BACKEND_REQUIREMENTS.md) for complete API documentation.

### Quick Setup

1. Update `.env.local`:
   ```env
   VITE_API_BASE_URL=http://your-backend-url/api
   ```

2. Use the provided `services/api.ts` for API calls:
   ```typescript
   import { apiRequest } from './services/api';
   
   // GET request
   const products = await apiRequest<Product[]>('/products');
   
   // POST request
   const order = await apiRequest<Order>('/orders', {
     method: 'POST',
     body: JSON.stringify(orderData)
   });
   ```

### Required Endpoints

| Category | Key Endpoints |
|----------|---------------|
| **Auth** | `/auth/login`, `/auth/register`, `/auth/me` |
| **Products** | `/products`, `/products/:id`, `/products/categories` |
| **Cart** | `/cart`, `/cart/items`, `/cart/items/:id` |
| **Orders** | `/orders`, `/orders/:id` |
| **Admin** | `/admin/stats`, `/admin/orders`, `/admin/products` |

---

## 📸 Screenshots

### 🏠 Home Page
Modern landing page with featured products, best sellers, and new arrivals.

### 🛒 Product Listing
Filter by category, search, sort by price/rating, and price range slider.

### 📦 Shopping Cart
View items, update quantities, and proceed to checkout.

### 📊 Admin Dashboard
Beautiful charts, order management, and product inventory.

---

## 🔐 Authentication Flow

| Email Pattern | Role |
|---------------|------|
| Contains "admin" | Admin access |
| Any other email | User access |

**Example:**
- `admin@lumina.com` → Admin role
- `user@example.com` → User role

---

## 🤖 AI Features

The app includes Google Gemini AI integration for:
- **Smart Product Descriptions** - Auto-generate compelling descriptions
- **Review Insights** - AI-powered review summaries

Configure your API key in `.env.local`:
```env
API_KEY=your_gemini_api_key
```

---

## 📝 Development Notes

### Mock Data Mode
The app currently uses mock data from `constants.tsx`. This allows frontend development without a backend.

### Adding New Pages
1. Create component in `pages/`
2. Add route in `App.tsx`
3. Use `ProtectedRoute` wrapper for auth-required pages

### Styling
- Uses Tailwind CSS classes
- Custom colors: `lumina-navy`, `lumina-orange`
- Responsive breakpoints: `sm`, `md`, `lg`, `xl`

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

Made with ❤️ for modern e-commerce experiences.

---

<p align="center">
  <strong>⭐ Star this repo if you found it helpful!</strong>
</p>
