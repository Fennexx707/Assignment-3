import express from 'express';
import ctrl from '../controllers/contact.controller.js';
import { requireSignin } from '../controllers/auth.controller.js';

const router = express.Router();

router
  .route('/api/contacts')
  .get(requireSignin, ctrl.list)
  .post(ctrl.create)
  .delete(requireSignin, ctrl.removeAll);

router
  .route('/api/contacts/:id')
  .get(requireSignin, ctrl.read)
  .put(requireSignin, ctrl.update)
  .delete(requireSignin, ctrl.remove);

export default router;
