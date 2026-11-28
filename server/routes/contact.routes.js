import express from 'express';
import ctrl from '../controllers/contact.controller.js';
import { requireSignin, requireAdmin } from '../controllers/auth.controller.js';

const router = express.Router();

router
  .route('/api/contacts')
  .get(requireSignin, requireAdmin, ctrl.list)
  .post(ctrl.create)
  .delete(requireSignin, requireAdmin, ctrl.removeAll);

router
  .route('/api/contacts/:id')
  .get(requireSignin, requireAdmin, ctrl.read)
  .put(requireSignin, requireAdmin, ctrl.update)
  .delete(requireSignin, requireAdmin, ctrl.remove);

export default router;
