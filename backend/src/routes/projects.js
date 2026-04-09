import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { ProjectController } from '../controllers/projectController.js';

const router = express.Router();

// Schémas de validation pour les projets
const projectSchemas = {
  create: {
    name: 'string|required',
    description: 'string',
    client_id: 'number|required',
    status: 'string|valid:planning,in_progress,completed,cancelled',
    priority: 'string|valid:low,medium,high,urgent',
    start_date: 'date',
    end_date: 'date',
    budget: 'number'
  },
  update: {
    name: 'string',
    description: 'string',
    client_id: 'number',
    status: 'string|valid:planning,in_progress,completed,cancelled',
    priority: 'string|valid:low,medium,high,urgent',
    start_date: 'date',
    end_date: 'date',
    budget: 'number'
  },
  updateStatus: {
    status: 'string|required|valid:planning,in_progress,completed,cancelled'
  }
};

// Routes publiques (protégées par authentification)
router.get('/', authenticateToken, ProjectController.getProjects);
router.get('/stats', authenticateToken, ProjectController.getProjectStats);
router.get('/client/:clientId', authenticateToken, ProjectController.getProjectsByClient);
router.get('/:id', authenticateToken, ProjectController.getProject);

// Routes protégées avec validation
router.post('/', authenticateToken, validate(projectSchemas.create), ProjectController.createProject);
router.put('/:id', authenticateToken, validate(projectSchemas.update), ProjectController.updateProject);
router.patch('/:id/status', authenticateToken, validate(projectSchemas.updateStatus), ProjectController.updateProjectStatus);
router.delete('/:id', authenticateToken, ProjectController.deleteProject);

export default router;
