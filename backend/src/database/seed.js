import { getDatabase, run, get, all } from '../config/database.js';
import bcrypt from 'bcrypt';

export const seedData = async () => {
  const db = await getDatabase();
  
  try {
    console.log('Création des données de test...');
    
    // Créer un utilisateur de test
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    await run(
      `INSERT OR IGNORE INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)`,
      ['demo@techservice.com', hashedPassword, 'Utilisateur Demo', 'user']
    );

    // Récupérer l'ID de l'utilisateur
    const userRow = await get('SELECT id FROM users WHERE email = ?', ['demo@techservice.com']);
    const userId = userRow.id;

    // Créer des clients de test
    const clients = [
      { name: 'Client A', email: 'clientA@example.com', phone: '0123456789', company: 'Société A', siret: '12345678901234' },
      { name: 'Client B', email: 'clientB@example.com', phone: '0234567890', company: 'Entreprise B', siret: '23456789012345' },
      { name: 'Client C', email: 'clientC@example.com', phone: '0345678901', company: 'SARL C', siret: '34567890123456' },
      { name: 'Client D', email: 'clientD@example.com', phone: '0456789012', company: 'EURL D', siret: '45678901234567' },
      { name: 'Client E', email: 'clientE@example.com', phone: '0567890123', company: 'SA E', siret: '56789012345678' }
    ];

    for (const client of clients) {
      await run(
        `INSERT OR IGNORE INTO clients (name, email, phone, company, siret, user_id) VALUES (?, ?, ?, ?, ?, ?)`,
        [client.name, client.email, client.phone, client.company, client.siret, userId]
      );
    }

    // Récupérer les IDs des clients
    const clientRows = await all('SELECT id FROM clients WHERE user_id = ?', [userId]);
    const clientIds = clientRows.map(row => row.id);

    // Créer des projets de test
    const projects = [
      { name: 'Site Web Client A', description: 'Développement site e-commerce', client_id: clientIds[0], status: 'in_progress', priority: 'high', budget: 5000 },
      { name: 'Application Mobile', description: 'App iOS/Android', client_id: clientIds[1], status: 'planning', priority: 'medium', budget: 8000 },
      { name: 'Refonte Site B', description: 'Migration vers nouvelle technologie', client_id: clientIds[1], status: 'completed', priority: 'low', budget: 3000 },
      { name: 'API Client C', description: 'Développement API REST', client_id: clientIds[2], status: 'in_progress', priority: 'high', budget: 6000 },
      { name: 'Maintenance Client D', description: 'Support technique mensuel', client_id: clientIds[3], status: 'in_progress', priority: 'medium', budget: 1500 },
      { name: 'Dashboard Client E', description: 'Tableau de bord analytique', client_id: clientIds[4], status: 'planning', priority: 'urgent', budget: 4000 }
    ];

    for (const project of projects) {
      await run(
        `INSERT OR IGNORE INTO projects (name, description, client_id, status, priority, budget, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [project.name, project.description, project.client_id, project.status, project.priority, project.budget, userId]
      );
    }

    // Récupérer les IDs des projets
    const projectRows = await all('SELECT id FROM projects WHERE user_id = ?', [userId]);
    const projectIds = projectRows.map(row => row.id);

    // Créer des tâches de test
    const tasks = [
      { title: 'Design Homepage', description: 'Créer maquette page accueil', project_id: projectIds[0], status: 'completed', priority: 'high' },
      { title: 'Intégration Frontend', description: 'Développer interface utilisateur', project_id: projectIds[0], status: 'in_progress', priority: 'high' },
      { title: 'Backend API', description: 'Développer endpoints API', project_id: projectIds[0], status: 'in_progress', priority: 'medium' },
      { title: 'Tests Unitaires', description: 'Écrire tests automatisés', project_id: projectIds[1], status: 'planning', priority: 'medium' },
      { title: 'Documentation', description: 'Rédiger documentation technique', project_id: projectIds[1], status: 'planning', priority: 'low' },
      { title: 'Déploiement', description: 'Mise en production', project_id: projectIds[2], status: 'completed', priority: 'high' },
      { title: 'Base de données', description: 'Conception schéma BDD', project_id: projectIds[3], status: 'completed', priority: 'high' },
      { title: 'Authentification', description: 'Implémenter login/register', project_id: projectIds[3], status: 'in_progress', priority: 'medium' },
      { title: 'Support Mensuel', description: 'Intervention maintenance', project_id: projectIds[4], status: 'in_progress', priority: 'medium' },
      { title: 'Rapports', description: 'Générer rapports mensuels', project_id: projectIds[4], status: 'planning', priority: 'low' },
      { title: 'Analyse Besoins', description: 'Atelier avec client', project_id: projectIds[5], status: 'completed', priority: 'high' },
      { title: 'Maquette Dashboard', description: 'Design tableau de bord', project_id: projectIds[5], status: 'in_progress', priority: 'urgent' }
    ];

    for (const task of tasks) {
      await run(
        `INSERT OR IGNORE INTO tasks (title, description, project_id, status, priority, user_id) VALUES (?, ?, ?, ?, ?, ?)`,
        [task.title, task.description, task.project_id, task.status, task.priority, userId]
      );
    }

    // Créer des transactions de test
    const transactions = [
      { description: 'Acompte Site Web', amount: 2500, type: 'income', category: 'revenu_projet' },
      { description: 'Paiement Final Site Web', amount: 2500, type: 'income', category: 'revenu_projet' },
      { description: 'Acompte Application', amount: 4000, type: 'income', category: 'revenu_projet' },
      { description: 'Refonte Site B', amount: 3000, type: 'income', category: 'revenu_projet' },
      { description: 'API Client C', amount: 3000, type: 'income', category: 'revenu_projet' },
      { description: 'Maintenance Mensuel', amount: 1500, type: 'income', category: 'maintenance' },
      { description: 'Achat Logiciel', amount: -500, type: 'expense', category: 'logiciel' },
      { description: 'Hébergement', amount: -100, type: 'expense', category: 'hebergement' }
    ];

    for (const transaction of transactions) {
      await run(
        `INSERT OR IGNORE INTO transactions (description, amount, type, category, date, user_id) VALUES (?, ?, ?, ?, date('now'), ?)`,
        [transaction.description, transaction.amount, transaction.type, transaction.category, userId]
      );
    }

    console.log('Données de test créées avec succès !');
    console.log('Utilisateur de test: demo@techservice.com / password123');
    
  } catch (error) {
    console.error('Erreur lors de la création des données de test:', error);
  }
};
