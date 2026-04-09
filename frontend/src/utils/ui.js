/**
 * Utilitaires d'interface utilisateur
 */

class UIManager {
  // Afficher une notification
  showNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    const bgColor = {
      success: 'bg-success-500',
      error: 'bg-error-500',
      warning: 'bg-warning-500',
      info: 'bg-primary-500'
    }[type] || 'bg-gray-500';

    notification.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-4 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full`;
    notification.innerHTML = `
      <div class="flex items-center">
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} mr-3"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.parentElement.remove()" class="ml-4 hover:opacity-75">
          <i class="fas fa-times"></i>
        </button>
      </div>
    `;

    document.body.appendChild(notification);

    // Animation d'entrée
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);

    // Auto-suppression
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => notification.remove(), 300);
    }, duration);
  }

  // Afficher un spinner de chargement
  showSpinner(containerId = 'app') {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = `
        <div class="flex items-center justify-center min-h-screen">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      `;
    }
  }

  // Afficher une page d'erreur
  showErrorPage(title, message, action = null) {
    const container = document.getElementById('app');
    if (container) {
      container.innerHTML = `
        <div class="min-h-screen flex items-center justify-center bg-gray-50">
          <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
            <div class="text-error-500 mb-4">
              <i class="fas fa-exclamation-triangle text-6xl"></i>
            </div>
            <h1 class="text-2xl font-bold text-gray-900 mb-2">${title}</h1>
            <p class="text-gray-600 mb-6">${message}</p>
            ${action ? `
              <button onclick="${action}" class="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
                Réessayer
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }
  }

  // Formater une date
  formatDate(dateString, options = {}) {
    if (!dateString) return '-';
    
    const date = new Date(dateString);
    const defaultOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    };
    
    return date.toLocaleDateString('fr-FR', { ...defaultOptions, ...options });
  }

  // Formater un montant en devise
  formatCurrency(amount, currency = 'XAF') {
    if (amount === null || amount === undefined) return '0 XAF';
    
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  // Obtenir les couleurs de statut
  getStatusColor(status) {
    const colors = {
      // Projets
      planning: 'bg-gray-100 text-gray-700',
      in_progress: 'bg-blue-100 text-blue-700',
      completed: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700',
      
      // Tâches
      todo: 'bg-gray-100 text-gray-700',
      in_progress: 'bg-yellow-100 text-yellow-700',
      completed: 'bg-green-100 text-green-700',
      
      // Clients
      active: 'bg-green-100 text-green-700',
      inactive: 'bg-gray-100 text-gray-700',
      prospect: 'bg-blue-100 text-blue-700',
      
      // Factures
      draft: 'bg-gray-100 text-gray-700',
      sent: 'bg-blue-100 text-blue-700',
      paid: 'bg-green-100 text-green-700',
      overdue: 'bg-red-100 text-red-700',
      
      // Transactions
      income: 'bg-green-100 text-green-700',
      expense: 'bg-red-100 text-red-700'
    };

    return colors[status] || 'bg-gray-100 text-gray-700';
  }

  // Obtenir l'icône de priorité
  getPriorityIcon(priority) {
    const icons = {
      low: 'fa-arrow-down text-gray-500',
      medium: 'fa-minus text-blue-500',
      high: 'fa-arrow-up text-orange-500',
      urgent: 'fa-exclamation text-red-500'
    };

    return icons[priority] || 'fa-minus text-gray-500';
  }

  // Confirmer une action
  confirm(message, callback) {
    if (confirm(message)) {
      callback();
    }
  }

  // Toggle sidebar (pour mobile)
  toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.toggle('hidden');
    }
  }

  // Initialiser les tooltips
  initTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(element => {
      element.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'absolute bg-gray-800 text-white text-xs rounded px-2 py-1 z-50';
        tooltip.textContent = e.target.dataset.tooltip;
        tooltip.style.bottom = '100%';
        tooltip.style.left = '50%';
        tooltip.style.transform = 'translateX(-50%)';
        tooltip.style.marginBottom = '4px';
        
        e.target.style.position = 'relative';
        e.target.appendChild(tooltip);
      });

      element.addEventListener('mouseleave', (e) => {
        const tooltip = e.target.querySelector('.absolute');
        if (tooltip) {
          tooltip.remove();
        }
      });
    });
  }
}

// Instance globale
const ui = new UIManager();
window.ui = ui;
