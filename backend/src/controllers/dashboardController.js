import { getDatabase, get, all } from '../config/database.js';

export const DashboardController = {
  // Obtenir les statistiques du dashboard
  async getStats(req, res) {
    try {
      const db = await getDatabase();
      const userId = req.user.id;

      // Compter les clients
      const clientRow = await get('SELECT COUNT(*) as count FROM clients WHERE user_id = ?', [userId]);
      const clientCount = clientRow.count;

      // Compter les projets
      const projectRow = await get('SELECT COUNT(*) as count FROM projects WHERE user_id = ?', [userId]);
      const projectCount = projectRow.count;

      // Compter les tâches actives
      const taskRow = await get('SELECT COUNT(*) as count FROM tasks WHERE user_id = ? AND status != "completed"', [userId]);
      const taskCount = taskRow.count;

      // Calculer le chiffre d'affaires total
      const revenueRow = await get(
        `SELECT COALESCE(SUM(amount), 0) as total 
         FROM transactions 
         WHERE user_id = ? AND type = 'income'`,
        [userId]
      );
      const revenue = revenueRow.total;

      // Projets récents
      const recentProjects = await all(
        `SELECT p.*, c.name as client_name 
         FROM projects p 
         JOIN clients c ON p.client_id = c.id 
         WHERE p.user_id = ? 
         ORDER BY p.created_at DESC 
         LIMIT 5`,
        [userId]
      );

      // Tâches récentes
      const recentTasks = await all(
        `SELECT t.*, p.name as project_name 
         FROM tasks t 
         JOIN projects p ON t.project_id = p.id 
         WHERE t.user_id = ? 
         ORDER BY t.created_at DESC 
         LIMIT 5`,
        [userId]
      );

      res.json({
        success: true,
        data: {
          stats: {
            clients: clientCount,
            projects: projectCount,
            tasks: taskCount,
            revenue: revenue
          },
          recentProjects,
          recentTasks
        }
      });

    } catch (error) {
      console.error('Erreur dashboard stats:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des statistiques'
      });
    }
  }
};
