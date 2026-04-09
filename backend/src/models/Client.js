import { getDatabase, run, get, all } from '../config/database.js';

export class Client {
  // Créer un nouveau client
  static async create(clientData) {
    const { name, email, phone, address, company, siret, notes, user_id } = clientData;
    
    const result = await run(
      `INSERT INTO clients (name, email, phone, address, company, siret, notes, user_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, address, company, siret, notes, user_id]
    );
    
    return this.findById(result.id);
  }

  // Trouver un client par ID
  static async findById(id) {
    return await get('SELECT * FROM clients WHERE id = ?', [id]);
  }

  // Trouver tous les clients d'un utilisateur
  static async findByUserId(userId, page = 1, limit = 10, search = '') {
    const offset = (page - 1) * limit;
    
    let query = 'SELECT * FROM clients WHERE user_id = ?';
    let params = [userId];
    
    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ? OR company LIKE ?)';
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam, searchParam);
    }
    
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);
    
    return await all(query, params);
  }

  // Compter le nombre total de clients
  static async countByUserId(userId, search = '') {
    let query = 'SELECT COUNT(*) as count FROM clients WHERE user_id = ?';
    let params = [userId];
    
    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ? OR company LIKE ?)';
      const searchParam = `%${search}%`;
      params.push(searchParam, searchParam, searchParam);
    }
    
    const result = await get(query, params);
    return result.count;
  }

  // Mettre à jour un client
  static async update(id, clientData) {
    const { name, email, phone, address, company, siret, notes, status } = clientData;
    
    await run(
      `UPDATE clients 
       SET name = ?, email = ?, phone = ?, address = ?, company = ?, siret = ?, notes = ?, status = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [name, email, phone, address, company, siret, notes, status, id]
    );
    
    return this.findById(id);
  }

  // Supprimer un client
  static async delete(id) {
    const result = await run('DELETE FROM clients WHERE id = ?', [id]);
    return result.changes > 0;
  }

  // Obtenir les statistiques des clients
  static async getStats(userId) {
    const total = await get('SELECT COUNT(*) as count FROM clients WHERE user_id = ?', [userId]);
    const active = await get('SELECT COUNT(*) as count FROM clients WHERE user_id = ? AND status = "active"', [userId]);
    const recent = await all(
      'SELECT * FROM clients WHERE user_id = ? ORDER BY created_at DESC LIMIT 5',
      [userId]
    );
    
    return {
      total: total.count,
      active: active.count,
      recent
    };
  }

  // Vérifier si un email existe déjà
  static async emailExists(email, userId, excludeId = null) {
    let query = 'SELECT id FROM clients WHERE email = ? AND user_id = ?';
    let params = [email, userId];
    
    if (excludeId) {
      query += ' AND id != ?';
      params.push(excludeId);
    }
    
    const result = await get(query, params);
    return !!result;
  }
}
