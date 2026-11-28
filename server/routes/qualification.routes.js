import express from 'express';
import ctrl from '../controllers/qualification.controller.js';
import { requireSignin, requireAdmin } from '../controllers/auth.controller.js';

const router = express.Router();

router
  .route('/api/qualifications')
  .get(ctrl.list)
  .post(requireSignin, requireAdmin, ctrl.create)
  .delete(requireSignin, requireAdmin, ctrl.removeAll);

router
  .route('/api/qualifications/:id')
  .get(ctrl.read)
  .put(requireSignin, requireAdmin, ctrl.update)
  .delete(requireSignin, requireAdmin, ctrl.remove);

export default router;
