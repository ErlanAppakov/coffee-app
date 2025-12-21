import express, { Router } from 'express';
import {
  register,
  login,
  getUser,
  updateUser,
  changePassword,
  createOrder,
  clearOrders,
  getAllUsers,
  resetUserPassword,
  updateUserRole,
} from '../controllers/userController';

const router: Router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/all', getAllUsers);
router.post('/:id/reset-password', resetUserPassword);
router.put('/:id/role', updateUserRole);
router.post('/:id/change-password', changePassword);
router.post('/:id/orders', createOrder);
router.delete('/:id/orders', clearOrders);
router.get('/:id', getUser);
router.put('/:id', updateUser);

export default router;

