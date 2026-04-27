import express from 'express';
import { createShop, deleteShop, getAllShops, getShop, updateShop } from '../controllers/shop.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.get('/getAllShops', getAllShops);
router.get('/getShop/:id', getShop);
router.post('/createShop', protect, createShop);
router.put('/updateShop/:id', updateShop);
router.delete('/deleteShop/:id', deleteShop);

export default router;
