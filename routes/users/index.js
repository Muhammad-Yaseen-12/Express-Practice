import express from 'express';
import postUser from './post.js';
import middleware1 from '../../middleware/user.js';
const router = express.Router();
router.post('/', middleware1, postUser)
export default router;