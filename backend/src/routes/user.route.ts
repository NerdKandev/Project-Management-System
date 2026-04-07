import express from 'express';
import { register, login } from '../controllers/user.controller';

const router = express.Router();

/**
 * [PUBLIC ROUTES]
 * Khi Frontend gọi /register, trước tiên nhảy vào validate() của Zod, nếu ổn mới nhảy vào logic .register
 */
router.post('/register', register);
router.post('/login', login);

export default router;
