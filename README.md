# E-Commerce Backend API

## Project Description

A RESTful E-Commerce Backend API built using **Node.js**, **Express.js**, and **MongoDB** following the **MVC Architecture**.

This project allows users to manage categories, products, shopping carts, and orders through RESTful API endpoints.

---

## Features

- Categories CRUD Operations
- Products CRUD Operations
- Product Filtering
- MongoDB Population
- Shopping Cart Management
- Checkout & Order Creation
- Order Status Update
- Global Error Handling
- MongoDB Integration

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Express Async Handler
- Express Mongo Sanitize
- dotenv
- Postman

---

## Prerequisites

Before running the project, make sure you have:

- Node.js
- npm
- MongoDB

---

## Installation

Clone the repository:

```bash
git clone https://github.com/NourseenElsayed/E-Commerce-Backend.git
```

Navigate to the project:

```bash
cd E-Commerce-Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` and add:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
NODE_ENV=development
```

Seed the database:

```bash
npm run seed
```

Start the server:

```bash
npm start
```

The server will run on:

```text
http://localhost:3000
```

---

## Project Structure

```text
config/
controllers/
middleware/
models/
routes/
utils/

app.js
server.js
seed.js
package.json
README.md
```

---

## API Endpoints

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/categories | Create Category |
| GET | /api/categories | Get All Categories |
| GET | /api/categories/:id | Get Category By ID |
| PUT | /api/categories/:id | Update Category |
| DELETE | /api/categories/:id | Delete Category |

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/products | Create Product |
| GET | /api/products | Get All Products |
| GET | /api/products/:id | Get Product By ID |
| PUT | /api/products/:id | Update Product |
| DELETE | /api/products/:id | Delete Product |

Filtering:

```text
GET /api/products?category=<categoryId>

GET /api/products?price=500
```

### Cart

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/cart | Add Product |
| GET | /api/cart/:user | Get User Cart |
| PUT | /api/cart/:user/:productId | Update Quantity |
| DELETE | /api/cart/:user/:productId | Remove Item |
| DELETE | /api/cart/:user | Clear Cart |

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders/checkout | Checkout |
| GET | /api/orders | Get All Orders |
| GET | /api/orders/:id | Get Order By ID |
| PATCH | /api/orders/:id | Update Order Status |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Server Port |
| MONGO_URI | MongoDB Connection String |
| NODE_ENV | Application Environment |

---

## Postman

The repository includes:

- E-Commerce Backend API.postman_collection.json
- Local.postman_environment.json

Import both files into Postman before testing the API.

---

## Repository

https://github.com/NourseenElsayed/E-Commerce-Backend