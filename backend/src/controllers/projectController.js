import { Project } from '../models/Project.js';

export const ProjectController = {
  // Obtenir tous les projets
  async getProjects(req, res) {
    try {
      const userId = req.user.id;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const search = req.query.search || '';
      const status = req.query.status || '';

      const projects = await Project.findByUserId(userId, page, limit, search, status);
      const total = await Project.countByUserId(userId, search, status);
      const totalPages = Math.ceil(total / limit);

      res.json({
        success: true,
        data: {
          projects,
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
      console.error('Erreur getProjects:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des projets'
      });
    }
  },

  // Obtenir un projet par ID
  async getProject(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const project = await Project.findById(id);

      if (!project) {
        return res.status(404).json({
          success: false,
          message: 'Projet non trouvé'
        });
      }

      if (project.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      // Ajouter le progrès du projet
      const progress = await Project.getProgress(id);
      project.progress = progress;

      res.json({
        success: true,
        data: { project }
      });
    } catch (error) {
      console.error('Erreur getProject:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération du projet'
      });
    }
  },

  // Créer un nouveau projet
  async createProject(req, res) {
    try {
      const userId = req.user.id;
      const projectData = { ...req.body, user_id: userId };

      const project = await Project.create(projectData);

      res.status(201).json({
        success: true,
        message: 'Projet créé avec succès',
        data: { project }
      });
    } catch (error) {
      console.error('Erreur createProject:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la création du projet'
      });
    }
  },

  // Mettre à jour un projet
  async updateProject(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Vérifier si le projet existe et appartient à l'utilisateur
      const existingProject = await Project.findById(id);
      if (!existingProject) {
        return res.status(404).json({
          success: false,
          message: 'Projet non trouvé'
        });
      }

      if (existingProject.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      const project = await Project.update(id, req.body);

      res.json({
        success: true,
        message: 'Projet mis à jour avec succès',
        data: { project }
      });
    } catch (error) {
      console.error('Erreur updateProject:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la mise à jour du projet'
      });
    }
  },

  // Supprimer un projet
  async deleteProject(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Vérifier si le projet existe et appartient à l'utilisateur
      const existingProject = await Project.findById(id);
      if (!existingProject) {
        return res.status(404).json({
          success: false,
          message: 'Projet non trouvé'
        });
      }

      if (existingProject.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      const deleted = await Project.delete(id);

      if (!deleted) {
        return res.status(500).json({
          success: false,
          message: 'Erreur lors de la suppression du projet'
        });
      }

      res.json({
        success: true,
        message: 'Projet supprimé avec succès'
      });
    } catch (error) {
      console.error('Erreur deleteProject:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la suppression du projet'
      });
    }
  },

  // Mettre à jour le statut d'un projet
  async updateProjectStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const userId = req.user.id;

      // Vérifier si le projet existe et appartient à l'utilisateur
      const existingProject = await Project.findById(id);
      if (!existingProject) {
        return res.status(404).json({
          success: false,
          message: 'Projet non trouvé'
        });
      }

      if (existingProject.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      const project = await Project.updateStatus(id, status);

      res.json({
        success: true,
        message: 'Statut du projet mis à jour avec succès',
        data: { project }
      });
    } catch (error) {
      console.error('Erreur updateProjectStatus:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la mise à jour du statut'
      });
    }
  },

  // Obtenir les projets par client
  async getProjectsByClient(req, res) {
    try {
      const { clientId } = req.params;
      const userId = req.user.id;

      const projects = await Project.findByClientId(clientId, userId);

      res.json({
        success: true,
        data: { projects }
      });
    } catch (error) {
      console.error('Erreur getProjectsByClient:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des projets du client'
      });
    }
  },

  // Obtenir les statistiques des projets
  async getProjectStats(req, res) {
    try {
      const userId = req.user.id;
      const stats = await Project.getStats(userId);

      res.json({
        success: true,
        data: { stats }
      });
    } catch (error) {
      console.error('Erreur getProjectStats:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des statistiques'
      });
    }
  }
};
