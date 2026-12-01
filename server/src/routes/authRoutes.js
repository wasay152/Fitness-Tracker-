import {Router} from 'express';
import {register,login} from '../controllers/authController.js';
import rateLimiter from '../middleware/rateLimiter.js';

const router=Router();
router.post('/register',rateLimiter(30,10*60*1000),register);
router.post('/login',rateLimiter(30,10*60*1000),login);
export default router;
