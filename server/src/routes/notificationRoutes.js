import {Router} from 'express';
import {list,markRead} from '../controllers/notificationController.js';
import {protect} from '../middleware/authMiddleware.js';

const router=Router();
router.use(protect);
router.get('/',list);
router.put('/read',markRead);
export default router;
