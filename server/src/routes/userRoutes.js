import {Router} from 'express';
import {getMe,updateMe,deleteMe} from '../controllers/userController.js';
import {protect} from '../middleware/authMiddleware.js';

const router=Router();
router.use(protect);
router.route('/').get(getMe).put(updateMe).delete(deleteMe);
export default router;
