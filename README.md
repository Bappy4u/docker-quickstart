# Sample Docker Project

This project consists of a Node.js Express backend and a React (Vite) frontend, both configured to be "Docker-ready".

## Project Structure

- `/backend`: Node.js Express server.
  - Port: `5000`
  - Host: `0.0.0.0`
  - Endpoint: `GET /api/data`
- `/frontend`: React (Vite) application.
  - Port: `3002`
  - Host: `0.0.0.0`
  - Connects to backend at `http://localhost:5000/api/data`

## Docker Compose

This project is configured to run using Docker Compose, including support for **Docker Compose Watch** for a seamless development experience.

### Running the Project
To start both the backend and frontend services:
```powershell
docker compose up -d
```

### Development with Watch Mode
To enable automatic synchronization of your local changes to the containers:
```powershell
docker compose up --watch
```

- **Backend**: Automatically restarts when files change (except `node_modules`). Rebuilds on `package.json` changes.
- **Frontend**: Synchronizes source files directly, allowing Vite's Hot Module Replacement (HMR) to update the app instantly. Rebuilds on `package.json` changes.

## Project URLs
- **Frontend**: http://localhost:3002
- **Backend API**: http://localhost:5000/api/data

## Configuration Notes
- Both projects listen on `0.0.0.0` for Docker compatibility.
- The frontend connects to the backend via `http://localhost:5000` from the browser context.

