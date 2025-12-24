import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { projectMetrics } from '../controllers/report.controller.js';

const router = Router();
router.use(protect);

router.get('/project/:projectId', projectMetrics);

export default router;
