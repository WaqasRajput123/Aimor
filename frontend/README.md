# AIMOR — Premium Streetwear Frontend

A complete, production-ready React frontend for the AIMOR clothing brand. Built with Vite, React 18, Tailwind CSS, Framer Motion, and more.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite |
| Routing | React Router DOM v6 |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion |
| HTTP | Axios |
| State | Context API + useReducer |
| Notifications | React Hot Toast |
| Icons | React Icons (Feather) |
| Slider | Swiper JS |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- Backend server running at `http://localhost:3000`

### Installation

```bash
# Clone and navigate into the project
cd aimor/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app runs at **http://localhost:5000**

### Build for Production

```bash
npm run build
npm run preview
```

---

## Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

If `VITE_API_URL` is not set, the app defaults to `http://localhost:5000/api`.

---

## Project Structure

```
frontend/
├── public/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │   ├── images/       # Static images
│   │   └── logos/        # Brand logos
│   │
│   ├── components/       # Reusable UI components
│   │   ├── Navbar.jsx       — Top navigation with search, cart, user menu
│   │   ├── Footer.jsx       — Brand footer with links + socials
│   │   ├── ProductCard.jsx  — Product tile with quick-add
│   │   ├── HeroSection.jsx  — Animated homepage hero
│   │   ├── CategoryCard.jsx — Category grid tile
│   │   ├── Loading.jsx      — Spinner component (inline & fullscreen)
│   │   ├── PrivateRoute.jsx — Auth guard for user pages
│   │   └── AdminRoute.jsx   — Auth guard for admin pages
│   │
│   ├── context/          # Global state
│   │   ├── AuthContext.jsx    — JWT auth, user session, login/logout
│   │   ├── CartContext.jsx    — Cart state (localStorage persisted)
│   │   └── ProductContext.jsx — Featured & new arrival products
│   │
│   ├── layouts/
│   │   ├── MainLayout.jsx  — Public layout with Navbar + Footer
│   │   └── AdminLayout.jsx — Admin layout with sidebar navigation
│   │
│   ├── pages/
│   │   ├── Home.jsx          — Hero, featured products, categories, testimonials
│   │   ├── Shop.jsx          — Product grid, filters, search, pagination
│   │   ├── ProductDetails.jsx — Gallery, sizes, colors, add to cart
│   │   ├── Cart.jsx          — Cart items, quantity, totals
│   │   ├── Checkout.jsx      — Shipping form, order summary, place order
│   │   ├── Login.jsx         — JWT login
│   │   ├── Register.jsx      — Account creation
│   │   ├── Profile.jsx       — Edit profile + change password
│   │   ├── Orders.jsx        — User order history
│   │   │
│   │   └── admin/
│   │       ├── Dashboard.jsx   — Stats, charts, recent orders
│   │       ├── Products.jsx    — Product list + delete
│   │       ├── AddProduct.jsx  — Create new product with image upload
│   │       ├── EditProduct.jsx — Edit existing product
│   │       ├── Orders.jsx      — Order management + status updates
│   │       └── Users.jsx       — User management + role toggle
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx  — Centralized route definitions
│   │
│   ├── services/         # API layer
│   │   ├── api.js           — Axios instance with interceptors
│   │   ├── authService.js   — Auth endpoints
│   │   ├── productService.js — Product CRUD endpoints
│   │   └── orderService.js  — Order endpoints
│   │
│   ├── hooks/
│   │   └── useAuth.js     — Auth context hook
│   │
│   ├── utils/
│   │   └── formatPrice.js — PKR price formatter + discount calculator
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## API Configuration

The frontend expects a REST API at `http://localhost:5000/api` with the following endpoints:

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | Login, returns `{ token, user }` |
| POST | `/auth/register` | Register, returns `{ token, user }` |
| POST | `/auth/logout` | Logout |
| GET | `/auth/profile` | Get current user |
| PUT | `/auth/profile` | Update profile |
| PUT | `/auth/password` | Change password |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all (supports `?category`, `?search`, `?sort`, `?page`, `?limit`) |
| GET | `/products/:id` | Single product |
| GET | `/products/featured` | Featured products |
| GET | `/products/new-arrivals` | New arrivals |
| POST | `/products` | Create (admin, multipart) |
| PUT | `/products/:id` | Update (admin, multipart) |
| DELETE | `/products/:id` | Delete (admin) |
| POST | `/products/:id/reviews` | Add review |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/orders` | Place order |
| GET | `/orders/my` | User's own orders |
| GET | `/orders/:id` | Single order |
| GET | `/orders` | All orders (admin) |
| PUT | `/orders/:id/status` | Update status (admin) |
| GET | `/orders/stats` | Dashboard stats (admin) |

### Users (Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | All users |
| PUT | `/users/:id/role` | Toggle role |
| DELETE | `/users/:id` | Delete user |

---

## Key Features

- **JWT Authentication** — Token stored in `localStorage`, auto-attached via Axios interceptors. 401 responses auto-redirect to login.
- **Cart Persistence** — Cart state saved to `localStorage` and restored on page load.
- **Offline / Demo Mode** — All pages fall back to realistic mock data if the backend is unavailable.
- **Admin Guard** — Admin routes check for `user.role === 'admin'`. Non-admins are redirected.
- **Responsive** — Mobile-first, tested down to 320px viewport.
- **Animations** — Framer Motion page transitions, card entrances, marquee banner, scroll-triggered reveals.
- **Dark Theme** — Full black/charcoal/gold design system via Tailwind custom colors.

---

## Brand Design System

| Token | Value |
|-------|-------|
| Primary | `#0a0a0a` (near-black) |
| Secondary | `#1a1a1a` (card bg) |
| Accent | `#e8e8e8` |
| Gold | `#c9a84c` |
| Off-white | `#f5f5f5` |
| Font Display | Playfair Display |
| Font Body | Inter |

---

## Scripts

```bash
npm run dev      # Start Vite dev server on :3000
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

---

## License

© 2025 AIMOR. All rights reserved.
