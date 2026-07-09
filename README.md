# E-Commerce Backend API

## Project Description

A RESTful E-Commerce Backend API built using Node.js, Express.js, and MongoDB.

The project provides a complete backend system for managing categories, products, shopping carts, and customer orders following the MVC architecture.

---

## Features

- Categories Management (CRUD operations)
- Products Management (CRUD operations)
- Product filtering by category and price
- Product category population using MongoDB references
- Shopping Cart management
- Checkout and Order processing
- Order status updates
- MongoDB database integration
- Input validation and error handling

---

## Technologies Used

- Node.js
- Express.js
- Express Async Handler
- MongoDB
- Mongoose
- Postman
- dotenv

---

# Installation

Clone the repository:

```bash
git clone https://github.com/NourseenElsayed/E-Commerce-Backend.git
```

Navigate to the project folder:

```bash
cd E-Commerce-Backend
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
```

---

# Running the Project

Start the server:

```bash
npm start
```

Run the seed script (optional):

```bash
node seed.js
```

The API runs on:

```text
http://localhost:3000
```

---

# API Endpoints

## Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/categories | Create category |
| GET | /api/categories | Get all categories |
| GET | /api/categories/:id | Get category by ID |
| PUT | /api/categories/:id | Update category |
| DELETE | /api/categories/:id | Delete category |

---

## Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/products | Create product |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |

### Product Filtering

```text
GET /api/products?category=categoryId

GET /api/products?price=500
```

---

## Cart

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/cart | Add product to cart |
| GET | /api/cart/:user | Get user cart |
| PUT | /api/cart/:user/:productId | Update quantity |
| DELETE | /api/cart/:user/:productId | Remove item |
| DELETE | /api/cart/:user | Clear cart |

---

## Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders/checkout | Create order from cart |
| GET | /api/orders | Get all orders |
| GET | /api/orders/:id | Get order by ID |
| PATCH | /api/orders/:id | Update order status |

> **Note:** If you change the route in your code from `PATCH` to `PUT`, update this table accordingly.

---

# Project Structure

```text
controllers/
models/
routes/
middleware/

app.js
server.js
seed.js
package.json
README.md
```

---

# Postman

This repository includes:

- E-Commerce Backend API.postman_collection.json
- Local.postman_environment.json

Import both files into Postman to test all API endpoints.

---

# Repository

https://github.com/NourseenElsayed/E-Commerce-Backend