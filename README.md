# Sample Docker Project

This project consists of a Node.js Express backend and a React (Vite) frontend, both configured to be "Docker-ready".

## Project Structure

- `/backend`: Node.js Express server.
  - Port: `5000`
  - Host: `0.0.0.0`
  - Endpoint: `GET /api/data`
- `/frontend`: React (Vite) application.
  - Port: `3000`
  - Host: `0.0.0.0`
  - Connects to backend at `http://localhost:5000/api/data`

## Running Locally

### Backend
1. `cd backend`
2. `npm install` (already done)
3. `node index.js`

### Frontend
1. `cd frontend`
2. `npm install` (already done)
3. `npm run dev`

## Docker Configuration Notes
- Both projects are configured to listen on `0.0.0.0` to allow external access (like from a Docker container mapping).
- The frontend expects the backend to be accessible at `http://localhost:5000`. If running in Docker Compose with a browser, `localhost` works because the browser runs on the host machine. If you want to use internal Docker networking for SSR (not applicable here), you'd use the service name.
