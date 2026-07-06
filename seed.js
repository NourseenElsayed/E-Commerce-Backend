require("dotenv").config();

const mongoose = require("mongoose");
const Category = require("./models/categoryModel");
const Product = require("./models/productModel");

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Product.deleteMany();
        await Category.deleteMany();

        const category = await Category.create({
            name: "Electronics",
            description: "Electronic devices",
        });

        await Product.insertMany([
            {
                name: "Laptop",
                price: 30000,
                stock: 10,
                category: category._id,
            },
            {
                name: "Mouse",
                price: 500,
                stock: 50,
                category: category._id,
            },
            {
                name: "Keyboard",
                price: 1200,
                stock: 20,
                category: category._id,
            },
        ]);

        console.log("Database Seeded Successfully");

        process.exit(0);
    } catch (error) {
        console.log(error);

        process.exit(1);
    }
};

seedDB();