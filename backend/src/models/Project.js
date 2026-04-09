import { getDatabase, run, get, all } from '../config/database.js';

export class Project {
  // Créer un nouveau projet
  static async create(projectData) {
    const { name, description, client_id, status, priority, start_date, end_date, budget, user_id } = projectData;
    
    const result = await run(
      `INSERT INTO projects (name, description, client_id, status, priority, start_date, end_date, budget, user_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, description, client_id, status, priority, start_date, end_date, budget, user_id]
    );
    
    return this.findById(result.id);
  }

  // Trouver un projet par ID
  static async findById(id) {
    return await get(
      `SELECT p.*, c.name as client_name, c.company as client_company 
       FROM projects p 
       JOIN clients c ON p.client_id = c.id 
       WHERE p.id = ?`,
      [id]
    );
  }

  // Trouver tous les projets d'un utilisateur
  static async findByUserId(userId, page = 1, limit = 10, search = '', status = '') {
    const offset = (page - 1) * limit;
    
    let query = `
      SELECT p.*, c.name as client_name, c.company as client_company,
             COUNT(t.id) as task_count,
             SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) as completed_tasks
      FROM projects p 
      JOIN clients c ON p.client_id = c.id 
      LEFT JOIN tasks t ON p.id = t.project_id
      WHERE p.user_id = ?
    `;
    let params = [userId];
    
    if (search) {
      query += ' AND (p.name LIKE ? OR p.description LIKE ? OR c.name LIKE ? OR c.company LIKE ?)';
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam, searchParam, searchParam);
    }
    
    if (status) {
      query += ' AND p.status = ?';
      params.push(status);
    }
    
    query += ' GROUP BY p.id ORDER BY p.created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);
    
    return await all(query, params);
  }

  // Compter le nombre total de projets
  static async countByUserId(userId, search = '', status = '') {
    let query = 'SELECT COUNT(*) as count FROM projects WHERE user_id = ?';
    let params = [userId];
    
    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam);
    }
    
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    
    const result = await get(query, params);
    return result.count;
  }

  // Mettre à jour un projet
  static async update(id, projectData) {
    const { name, description, client_id, status, priority, start_date, end_date, budget } = projectData;
    
    await run(
      `UPDATE projects 
       SET name = ?, description = ?, client_id = ?, status = ?, priority = ?, 
           start_date = ?, end_date = ?, budget = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [name, description, client_id, status, priority, start_date, end_date, budget, id]
    );
    
    return this.findById(id);
  }

  // Supprimer un projet
  static async delete(id) {
    const result = await run('DELETE FROM projects WHERE id = ?', [id]);
    return result.changes > 0;
  }

  // Obtenir les statistiques des projets
  static async getStats(userId) {
    const total = await get('SELECT COUNT(*) as count FROM projects WHERE user_id = ?', [userId]);
    const inProgress = await get('SELECT COUNT(*) as count FROM projects WHERE user_id = ? AND status = "in_progress"', [userId]);
    const completed = await get('SELECT COUNT(*) as count FROM projects WHERE user_id = ? AND status = "completed"', [userId]);
    const recent = await all(
      `SELECT p.*, c.name as client_name 
       FROM projects p 
       JOIN clients c ON p.client_id = c.id 
       WHERE p.user_id = ? 
       ORDER BY p.created_at DESC 
       LIMIT 5`,
      [userId]
    );
    
    return {
      total: total.count,
      inProgress: inProgress.count,
      completed: completed.count,
      recent
    };
  }

  // Obtenir les projets par client
  static async findByClientId(clientId, userId) {
    return await all(
      `SELECT p.*, c.name as client_name 
       FROM projects p 
       JOIN clients c ON p.client_id = c.id 
       WHERE p.client_id = ? AND p.user_id = ? 
       ORDER BY p.created_at DESC`,
      [clientId, userId]
    );
  }

  // Mettre à jour le statut d'un projet
  static async updateStatus(id, status) {
    await run(
      'UPDATE projects SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );
    return this.findById(id);
  }

  // Obtenir le progrès d'un projet
  static async getProgress(id) {
    const result = await get(
      `SELECT 
        COUNT(*) as total_tasks,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_tasks,
        ROUND((SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2) as progress_percentage
       FROM tasks 
       WHERE project_id = ?`,
      [id]
    );
    return result;
  }
}
