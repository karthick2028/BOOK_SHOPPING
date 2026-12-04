# Food Delivery Platform (MERN)

A full-stack food delivery starter built with React, Vite, Node.js, Express and MongoDB.

## Features
- Browse restaurants and menus
- Search restaurants and filter by cuisine
- Add/remove items and update quantities in a persistent cart
- Register and log in with JWT authentication
- Place orders and view order history
- Admin-ready API structure for adding restaurants and menu items

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas

## Setup

### 1. Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Set `MONGO_URI` and `JWT_SECRET` in `server/.env`.

### 2. Frontend
Open another terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

The Vite development server proxies `/api` requests to `http://localhost:5000`.

## Demo data
After starting the backend, seed sample restaurants and menu items:
```bash
cd server
npm run seed
```

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/restaurants`
- `GET /api/restaurants/:id`
- `POST /api/orders` (authenticated)
- `GET /api/orders/my` (authenticated)

## Notes
This is a learning/project starter, not a production deployment. Before production, add payment gateway integration, rate limiting, stronger validation, image hosting, automated tests, logging, and secure deployment configuration.
