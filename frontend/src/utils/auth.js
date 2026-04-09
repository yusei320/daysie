/**
 * Utilitaires d'authentification
 */

class AuthManager {
  constructor() {
    this.currentUser = null;
    this.isAuthenticated = false;
  }

  // Vérifier si l'utilisateur est authentifié
  async checkAuth() {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        return false;
      }

      const response = await api.getProfile();
      if (response.success) {
        this.currentUser = response.data.user;
        this.isAuthenticated = true;
        return true;
      }
    } catch (error) {
      console.error('Erreur vérification auth:', error);
    }

    // Token invalide, déconnexion
    this.logout();
    return false;
  }

  // Obtenir l'utilisateur courant
  getCurrentUser() {
    return this.currentUser;
  }

  // Déconnexion
  logout() {
    this.currentUser = null;
    this.isAuthenticated = false;
    api.removeToken();
    window.location.href = '/login.html';
  }

  // Vérifier les permissions
  hasRole(role) {
    return this.currentUser && this.currentUser.role === role;
  }

  isAdmin() {
    return this.hasRole('admin');
  }

  // Rediriger si non authentifié
  requireAuth() {
    if (!this.isAuthenticated) {
      window.location.href = '/login.html';
      return false;
    }
    return true;
  }

  // Rediriger si déjà authentifié
  requireGuest() {
    if (this.isAuthenticated) {
      window.location.href = '/dashboard.html';
      return false;
    }
    return true;
  }
}

// Instance globale
const auth = new AuthManager();
window.auth = auth;
