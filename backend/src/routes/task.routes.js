import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { createTask, getTasksByProject, updateTask, moveTask } from '../controllers/task.controller.js';

const router = Router();
router.use(protect);

router.post('/', createTask);
router.get('/project/:projectId', getTasksByProject);
router.put('/:id', updateTask);
router.patch('/:id/move', moveTask);

export default router;
