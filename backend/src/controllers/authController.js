import { User } from '../models/User.js';
import { generateToken } from '../config/auth.js';
import { run } from '../config/database.js';

export class AuthController {
  static async register(req, res) {
    try {
      const { email, password, name, role } = req.body;
      
      const user = await User.create({ email, password, name, role });
      
      // Générer le token
      const token = generateToken({ userId: user.id, email: user.email });
      
      // Enregistrer dans l'historique
      await run(
        'INSERT INTO history (action, entity_type, entity_id, user_id, details, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?)',
        ['create', 'user', user.id, user.id, 'Inscription utilisateur', req.ip, req.get('User-Agent')]
      );
      
      res.status(201).json({
        success: true,
        message: 'Compte créé avec succès',
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
          },
          token
        }
      });
    } catch (error) {
      console.error('Erreur inscription:', error);
      res.status(400).json({
        success: false,
        message: error.message || 'Erreur lors de la création du compte'
      });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      
      const user = await User.verifyPassword(email, password);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Email ou mot de passe incorrect'
        });
      }
      
      // Générer le token
      const token = generateToken({ userId: user.id, email: user.email });
      
      // Enregistrer dans l'historique
      await run(
        'INSERT INTO history (action, entity_type, entity_id, user_id, details, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?)',
        ['login', 'user', user.id, user.id, 'Connexion utilisateur', req.ip, req.get('User-Agent')]
      );
      
      res.json({
        success: true,
        message: 'Connexion réussie',
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
          },
          token
        }
      });
    } catch (error) {
      console.error('Erreur connexion:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur serveur'
      });
    }
  }

  static async getProfile(req, res) {
    try {
      const user = await User.findById(req.user.id);
      
      res.json({
        success: true,
        data: { user }
      });
    } catch (error) {
      console.error('Erreur profil:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur serveur'
      });
    }
  }

  static async updateProfile(req, res) {
    try {
      const { name, email, avatar } = req.body;
      
      const user = await User.update(req.user.id, { name, email, avatar });
      
      // Enregistrer dans l'historique
      await run(
        'INSERT INTO history (action, entity_type, entity_id, user_id, details, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?)',
        ['update', 'user', user.id, user.id, 'Mise à jour profil', req.ip, req.get('User-Agent')]
      );
      
      res.json({
        success: true,
        message: 'Profil mis à jour',
        data: { user }
      });
    } catch (error) {
      console.error('Erreur mise à jour profil:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Erreur lors de la mise à jour'
      });
    }
  }

  static async changePassword(req, res) {
    try {
      const { currentPassword, newPassword } = req.body;
      
      // Vérifier le mot de passe actuel
      const user = await User.verifyPassword(req.user.email, currentPassword);
      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Mot de passe actuel incorrect'
        });
      }
      
      // Mettre à jour le mot de passe
      await User.updatePassword(req.user.id, newPassword);
      
      // Enregistrer dans l'historique
      await run(
        'INSERT INTO history (action, entity_type, entity_id, user_id, details, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?)',
        ['update', 'user', req.user.id, req.user.id, 'Changement mot de passe', req.ip, req.get('User-Agent')]
      );
      
      res.json({
        success: true,
        message: 'Mot de passe changé avec succès'
      });
    } catch (error) {
      console.error('Erreur changement mot de passe:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur serveur'
      });
    }
  }

  static async deleteAccount(req, res) {
    try {
      const { password } = req.body;
      
      // Vérifier le mot de passe
      const user = await User.verifyPassword(req.user.email, password);
      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Mot de passe incorrect'
        });
      }
      
      // Supprimer toutes les données associées à l'utilisateur
      await User.deleteWithRelations(req.user.id);
      
      res.json({
        success: true,
        message: 'Compte supprimé avec succès'
      });
    } catch (error) {
      console.error('Erreur suppression compte:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la suppression du compte'
      });
    }
  }
}
