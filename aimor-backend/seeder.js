import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "./src/models/Category.js";
import Product from "./src/models/Product.js";

dotenv.config();

const categoriesData = [
  { name: "Hoodies", description: "Premium heavyweight hoodies" },
  { name: "Oversized T-Shirts", description: "Relaxed fit dropped-shoulder tees" },
  { name: "Sweatshirts", description: "French terry minimal sweatshirts" },
  { name: "Tracksuits", description: "Coordinated premium fleece tracksuits" },
];

const productsData = [
  {
    name: "Obsidian Oversized Hoodie",
    description: "Premium heavyweight hoodie crafted from 400GSM cotton. Structured silhouette with an oversized fit.",
    price: 8500,
    discountPrice: 6800,
    stock: 25,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Charcoal"],
    images: [
      {
        public_id: "aimor/products/hoodie1",
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
      },
    ],
    featured: true,
  },
  {
    name: "Monochrome Oversized Tee",
    description: "Ultra-soft 230GSM oversized tee. Dropped shoulders and extended length for the perfect street silhouette.",
    price: 3500,
    discountPrice: 2800,
    stock: 40,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Black", "Grey"],
    images: [
      {
        public_id: "aimor/products/tee1",
        url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      },
    ],
    featured: true,
  },
  {
    name: "Phantom Sweatshirt",
    description: "Heavyweight French terry sweatshirt with minimal branding. Built for the streets, refined for everywhere else.",
    price: 6500,
    discountPrice: 0,
    stock: 18,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Off-White"],
    images: [
      {
        public_id: "aimor/products/sweat1",
        url: "https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=600&q=80",
      },
    ],
    featured: true,
  },
  {
    name: "Shadow Tracksuit",
    description: "Coordinated tracksuit set in premium tech fleece. Tapered joggers with matching zip-up jacket.",
    price: 14000,
    discountPrice: 11500,
    stock: 12,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    images: [
      {
        public_id: "aimor/products/track1",
        url: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80",
      },
    ],
    featured: true,
  },
];

const seedDB = async () => {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Database connected successfully!");

    // Clear existing data
    console.log("🧹 Clearing existing products and categories...");
    await Product.deleteMany({});
    await Category.deleteMany({});

    // Seed Categories
    console.log("🌱 Seeding categories...");
    const createdCategories = await Category.create(categoriesData);
    console.log(`✅ Seeded ${createdCategories.length} categories.`);

    // Map categories to products
    const productsToSeed = productsData.map((prod, index) => {
      // Rotate categories
      const category = createdCategories[index % createdCategories.length];
      return {
        ...prod,
        category: category._id,
      };
    });

    // Seed Products
    console.log("🌱 Seeding products...");
    const createdProducts = await Product.create(productsToSeed);
    console.log(`✅ Seeded ${createdProducts.length} products.`);

    console.log("🎉 Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

seedDB();
