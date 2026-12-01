import {Router} from 'express';
import {getPrograms,getTrainers,getPlans} from '../controllers/publicController.js';

const router=Router();
router.get('/programs',getPrograms);
router.get('/trainers',getTrainers);
router.get('/plans',getPlans);
export default router;
