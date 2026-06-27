import express from 'express';
import { getProducts, createProduct } from '../controllers/productController.js';

const router = express.Router();

// Map routes pointing to root address /api/products
router.route('/')
  .get(getProducts)    // Handles catalog fetching, queries, filters, and page shifts
  .post(createProduct); // Handles creating/adding new items to seed your catalog

export default router;