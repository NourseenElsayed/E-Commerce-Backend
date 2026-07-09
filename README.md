# E-Commerce Backend API

## Project Description

A RESTful E-Commerce Backend API built using Node.js, Express.js, and MongoDB.
The project provides a complete backend system for managing categories, products, shopping carts, and customer orders following the MVC architecture.

## Features

* Categories Management (CRUD operations)
* Products Management (CRUD operations)
* Product filtering and searching
* Product category population using MongoDB references
* Shopping Cart management
* Checkout and Order processing
* Order status updates
* MongoDB database integration
* Input validation and error handling

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* Postman
* dotenv

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd project
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory:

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

The API will run on:

```text
http://localhost:3000
```

---

# API Endpoints

## Categories

| Method | Endpoint            | Description        |
| ------ | ------------------- | ------------------ |
| POST   | /api/categories     | Create category    |
| GET    | /api/categories     | Get all categories |
| GET    | /api/categories/:id | Get category by ID |
| PUT    | /api/categories/:id | Update category    |
| DELETE | /api/categories/:id | Delete category    |

---

## Products

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| POST   | /api/products     | Create product    |
| GET    | /api/products     | Get all products  |
| GET    | /api/products/:id | Get product by ID |
| PUT    | /api/products/:id | Update product    |
| DELETE | /api/products/:id | Delete product    |

### Product Filtering Examples

```text
GET /api/products?minPrice=100

GET /api/products?maxPrice=500

GET /api/products?category=categoryId

GET /api/products?search=phone
```

---

## Cart

| Method | Endpoint                   | Description         |
| ------ | -------------------------- | ------------------- |
| POST   | /api/cart                  | Add product to cart |
| GET    | /api/cart/:user            | Get user cart       |
| PUT    | /api/cart/:user/:productId | Update quantity     |
| DELETE | /api/cart/:user/:productId | Remove item         |
| DELETE | /api/cart/:user            | Clear cart          |

---

## Orders

| Method | Endpoint             | Description            |
| ------ | -------------------- | ---------------------- |
| POST   | /api/orders/checkout | Create order from cart |
| GET    | /api/orders          | Get all orders         |
| GET    | /api/orders/:id      | Get order by ID        |
| PUT    | /api/orders/:id      | Update order status    |

---

# Project Structure

```text
src/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
├── utils/
│
├── app.js
└── server.js
```

---

# Postman Collection

The Postman collection for testing all API endpoints is included in this repository.

File:

```text
E-Commerce Backend API.postman_collection.json
```

Import this file into Postman to test:

* Categories APIs
* Products APIs
* Cart APIs
* Orders APIs

---

# Repository

GitHub Repository:

<https://github.com/NourseenElsayed/E-Commerce-Backend.git>
