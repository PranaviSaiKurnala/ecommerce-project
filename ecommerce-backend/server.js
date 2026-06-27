import userRoutes from './routes/userRoutes.js';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'; // 1. Added explicit CORS import
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware Configuration
app.use(cors()); // 2. Enabled CORS so your React UI can fetch data securely
app.use(express.json());
app.use('/api/users', userRoutes);

// Base REST API Routing
app.use('/api/products', productRoutes);

// Fallback Status Route to test in browser/Thunder Client
app.get('/api/status', (req, res) => {
  res.status(200).json({ status: "online", message: "Express backend engine is live!" });
});

// 3. Fire up the server loop FIRST so it never hangs silently
app.listen(PORT, '0.0.0.0', async () => {
  console.log(`==================================================`);
  console.log(`🚀 Server running in development mode on port ${PORT}`);
  console.log(`==================================================`);
  
  // Now try connecting to the database asynchronously
  console.log("🔄 Initializing MongoDB connection sequence...");
  try {
    await connectDB();
  } catch (error) {
    console.error("❌ MongoDB connection failed during boot sequence:", error.message);
  }
});