import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Product from './models/productModel.js'; // Adjust filename if it is product.js

dotenv.config();

const dummyProducts = [
  { 
    name: "Pro Mechanical Keyboard", 
    price: 129, 
    description: "RGB backlit tactile switches", 
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500"
  },
  { 
    name: "Wireless Ergonomic Mouse", 
    price: 79, 
    description: "High precision optical sensor", 
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500"
  },
  { 
    name: "Noise Cancelling Headphones", 
    price: 249, 
    description: "Immersive sound with active ANC", 
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  { 
    name: "UltraWide 4K Gaming Monitor", 
    price: 499, 
    description: "144Hz refresh rate curved display", 
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500"
  },
  { 
    name: "Minimalist Leather Backpack", 
    price: 85, 
    description: "Water-resistant premium laptop bag", 
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  { 
    name: "Anodized Aluminum Desk Mat", 
    price: 35, 
    description: "Smooth glide metallic surface mat", 
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1632292224971-0d45778b3617?w=500"
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    await Product.deleteMany();
    console.log("🗑️ Cleaned old products from database.");

    await Product.insertMany(dummyProducts);
    console.log("🎉 Successfully added dummy products into MongoDB!");
    
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

seedDatabase();