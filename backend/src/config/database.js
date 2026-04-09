import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db = null;

export const getDatabase = async () => {
  if (!db) {
    const dbPath = process.env.DATABASE_URL || path.join(__dirname, '../../database/techservice.db');
    
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database
    });

    // Activer les contraintes foreign keys
    await db.exec('PRAGMA foreign_keys = ON');
    
    console.log('✅ Base de données connectée');
  }
  return db;
};

export const closeDatabase = async () => {
  if (db) {
    await db.close();
    db = null;
    console.log('✅ Base de données fermée');
  }
};

// Helpers pour les requêtes
export const run = async (sql, params = []) => {
  const database = await getDatabase();
  const result = await database.run(sql, params);
  return { id: result.lastID, changes: result.changes };
};

export const get = async (sql, params = []) => {
  const database = await getDatabase();
  return await database.get(sql, params);
};

export const all = async (sql, params = []) => {
  const database = await getDatabase();
  return await database.all(sql, params);
};
