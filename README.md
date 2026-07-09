# E-Commerce Backend API

## Description

A simple E-Commerce Backend API built with Node.js, Express, and MongoDB.

## Features

- Categories CRUD
- Products CRUD
- Shopping Cart
- Checkout Orders
- MongoDB Database

## Installation

```bash
npm install
```

## Run Project

```bash
npm start
```

## Environment Variables

Create a `.env` file:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
```

## API Endpoints

### Categories

- POST /api/categories
- GET /api/categories
- GET /api/categories/:id
- PUT /api/categories/:id
- DELETE /api/categories/:id

### Products

- POST /api/products
- GET /api/products
- GET /api/products/:id

### Cart

- POST /api/cart
- GET /api/cart/:user
- DELETE /api/cart/:user/:productId
- DELETE /api/cart/:user

### Orders

- POST /api/orders/checkout