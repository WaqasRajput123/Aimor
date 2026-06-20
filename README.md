# AIMOR — Premium Streetwear E-Commerce Platform

AIMOR is a full-stack, production-ready streetwear brand e-commerce platform. It features a modern, responsive React frontend styled with Tailwind CSS, animated with Framer Motion, and powered by a robust Express/Node.js backend with MongoDB.

---

## ⚡ Quick Start (Docker Compose)

The easiest way to run the entire stack (both frontend and backend) is using Docker Compose.

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd <your-repo-folder>
   ```

2. **Configure environment variables:**
   Copy the `.env.example` file to `.env` in the root directory and update it with your actual credentials:
   ```bash
   cp .env.example .env
   ```

3. **Build and run the containers:**
   ```bash
   docker compose up --build -d
   ```

4. **Seed the database with sample products:**
   Once the container is running, execute the database seeder inside the running container to populate it with sample categories and streetwear products:
   ```bash
   docker exec aimor-container npm run seed
   ```

5. **Access the application:**
   Open your browser and navigate to:
   - **Frontend & API Gateway:** [http://localhost:5000](http://localhost:5000)
   - **Health Check Endpoint:** [http://localhost:5000/api/v1/health](http://localhost:5000/api/v1/health)

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18 + Vite
- **Routing:** React Router DOM v6
- **Styling:** Tailwind CSS v3
- **Animations:** Framer Motion
- **HTTP Client:** Axios
- **State Management:** React Context API + `useReducer`
- **Notification Utility:** React Hot Toast

### Backend
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose ORM
- **Authentication:** JWT (stored as httpOnly cookie & Bearer token fallback)
- **File Uploads:** Multer + Cloudinary integrations
- **Security:** Helmet, Express Rate Limit, Mongo Sanitize

---

## 📁 Repository Structure

```
Full Stack/
├── aimor-backend/          # Express API server codebase
├── frontend/               # React + Vite application codebase
├── Dockerfile              # Multi-stage production Docker build recipe
├── docker-compose.yml      # Orchestration for running full stack container
├── .dockerignore           # Specifies untracked files to ignore in Docker context
├── .gitignore              # Tells git which files to exclude (e.g. node_modules, .env)
├── .env.example            # Environment variables template for reference
└── README.md               # Root repository documentation (this file)
```

---

## ⚙️ Manual Local Development

If you wish to run the backend and frontend locally without Docker:

### 1. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd aimor-backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your local `.env` file inside `aimor-backend/` based on `aimor-backend/.env.example`.
4. Run database seeder:
   ```bash
   npm run seed
   ```
5. Start backend development server (runs on port `5000`):
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start frontend Vite development server (runs on port `3000` by default):
   ```bash
   npm run dev
   ```

---

## 🔑 Admin Dashboard Access
To access the admin features (like creating, editing, and deleting products or managing users/orders):
1. Register a new account on the website.
2. Access your MongoDB database and update your user record's `role` field from `"user"` to `"admin"`.
3. Log in again or refresh the page to access the Admin Panel.

---

## 📄 License
Licensed under the [MIT License](LICENSE).
