import express from 'express';
import ctrl from '../controllers/user.controller.js';
import { requireSignin, hasAuthorization } from '../controllers/auth.controller.js';

const router = express.Router();

// sign up is public, everything else needs a token
router
  .route('/api/users')
  .get(requireSignin, ctrl.list)
  .post(ctrl.create)
  .delete(requireSignin, ctrl.removeAll);

router
  .route('/api/users/:id')
  .get(requireSignin, ctrl.read)
  .put(requireSignin, hasAuthorization, ctrl.update)
  .delete(requireSignin, hasAuthorization, ctrl.remove);

export default router;
