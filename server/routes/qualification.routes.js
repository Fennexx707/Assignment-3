import express from 'express';
import ctrl from '../controllers/qualification.controller.js';
import { requireSignin } from '../controllers/auth.controller.js';

const router = express.Router();

router
  .route('/api/qualifications')
  .get(ctrl.list)
  .post(requireSignin, ctrl.create)
  .delete(requireSignin, ctrl.removeAll);

router
  .route('/api/qualifications/:id')
  .get(ctrl.read)
  .put(requireSignin, ctrl.update)
  .delete(requireSignin, ctrl.remove);

export default router;
