import express from 'express';
import { orderCreate, viewOrder } from '../controllers/order/order.js';

const router = express.Router();

router.post('/buy', orderCreate);
router.get('/user/:id', viewOrder);

export default router;
