import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { TaskController } from '../controllers/taskController.js';

const router = express.Router();

// Schémas de validation pour les tâches
const taskSchemas = {
  create: {
    title: 'string|required',
    description: 'string',
    project_id: 'number|required',
    status: 'string|valid:planning,in_progress,completed,cancelled',
    priority: 'string|valid:low,medium,high,urgent',
    due_date: 'date',
    estimated_hours: 'number'
  },
  update: {
    title: 'string',
    description: 'string',
    project_id: 'number',
    status: 'string|valid:planning,in_progress,completed,cancelled',
    priority: 'string|valid:low,medium,high,urgent',
    due_date: 'date',
    estimated_hours: 'number',
    actual_hours: 'number'
  },
  updateStatus: {
    status: 'string|required|valid:planning,in_progress,completed,cancelled'
  },
  updatePriority: {
    priority: 'string|required|valid:low,medium,high,urgent'
  }
};

// Routes publiques (protégées par authentification)
router.get('/', authenticateToken, TaskController.getTasks);
router.get('/stats', authenticateToken, TaskController.getTaskStats);
router.get('/overdue', authenticateToken, TaskController.getOverdueTasks);
router.get('/today', authenticateToken, TaskController.getTodayTasks);
router.get('/status/:status', authenticateToken, TaskController.getTasksByStatus);
router.get('/project/:projectId', authenticateToken, TaskController.getTasksByProject);
router.get('/:id', authenticateToken, TaskController.getTask);

// Routes protégées avec validation
router.post('/', authenticateToken, validate(taskSchemas.create), TaskController.createTask);
router.put('/:id', authenticateToken, validate(taskSchemas.update), TaskController.updateTask);
router.patch('/:id/status', authenticateToken, validate(taskSchemas.updateStatus), TaskController.updateTaskStatus);
router.patch('/:id/priority', authenticateToken, validate(taskSchemas.updatePriority), TaskController.updateTaskPriority);
router.delete('/:id', authenticateToken, TaskController.deleteTask);

export default router;
