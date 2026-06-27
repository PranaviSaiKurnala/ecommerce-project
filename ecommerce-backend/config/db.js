import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Explicitly target local IPv4 loopback to avoid network routing issues
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/ecommerce', {
      serverSelectionTimeoutMS: 5000 // Stop waiting after 5 seconds instead of hanging
    });
    console.log(`◈ MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`✕ DATABASE CONNECTION ERROR: ${error.message}`);
    // Keep running so the server doesn't crash, but we see the exact network failure
  }
};

export default connectDB;