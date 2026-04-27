import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProduct, updateProduct } from '../controllers/product.js';

const router = express.Router();

router.get('/getAllProducts', getAllProducts);
router.get('/getProduct/:id', getProduct);
router.post('/createProduct', createProduct);
router.put('/updateProduct/:id', updateProduct);
router.delete('/deleteProduct/:id', deleteProduct);

export default router;
