/**
 * Version simplifiée de l'application pour éviter les erreurs
 */

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', async () => {
  console.log('Application TechService Manager - Démarrage...');
  
  try {
    // Vérifier si l'API est accessible
    const healthResponse = await fetch('/api/health');
    if (healthResponse.ok) {
      console.log('API accessible');
    } else {
      console.error('API non accessible');
    }
  } catch (error) {
    console.error('Erreur API:', error);
  }
  
  // Charger la page de login par défaut
  loadLoginPage();
});

function loadRegisterPage() {
  const app = document.getElementById('app');
  if (!app) return;
  
  app.innerHTML = `
    <div class="min-h-screen flex">
      <!-- Section Formulaire -->
      <div class="flex-1 flex items-center justify-center p-8">
        <div class="w-full max-w-md">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <i class="fas fa-network-wired text-white text-xl"></i>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-900">TechService</h1>
              <p class="text-sm text-gray-500">Manager</p>
            </div>
          </div>

          <h2 class="text-3xl font-bold text-gray-900 mb-2">Créer un compte</h2>
          <p class="text-gray-600 mb-8">Rejoignez-nous pour gérer vos services techniques</p>

          <form id="registerForm" class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
              <input type="text" id="name" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="Votre nom">
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse email</label>
              <input type="email" id="email" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="votre@email.com">
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
              <input type="password" id="password" required minlength="6" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="Min 6 caractères">
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe</label>
              <input type="password" id="confirmPassword" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="Confirmez votre mot de passe">
            </div>

            <button type="submit" class="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
              Créer mon compte
            </button>
          </form>

          <p class="text-center text-gray-600 mt-8">
            Vous avez déjà un compte ? 
            <a href="#" onclick="loadLoginPage()" class="text-blue-600 hover:text-blue-700 font-semibold">Se connecter</a>
          </p>
        </div>
      </div>

      <!-- Section Illustration -->
      <div class="hidden lg:flex flex-1 bg-gradient-to-br from-blue-800 to-blue-900 items-center justify-center p-12">
        <div class="text-center text-white max-w-lg">
          <i class="fas fa-rocket text-6xl mb-6"></i>
          <h2 class="text-4xl font-bold mb-4">Commencez gratuitement</h2>
          <p class="text-blue-100 text-lg">
            Rejoignez des centaines de professionnels qui gèrent leurs services avec nous
          </p>
        </div>
      </div>
    </div>
  `;
  
  // Gérer la soumission du formulaire
  const form = document.getElementById('registerForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      const submitBtn = form.querySelector('button[type="submit"]');
      
      // Validation des mots de passe
      if (password !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas', 'error');
        return;
      }
      
      if (password.length < 6) {
        showNotification('Le mot de passe doit contenir au moins 6 caractères', 'error');
        return;
      }
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Création...';
      
      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();
        
        if (response.ok && data.success) {
          // Stocker le token
          localStorage.setItem('authToken', data.data.token);
          
          // Afficher un message de succès
          showNotification('Compte créé avec succès !', 'success');
          
          // Rediriger vers le dashboard
          setTimeout(() => {
            loadDashboard();
          }, 1000);
        } else {
          showNotification(data.message || 'Erreur lors de la création du compte', 'error');
        }
      } catch (error) {
        console.error('Erreur inscription:', error);
        showNotification('Erreur de connexion au serveur', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Créer mon compte';
      }
    });
  }
}

function loadLoginPage() {
  const app = document.getElementById('app');
  if (!app) return;
  
  app.innerHTML = `
    <div class="min-h-screen flex">
      <!-- Section Formulaire -->
      <div class="flex-1 flex items-center justify-center p-8">
        <div class="w-full max-w-md">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <i class="fas fa-network-wired text-white text-xl"></i>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-900">TechService</h1>
              <p class="text-sm text-gray-500">Manager</p>
            </div>
          </div>

          <h2 class="text-3xl font-bold text-gray-900 mb-2">Bon retour !</h2>
          <p class="text-gray-600 mb-8">Connectez-vous pour accéder à votre tableau de bord</p>

          <form id="loginForm" class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse email</label>
              <input type="email" id="email" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="votre@email.com">
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
              <input type="password" id="password" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent" placeholder="Mot de passe">
            </div>

            <button type="submit" class="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
              Se connecter
            </button>
          </form>

          <div class="flex items-center my-8">
            <div class="flex-1 border-t border-gray-300"></div>
            <span class="px-4 text-sm text-gray-500">ou</span>
            <div class="flex-1 border-t border-gray-300"></div>
          </div>

          <p class="text-center text-gray-600">
            Vous n'avez pas de compte ? 
            <a href="#" onclick="loadRegisterPage()" class="text-blue-600 hover:text-blue-700 font-semibold">Créer un compte</a>
          </p>
        </div>
      </div>

      <!-- Section Illustration -->
      <div class="hidden lg:flex flex-1 bg-gradient-to-br from-blue-800 to-blue-900 items-center justify-center p-12">
        <div class="text-center text-white max-w-lg">
          <i class="fas fa-chart-line text-6xl mb-6"></i>
          <h2 class="text-4xl font-bold mb-4">Gérez vos services techniques</h2>
          <p class="text-blue-100 text-lg">
            Suivez vos projets, gérez vos clients et optimisez votre productivité
          </p>
        </div>
      </div>
    </div>
  `;
  
  // Gérer la soumission du formulaire
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const submitBtn = form.querySelector('button[type="submit"]');
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Connexion...';
      
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();
        
        if (response.ok && data.success) {
          // Stocker le token
          localStorage.setItem('authToken', data.data.token);
          
          // Afficher un message de succès
          showNotification('Connexion réussie !', 'success');
          
          // Rediriger vers le dashboard
          setTimeout(() => {
            loadDashboard();
          }, 1000);
        } else {
          showNotification(data.message || 'Erreur de connexion', 'error');
        }
      } catch (error) {
        console.error('Erreur connexion:', error);
        showNotification('Erreur de connexion', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Se connecter';
      }
    });
  }
}

async function loadDashboard() {
  const app = document.getElementById('app');
  if (!app) return;
  
  // Afficher le loader
  app.innerHTML = `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Chargement du tableau de bord...</p>
      </div>
    </div>
  `;
  
  try {
    // Récupérer les données depuis l'API
    const response = await fetch('/api/dashboard/stats', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Erreur lors du chargement des données');
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Erreur API');
    }
    
    const { stats, recentProjects, recentTasks } = data.data;
    
    // Afficher le dashboard avec l'ancien design
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex">
        <!-- Sidebar -->
        <aside class="w-64 bg-white shadow-lg hidden lg:block">
          <div class="p-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg flex items-center justify-center">
                <i class="fas fa-network-wired text-white"></i>
              </div>
              <div>
                <h1 class="font-bold text-lg">TechService</h1>
                <p class="text-xs text-gray-500">Manager</p>
              </div>
            </div>
          </div>

          <nav class="px-4 pb-6">
            <ul class="space-y-2">
              <li>
                <a href="#" onclick="loadDashboard()" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-100 text-blue-700">
                  <i class="fas fa-home w-5"></i>
                  <span>Tableau de bord</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadClientsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-users w-5"></i>
                  <span>Clients</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadProjectsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-project-diagram w-5"></i>
                  <span>Projets</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadTasksPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-tasks w-5"></i>
                  <span>Tâches</span>
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Header -->
          <header class="bg-white shadow-sm border-b border-gray-200">
            <div class="px-4 sm:px-6 lg:px-8">
              <div class="flex items-center justify-between h-16">
                <h1 class="text-xl font-semibold text-gray-900">Tableau de bord</h1>
                
                <div class="flex items-center gap-4">
                  <button onclick="loadProfilePage()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-user-circle"></i> Profil
                  </button>
                  <button onclick="logout()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-sign-out-alt"></i> Déconnexion
                  </button>
                </div>
              </div>
            </div>
          </header>

          <!-- Dashboard Content -->
          <main class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div class="bg-white rounded-lg shadow p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm text-gray-600">Clients</p>
                    <p class="text-2xl font-bold text-gray-900">${stats.clients}</p>
                  </div>
                  <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-users text-blue-600"></i>
                  </div>
                </div>
              </div>

              <div class="bg-white rounded-lg shadow p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm text-gray-600">Projets</p>
                    <p class="text-2xl font-bold text-gray-900">${stats.projects}</p>
                  </div>
                  <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-project-diagram text-green-600"></i>
                  </div>
                </div>
              </div>

              <div class="bg-white rounded-lg shadow p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm text-gray-600">Tâches actives</p>
                    <p class="text-2xl font-bold text-gray-900">${stats.tasks}</p>
                  </div>
                  <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-tasks text-yellow-600"></i>
                  </div>
                </div>
              </div>

              <div class="bg-white rounded-lg shadow p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm text-gray-600">Chiffre d'affaires</p>
                    <p class="text-2xl font-bold text-gray-900">${stats.revenue.toLocaleString()} XAF</p>
                  </div>
                  <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-chart-line text-purple-600"></i>
                  </div>
                </div>
              </div>
            </div>

            <!-- Projets Récents -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div class="bg-white rounded-lg shadow">
                <div class="px-6 py-4 border-b border-gray-200">
                  <h2 class="text-lg font-semibold text-gray-900">Projets récents</h2>
                </div>
                <div class="p-6">
                  ${recentProjects.length > 0 ? `
                    <div class="space-y-4">
                      ${recentProjects.map(project => `
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h3 class="font-medium text-gray-900">${project.name}</h3>
                            <p class="text-sm text-gray-500">${project.client_name}</p>
                          </div>
                          <span class="px-2 py-1 text-xs rounded-full ${getProjectStatusColor(project.status)}">
                            ${getProjectStatusText(project.status)}
                          </span>
                        </div>
                      `).join('')}
                    </div>
                  ` : '<p class="text-gray-500">Aucun projet récent</p>'}
                </div>
              </div>

              <!-- Tâches Récentes -->
              <div class="bg-white rounded-lg shadow">
                <div class="px-6 py-4 border-b border-gray-200">
                  <h2 class="text-lg font-semibold text-gray-900">Tâches récentes</h2>
                </div>
                <div class="p-6">
                  ${recentTasks.length > 0 ? `
                    <div class="space-y-4">
                      ${recentTasks.map(task => `
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h3 class="font-medium text-gray-900">${task.title}</h3>
                            <p class="text-sm text-gray-500">${task.project_name}</p>
                          </div>
                          <span class="px-2 py-1 text-xs rounded-full ${getTaskStatusColor(task.status)}">
                            ${getTaskStatusText(task.status)}
                          </span>
                        </div>
                      `).join('')}
                    </div>
                  ` : '<p class="text-gray-500">Aucune tâche récente</p>'}
                </div>
              </div>
            </div>

            <div class="text-center">
              <p class="text-gray-600 mb-4">Votre tableau de bord est maintenant alimenté avec des données réelles. Vous pouvez gérer vos clients, projets et tâches.</p>
              <div class="flex gap-4 justify-center">
                <button onclick="loadClientsPage()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  <i class="fas fa-users mr-2"></i>Voir les clients
                </button>
                <button onclick="loadProjectsPage()" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                  <i class="fas fa-project-diagram mr-2"></i>Voir les projets
                </button>
                <button onclick="loadTasksPage()" class="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition">
                  <i class="fas fa-tasks mr-2"></i>Voir les tâches
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    `;
    
  } catch (error) {
    console.error('Erreur dashboard:', error);
    showNotification('Erreur lors du chargement du tableau de bord', 'error');
    
    // Afficher un dashboard de secours
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex items-center justify-center">
        <div class="text-center">
          <i class="fas fa-exclamation-triangle text-4xl text-yellow-500 mb-4"></i>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Erreur de chargement</h2>
          <p class="text-gray-600 mb-4">Impossible de charger les données du tableau de bord</p>
          <button onclick="loadDashboard()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Réessayer
          </button>
        </div>
      </div>
    `;
  }
}

