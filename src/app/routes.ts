import { Router, json } from 'express';
import authRoutes from './auth/routes';
import userRoutes from './users/routes';
import chatRoutes from './chat/route';
import mailerRoutes from './mailer/routes';

const router = Router();

router.use(json());
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/chat', chatRoutes);
router.use('/email', mailerRoutes);

export default router;