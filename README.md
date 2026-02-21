# Full Stack Dockerized Project

A complete full-stack boilerplate with a Node.js Express backend and a React (Vite) frontend, fully containerized with Docker and optimized for both development and production.

## 🚀 Features
- **Express Backend**: Fast and minimal API.
- **MongoDB Database**: Persistent storage for your data.
- **Vite/React Frontend**: Optimized for speed and HMR.
- **Docker Compose**: Single command to start everything.
- **Docker Compose Watch**: Auto-sync local changes to containers.
- **Environment Driven**: Centralized config in `.env`.
- **Docker Hub Ready**: Built-in support for tagging and pushing images.

---

## 🛠️ Project Structure
- `/backend`: Node.js Express API.
- `/frontend`: React + Vite UI.
- `docker-compose.yml`: Main orchestration file.
- `.env`: Local environment variables (not committed).
- `.env.example`: Template for environment variables.

---

## 🏃 Getting Started

### 1. Prerequisites
Ensure you have [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### 2. Setup Environment
Copy the example environment file:
```bash
cp .env.example .env
```
*Tip: Open `.env` and adjust your DOCKER_HUB_USER if you plan to push images.*

### 3. Run for Development
To start the services with **hot-reloading (Watch Mode)**:
```bash
docker compose up --watch
```
- **Frontend**: http://localhost:3002
- **Backend**: http://localhost:5000/api/data
- **Database**: Port 27017 (mapped from localhost)

---

## 🐳 Docker Hub Integration

### 1. Build & Tag
The `docker-compose.yml` uses the `DOCKER_HUB_USER` from your `.env` to name the images.
```bash
docker compose build
```

### 2. Push to Docker Hub
Log in to Docker Hub and push your images:
```bash
docker login
docker compose push
```

---

## 📝 Configuration (Env Variables)

| Variable | Description | Default |
|----------|-------------|---------|
| `BACKEND_PORT` | Port for the backend service | `5000` |
| `FRONTEND_PORT` | Port for the frontend service | `3002` |
| `DB_PORT` | Port for the database service | `27017` |
| `MONGO_URI` | MongoDB Connection String | `mongodb://db:27017/mydatabase` |
| `VITE_BACKEND_URL` | URL browser uses to call API | `http://localhost:5000` |
| `DOCKER_HUB_USER` | Your Docker Hub Username | `yourusername` |

---

## 🛡️ License
ISC
