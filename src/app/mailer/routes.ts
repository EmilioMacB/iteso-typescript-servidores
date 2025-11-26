import { Router } from 'express';
import { sendEmail } from './controller';

const router = Router();

router.get('/', sendEmail);

export default router;
