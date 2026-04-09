import { getDatabase, run, get, all } from '../config/database.js';

export class Task {
  // Créer une nouvelle tâche
  static async create(taskData) {
    const { title, description, project_id, status, priority, due_date, estimated_hours, user_id } = taskData;
    
    const result = await run(
      `INSERT INTO tasks (title, description, project_id, status, priority, due_date, estimated_hours, user_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, project_id, status, priority, due_date, estimated_hours, user_id]
    );
    
    return this.findById(result.id);
  }

  // Trouver une tâche par ID
  static async findById(id) {
    return await get(
      `SELECT t.*, p.name as project_name, c.name as client_name 
       FROM tasks t 
       JOIN projects p ON t.project_id = p.id 
       JOIN clients c ON p.client_id = c.id 
       WHERE t.id = ?`,
      [id]
    );
  }

  // Trouver toutes les tâches d'un utilisateur
  static async findByUserId(userId, page = 1, limit = 20, search = '', status = '', priority = '') {
    const offset = (page - 1) * limit;
    
    let query = `
      SELECT t.*, p.name as project_name, c.name as client_name 
      FROM tasks t 
      JOIN projects p ON t.project_id = p.id 
      JOIN clients c ON p.client_id = c.id 
      WHERE t.user_id = ?
    `;
    let params = [userId];
    
    if (search) {
      query += ' AND (t.title LIKE ? OR t.description LIKE ? OR p.name LIKE ?)';
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam, searchParam);
    }
    
    if (status) {
      query += ' AND t.status = ?';
      params.push(status);
    }
    
    if (priority) {
      query += ' AND t.priority = ?';
      params.push(priority);
    }
    
    query += ' ORDER BY t.created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);
    
    return await all(query, params);
  }

  // Compter le nombre total de tâches
  static async countByUserId(userId, search = '', status = '', priority = '') {
    let query = 'SELECT COUNT(*) as count FROM tasks WHERE user_id = ?';
    let params = [userId];
    
    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam);
    }
    
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    
    if (priority) {
      query += ' AND priority = ?';
      params.push(priority);
    }
    
    const result = await get(query, params);
    return result.count;
  }

  // Mettre à jour une tâche
  static async update(id, taskData) {
    const { title, description, project_id, status, priority, due_date, estimated_hours, actual_hours } = taskData;
    
    await run(
      `UPDATE tasks 
       SET title = ?, description = ?, project_id = ?, status = ?, priority = ?, 
           due_date = ?, estimated_hours = ?, actual_hours = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [title, description, project_id, status, priority, due_date, estimated_hours, actual_hours, id]
    );
    
    return this.findById(id);
  }

  // Supprimer une tâche
  static async delete(id) {
    const result = await run('DELETE FROM tasks WHERE id = ?', [id]);
    return result.changes > 0;
  }

  // Obtenir les statistiques des tâches
  static async getStats(userId) {
    const total = await get('SELECT COUNT(*) as count FROM tasks WHERE user_id = ?', [userId]);
    const completed = await get('SELECT COUNT(*) as count FROM tasks WHERE user_id = ? AND status = "completed"', [userId]);
    const inProgress = await get('SELECT COUNT(*) as count FROM tasks WHERE user_id = ? AND status = "in_progress"', [userId]);
    const overdue = await get(`
      SELECT COUNT(*) as count 
      FROM tasks 
      WHERE user_id = ? AND status != "completed" AND due_date < date('now')
    `, [userId]);
    
    const recent = await all(
      `SELECT t.*, p.name as project_name 
       FROM tasks t 
       JOIN projects p ON t.project_id = p.id 
       WHERE t.user_id = ? 
       ORDER BY t.created_at DESC 
       LIMIT 5`,
      [userId]
    );
    
    return {
      total: total.count,
      completed: completed.count,
      inProgress: inProgress.count,
      overdue: overdue.count,
      recent
    };
  }

  // Obtenir les tâches par projet
  static async findByProjectId(projectId, userId) {
    return await all(
      `SELECT t.*, p.name as project_name 
       FROM tasks t 
       JOIN projects p ON t.project_id = p.id 
       WHERE t.project_id = ? AND t.user_id = ? 
       ORDER BY t.priority DESC, t.created_at ASC`,
      [projectId, userId]
    );
  }

  // Mettre à jour le statut d'une tâche
  static async updateStatus(id, status) {
    await run(
      'UPDATE tasks SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );
    return this.findById(id);
  }

  // Mettre à jour la priorité d'une tâche
  static async updatePriority(id, priority) {
    await run(
      'UPDATE tasks SET priority = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [priority, id]
    );
    return this.findById(id);
  }

  // Obtenir les tâches par statut (pour Kanban)
  static async findByStatus(userId, status) {
    return await all(
      `SELECT t.*, p.name as project_name, c.name as client_name 
       FROM tasks t 
       JOIN projects p ON t.project_id = p.id 
       JOIN clients c ON p.client_id = c.id 
       WHERE t.user_id = ? AND t.status = ? 
       ORDER BY t.priority DESC, t.created_at ASC`,
      [userId, status]
    );
  }

  // Obtenir les tâches en retard
  static async getOverdueTasks(userId) {
    return await all(
      `SELECT t.*, p.name as project_name, c.name as client_name 
       FROM tasks t 
       JOIN projects p ON t.project_id = p.id 
       JOIN clients c ON p.client_id = c.id 
       WHERE t.user_id = ? AND t.status != "completed" AND t.due_date < date('now')
       ORDER BY t.due_date ASC`,
      [userId]
    );
  }

  // Obtenir les tâches du jour
  static async getTodayTasks(userId) {
    return await all(
      `SELECT t.*, p.name as project_name, c.name as client_name 
       FROM tasks t 
       JOIN projects p ON t.project_id = p.id 
       JOIN clients c ON p.client_id = c.id 
       WHERE t.user_id = ? AND (t.due_date = date('now') OR t.created_at = date('now'))
       ORDER BY t.priority DESC, t.created_at ASC`,
      [userId]
    );
  }
}
