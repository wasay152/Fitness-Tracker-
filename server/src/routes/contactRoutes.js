import {Router} from 'express';
import {sendMessage} from '../controllers/contactController.js';
import rateLimiter from '../middleware/rateLimiter.js';

const router=Router();
router.post('/',rateLimiter(20,10*60*1000),sendMessage);
export default router;
