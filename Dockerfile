# Stage 1: Build the React Frontend
FROM node:18-alpine AS frontend-builder
WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
# We can set VITE_API_URL here if needed, but since we updated it to default to /api/v1 (relative path), 
# it will automatically query the server domain it is hosted on.
RUN npm run build

# Stage 2: Build the Backend and Serve
FROM node:18-alpine
WORKDIR /app/backend

ENV NODE_ENV=production

COPY aimor-backend/package*.json ./
RUN npm ci --only=production

# Copy backend source files
COPY aimor-backend/ ./

# Copy the built frontend static assets into the backend's public directory
COPY --from=frontend-builder /app/frontend/dist ./public

EXPOSE 5000

CMD ["npm", "start"]
