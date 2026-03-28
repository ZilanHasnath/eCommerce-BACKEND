import express from 'express';
import { addToCart, cartItemDelete, viewCart } from '../controllers/order/cart.js';

const router = express.Router();


router.post('/addToCart', addToCart);
router.delete('/cartItemDelete/:id', cartItemDelete);
router.get('/myCart/:id', viewCart);


export default router;
