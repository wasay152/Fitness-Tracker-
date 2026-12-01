import {Router} from 'express';
import {getWater,setWater} from '../controllers/waterController.js';
import {protect} from '../middleware/authMiddleware.js';

const router=Router();
router.use(protect);
router.route('/').get(getWater).put(setWater);
export default router;
