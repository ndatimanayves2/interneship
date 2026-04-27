import express from 'express';
import { createOrder, deleteOrder, getAllOrders, getOrder, updateOrder } from '../controllers/order.js';

const router = express.Router();

router.get('/getAllOrders', getAllOrders);
router.get('/getOrder/:id', getOrder);
router.post('/createOrder', createOrder);
router.put('/updateOrder/:id', updateOrder);
router.delete('/deleteOrder/:id', deleteOrder);

export default router;
