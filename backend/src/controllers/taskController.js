import { Task } from '../models/Task.js';

export const TaskController = {
  // Obtenir toutes les tâches
  async getTasks(req, res) {
    try {
      const userId = req.user.id;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 20;
      const search = req.query.search || '';
      const status = req.query.status || '';
      const priority = req.query.priority || '';

      const tasks = await Task.findByUserId(userId, page, limit, search, status, priority);
      const total = await Task.countByUserId(userId, search, status, priority);
      const totalPages = Math.ceil(total / limit);

      res.json({
        success: true,
        data: {
          tasks,
          pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1
          }
        }
      });
    } catch (error) {
      console.error('Erreur getTasks:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des tâches'
      });
    }
  },

  // Obtenir une tâche par ID
  async getTask(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const task = await Task.findById(id);

      if (!task) {
        return res.status(404).json({
          success: false,
          message: 'Tâche non trouvée'
        });
      }

      if (task.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      res.json({
        success: true,
        data: { task }
      });
    } catch (error) {
      console.error('Erreur getTask:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération de la tâche'
      });
    }
  },

  // Créer une nouvelle tâche
  async createTask(req, res) {
    try {
      const userId = req.user.id;
      const taskData = { ...req.body, user_id: userId };

      const task = await Task.create(taskData);

      res.status(201).json({
        success: true,
        message: 'Tâche créée avec succès',
        data: { task }
      });
    } catch (error) {
      console.error('Erreur createTask:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la création de la tâche'
      });
    }
  },

  // Mettre à jour une tâche
  async updateTask(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Vérifier si la tâche existe et appartient à l'utilisateur
      const existingTask = await Task.findById(id);
      if (!existingTask) {
        return res.status(404).json({
          success: false,
          message: 'Tâche non trouvée'
        });
      }

      if (existingTask.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      const task = await Task.update(id, req.body);

      res.json({
        success: true,
        message: 'Tâche mise à jour avec succès',
        data: { task }
      });
    } catch (error) {
      console.error('Erreur updateTask:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la mise à jour de la tâche'
      });
    }
  },

  // Supprimer une tâche
  async deleteTask(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Vérifier si la tâche existe et appartient à l'utilisateur
      const existingTask = await Task.findById(id);
      if (!existingTask) {
        return res.status(404).json({
          success: false,
          message: 'Tâche non trouvée'
        });
      }

      if (existingTask.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      const deleted = await Task.delete(id);

      if (!deleted) {
        return res.status(500).json({
          success: false,
          message: 'Erreur lors de la suppression de la tâche'
        });
      }

      res.json({
        success: true,
        message: 'Tâche supprimée avec succès'
      });
    } catch (error) {
      console.error('Erreur deleteTask:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la suppression de la tâche'
      });
    }
  },

  // Mettre à jour le statut d'une tâche
  async updateTaskStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const userId = req.user.id;

      // Vérifier si la tâche existe et appartient à l'utilisateur
      const existingTask = await Task.findById(id);
      if (!existingTask) {
        return res.status(404).json({
          success: false,
          message: 'Tâche non trouvée'
        });
      }

      if (existingTask.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      const task = await Task.updateStatus(id, status);

      res.json({
        success: true,
        message: 'Statut de la tâche mis à jour avec succès',
        data: { task }
      });
    } catch (error) {
      console.error('Erreur updateTaskStatus:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la mise à jour du statut'
      });
    }
  },

  // Mettre à jour la priorité d'une tâche
  async updateTaskPriority(req, res) {
    try {
      const { id } = req.params;
      const { priority } = req.body;
      const userId = req.user.id;

      // Vérifier si la tâche existe et appartient à l'utilisateur
      const existingTask = await Task.findById(id);
      if (!existingTask) {
        return res.status(404).json({
          success: false,
          message: 'Tâche non trouvée'
        });
      }

      if (existingTask.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      const task = await Task.updatePriority(id, priority);

      res.json({
        success: true,
        message: 'Priorité de la tâche mise à jour avec succès',
        data: { task }
      });
    } catch (error) {
      console.error('Erreur updateTaskPriority:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la mise à jour de la priorité'
      });
    }
  },

  // Obtenir les tâches par projet
  async getTasksByProject(req, res) {
    try {
      const { projectId } = req.params;
      const userId = req.user.id;

      const tasks = await Task.findByProjectId(projectId, userId);

      res.json({
        success: true,
        data: { tasks }
      });
    } catch (error) {
      console.error('Erreur getTasksByProject:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des tâches du projet'
      });
    }
  },

  // Obtenir les tâches par statut (pour Kanban)
  async getTasksByStatus(req, res) {
    try {
      const { status } = req.params;
      const userId = req.user.id;

      const tasks = await Task.findByStatus(userId, status);

      res.json({
        success: true,
        data: { tasks }
      });
    } catch (error) {
      console.error('Erreur getTasksByStatus:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des tâches'
      });
    }
  },

  // Obtenir les tâches en retard
  async getOverdueTasks(req, res) {
    try {
      const userId = req.user.id;
      const tasks = await Task.getOverdueTasks(userId);

      res.json({
        success: true,
        data: { tasks }
      });
    } catch (error) {
      console.error('Erreur getOverdueTasks:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des tâches en retard'
      });
    }
  },

  // Obtenir les tâches du jour
  async getTodayTasks(req, res) {
    try {
      const userId = req.user.id;
      const tasks = await Task.getTodayTasks(userId);

      res.json({
        success: true,
        data: { tasks }
      });
    } catch (error) {
      console.error('Erreur getTodayTasks:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des tâches du jour'
      });
    }
  },

  // Obtenir les statistiques des tâches
  async getTaskStats(req, res) {
    try {
      const userId = req.user.id;
      const stats = await Task.getStats(userId);

      res.json({
        success: true,
        data: { stats }
      });
    } catch (error) {
      console.error('Erreur getTaskStats:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des statistiques'
      });
    }
  }
};