// Fonctions utilitaires pour le dashboard
function getStatusColor(status) {
  const colors = {
    'planning': 'bg-blue-100 text-blue-800',
    'in_progress': 'bg-yellow-100 text-yellow-800',
    'completed': 'bg-green-100 text-green-800',
    'cancelled': 'bg-red-100 text-red-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

function getStatusText(status) {
  const texts = {
    'planning': 'Planification',
    'in_progress': 'En cours',
    'completed': 'Terminé',
    'cancelled': 'Annulé'
  };
  return texts[status] || status;
}

// Page Clients
async function loadClientsPage() {
  const app = document.getElementById('app');
  if (!app) return;
  
  // Afficher le loader
  app.innerHTML = `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Chargement des clients...</p>
      </div>
    </div>
  `;
  
  try {
    // Récupérer les clients depuis l'API
    const response = await fetch('/api/clients', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Erreur lors du chargement des clients');
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Erreur API');
    }
    
    const { clients, pagination } = data.data;
    
    // Afficher la page clients
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex">
        <!-- Sidebar -->
        <aside class="w-64 bg-white shadow-lg hidden lg:block">
          <div class="p-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg flex items-center justify-center">
                <i class="fas fa-network-wired text-white"></i>
              </div>
              <div>
                <h1 class="font-bold text-lg">TechService</h1>
                <p class="text-xs text-gray-500">Manager</p>
              </div>
            </div>
          </div>

          <nav class="px-4 pb-6">
            <ul class="space-y-2">
              <li>
                <a href="#" onclick="loadDashboard()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-home w-5"></i>
                  <span>Tableau de bord</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadClientsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-100 text-blue-700">
                  <i class="fas fa-users w-5"></i>
                  <span>Clients</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadProjectsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-project-diagram w-5"></i>
                  <span>Projets</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadTasksPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-tasks w-5"></i>
                  <span>Tâches</span>
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Header -->
          <header class="bg-white shadow-sm border-b border-gray-200">
            <div class="px-4 sm:px-6 lg:px-8">
              <div class="flex items-center justify-between h-16">
                <h1 class="text-xl font-semibold text-gray-900">Gestion des Clients</h1>
                
                <div class="flex items-center gap-4">
                  <button onclick="showAddClientModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    <i class="fas fa-plus mr-2"></i>Nouveau client
                  </button>
                  <button onclick="loadProfilePage()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-user-circle"></i> Profil
                  </button>
                  <button onclick="logout()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-sign-out-alt"></i> Déconnexion
                  </button>
                </div>
              </div>
            </div>
          </header>

          <!-- Clients Content -->
          <main class="p-6">
            <!-- Search and Filters -->
            <div class="bg-white rounded-lg shadow p-4 mb-6">
              <div class="flex flex-col sm:flex-row gap-4">
                <div class="flex-1">
                  <input type="text" id="searchClients" placeholder="Rechercher un client..." 
                         class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                         onkeyup="searchClients()">
                </div>
                <select id="statusFilter" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        onchange="filterClients()">
                  <option value="">Tous les statuts</option>
                  <option value="active">Actifs</option>
                  <option value="inactive">Inactifs</option>
                  <option value="prospect">Prospects</option>
                </select>
              </div>
            </div>

            <!-- Clients List -->
            <div class="bg-white rounded-lg shadow">
              <div class="px-6 py-4 border-b border-gray-200">
                <h2 class="text-lg font-semibold text-gray-900">
                  Clients (${pagination.total} total)
                </h2>
              </div>
              <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Téléphone</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Entreprise</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    ${clients.length > 0 ? clients.map(client => `
                      <tr>
                        <td class="px-6 py-4 whitespace-nowrap">
                          <div class="flex items-center">
                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                              <i class="fas fa-user text-blue-600 text-sm"></i>
                            </div>
                            <div>
                              <div class="text-sm font-medium text-gray-900">${client.name}</div>
                              <div class="text-sm text-gray-500">${client.notes || ''}</div>
                            </div>
                          </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                          <div class="text-sm text-gray-900">${client.email || '-'}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                          <div class="text-sm text-gray-900">${client.phone || '-'}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                          <div class="text-sm text-gray-900">${client.company || '-'}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                          <span class="px-2 py-1 text-xs rounded-full ${getClientStatusColor(client.status)}">
                            ${getClientStatusText(client.status)}
                          </span>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button onclick="editClient(${client.id})" class="text-blue-600 hover:text-blue-900 mr-3">
                            <i class="fas fa-edit"></i>
                          </button>
                          <button onclick="deleteClient(${client.id})" class="text-red-600 hover:text-red-900">
                            <i class="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    `).join('') : `
                      <tr>
                        <td colspan="6" class="px-6 py-12 text-center text-gray-500">
                          <i class="fas fa-users text-4xl mb-4"></i>
                          <p>Aucun client trouvé</p>
                          <button onclick="showAddClientModal()" class="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                            Ajouter un client
                          </button>
                        </td>
                      </tr>
                    `}
                  </tbody>
                </table>
              </div>
              
              <!-- Pagination -->
              ${pagination.totalPages > 1 ? `
                <div class="px-6 py-4 border-t border-gray-200">
                  <div class="flex items-center justify-between">
                    <div class="text-sm text-gray-700">
                      Affichage de ${(pagination.page - 1) * pagination.limit + 1} à ${Math.min(pagination.page * pagination.limit, pagination.total)} sur ${pagination.total} clients
                    </div>
                    <div class="flex gap-2">
                      ${pagination.hasPrev ? `
                        <button onclick="loadClientsPage(${pagination.page - 1})" class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                          Précédent
                        </button>
                      ` : ''}
                      ${pagination.hasNext ? `
                        <button onclick="loadClientsPage(${pagination.page + 1})" class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                          Suivant
                        </button>
                      ` : ''}
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
          </main>
        </div>
      </div>
    `;
    
  } catch (error) {
    console.error('Erreur clients:', error);
    showNotification('Erreur lors du chargement des clients', 'error');
    
    // Afficher une page d'erreur
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex items-center justify-center">
        <div class="text-center">
          <i class="fas fa-exclamation-triangle text-4xl text-yellow-500 mb-4"></i>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Erreur de chargement</h2>
          <p class="text-gray-600 mb-4">Impossible de charger les clients</p>
          <button onclick="loadClientsPage()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Réessayer
          </button>
        </div>
      </div>
    `;
  }
}

// Fonctions utilitaires pour les clients
function getClientStatusColor(status) {
  const colors = {
    'active': 'bg-green-100 text-green-800',
    'inactive': 'bg-red-100 text-red-800',
    'prospect': 'bg-yellow-100 text-yellow-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

function getClientStatusText(status) {
  const texts = {
    'active': 'Actif',
    'inactive': 'Inactif',
    'prospect': 'Prospect'
  };
  return texts[status] || status;
}

// Fonctions CRUD pour les clients
function showAddClientModal() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Nouveau client</h3>
      <form id="addClientForm" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
            <input type="text" id="clientName" required
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" id="clientEmail"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
            <input type="tel" id="clientPhone"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Entreprise</label>
            <input type="text" id="clientCompany"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
          <textarea id="clientAddress" rows="2"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"></textarea>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">SIRET</label>
            <input type="text" id="clientSiret"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Statut</label>
            <select id="clientStatus"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
              <option value="prospect">Prospect</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Notes</label>
          <textarea id="clientNotes" rows="3"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"></textarea>
        </div>
        <div class="flex gap-3">
          <button type="button" onclick="closeClientModal()" 
                  class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
            Annuler
          </button>
          <button type="submit" class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <i class="fas fa-plus mr-2"></i>Créer le client
          </button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Ajouter l'écouteur d'événement
  document.getElementById('addClientForm').addEventListener('submit', addClient);
}

async function addClient(e) {
  e.preventDefault();
  
  try {
    const clientData = {
      name: document.getElementById('clientName').value,
      email: document.getElementById('clientEmail').value || null,
      phone: document.getElementById('clientPhone').value || null,
      address: document.getElementById('clientAddress').value || null,
      company: document.getElementById('clientCompany').value || null,
      siret: document.getElementById('clientSiret').value || null,
      status: document.getElementById('clientStatus').value,
      notes: document.getElementById('clientNotes').value || null
    };
    
    const response = await fetch('/api/clients', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(clientData)
    });
    
    const data = await response.json();
    
    if (data.success) {
      showNotification('Client créé avec succès', 'success');
      closeClientModal();
      loadClientsPage(); // Recharger la page
    } else {
      showNotification(data.message || 'Erreur lors de la création', 'error');
    }
  } catch (error) {
    console.error('Erreur création client:', error);
    showNotification('Erreur lors de la création du client', 'error');
  }
}

async function editClient(id) {
  try {
    // Récupérer les détails du client
    const response = await fetch(`/api/clients/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const client = data.data.client;
      
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
      modal.innerHTML = `
        <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Modifier le client</h3>
          <form id="editClientForm" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                <input type="text" id="editClientName" value="${client.name}" required
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" id="editClientEmail" value="${client.email || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input type="tel" id="editClientPhone" value="${client.phone || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Entreprise</label>
                <input type="text" id="editClientCompany" value="${client.company || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <textarea id="editClientAddress" rows="2"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">${client.address || ''}</textarea>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">SIRET</label>
                <input type="text" id="editClientSiret" value="${client.siret || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                <select id="editClientStatus"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                  <option value="active" ${client.status === 'active' ? 'selected' : ''}>Actif</option>
                  <option value="inactive" ${client.status === 'inactive' ? 'selected' : ''}>Inactif</option>
                  <option value="prospect" ${client.status === 'prospect' ? 'selected' : ''}>Prospect</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea id="editClientNotes" rows="3"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">${client.notes || ''}</textarea>
            </div>
            <div class="flex gap-3">
              <button type="button" onclick="closeClientModal()" 
                      class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
                Annuler
              </button>
              <button type="submit" class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                <i class="fas fa-save mr-2"></i>Enregistrer
              </button>
            </div>
          </form>
        </div>
      `;
      
      document.body.appendChild(modal);
      
      // Ajouter l'écouteur d'événement
      document.getElementById('editClientForm').addEventListener('submit', (e) => updateClient(e, id));
    } else {
      showNotification(data.message || 'Erreur lors du chargement', 'error');
    }
  } catch (error) {
    console.error('Erreur modification client:', error);
    showNotification('Erreur lors du chargement du client', 'error');
  }
}

async function updateClient(e, id) {
  e.preventDefault();
  
  try {
    const clientData = {
      name: document.getElementById('editClientName').value,
      email: document.getElementById('editClientEmail').value || null,
      phone: document.getElementById('editClientPhone').value || null,
      address: document.getElementById('editClientAddress').value || null,
      company: document.getElementById('editClientCompany').value || null,
      siret: document.getElementById('editClientSiret').value || null,
      status: document.getElementById('editClientStatus').value,
      notes: document.getElementById('editClientNotes').value || null
    };
    
    const response = await fetch(`/api/clients/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(clientData)
    });
    
    const data = await response.json();
    
    if (data.success) {
      showNotification('Client mis à jour avec succès', 'success');
      closeClientModal();
      loadClientsPage(); // Recharger la page
    } else {
      showNotification(data.message || 'Erreur lors de la mise à jour', 'error');
    }
  } catch (error) {
    console.error('Erreur mise à jour client:', error);
    showNotification('Erreur lors de la mise à jour du client', 'error');
  }
}

async function deleteClient(id) {
  // Afficher une modal de confirmation
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Supprimer le client</h3>
      <p class="text-gray-600 mb-6">
        Êtes-vous sûr de vouloir supprimer ce client ? Cette action est irréversible.
      </p>
      <div class="flex gap-3">
        <button onclick="closeClientModal()" 
                class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
          Annuler
        </button>
        <button onclick="confirmDeleteClient(${id})" 
                class="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
          Supprimer
        </button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
}

async function confirmDeleteClient(id) {
  try {
    const response = await fetch(`/api/clients/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      showNotification('Client supprimé avec succès', 'success');
      closeClientModal();
      loadClientsPage(); // Recharger la page
    } else {
      showNotification(data.message || 'Erreur lors de la suppression', 'error');
    }
  } catch (error) {
    console.error('Erreur suppression client:', error);
    showNotification('Erreur lors de la suppression du client', 'error');
  }
}

function closeClientModal() {
  const modal = document.querySelector('.fixed.inset-0');
  if (modal) {
    modal.remove();
  }
}

async function searchClients() {
  const searchTerm = document.getElementById('searchClients').value;
  const status = document.getElementById('statusFilter').value;
  
  try {
    const params = new URLSearchParams();
    if (searchTerm) params.append('search', searchTerm);
    if (status) params.append('status', status);
    
    const response = await fetch(`/api/clients?${params.toString()}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Mettre à jour l'affichage avec les résultats filtrés
      updateClientsDisplay(data.data.clients, data.data.pagination);
    } else {
      showNotification(data.message || 'Erreur lors de la recherche', 'error');
    }
  } catch (error) {
    console.error('Erreur recherche clients:', error);
    showNotification('Erreur lors de la recherche', 'error');
  }
}

async function filterClients() {
  searchClients(); // Réutiliser la fonction de recherche
}

function updateClientsDisplay(clients, pagination) {
  const tableBody = document.querySelector('tbody');
  
  if (tableBody) {
    tableBody.innerHTML = clients.length > 0 ? clients.map(client => `
      <tr>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="flex items-center">
            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
              <i class="fas fa-user text-blue-600 text-sm"></i>
            </div>
            <div>
              <div class="text-sm font-medium text-gray-900">${client.name}</div>
              <div class="text-sm text-gray-500">${client.notes || ''}</div>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-900">${client.email || '-'}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-900">${client.phone || '-'}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <div class="text-sm text-gray-900">${client.company || '-'}</div>
        </td>
        <td class="px-6 py-4 whitespace-nowrap">
          <span class="px-2 py-1 text-xs rounded-full ${getClientStatusColor(client.status)}">
            ${getClientStatusText(client.status)}
          </span>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
          <button onclick="editClient(${client.id})" class="text-blue-600 hover:text-blue-900 mr-3">
            <i class="fas fa-edit"></i>
          </button>
          <button onclick="deleteClient(${client.id})" class="text-red-600 hover:text-red-900">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('') : `
      <tr>
        <td colspan="6" class="px-6 py-12 text-center text-gray-500">
          <i class="fas fa-users text-4xl mb-4"></i>
          <p>Aucun client trouvé</p>
          <button onclick="showAddClientModal()" class="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Ajouter un client
          </button>
        </td>
      </tr>
    `;
    
    // Mettre à jour le compteur total
    const totalElement = document.querySelector('h2');
    if (totalElement) {
      totalElement.innerHTML = `Clients (${pagination.total} total)`;
    }
  }
}

// Page Projets
async function loadProjectsPage() {
  const app = document.getElementById('app');
  if (!app) return;
  
  // Afficher le loader
  app.innerHTML = `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Chargement des projets...</p>
      </div>
    </div>
  `;
  
  try {
    // Récupérer les projets depuis l'API
    const response = await fetch('/api/projects', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Erreur lors du chargement des projets');
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Erreur API');
    }
    
    const { projects, pagination } = data.data;
    
    // Afficher la page projets
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex">
        <!-- Sidebar -->
        <aside class="w-64 bg-white shadow-lg hidden lg:block">
          <div class="p-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg flex items-center justify-center">
                <i class="fas fa-network-wired text-white"></i>
              </div>
              <div>
                <h1 class="font-bold text-lg">TechService</h1>
                <p class="text-xs text-gray-500">Manager</p>
              </div>
            </div>
          </div>

          <nav class="px-4 pb-6">
            <ul class="space-y-2">
              <li>
                <a href="#" onclick="loadDashboard()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-home w-5"></i>
                  <span>Tableau de bord</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadClientsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-users w-5"></i>
                  <span>Clients</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadProjectsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-100 text-blue-700">
                  <i class="fas fa-project-diagram w-5"></i>
                  <span>Projets</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadTasksPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-tasks w-5"></i>
                  <span>Tâches</span>
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Header -->
          <header class="bg-white shadow-sm border-b border-gray-200">
            <div class="px-4 sm:px-6 lg:px-8">
              <div class="flex items-center justify-between h-16">
                <h1 class="text-xl font-semibold text-gray-900">Gestion des Projets</h1>
                
                <div class="flex items-center gap-4">
                  <button onclick="showAddProjectModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    <i class="fas fa-plus mr-2"></i>Nouveau projet
                  </button>
                  <button onclick="loadProfilePage()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-user-circle"></i> Profil
                  </button>
                  <button onclick="logout()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-sign-out-alt"></i> Déconnexion
                  </button>
                </div>
              </div>
            </div>
          </header>

          <!-- Projects Content -->
          <main class="p-6">
            <!-- Search and Filters -->
            <div class="bg-white rounded-lg shadow p-4 mb-6">
              <div class="flex flex-col sm:flex-row gap-4">
                <div class="flex-1">
                  <input type="text" id="searchProjects" placeholder="Rechercher un projet..." 
                         class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                         onkeyup="searchProjects()">
                </div>
                <select id="statusFilter" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        onchange="filterProjects()">
                  <option value="">Tous les statuts</option>
                  <option value="planning">Planification</option>
                  <option value="in_progress">En cours</option>
                  <option value="completed">Terminé</option>
                  <option value="cancelled">Annulé</option>
                </select>
              </div>
            </div>

            <!-- Projects Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              ${projects.length > 0 ? projects.map(project => `
                <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                  <div class="p-6">
                    <div class="flex items-start justify-between mb-4">
                      <div class="flex-1">
                        <h3 class="text-lg font-semibold text-gray-900 mb-2">${project.name}</h3>
                        <p class="text-sm text-gray-600 mb-3">${project.description || 'Aucune description'}</p>
                        <div class="flex items-center gap-2 text-sm text-gray-500">
                          <i class="fas fa-building"></i>
                          <span>${project.client_name}</span>
                        </div>
                      </div>
                      <span class="px-2 py-1 text-xs rounded-full ${getProjectStatusColor(project.status)}">
                        ${getProjectStatusText(project.status)}
                      </span>
                    </div>
                    
                    <div class="space-y-3">
                      <!-- Progress Bar -->
                      <div>
                        <div class="flex justify-between text-sm mb-1">
                          <span class="text-gray-600">Progrès</span>
                          <span class="text-gray-900">${project.completed_tasks || 0}/${project.task_count || 0}</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                          <div class="bg-blue-600 h-2 rounded-full" style="width: ${project.task_count > 0 ? (project.completed_tasks / project.task_count * 100) : 0}%"></div>
                        </div>
                      </div>
                      
                      <!-- Priority -->
                      <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-600">Priorité</span>
                        <span class="px-2 py-1 text-xs rounded-full ${getProjectPriorityColor(project.priority)}">
                          ${getProjectPriorityText(project.priority)}
                        </span>
                      </div>
                      
                      <!-- Budget -->
                      ${project.budget ? `
                        <div class="flex items-center justify-between">
                          <span class="text-sm text-gray-600">Budget</span>
                          <span class="text-sm font-medium text-gray-900">${project.budget.toLocaleString()} XAF</span>
                        </div>
                      ` : ''}
                      
                      <!-- Dates -->
                      <div class="flex items-center justify-between text-sm">
                        <span class="text-gray-600">Début</span>
                        <span class="text-gray-900">${project.start_date ? new Date(project.start_date).toLocaleDateString('fr-FR') : 'Non défini'}</span>
                      </div>
                      
                      ${project.end_date ? `
                        <div class="flex items-center justify-between text-sm">
                          <span class="text-gray-600">Fin</span>
                          <span class="text-gray-900">${new Date(project.end_date).toLocaleDateString('fr-FR')}</span>
                        </div>
                      ` : ''}
                    </div>
                    
                    <!-- Actions -->
                    <div class="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                      <button onclick="viewProject(${project.id})" class="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                        <i class="fas fa-eye mr-1"></i> Voir
                      </button>
                      <button onclick="editProject(${project.id})" class="flex-1 bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition text-sm">
                        <i class="fas fa-edit mr-1"></i> Éditer
                      </button>
                    </div>
                  </div>
                </div>
              `).join('') : `
                <div class="col-span-full text-center py-12">
                  <i class="fas fa-project-diagram text-4xl text-gray-400 mb-4"></i>
                  <p class="text-gray-500 mb-4">Aucun projet trouvé</p>
                  <button onclick="showAddProjectModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Créer un projet
                  </button>
                </div>
              `}
            </div>
            
            <!-- Pagination -->
            ${pagination.totalPages > 1 ? `
              <div class="mt-6 flex items-center justify-between">
                <div class="text-sm text-gray-700">
                  Affichage de ${(pagination.page - 1) * pagination.limit + 1} à ${Math.min(pagination.page * pagination.limit, pagination.total)} sur ${pagination.total} projets
                </div>
                <div class="flex gap-2">
                  ${pagination.hasPrev ? `
                    <button onclick="loadProjectsPage(${pagination.page - 1})" class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Précédent
                    </button>
                  ` : ''}
                  ${pagination.hasNext ? `
                    <button onclick="loadProjectsPage(${pagination.page + 1})" class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Suivant
                    </button>
                  ` : ''}
                </div>
              </div>
            ` : ''}
          </main>
        </div>
      </div>
    `;
    
  } catch (error) {
    console.error('Erreur projets:', error);
    showNotification('Erreur lors du chargement des projets', 'error');
    
    // Afficher une page d'erreur
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex items-center justify-center">
        <div class="text-center">
          <i class="fas fa-exclamation-triangle text-4xl text-yellow-500 mb-4"></i>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Erreur de chargement</h2>
          <p class="text-gray-600 mb-4">Impossible de charger les projets</p>
          <button onclick="loadProjectsPage()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Réessayer
          </button>
        </div>
      </div>
    `;
  }
}

// Fonctions utilitaires pour les projets
function getProjectStatusColor(status) {
  const colors = {
    'planning': 'bg-blue-100 text-blue-800',
    'in_progress': 'bg-yellow-100 text-yellow-800',
    'completed': 'bg-green-100 text-green-800',
    'cancelled': 'bg-red-100 text-red-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

function getProjectStatusText(status) {
  const texts = {
    'planning': 'Planification',
    'in_progress': 'En cours',
    'completed': 'Terminé',
    'cancelled': 'Annulé'
  };
  return texts[status] || status;
}

function getProjectPriorityColor(priority) {
  const colors = {
    'low': 'bg-gray-100 text-gray-800',
    'medium': 'bg-blue-100 text-blue-800',
    'high': 'bg-orange-100 text-orange-800',
    'urgent': 'bg-red-100 text-red-800'
  };
  return colors[priority] || 'bg-gray-100 text-gray-800';
}

function getProjectPriorityText(priority) {
  const texts = {
    'low': 'Basse',
    'medium': 'Moyenne',
    'high': 'Haute',
    'urgent': 'Urgente'
  };
  return texts[priority] || priority;
}

// Fonctions CRUD pour les projets
function showAddProjectModal() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Nouveau projet</h3>
      <form id="addProjectForm" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nom du projet *</label>
            <input type="text" id="projectName" required
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Client *</label>
            <select id="projectClient" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              <option value="">Sélectionner un client</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea id="projectDescription" rows="3"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"></textarea>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Statut</label>
            <select id="projectStatus"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              <option value="planning">Planification</option>
              <option value="in_progress">En cours</option>
              <option value="completed">Terminé</option>
              <option value="cancelled">Annulé</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Priorité</label>
            <select id="projectPriority"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              <option value="low">Basse</option>
              <option value="medium">Moyenne</option>
              <option value="high">Haute</option>
              <option value="urgent">Urgente</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Budget (XAF)</label>
            <input type="number" id="projectBudget" min="0" step="1000"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Date de début</label>
            <input type="date" id="projectStartDate"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Date de fin</label>
            <input type="date" id="projectEndDate"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
        </div>
        <div class="flex gap-3">
          <button type="button" onclick="closeProjectModal()" 
                  class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
            Annuler
          </button>
          <button type="submit" class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <i class="fas fa-plus mr-2"></i>Créer le projet
          </button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Charger les clients
  loadClientsForProject();
  
  // Ajouter l'écouteur d'événement
  document.getElementById('addProjectForm').addEventListener('submit', addProject);
}

async function loadClientsForProject() {
  try {
    const response = await fetch('/api/clients', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const select = document.getElementById('projectClient');
      select.innerHTML = '<option value="">Sélectionner un client</option>';
      
      data.data.clients.forEach(client => {
        select.innerHTML += `<option value="${client.id}">${client.name}</option>`;
      });
    }
  } catch (error) {
    console.error('Erreur chargement clients:', error);
  }
}

async function addProject(e) {
  e.preventDefault();
  
  try {
    const projectData = {
      name: document.getElementById('projectName').value,
      description: document.getElementById('projectDescription').value,
      client_id: parseInt(document.getElementById('projectClient').value),
      status: document.getElementById('projectStatus').value,
      priority: document.getElementById('projectPriority').value,
      budget: parseFloat(document.getElementById('projectBudget').value) || null,
      start_date: document.getElementById('projectStartDate').value || null,
      end_date: document.getElementById('projectEndDate').value || null
    };
    
    const response = await fetch('/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(projectData)
    });
    
    const data = await response.json();
    
    if (data.success) {
      showNotification('Projet créé avec succès', 'success');
      closeProjectModal();
      loadProjectsPage(); // Recharger la page
    } else {
      showNotification(data.message || 'Erreur lors de la création', 'error');
    }
  } catch (error) {
    console.error('Erreur création projet:', error);
    showNotification('Erreur lors de la création du projet', 'error');
  }
}

async function viewProject(id) {
  try {
    const response = await fetch(`/api/projects/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const project = data.data.project;
      
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
      modal.innerHTML = `
        <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-start mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Détails du projet</h3>
            <button onclick="closeProjectModal()" class="text-gray-500 hover:text-gray-700">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 class="text-sm font-medium text-gray-500">Nom du projet</h4>
                <p class="text-gray-900">${project.name}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Client</h4>
                <p class="text-gray-900">${project.client_name}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Statut</h4>
                <span class="px-2 py-1 text-xs rounded-full ${getProjectStatusColor(project.status)}">
                  ${getProjectStatusText(project.status)}
                </span>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Priorité</h4>
                <span class="px-2 py-1 text-xs rounded-full ${getProjectPriorityColor(project.priority)}">
                  ${getProjectPriorityText(project.priority)}
                </span>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Budget</h4>
                <p class="text-gray-900">${project.budget ? project.budget.toLocaleString() + ' XAF' : 'Non défini'}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Progression</h4>
                <div class="flex items-center gap-2">
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" style="width: ${(project.task_count > 0 ? Math.round((project.completed_tasks || 0) / project.task_count * 100) : 0)}%"></div>
                  </div>
                  <span class="text-sm text-gray-600">${project.completed_tasks || 0}/${project.task_count || 0}</span>
                </div>
                <div class="text-xs text-gray-500 mt-1">
                  ${project.task_count > 0 ? Math.round((project.completed_tasks || 0) / project.task_count * 100) : 0}% complété
                </div>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Date de début</h4>
                <p class="text-gray-900">${project.start_date ? new Date(project.start_date).toLocaleDateString('fr-FR') : 'Non définie'}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Date de fin</h4>
                <p class="text-gray-900">${project.end_date ? new Date(project.end_date).toLocaleDateString('fr-FR') : 'Non définie'}</p>
              </div>
            </div>
            
            ${project.description ? `
              <div>
                <h4 class="text-sm font-medium text-gray-500 mb-2">Description</h4>
                <p class="text-gray-900">${project.description}</p>
              </div>
            ` : ''}
            
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <h4 class="text-sm font-medium text-gray-500">Créé le</h4>
                <p class="text-gray-900">${new Date(project.created_at).toLocaleDateString('fr-FR')}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Modifié le</h4>
                <p class="text-gray-900">${new Date(project.updated_at).toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </div>
          
          <div class="mt-6 flex gap-3">
            <button onclick="editProject(${project.id}); closeProjectModal();" 
                    class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              <i class="fas fa-edit mr-2"></i>Modifier
            </button>
            <button onclick="closeProjectModal()" 
                    class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
              Fermer
            </button>
          </div>
        </div>
      `;
      
      document.body.appendChild(modal);
    } else {
      showNotification(data.message || 'Erreur lors du chargement', 'error');
    }
  } catch (error) {
    console.error('Erreur affichage projet:', error);
    showNotification('Erreur lors du chargement du projet', 'error');
  }
}

async function editProject(id) {
  try {
    // Récupérer les détails du projet
    const response = await fetch(`/api/projects/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const project = data.data.project;
      
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
      modal.innerHTML = `
        <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Modifier le projet</h3>
          <form id="editProjectForm" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nom du projet *</label>
                <input type="text" id="editProjectName" value="${project.name}" required
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Client *</label>
                <select id="editProjectClient" required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                </select>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea id="editProjectDescription" rows="3"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">${project.description || ''}</textarea>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                <select id="editProjectStatus"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                  <option value="planning" ${project.status === 'planning' ? 'selected' : ''}>Planification</option>
                  <option value="in_progress" ${project.status === 'in_progress' ? 'selected' : ''}>En cours</option>
                  <option value="completed" ${project.status === 'completed' ? 'selected' : ''}>Terminé</option>
                  <option value="cancelled" ${project.status === 'cancelled' ? 'selected' : ''}>Annulé</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Priorité</label>
                <select id="editProjectPriority"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                  <option value="low" ${project.priority === 'low' ? 'selected' : ''}>Basse</option>
                  <option value="medium" ${project.priority === 'medium' ? 'selected' : ''}>Moyenne</option>
                  <option value="high" ${project.priority === 'high' ? 'selected' : ''}>Haute</option>
                  <option value="urgent" ${project.priority === 'urgent' ? 'selected' : ''}>Urgente</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Budget (XAF)</label>
                <input type="number" id="editProjectBudget" min="0" step="1000" value="${project.budget || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date de début</label>
                <input type="date" id="editProjectStartDate" value="${project.start_date || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date de fin</label>
                <input type="date" id="editProjectEndDate" value="${project.end_date || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
            </div>
            <div class="flex gap-3">
              <button type="button" onclick="closeProjectModal()" 
                      class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
                Annuler
              </button>
              <button type="submit" class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                <i class="fas fa-save mr-2"></i>Enregistrer
              </button>
            </div>
          </form>
        </div>
      `;
      
      document.body.appendChild(modal);
      
      // Charger les clients
      await loadClientsForProjectEdit(project.client_id);
      
      // Ajouter l'écouteur d'événement
      document.getElementById('editProjectForm').addEventListener('submit', (e) => updateProject(e, id));
    } else {
      showNotification(data.message || 'Erreur lors du chargement', 'error');
    }
  } catch (error) {
    console.error('Erreur modification projet:', error);
    showNotification('Erreur lors du chargement du projet', 'error');
  }
}

async function loadClientsForProjectEdit(selectedClientId) {
  try {
    const response = await fetch('/api/clients', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const select = document.getElementById('editProjectClient');
      select.innerHTML = '';
      
      data.data.clients.forEach(client => {
        const selected = client.id === selectedClientId ? 'selected' : '';
        select.innerHTML += `<option value="${client.id}" ${selected}>${client.name}</option>`;
      });
    }
  } catch (error) {
    console.error('Erreur chargement clients:', error);
  }
}

async function updateProject(e, id) {
  e.preventDefault();
  
  try {
    const projectData = {
      name: document.getElementById('editProjectName').value,
      description: document.getElementById('editProjectDescription').value,
      client_id: parseInt(document.getElementById('editProjectClient').value),
      status: document.getElementById('editProjectStatus').value,
      priority: document.getElementById('editProjectPriority').value,
      budget: parseFloat(document.getElementById('editProjectBudget').value) || null,
      start_date: document.getElementById('editProjectStartDate').value || null,
      end_date: document.getElementById('editProjectEndDate').value || null
    };
    
    const response = await fetch(`/api/projects/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(projectData)
    });
    
    const data = await response.json();
    
    if (data.success) {
      showNotification('Projet mis à jour avec succès', 'success');
      closeProjectModal();
      loadProjectsPage(); // Recharger la page
    } else {
      showNotification(data.message || 'Erreur lors de la mise à jour', 'error');
    }
  } catch (error) {
    console.error('Erreur mise à jour projet:', error);
    showNotification('Erreur lors de la mise à jour du projet', 'error');
  }
}

function closeProjectModal() {
  const modal = document.querySelector('.fixed.inset-0');
  if (modal) {
    modal.remove();
  }
}

async function searchProjects() {
  const searchTerm = document.getElementById('searchProjects').value;
  const status = document.getElementById('statusFilter').value;
  
  try {
    const params = new URLSearchParams();
    if (searchTerm) params.append('search', searchTerm);
    if (status) params.append('status', status);
    
    const response = await fetch(`/api/projects?${params.toString()}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Mettre à jour l'affichage avec les résultats filtrés
      updateProjectsDisplay(data.data.projects, data.data.pagination);
    } else {
      showNotification(data.message || 'Erreur lors de la recherche', 'error');
    }
  } catch (error) {
    console.error('Erreur recherche projets:', error);
    showNotification('Erreur lors de la recherche', 'error');
  }
}

async function filterProjects() {
  searchProjects(); // Réutiliser la fonction de recherche
}

function updateProjectsDisplay(projects, pagination) {
  const projectsGrid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3.gap-6');
  
  if (projectsGrid) {
    projectsGrid.innerHTML = projects.length > 0 ? projects.map(project => `
      <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
        <div class="p-6">
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">${project.name}</h3>
              <p class="text-sm text-gray-600 mb-3">${project.description || 'Aucune description'}</p>
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <i class="fas fa-building"></i>
                <span>${project.client_name}</span>
              </div>
            </div>
            <span class="px-2 py-1 text-xs rounded-full ${getProjectStatusColor(project.status)}">
              ${getProjectStatusText(project.status)}
            </span>
          </div>
          
          <div class="space-y-3">
            <!-- Progress Bar -->
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span class="text-gray-600">Progrès</span>
                <span class="text-gray-900">${project.completed_tasks || 0}/${project.task_count || 0} tâches</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" style="width: ${(project.task_count > 0 ? Math.round((project.completed_tasks || 0) / project.task_count * 100) : 0)}%"></div>
              </div>
              <div class="text-xs text-gray-500 mt-1">
                ${project.task_count > 0 ? Math.round((project.completed_tasks || 0) / project.task_count * 100) : 0}% complété
              </div>
            </div>
            
            <!-- Priority -->
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">Priorité</span>
              <span class="px-2 py-1 text-xs rounded-full ${getProjectPriorityColor(project.priority)}">
                ${getProjectPriorityText(project.priority)}
              </span>
            </div>
            
            <!-- Budget -->
            ${project.budget ? `
              <div class="flex items-center justify-between">
                <span class="text-sm text-gray-600">Budget</span>
                <span class="text-sm font-medium text-gray-900">${project.budget.toLocaleString()} XAF</span>
              </div>
            ` : ''}
            
            <!-- Dates -->
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-600">Début</span>
              <span class="text-gray-900">${project.start_date ? new Date(project.start_date).toLocaleDateString('fr-FR') : 'Non défini'}</span>
            </div>
            
            ${project.end_date ? `
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600">Fin</span>
                <span class="text-gray-900">${new Date(project.end_date).toLocaleDateString('fr-FR')}</span>
              </div>
            ` : ''}
          </div>
          
          <!-- Actions -->
          <div class="mt-4 pt-4 border-t border-gray-200 flex gap-2">
            <button onclick="viewProject(${project.id})" class="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
              <i class="fas fa-eye mr-1"></i> Voir
            </button>
            <button onclick="editProject(${project.id})" class="flex-1 bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition text-sm">
              <i class="fas fa-edit mr-1"></i> Éditer
            </button>
          </div>
        </div>
      </div>
    `).join('') : `
      <div class="col-span-full text-center py-12">
        <i class="fas fa-project-diagram text-4xl text-gray-400 mb-4"></i>
        <p class="text-gray-500 mb-4">Aucun projet trouvé</p>
        <button onclick="showAddProjectModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Créer un projet
        </button>
      </div>
    `;
  }
}

// Page Tâches
async function loadTasksPage() {
  const app = document.getElementById('app');
  if (!app) return;
  
  // Afficher le loader
  app.innerHTML = `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Chargement des tâches...</p>
      </div>
    </div>
  `;
  
  try {
    // Récupérer les tâches depuis l'API
    const response = await fetch('/api/tasks', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Erreur lors du chargement des tâches');
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Erreur API');
    }
    
    const { tasks, pagination } = data.data;
    
    // Afficher la page tâches
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex">
        <!-- Sidebar -->
        <aside class="w-64 bg-white shadow-lg hidden lg:block">
          <div class="p-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg flex items-center justify-center">
                <i class="fas fa-network-wired text-white"></i>
              </div>
              <div>
                <h1 class="font-bold text-lg">TechService</h1>
                <p class="text-xs text-gray-500">Manager</p>
              </div>
            </div>
          </div>

          <nav class="px-4 pb-6">
            <ul class="space-y-2">
              <li>
                <a href="#" onclick="loadDashboard()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-home w-5"></i>
                  <span>Tableau de bord</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadClientsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-users w-5"></i>
                  <span>Clients</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadProjectsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-project-diagram w-5"></i>
                  <span>Projets</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadTasksPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-100 text-blue-700">
                  <i class="fas fa-tasks w-5"></i>
                  <span>Tâches</span>
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Header -->
          <header class="bg-white shadow-sm border-b border-gray-200">
            <div class="px-4 sm:px-6 lg:px-8">
              <div class="flex items-center justify-between h-16">
                <h1 class="text-xl font-semibold text-gray-900">Gestion des Tâches</h1>
                
                <div class="flex items-center gap-4">
                  <button onclick="showAddTaskModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    <i class="fas fa-plus mr-2"></i>Nouvelle tâche
                  </button>
                  <button onclick="loadProfilePage()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-user-circle"></i> Profil
                  </button>
                  <button onclick="logout()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-sign-out-alt"></i> Déconnexion
                  </button>
                </div>
              </div>
            </div>
          </header>

          <!-- Tasks Content -->
          <main class="p-6">
            <!-- Search and Filters -->
            <div class="bg-white rounded-lg shadow p-4 mb-6">
              <div class="flex flex-col sm:flex-row gap-4">
                <div class="flex-1">
                  <input type="text" id="searchTasks" placeholder="Rechercher une tâche..." 
                         class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                         onkeyup="searchTasks()">
                </div>
                <select id="statusFilter" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        onchange="filterTasks()">
                  <option value="">Tous les statuts</option>
                  <option value="planning">Planification</option>
                  <option value="in_progress">En cours</option>
                  <option value="completed">Terminé</option>
                  <option value="cancelled">Annulé</option>
                </select>
                <select id="priorityFilter" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        onchange="filterTasks()">
                  <option value="">Toutes les priorités</option>
                  <option value="low">Basse</option>
                  <option value="medium">Moyenne</option>
                  <option value="high">Haute</option>
                  <option value="urgent">Urgente</option>
                </select>
              </div>
            </div>

            <!-- Tasks Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              ${tasks.length > 0 ? tasks.map(task => `
                <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                  <div class="p-6">
                    <div class="flex items-start justify-between mb-4">
                      <div class="flex-1">
                        <h3 class="text-lg font-semibold text-gray-900 mb-2">${task.title}</h3>
                        <p class="text-sm text-gray-600 mb-3">${task.description || 'Aucune description'}</p>
                        <div class="flex items-center gap-2 text-sm text-gray-500">
                          <i class="fas fa-project-diagram"></i>
                          <span>${task.project_name}</span>
                        </div>
                      </div>
                      <span class="px-2 py-1 text-xs rounded-full ${getTaskStatusColor(task.status)}">
                        ${getTaskStatusText(task.status)}
                      </span>
                    </div>
                    
                    <div class="space-y-3">
                      <!-- Priority -->
                      <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-600">Priorité</span>
                        <span class="px-2 py-1 text-xs rounded-full ${getTaskPriorityColor(task.priority)}">
                          ${getTaskPriorityText(task.priority)}
                        </span>
                      </div>
                      
                      <!-- Due Date -->
                      ${task.due_date ? `
                        <div class="flex items-center justify-between text-sm">
                          <span class="text-gray-600">Échéance</span>
                          <span class="${isOverdue(task.due_date, task.status) ? 'text-red-600 font-medium' : 'text-gray-900'}">
                            ${new Date(task.due_date).toLocaleDateString('fr-FR')}
                            ${isOverdue(task.due_date, task.status) ? ' (En retard)' : ''}
                          </span>
                        </div>
                      ` : ''}
                      
                      <!-- Hours -->
                      ${task.estimated_hours ? `
                        <div class="flex items-center justify-between text-sm">
                          <span class="text-gray-600">Heures estimées</span>
                          <span class="text-gray-900">${task.estimated_hours}h</span>
                        </div>
                      ` : ''}
                      
                      ${task.actual_hours ? `
                        <div class="flex items-center justify-between text-sm">
                          <span class="text-gray-600">Heures réelles</span>
                          <span class="text-gray-900">${task.actual_hours}h</span>
                        </div>
                      ` : ''}
                      
                      <!-- Client -->
                      <div class="flex items-center justify-between text-sm">
                        <span class="text-gray-600">Client</span>
                        <span class="text-gray-900">${task.client_name}</span>
                      </div>
                    </div>
                    
                    <!-- Actions -->
                    <div class="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                      <button onclick="viewTask(${task.id})" class="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                        <i class="fas fa-eye mr-1"></i> Voir
                      </button>
                      <button onclick="editTask(${task.id})" class="flex-1 bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition text-sm">
                        <i class="fas fa-edit mr-1"></i> Éditer
                      </button>
                    </div>
                  </div>
                </div>
              `).join('') : `
                <div class="col-span-full text-center py-12">
                  <i class="fas fa-tasks text-4xl text-gray-400 mb-4"></i>
                  <p class="text-gray-500 mb-4">Aucune tâche trouvée</p>
                  <button onclick="showAddTaskModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Créer une tâche
                  </button>
                </div>
              `}
            </div>
            
            <!-- Pagination -->
            ${pagination.totalPages > 1 ? `
              <div class="mt-6 flex items-center justify-between">
                <div class="text-sm text-gray-700">
                  Affichage de ${(pagination.page - 1) * pagination.limit + 1} à ${Math.min(pagination.page * pagination.limit, pagination.total)} sur ${pagination.total} tâches
                </div>
                <div class="flex gap-2">
                  ${pagination.hasPrev ? `
                    <button onclick="loadTasksPage(${pagination.page - 1})" class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Précédent
                    </button>
                  ` : ''}
                  ${pagination.hasNext ? `
                    <button onclick="loadTasksPage(${pagination.page + 1})" class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Suivant
                    </button>
                  ` : ''}
                </div>
              </div>
            ` : ''}
          </main>
        </div>
      </div>
    `;
    
  } catch (error) {
    console.error('Erreur tâches:', error);
    showNotification('Erreur lors du chargement des tâches', 'error');
    
    // Afficher une page d'erreur
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex items-center justify-center">
        <div class="text-center">
          <i class="fas fa-exclamation-triangle text-4xl text-yellow-500 mb-4"></i>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Erreur de chargement</h2>
          <p class="text-gray-600 mb-4">Impossible de charger les tâches</p>
          <button onclick="loadTasksPage()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Réessayer
          </button>
        </div>
      </div>
    `;
  }
}

// Fonctions utilitaires pour les tâches
function getTaskStatusColor(status) {
  const colors = {
    'planning': 'bg-blue-100 text-blue-800',
    'in_progress': 'bg-yellow-100 text-yellow-800',
    'completed': 'bg-green-100 text-green-800',
    'cancelled': 'bg-red-100 text-red-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

function getTaskStatusText(status) {
  const texts = {
    'planning': 'Planification',
    'in_progress': 'En cours',
    'completed': 'Terminé',
    'cancelled': 'Annulé'
  };
  return texts[status] || status;
}

function getTaskPriorityColor(priority) {
  const colors = {
    'low': 'bg-gray-100 text-gray-800',
    'medium': 'bg-blue-100 text-blue-800',
    'high': 'bg-orange-100 text-orange-800',
    'urgent': 'bg-red-100 text-red-800'
  };
  return colors[priority] || 'bg-gray-100 text-gray-800';
}

function getTaskPriorityText(priority) {
  const texts = {
    'low': 'Basse',
    'medium': 'Moyenne',
    'high': 'Haute',
    'urgent': 'Urgente'
  };
  return texts[priority] || priority;
}

function isOverdue(dueDate, status) {
  if (status === 'completed') return false;
  const today = new Date();
  const due = new Date(dueDate);
  return due < today;
}

// Fonctions CRUD pour les tâches
function showAddTaskModal() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Nouvelle tâche</h3>
      <form id="addTaskForm" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Titre *</label>
            <input type="text" id="taskTitle" required
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Projet *</label>
            <select id="taskProject" required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              <option value="">Sélectionner un projet</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea id="taskDescription" rows="3"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"></textarea>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Statut</label>
            <select id="taskStatus"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              <option value="planning">Planification</option>
              <option value="in_progress">En cours</option>
              <option value="completed">Terminé</option>
              <option value="cancelled">Annulé</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Priorité</label>
            <select id="taskPriority"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              <option value="low">Basse</option>
              <option value="medium">Moyenne</option>
              <option value="high">Haute</option>
              <option value="urgent">Urgente</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Date d'échéance</label>
            <input type="date" id="taskDueDate"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Heures estimées</label>
            <input type="number" id="taskEstimatedHours" min="0" step="0.5"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
          </div>
        </div>
        <div class="flex gap-3">
          <button type="button" onclick="closeTaskModal()" 
                  class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
            Annuler
          </button>
          <button type="submit" class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <i class="fas fa-plus mr-2"></i>Créer la tâche
          </button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Charger les projets
  loadProjectsForTask();
  
  // Ajouter l'écouteur d'événement
  document.getElementById('addTaskForm').addEventListener('submit', addTask);
}

async function loadProjectsForTask() {
  try {
    const response = await fetch('/api/projects', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const select = document.getElementById('taskProject');
      select.innerHTML = '<option value="">Sélectionner un projet</option>';
      
      data.data.projects.forEach(project => {
        select.innerHTML += `<option value="${project.id}">${project.name}</option>`;
      });
    }
  } catch (error) {
    console.error('Erreur chargement projets:', error);
  }
}

async function addTask(e) {
  e.preventDefault();
  
  try {
    const taskData = {
      title: document.getElementById('taskTitle').value,
      description: document.getElementById('taskDescription').value,
      project_id: parseInt(document.getElementById('taskProject').value),
      status: document.getElementById('taskStatus').value,
      priority: document.getElementById('taskPriority').value,
      due_date: document.getElementById('taskDueDate').value || null,
      estimated_hours: parseFloat(document.getElementById('taskEstimatedHours').value) || null
    };
    
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(taskData)
    });
    
    const data = await response.json();
    
    if (data.success) {
      showNotification('Tâche créée avec succès', 'success');
      closeTaskModal();
      loadTasksPage(); // Recharger la page
    } else {
      showNotification(data.message || 'Erreur lors de la création', 'error');
    }
  } catch (error) {
    console.error('Erreur création tâche:', error);
    showNotification('Erreur lors de la création de la tâche', 'error');
  }
}

async function viewTask(id) {
  try {
    const response = await fetch(`/api/tasks/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const task = data.data.task;
      
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
      modal.innerHTML = `
        <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-start mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Détails de la tâche</h3>
            <button onclick="closeTaskModal()" class="text-gray-500 hover:text-gray-700">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 class="text-sm font-medium text-gray-500">Titre</h4>
                <p class="text-gray-900">${task.title}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Projet</h4>
                <p class="text-gray-900">${task.project_name}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Statut</h4>
                <span class="px-2 py-1 text-xs rounded-full ${getTaskStatusColor(task.status)}">
                  ${getTaskStatusText(task.status)}
                </span>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Priorité</h4>
                <span class="px-2 py-1 text-xs rounded-full ${getTaskPriorityColor(task.priority)}">
                  ${getTaskPriorityText(task.priority)}
                </span>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Client</h4>
                <p class="text-gray-900">${task.client_name}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Date d'échéance</h4>
                <p class="text-gray-900">${task.due_date ? new Date(task.due_date).toLocaleDateString('fr-FR') : 'Non définie'}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Heures estimées</h4>
                <p class="text-gray-900">${task.estimated_hours ? task.estimated_hours + 'h' : 'Non défini'}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Heures réelles</h4>
                <p class="text-gray-900">${task.actual_hours ? task.actual_hours + 'h' : 'Non défini'}</p>
              </div>
            </div>
            
            ${task.description ? `
              <div>
                <h4 class="text-sm font-medium text-gray-500 mb-2">Description</h4>
                <p class="text-gray-900">${task.description}</p>
              </div>
            ` : ''}
            
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <h4 class="text-sm font-medium text-gray-500">Créée le</h4>
                <p class="text-gray-900">${new Date(task.created_at).toLocaleDateString('fr-FR')}</p>
              </div>
              <div>
                <h4 class="text-sm font-medium text-gray-500">Modifiée le</h4>
                <p class="text-gray-900">${new Date(task.updated_at).toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </div>
          
          <div class="mt-6 flex gap-3">
            <button onclick="editTask(${task.id}); closeTaskModal();" 
                    class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              <i class="fas fa-edit mr-2"></i>Modifier
            </button>
            <button onclick="closeTaskModal()" 
                    class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
              Fermer
            </button>
          </div>
        </div>
      `;
      
      document.body.appendChild(modal);
    } else {
      showNotification(data.message || 'Erreur lors du chargement', 'error');
    }
  } catch (error) {
    console.error('Erreur affichage tâche:', error);
    showNotification('Erreur lors du chargement de la tâche', 'error');
  }
}

async function editTask(id) {
  try {
    // Récupérer les détails de la tâche
    const response = await fetch(`/api/tasks/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const task = data.data.task;
      
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
      modal.innerHTML = `
        <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Modifier la tâche</h3>
          <form id="editTaskForm" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Titre *</label>
                <input type="text" id="editTaskTitle" value="${task.title}" required
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Projet *</label>
                <select id="editTaskProject" required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                </select>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea id="editTaskDescription" rows="3"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">${task.description || ''}</textarea>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                <select id="editTaskStatus"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                  <option value="planning" ${task.status === 'planning' ? 'selected' : ''}>Planification</option>
                  <option value="in_progress" ${task.status === 'in_progress' ? 'selected' : ''}>En cours</option>
                  <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>Terminé</option>
                  <option value="cancelled" ${task.status === 'cancelled' ? 'selected' : ''}>Annulé</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Priorité</label>
                <select id="editTaskPriority"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                  <option value="low" ${task.priority === 'low' ? 'selected' : ''}>Basse</option>
                  <option value="medium" ${task.priority === 'medium' ? 'selected' : ''}>Moyenne</option>
                  <option value="high" ${task.priority === 'high' ? 'selected' : ''}>Haute</option>
                  <option value="urgent" ${task.priority === 'urgent' ? 'selected' : ''}>Urgente</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date d'échéance</label>
                <input type="date" id="editTaskDueDate" value="${task.due_date || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Heures estimées</label>
                <input type="number" id="editTaskEstimatedHours" min="0" step="0.5" value="${task.estimated_hours || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Heures réelles</label>
                <input type="number" id="editTaskActualHours" min="0" step="0.5" value="${task.actual_hours || ''}"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
              </div>
            </div>
            <div class="flex gap-3">
              <button type="button" onclick="closeTaskModal()" 
                      class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
                Annuler
              </button>
              <button type="submit" class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                <i class="fas fa-save mr-2"></i>Enregistrer
              </button>
            </div>
          </form>
        </div>
      `;
      
      document.body.appendChild(modal);
      
      // Charger les projets
      await loadProjectsForTaskEdit(task.project_id);
      
      // Ajouter l'écouteur d'événement
      document.getElementById('editTaskForm').addEventListener('submit', (e) => updateTask(e, id));
    } else {
      showNotification(data.message || 'Erreur lors du chargement', 'error');
    }
  } catch (error) {
    console.error('Erreur modification tâche:', error);
    showNotification('Erreur lors du chargement de la tâche', 'error');
  }
}

async function loadProjectsForTaskEdit(selectedProjectId) {
  try {
    const response = await fetch('/api/projects', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      const select = document.getElementById('editTaskProject');
      select.innerHTML = '';
      
      data.data.projects.forEach(project => {
        const selected = project.id === selectedProjectId ? 'selected' : '';
        select.innerHTML += `<option value="${project.id}" ${selected}>${project.name}</option>`;
      });
    }
  } catch (error) {
    console.error('Erreur chargement projets:', error);
  }
}

async function updateTask(e, id) {
  e.preventDefault();
  
  try {
    const taskData = {
      title: document.getElementById('editTaskTitle').value,
      description: document.getElementById('editTaskDescription').value,
      project_id: parseInt(document.getElementById('editTaskProject').value),
      status: document.getElementById('editTaskStatus').value,
      priority: document.getElementById('editTaskPriority').value,
      due_date: document.getElementById('editTaskDueDate').value || null,
      estimated_hours: parseFloat(document.getElementById('editTaskEstimatedHours').value) || null,
      actual_hours: parseFloat(document.getElementById('editTaskActualHours').value) || null
    };
    
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(taskData)
    });
    
    const data = await response.json();
    
    if (data.success) {
      showNotification('Tâche mise à jour avec succès', 'success');
      closeTaskModal();
      loadTasksPage(); // Recharger la page
    } else {
      showNotification(data.message || 'Erreur lors de la mise à jour', 'error');
    }
  } catch (error) {
    console.error('Erreur mise à jour tâche:', error);
    showNotification('Erreur lors de la mise à jour de la tâche', 'error');
  }
}

function closeTaskModal() {
  const modal = document.querySelector('.fixed.inset-0');
  if (modal) {
    modal.remove();
  }
}

async function searchTasks() {
  const searchTerm = document.getElementById('searchTasks').value;
  const status = document.getElementById('statusFilter').value;
  const priority = document.getElementById('priorityFilter').value;
  
  try {
    const params = new URLSearchParams();
    if (searchTerm) params.append('search', searchTerm);
    if (status) params.append('status', status);
    if (priority) params.append('priority', priority);
    
    const response = await fetch(`/api/tasks?${params.toString()}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Mettre à jour l'affichage avec les résultats filtrés
      updateTasksDisplay(data.data.tasks, data.data.pagination);
    } else {
      showNotification(data.message || 'Erreur lors de la recherche', 'error');
    }
  } catch (error) {
    console.error('Erreur recherche tâches:', error);
    showNotification('Erreur lors de la recherche', 'error');
  }
}

async function filterTasks() {
  searchTasks(); // Réutiliser la fonction de recherche
}

function updateTasksDisplay(tasks, pagination) {
  const tasksGrid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3.gap-6');
  
  if (tasksGrid) {
    tasksGrid.innerHTML = tasks.length > 0 ? tasks.map(task => `
      <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
        <div class="p-6">
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">${task.title}</h3>
              <p class="text-sm text-gray-600 mb-3">${task.description || 'Aucune description'}</p>
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <i class="fas fa-project-diagram"></i>
                <span>${task.project_name}</span>
              </div>
            </div>
            <span class="px-2 py-1 text-xs rounded-full ${getTaskStatusColor(task.status)}">
              ${getTaskStatusText(task.status)}
            </span>
          </div>
          
          <div class="space-y-3">
            <!-- Priority -->
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">Priorité</span>
              <span class="px-2 py-1 text-xs rounded-full ${getTaskPriorityColor(task.priority)}">
                ${getTaskPriorityText(task.priority)}
              </span>
            </div>
            
            <!-- Due Date -->
            ${task.due_date ? `
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600">Échéance</span>
                <span class="${isOverdue(task.due_date, task.status) ? 'text-red-600 font-medium' : 'text-gray-900'}">
                  ${new Date(task.due_date).toLocaleDateString('fr-FR')}
                  ${isOverdue(task.due_date, task.status) ? ' (En retard)' : ''}
                </span>
              </div>
            ` : ''}
            
            <!-- Hours -->
            ${task.estimated_hours ? `
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600">Heures estimées</span>
                <span class="text-gray-900">${task.estimated_hours}h</span>
              </div>
            ` : ''}
            
            ${task.actual_hours ? `
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-600">Heures réelles</span>
                <span class="text-gray-900">${task.actual_hours}h</span>
              </div>
            ` : ''}
            
            <!-- Client -->
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-600">Client</span>
              <span class="text-gray-900">${task.client_name}</span>
            </div>
          </div>
          
          <!-- Actions -->
          <div class="mt-4 pt-4 border-t border-gray-200 flex gap-2">
            <button onclick="viewTask(${task.id})" class="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
              <i class="fas fa-eye mr-1"></i> Voir
            </button>
            <button onclick="editTask(${task.id})" class="flex-1 bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition text-sm">
              <i class="fas fa-edit mr-1"></i> Éditer
            </button>
          </div>
        </div>
      </div>
    `).join('') : `
      <div class="col-span-full text-center py-12">
        <i class="fas fa-tasks text-4xl text-gray-400 mb-4"></i>
        <p class="text-gray-500 mb-4">Aucune tâche trouvée</p>
        <button onclick="showAddTaskModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Créer une tâche
        </button>
      </div>
    `;
  }
}

// Page Profil
async function loadProfilePage() {
  const app = document.getElementById('app');
  if (!app) return;
  
  // Afficher le loader
  app.innerHTML = `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Chargement du profil...</p>
      </div>
    </div>
  `;
  
  try {
    // Récupérer les informations du profil depuis l'API
    const response = await fetch('/api/auth/profile', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Erreur lors du chargement du profil');
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Erreur API');
    }
    
    const { user } = data.data;
    
    // Debug: afficher les données utilisateur dans la console
    console.log('Données utilisateur:', user);
    console.log('URL avatar:', user.avatar);
    
    // Afficher la page profil
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex">
        <!-- Sidebar -->
        <aside class="w-64 bg-white shadow-lg hidden lg:block">
          <div class="p-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg flex items-center justify-center">
                <i class="fas fa-network-wired text-white"></i>
              </div>
              <div>
                <h1 class="font-bold text-lg">TechService</h1>
                <p class="text-xs text-gray-500">Manager</p>
              </div>
            </div>
          </div>

          <nav class="px-4 pb-6">
            <ul class="space-y-2">
              <li>
                <a href="#" onclick="loadDashboard()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-home w-5"></i>
                  <span>Tableau de bord</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadClientsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-users w-5"></i>
                  <span>Clients</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadProjectsPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-project-diagram w-5"></i>
                  <span>Projets</span>
                </a>
              </li>
              <li>
                <a href="#" onclick="loadTasksPage()" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <i class="fas fa-tasks w-5"></i>
                  <span>Tâches</span>
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Header -->
          <header class="bg-white shadow-sm border-b border-gray-200">
            <div class="px-4 sm:px-6 lg:px-8">
              <div class="flex items-center justify-between h-16">
                <h1 class="text-xl font-semibold text-gray-900">Mon Profil</h1>
                
                <div class="flex items-center gap-4">
                  <button onclick="logout()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-sign-out-alt"></i> Déconnexion
                  </button>
                </div>
              </div>
            </div>
          </header>

          <!-- Profile Content -->
          <main class="p-6">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <!-- Profile Card -->
              <div class="lg:col-span-1">
                <div class="bg-white rounded-lg shadow p-6">
                  <div class="text-center">
                    <!-- Zone de drag and drop pour la photo de profil -->
                    <div id="avatarDropZone" class="relative w-32 h-32 mx-auto mb-4 group cursor-pointer">
                      <div class="absolute inset-0 rounded-full border-2 border-dashed border-gray-300 group-hover:border-blue-500 transition-colors flex items-center justify-center bg-gray-50">
                        ${user.avatar ? 
                          `<img src="${user.avatar.startsWith('http') ? user.avatar : user.avatar}" alt="Avatar" class="w-full h-full rounded-full object-cover" onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\\'text-center\\'><i class=\\'fas fa-camera text-gray-400 text-2xl mb-2\\'></i><p class=\\'text-xs text-gray-500\\'>Glissez une photo</p></div>';">` :
                          `<div class="text-center">
                            <i class="fas fa-camera text-gray-400 text-2xl mb-2"></i>
                            <p class="text-xs text-gray-500">Glissez une photo</p>
                          </div>`
                        }
                      </div>
                      <input type="file" id="avatarInput" accept="image/*" class="hidden">
                      <div class="absolute inset-0 rounded-full bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                        <i class="fas fa-edit text-white opacity-0 group-hover:opacity-100 transition-opacity"></i>
                      </div>
                    </div>
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">${user.name}</h2>
                    <p class="text-gray-600 mb-4">${user.email}</p>
                    <span class="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800">
                      ${user.role === 'admin' ? 'Administrateur' : 'Utilisateur'}
                    </span>
                  </div>
                  
                  <div class="mt-6 pt-6 border-t border-gray-200">
                    <div class="space-y-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Membre depuis</span>
                        <span class="text-gray-900">${new Date(user.created_at).toLocaleDateString('fr-FR')}</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Dernière mise à jour</span>
                        <span class="text-gray-900">${new Date(user.updated_at).toLocaleDateString('fr-FR')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Profile Forms -->
              <div class="lg:col-span-2 space-y-6">
                <!-- Update Profile Form -->
                <div class="bg-white rounded-lg shadow">
                  <div class="px-6 py-4 border-b border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-900">Informations du profil</h3>
                  </div>
                  <div class="p-6">
                    <form id="updateProfileForm" class="space-y-4">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                        <input type="text" id="profileName" value="${user.name}" required
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                      </div>
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input type="email" id="profileEmail" value="${user.email}" required
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                      </div>
                      <div class="flex justify-end">
                        <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                          <i class="fas fa-save mr-2"></i>Mettre à jour
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <!-- Change Password Form -->
                <div class="bg-white rounded-lg shadow">
                  <div class="px-6 py-4 border-b border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-900">Changer le mot de passe</h3>
                  </div>
                  <div class="p-6">
                    <form id="changePasswordForm" class="space-y-4">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe actuel</label>
                        <input type="password" id="currentPassword" required
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                      </div>
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nouveau mot de passe</label>
                        <input type="password" id="newPassword" required minlength="6"
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                      </div>
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Confirmer le nouveau mot de passe</label>
                        <input type="password" id="confirmPassword" required minlength="6"
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                      </div>
                      <div class="flex justify-end">
                        <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                          <i class="fas fa-key mr-2"></i>Changer le mot de passe
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <!-- Delete Account -->
                <div class="bg-white rounded-lg shadow">
                  <div class="px-6 py-4 border-b border-gray-200">
                    <h3 class="text-lg font-semibold text-red-900">Zone de danger</h3>
                  </div>
                  <div class="p-6">
                    <p class="text-gray-600 mb-4">
                      La suppression de votre compte est irréversible. Toutes vos données seront définitivement perdues.
                    </p>
                    <button onclick="showDeleteAccountModal()" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
                      <i class="fas fa-trash mr-2"></i>Supprimer mon compte
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    `;
    
    // Initialiser l'upload d'avatar
    setupAvatarUpload();
    
    // Gérer le formulaire de mise à jour du profil
    document.getElementById('updateProfileForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('profileName').value,
        email: document.getElementById('profileEmail').value
      };
      
      try {
        const response = await fetch('/api/auth/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`
          },
          body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
          throw new Error('Erreur lors de la mise à jour');
        }
        
        const data = await response.json();
        
        if (data.success) {
          showNotification('Profil mis à jour avec succès', 'success');
          // Recharger la page pour afficher les nouvelles informations
          setTimeout(() => loadProfilePage(), 1000);
        } else {
          throw new Error(data.message || 'Erreur lors de la mise à jour');
        }
      } catch (error) {
        console.error('Erreur mise à jour profil:', error);
        showNotification(error.message || 'Erreur lors de la mise à jour du profil', 'error');
      }
    });
    
    // Gérer le formulaire de changement de mot de passe
    document.getElementById('changePasswordForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const currentPassword = document.getElementById('currentPassword').value;
      const newPassword = document.getElementById('newPassword').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      
      if (newPassword !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas', 'error');
        return;
      }
      
      try {
        const response = await fetch('/api/auth/password', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`
          },
          body: JSON.stringify({
            currentPassword,
            newPassword
          })
        });
        
        if (!response.ok) {
          throw new Error('Erreur lors du changement de mot de passe');
        }
        
        const data = await response.json();
        
        if (data.success) {
          showNotification('Mot de passe changé avec succès', 'success');
          // Vider le formulaire
          document.getElementById('changePasswordForm').reset();
        } else {
          throw new Error(data.message || 'Erreur lors du changement de mot de passe');
        }
      } catch (error) {
        console.error('Erreur changement mot de passe:', error);
        showNotification(error.message || 'Erreur lors du changement de mot de passe', 'error');
      }
    });
    
  } catch (error) {
    console.error('Erreur profil:', error);
    showNotification('Erreur lors du chargement du profil', 'error');
    
    // Afficher une page d'erreur
    app.innerHTML = `
      <div class="min-h-screen bg-gray-50 flex items-center justify-center">
        <div class="text-center">
          <i class="fas fa-exclamation-triangle text-4xl text-yellow-500 mb-4"></i>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Erreur de chargement</h2>
          <p class="text-gray-600 mb-4">Impossible de charger le profil</p>
          <button onclick="loadProfilePage()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Réessayer
          </button>
        </div>
      </div>
    `;
  }
}

// Fonctions pour la gestion de l'avatar
function setupAvatarUpload() {
  const dropZone = document.getElementById('avatarDropZone');
  const fileInput = document.getElementById('avatarInput');
  
  if (!dropZone || !fileInput) return;
  
  // Gérer le clic sur la zone
  dropZone.addEventListener('click', () => {
    fileInput.click();
  });
  
  // Gérer la sélection de fichier
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      uploadAvatar(file);
    }
  });
  
  // Gérer le drag and drop
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('border-blue-500', 'bg-blue-50');
  });
  
  dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dropZone.classList.remove('border-blue-500', 'bg-blue-50');
  });
  
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('border-blue-500', 'bg-blue-50');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        uploadAvatar(file);
      } else {
        showNotification('Veuillez sélectionner une image', 'error');
      }
    }
  });
}

async function uploadAvatar(file) {
  const formData = new FormData();
  formData.append('avatar', file);
  
  try {
    // Afficher l'indicateur de chargement
    const dropZone = document.getElementById('avatarDropZone');
    const originalContent = dropZone.innerHTML;
    dropZone.innerHTML = `
      <div class="w-full h-full rounded-full bg-gray-100 flex items-center justify-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    `;
    
    const response = await fetch('/api/upload/avatar', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error('Erreur lors de l\'upload de l\'avatar');
    }
    
    const data = await response.json();
    
    if (data.success) {
      // Mettre à jour l'avatar dans le profil
      await updateProfileAvatar(data.data.avatarUrl);
      showNotification('Photo de profil mise à jour avec succès', 'success');
      
      // Recharger la page pour afficher le nouvel avatar
      setTimeout(() => loadProfilePage(), 1000);
    } else {
      throw new Error(data.message || 'Erreur lors de l\'upload');
    }
  } catch (error) {
    console.error('Erreur upload avatar:', error);
    showNotification(error.message || 'Erreur lors de l\'upload de la photo de profil', 'error');
    
    // Restaurer le contenu original en cas d'erreur
    setTimeout(() => {
      const dropZone = document.getElementById('avatarDropZone');
      if (dropZone) {
        dropZone.innerHTML = originalContent;
        setupAvatarUpload(); // Réinitialiser les événements
      }
    }, 100);
  }
}

// Fonction pour mettre à jour l'avatar dans le profil
async function updateProfileAvatar(avatarUrl) {
  console.log('Tentative de mise à jour avatar avec URL:', avatarUrl);
  
  const response = await fetch('/api/auth/profile', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('authToken')}`
    },
    body: JSON.stringify({ avatar: avatarUrl })
  });
  
  console.log('Statut de la réponse:', response.status);
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error('Erreur de mise à jour avatar:', errorText);
    throw new Error('Erreur lors de la mise à jour de l\'avatar');
  }
  
  const result = await response.json();
  console.log('Résultat mise à jour avatar:', result);
  return result;
}

function showDeleteAccountModal() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Supprimer le compte</h3>
      <p class="text-gray-600 mb-4">
        Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.
      </p>
      <form id="deleteAccountForm" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Confirmez avec votre mot de passe</label>
          <input type="password" id="deletePassword" required
                 class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent">
        </div>
        <div class="flex gap-3">
          <button type="button" onclick="closeDeleteAccountModal()" 
                  class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
            Annuler
          </button>
          <button type="submit" class="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
            Supprimer
          </button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  document.getElementById('deleteAccountForm').addEventListener('submit', deleteAccount);
}

function closeDeleteAccountModal() {
  const modal = document.querySelector('.fixed.inset-0');
  if (modal) {
    modal.remove();
  }
}

async function deleteAccount(e) {
  e.preventDefault();
  
  try {
    const password = document.getElementById('deletePassword').value;
    
    const response = await fetch('/api/auth/account', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({ password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      showNotification('Compte supprimé avec succès', 'success');
      localStorage.removeItem('authToken');
      loadLoginPage();
    } else {
      showNotification(data.message || 'Erreur lors de la suppression du compte', 'error');
    }
  } catch (error) {
    console.error('Erreur suppression compte:', error);
    showNotification('Erreur lors de la suppression du compte', 'error');
  }
  
  closeDeleteAccountModal();
}

function logout() {
  localStorage.removeItem('authToken');
  loadLoginPage();
  showNotification('Déconnexion réussie', 'success');
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500'
  }[type] || 'bg-gray-500';

  notification.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-4 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full`;
  notification.innerHTML = `
    <div class="flex items-center">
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
  }, 3000);
}

// Vérifier si l'utilisateur est déjà connecté
async function checkAuth() {
  const token = localStorage.getItem('authToken');
  if (!token) return false;

  try {
    const response = await fetch('/api/auth/profile', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (response.ok) {
      return true;
    } else {
      localStorage.removeItem('authToken');
      return false;
    }
  } catch (error) {
    localStorage.removeItem('authToken');
    return false;
  }
}

// Initialisation
(async () => {
  const isAuthenticated = await checkAuth();
  if (isAuthenticated) {
    loadDashboard();
  } else {
    loadLoginPage();
  }
})();
