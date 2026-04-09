import { get, run, all } from '../config/database.js';
import { hashPassword, comparePassword } from '../config/auth.js';

export class User {
  static async create(userData) {
    const { email, password, name, role = 'user' } = userData;
    
    // Vérifier si l'email existe déjà
    const existingUser = await get('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser) {
      throw new Error('Cet email est déjà utilisé');
    }
    
    // Hasher le mot de passe
    const passwordHash = await hashPassword(password);
    
    const result = await run(
      'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)',
      [email, passwordHash, name, role]
    );
    
    return await this.findById(result.id);
  }
  
  static async findById(id) {
    return await get(
      'SELECT id, email, name, role, avatar, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );
  }
  
  static async findByEmail(email) {
    return await get('SELECT * FROM users WHERE email = ?', [email]);
  }
  
  static async verifyPassword(email, password) {
    const user = await this.findByEmail(email);
    if (!user) {
      return null;
    }
    
    const isValid = await comparePassword(password, user.password_hash);
    if (!isValid) {
      return null;
    }
    
    // Retourner les données utilisateur sans le mot de passe
    const { password_hash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  
  static async update(id, userData) {
    const { name, email, avatar, role } = userData;
    const updates = [];
    const values = [];
    
    if (name) {
      updates.push('name = ?');
      values.push(name);
    }
    if (email) {
      updates.push('email = ?');
      values.push(email);
    }
    if (avatar) {
      updates.push('avatar = ?');
      values.push(avatar);
    }
    if (role) {
      updates.push('role = ?');
      values.push(role);
    }
    
    if (updates.length === 0) {
      return await this.findById(id);
    }
    
    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);
    
    await run(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values);
    return await this.findById(id);
  }
  
  static async updatePassword(id, newPassword) {
    const passwordHash = await hashPassword(newPassword);
    await run(
      'UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [passwordHash, id]
    );
  }
  
  static async delete(id) {
    await run('DELETE FROM users WHERE id = ?', [id]);
  }
  
  static async findAll(limit = 50, offset = 0) {
    return await all(
      'SELECT id, email, name, role, created_at FROM users ORDER BY created_at DESC LIMIT ? OFFSET ?',
      [limit, offset]
    );
  }
  
  static async count() {
    const result = await get('SELECT COUNT(*) as count FROM users');
    return result.count;
  }
}
