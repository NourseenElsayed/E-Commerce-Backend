require("dotenv").config();

const mongoose = require("mongoose");
const Category = require("./models/categoryModel");
const Product = require("./models/productModel");

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany();
    await Category.deleteMany();

    const categories = await Category.insertMany([
      {
        name: "Electronics",
        description: "Electronic devices",
      },
      {
        name: "Accessories",
        description: "Computer accessories",
      },
      {
        name: "Home Appliances",
        description: "Electrical home appliances",
      },
    ]);

    await Product.insertMany([
      {
        name: "Laptop",
        price: 30000,
        stock: 10,
        category: categories[0]._id,
      },
      {
        name: "Smartphone",
        price: 15000,
        stock: 15,
        category: categories[0]._id,
      },
      {
        name: "Mouse",
        price: 500,
        stock: 50,
        category: categories[1]._id,
      },
      {
        name: "Keyboard",
        price: 1200,
        stock: 20,
        category: categories[1]._id,
      },
      {
        name: "Microwave",
        price: 8000,
        stock: 5,
        category: categories[2]._id,
      },
    ]);

    console.log("Database Seeded Successfully");

    await mongoose.disconnect();
  } catch (error) {
    console.log(error);

    await mongoose.disconnect();
  }
};

seedDB();