import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    trim: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true, 
    min: 0 
  },
  category: { 
    type: String, 
    required: true, 
    index: true // High-performance single index for fast filtering
  },
  inStock: { 
    type: Boolean, 
    default: true 
  },
  rating: { 
    type: Number, 
    default: 4.5 
  }
}, { timestamps: true }); // Automatically creates 'createdAt' and 'updatedAt' fields

// Create a compound text index to enable searching through titles and descriptions
productSchema.index({ name: 'text', description: 'text' });

const Product = mongoose.model('Product', productSchema);
export default Product;