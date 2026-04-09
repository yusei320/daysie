import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { DashboardController } from '../controllers/dashboardController.js';

const router = express.Router();

// Route pour les statistiques du dashboard
router.get('/stats', authenticateToken, DashboardController.getStats);

export default router;
