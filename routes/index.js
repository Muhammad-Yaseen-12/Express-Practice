import express from 'express';
import user from './users/index.js';
import product from './products/index.js';

const router = express.Router();
router.use('/user',user)
router.use('/products',product)
export default router;