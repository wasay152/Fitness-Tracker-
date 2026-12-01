import {Router} from 'express';
import {protect} from '../middleware/authMiddleware.js';

// Builds  GET/POST /  and  GET/PUT/DELETE /:id  from a controller (all routes need login)
export default c=>{
  const router=Router();
  router.use(protect);
  router.route('/').get(c.list).post(c.create);
  router.route('/:id').get(c.getOne).put(c.update).delete(c.remove);
  return router;
};
