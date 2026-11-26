import express from 'express';
import { protect } from '../middleware/auth.js';
import { getCart, addToCart, updateQuantity, removeItem, clearCart } from '../controllers/cartController.js';

const router = express.Router();

// All cart routes need login
router.use(protect);

router.get('/', getCart);
router.post('/add', addToCart);
router.put('/update/:itemId', updateQuantity);
router.delete('/remove/:itemId', removeItem);
router.delete('/clear', clearCart);

export default router;