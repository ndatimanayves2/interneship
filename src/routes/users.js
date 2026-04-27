import express from 'express';
import { createUser, deleteUser, getAllUsers, singleUser, updateUser } from '../controllers/users.js';
import protect from '../middleware/auth.js';

const userRoutes = express.Router();

userRoutes.get('/getAllUsers', protect,getAllUsers);
userRoutes.post('/createUser', protect,createUser);
userRoutes.get('/singleUser/:id', protect,singleUser);
userRoutes.put('/updateUser/:id',protect, updateUser);
userRoutes.delete('/deleteUser/:id', protect, deleteUser);


export default userRoutes;


