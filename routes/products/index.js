import express from 'express';
import getProducts from './get.js';
const router = express.Router();
router.get('/',getProducts)
export default router;