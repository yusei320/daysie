import { Client } from '../models/Client.js';

export const ClientController = {
  // Obtenir tous les clients
  async getClients(req, res) {
    try {
      const userId = req.user.id;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const search = req.query.search || '';

      const clients = await Client.findByUserId(userId, page, limit, search);
      const total = await Client.countByUserId(userId, search);
      const totalPages = Math.ceil(total / limit);

      res.json({
        success: true,
        data: {
          clients,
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
      console.error('Erreur getClients:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des clients'
      });
    }
  },

  // Obtenir un client par ID
  async getClient(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const client = await Client.findById(id);

      if (!client) {
        return res.status(404).json({
          success: false,
          message: 'Client non trouvé'
        });
      }

      if (client.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      res.json({
        success: true,
        data: { client }
      });
    } catch (error) {
      console.error('Erreur getClient:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération du client'
      });
    }
  },

  // Créer un nouveau client
  async createClient(req, res) {
    try {
      const userId = req.user.id;
      const clientData = { ...req.body, user_id: userId };

      // Vérifier si l'email existe déjà
      if (clientData.email) {
        const emailExists = await Client.emailExists(clientData.email, userId);
        if (emailExists) {
          return res.status(400).json({
            success: false,
            message: 'Cet email est déjà utilisé par un autre client'
          });
        }
      }

      const client = await Client.create(clientData);

      res.status(201).json({
        success: true,
        message: 'Client créé avec succès',
        data: { client }
      });
    } catch (error) {
      console.error('Erreur createClient:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la création du client'
      });
    }
  },

  // Mettre à jour un client
  async updateClient(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Vérifier si le client existe et appartient à l'utilisateur
      const existingClient = await Client.findById(id);
      if (!existingClient) {
        return res.status(404).json({
          success: false,
          message: 'Client non trouvé'
        });
      }

      if (existingClient.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      // Vérifier si l'email existe déjà (si modifié)
      if (req.body.email && req.body.email !== existingClient.email) {
        const emailExists = await Client.emailExists(req.body.email, userId, id);
        if (emailExists) {
          return res.status(400).json({
            success: false,
            message: 'Cet email est déjà utilisé par un autre client'
          });
        }
      }

      const client = await Client.update(id, req.body);

      res.json({
        success: true,
        message: 'Client mis à jour avec succès',
        data: { client }
      });
    } catch (error) {
      console.error('Erreur updateClient:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la mise à jour du client'
      });
    }
  },

  // Supprimer un client
  async deleteClient(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Vérifier si le client existe et appartient à l'utilisateur
      const existingClient = await Client.findById(id);
      if (!existingClient) {
        return res.status(404).json({
          success: false,
          message: 'Client non trouvé'
        });
      }

      if (existingClient.user_id !== userId) {
        return res.status(403).json({
          success: false,
          message: 'Accès non autorisé'
        });
      }

      const deleted = await Client.delete(id);

      if (!deleted) {
        return res.status(500).json({
          success: false,
          message: 'Erreur lors de la suppression du client'
        });
      }

      res.json({
        success: true,
        message: 'Client supprimé avec succès'
      });
    } catch (error) {
      console.error('Erreur deleteClient:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la suppression du client'
      });
    }
  },

  // Obtenir les statistiques des clients
  async getClientStats(req, res) {
    try {
      const userId = req.user.id;
      const stats = await Client.getStats(userId);

      res.json({
        success: true,
        data: { stats }
      });
    } catch (error) {
      console.error('Erreur getClientStats:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des statistiques'
      });
    }
  }
};
