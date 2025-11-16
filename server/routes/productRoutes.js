import express from 'express';
import {
  getProducts,
  getProductsByCategory,
  createOrUpdateProducts,
} from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:category', getProductsByCategory);
router.post('/', createOrUpdateProducts);

export default router;

