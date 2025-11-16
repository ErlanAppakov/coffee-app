import mongoose from "mongoose";
import dotenv from "dotenv";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { createRequire } from "module";

// Import models
import User from "../models/User.js";
import Product from "../models/Product.js";
import FAQ from "../models/FAQ.js";
import Blog from "../models/Blog.js";
import Hero from "../models/Hero.js";
import Catalog from "../models/Catalog.js";

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const require = createRequire(import.meta.url);

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI ||
        "mongodb://user:mongopass@localhost:27017/coffee-app?authSource=admin"
    );
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

// Import Users
const importUsers = async () => {
  try {
    const usersData = JSON.parse(
      readFileSync(join(__dirname, "../../users.json"), "utf8")
    );

    // Clear existing users
    await User.deleteMany({});

    // Import users
    for (const userData of usersData) {
      // Check if user exists
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        await User.create(userData);
        console.log(`User imported: ${userData.email}`);
      } else {
        console.log(`User already exists: ${userData.email}`);
      }
    }

    console.log("Users imported successfully");
  } catch (error) {
    console.error("Error importing users:", error);
  }
};

// Import Products
const importProducts = async () => {
  try {
    const productsData = JSON.parse(
      readFileSync(join(__dirname, "../../products.json"), "utf8")
    );

    // Clear existing products
    await Product.deleteMany({});

    // Products data is already in correct format
    const productDoc = productsData;

    await Product.create(productDoc);
    console.log("Products imported successfully");
  } catch (error) {
    console.error("Error importing products:", error);
  }
};

// Import FAQ
const importFAQ = async () => {
  try {
    const faqData = JSON.parse(
      readFileSync(join(__dirname, "../../faq.json"), "utf8")
    );

    // Clear existing FAQs
    await FAQ.deleteMany({});

    await FAQ.insertMany(faqData);
    console.log("FAQ imported successfully");
  } catch (error) {
    console.error("Error importing FAQ:", error);
  }
};

// Import Blog
const importBlog = async () => {
  try {
    const blogData = JSON.parse(
      readFileSync(join(__dirname, "../../BlogCoffeeData.json"), "utf8")
    );

    // Clear existing blog
    await Blog.deleteMany({});

    await Blog.create(blogData);
    console.log("Blog imported successfully");
  } catch (error) {
    console.error("Error importing blog:", error);
  }
};

// Import Hero
const importHero = async () => {
  try {
    const heroData = JSON.parse(
      readFileSync(join(__dirname, "../../hero-content.json"), "utf8")
    );

    // Clear existing heroes
    await Hero.deleteMany({});

    await Hero.insertMany(heroData);
    console.log("Hero content imported successfully");
  } catch (error) {
    console.error("Error importing hero:", error);
  }
};

// Import Catalog
const importCatalog = async () => {
  try {
    const catalogData = JSON.parse(
      readFileSync(join(__dirname, "../../catalog-products-list.json"), "utf8")
    );

    // Clear existing catalogs
    await Catalog.deleteMany({});

    await Catalog.insertMany(catalogData);
    console.log("Catalog imported successfully");
  } catch (error) {
    console.error("Error importing catalog:", error);
  }
};

// Main import function
const importAll = async () => {
  await connectDB();

  console.log("Starting data import...");

  await importUsers();
  await importProducts();
  await importFAQ();
  await importBlog();
  await importHero();
  await importCatalog();

  console.log("All data imported successfully!");
  process.exit(0);
};

// Run import
importAll();
