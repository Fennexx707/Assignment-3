import express from 'express';
import ctrl from '../controllers/project.controller.js';
import { requireSignin } from '../controllers/auth.controller.js';

const router = express.Router();

router
  .route('/api/projects')
  .get(ctrl.list)
  .post(requireSignin, ctrl.create)
  .delete(requireSignin, ctrl.removeAll);

router
  .route('/api/projects/:id')
  .get(ctrl.read)
  .put(requireSignin, ctrl.update)
  .delete(requireSignin, ctrl.remove);

export default router;
