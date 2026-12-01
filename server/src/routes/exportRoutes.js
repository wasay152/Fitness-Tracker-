import {Router} from 'express';
import {exportCsv} from '../controllers/exportController.js';
import {protect} from '../middleware/authMiddleware.js';

const router=Router();
router.get('/:type',protect,exportCsv);
export default router;
