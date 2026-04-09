/**
 * Application principale TechService Manager
 */

class App {
  constructor() {
    this.currentPage = null;
    this.routes = {};
    this.init();
  }

  async init() {
    try {
      // Vérifier l'authentification
      const isAuthenticated = await auth.checkAuth();
      
      // Router selon l'état d'authentification
      if (isAuthenticated) {
        this.setupAuthenticatedRoutes();
        this.loadPage(this.getCurrentRoute());
      } else {
        this.setupGuestRoutes();
        this.loadPage('login');
      }

      // Configurer le routing
      this.setupRouting();
      
      console.log('Application initialisée');
    } catch (error) {
      console.error('Erreur initialisation app:', error);
      ui.showErrorPage('Erreur de chargement', 'Impossible de charger l\'application', 'location.reload()');
    }
  }

  setupRouting() {
    // Gestion du routing SPA
    window.addEventListener('popstate', (e) => {
      this.loadPage(this.getCurrentRoute());
    });

    // Intercepter les clics sur les liens internes
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link && link.href && link.getAttribute('href').startsWith('/')) {
        e.preventDefault();
        const route = link.getAttribute('href').replace('.html', '');
        this.navigateTo(route);
      }
    });
  }

  getCurrentRoute() {
    const path = window.location.pathname;
    if (path === '/' || path === '/index.html') {
      return auth.isAuthenticated ? 'dashboard' : 'login';
    }
    return path.replace('.html', '').replace('/', '') || 'dashboard';
  }

  navigateTo(route) {
    window.history.pushState({}, '', route === 'login' ? '/' : `/${route}.html`);
    this.loadPage(route);
  }

  async loadPage(page) {
    try {
      ui.showSpinner();

      // Charger la page correspondante
      const pageContent = await this.getPageContent(page);
      
      // Mettre à jour le contenu
      document.getElementById('app').innerHTML = pageContent;

      // Initialiser les scripts de la page
      await this.initPage(page);

      this.currentPage = page;
    } catch (error) {
      console.error('Erreur chargement page:', error);
      ui.showErrorPage('Page non trouvée', 'La page demandée n\'existe pas', 'history.back()');
    }
  }

  async getPageContent(page) {
    const pages = {
      // Pages invité
      login: this.getLoginPage(),
      register: this.getRegisterPage(),
      
      // Pages authentifiées
      dashboard: this.getDashboardPage(),
      clients: this.getClientsPage(),
      projects: this.getProjectsPage(),
      tasks: this.getTasksPage(),
      invoices: this.getInvoicesPage(),
      transactions: this.getTransactionsPage(),
      history: this.getHistoryPage(),
      profile: this.getProfilePage(),
      settings: this.getSettingsPage()
    };

    return pages[page] || this.getNotFoundPage();
  }

  async initPage(page) {
    // Initialiser les composants communs
    ui.initTooltips();
    
    // Initialiser les scripts spécifiques à la page
    switch (page) {
      case 'login':
        this.initLoginPage();
        break;
      case 'register':
        this.initRegisterPage();
        break;
      case 'dashboard':
        await this.initDashboardPage();
        break;
      case 'clients':
        await this.initClientsPage();
        break;
      case 'projects':
        await this.initProjectsPage();
        break;
      case 'tasks':
        await this.initTasksPage();
        break;
      case 'invoices':
        await this.initInvoicesPage();
        break;
      case 'transactions':
        await this.initTransactionsPage();
        break;
      case 'history':
        await this.initHistoryPage();
        break;
      case 'profile':
        await this.initProfilePage();
        break;
      case 'settings':
        await this.initSettingsPage();
        break;
    }
  }

  // === Pages invité ===
  
  getLoginPage() {
    return `
      <div class="min-h-screen flex">
        <!-- Section Formulaire -->
        <div class="flex-1 flex items-center justify-center p-8">
          <div class="w-full max-w-md">
            <div class="flex items-center gap-3 mb-8">
              <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center">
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
                <input type="email" id="email" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-600 focus:border-transparent" placeholder="votre@email.com">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                <input type="password" id="password" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-600 focus:border-transparent" placeholder="Mot de passe">
              </div>

              <button type="submit" class="w-full bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition">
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
              <a href="/register.html" class="text-primary-600 hover:text-primary-700 font-semibold">Créer un compte</a>
            </p>
          </div>
        </div>

        <!-- Section Illustration -->
        <div class="hidden lg:flex flex-1 bg-gradient-to-br from-primary-800 to-primary-900 items-center justify-center p-12">
          <div class="text-center text-white max-w-lg">
            <i class="fas fa-chart-line text-6xl mb-6"></i>
            <h2 class="text-4xl font-bold mb-4">Gérez vos services techniques</h2>
            <p class="text-primary-100 text-lg">
              Suivez vos projets, gérez vos clients et optimisez votre productivité
            </p>
          </div>
        </div>
      </div>
    `;
  }

  getRegisterPage() {
    return `
      <div class="min-h-screen flex">
        <!-- Section Formulaire -->
        <div class="flex-1 flex items-center justify-center p-8">
          <div class="w-full max-w-md">
            <div class="flex items-center gap-3 mb-8">
              <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center">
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
                <input type="text" id="name" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-600 focus:border-transparent" placeholder="Votre nom">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Adresse email</label>
                <input type="email" id="email" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-600 focus:border-transparent" placeholder="votre@email.com">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                <input type="password" id="password" required minlength="6" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-600 focus:border-transparent" placeholder="Min 6 caractères">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe</label>
                <input type="password" id="confirmPassword" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-600 focus:border-transparent" placeholder="Confirmez votre mot de passe">
              </div>

              <button type="submit" class="w-full bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition">
                Créer mon compte
              </button>
            </form>

            <p class="text-center text-gray-600 mt-8">
              Vous avez déjà un compte ? 
              <a href="/login.html" class="text-primary-600 hover:text-primary-700 font-semibold">Se connecter</a>
            </p>
          </div>
        </div>

        <!-- Section Illustration -->
        <div class="hidden lg:flex flex-1 bg-gradient-to-br from-primary-800 to-primary-900 items-center justify-center p-12">
          <div class="text-center text-white max-w-lg">
            <i class="fas fa-rocket text-6xl mb-6"></i>
            <h2 class="text-4xl font-bold mb-4">Commencez gratuitement</h2>
            <p class="text-primary-100 text-lg">
              Rejoignez des centaines de professionnels qui gèrent leurs services avec nous
            </p>
          </div>
        </div>
      </div>
    `;
  }

  // === Pages authentifiées ===
  
  getDashboardPage() {
    return `
      <div class="min-h-screen bg-gray-50 flex">
        <!-- Sidebar -->
        <aside id="sidebar" class="w-64 bg-white shadow-lg hidden lg:block">
          ${this.getSidebarContent('dashboard')}
        </aside>

        <!-- Main Content -->
        <div class="flex-1">
          <!-- Header -->
          <header class="bg-white shadow-sm border-b border-gray-200">
            <div class="px-4 sm:px-6 lg:px-8">
              <div class="flex items-center justify-between h-16">
                <button onclick="ui.toggleSidebar()" class="lg:hidden text-gray-500 hover:text-gray-700">
                  <i class="fas fa-bars"></i>
                </button>
                
                <h1 class="text-xl font-semibold text-gray-900">Tableau de bord</h1>
                
                <div class="flex items-center gap-4">
                  <button class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-bell"></i>
                  </button>
                  <div class="relative">
                    <button onclick="document.getElementById('userMenu').classList.toggle('hidden')" class="flex items-center gap-2 text-gray-700 hover:text-gray-900">
                      <img src="/assets/avatar-default.png" alt="Avatar" class="w-8 h-8 rounded-full">
                      <span class="hidden md:block">${auth.getCurrentUser()?.name}</span>
                      <i class="fas fa-chevron-down text-xs"></i>
                    </button>
                    <div id="userMenu" class="hidden absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-50">
                      <a href="/profile.html" class="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profil</a>
                      <a href="/settings.html" class="block px-4 py-2 text-gray-700 hover:bg-gray-100">Paramètres</a>
                      <hr class="my-1">
                      <button onclick="auth.logout()" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Déconnexion</button>
                    </div>
                  </div>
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
                    <p class="text-2xl font-bold text-gray-900" id="totalClients">0</p>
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
                    <p class="text-2xl font-bold text-gray-900" id="totalProjects">0</p>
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
                    <p class="text-2xl font-bold text-gray-900" id="activeTasks">0</p>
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
                    <p class="text-2xl font-bold text-gray-900" id="revenue">0 XAF</p>
                  </div>
                  <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-chart-line text-purple-600"></i>
                  </div>
                </div>
              </div>
            </div>

            <!-- Recent Activity -->
            <div class="bg-white rounded-lg shadow">
              <div class="px-6 py-4 border-b border-gray-200">
                <h2 class="text-lg font-semibold text-gray-900">Activité récente</h2>
              </div>
              <div class="p-6">
                <div id="recentActivity" class="space-y-4">
                  <p class="text-gray-500">Chargement...</p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    `;
  }

  // === Sidebar ===
  
  getSidebarContent(activePage) {
    const user = auth.getCurrentUser();
    const menuItems = [
      { icon: 'fa-home', label: 'Tableau de bord', page: 'dashboard' },
      { icon: 'fa-users', label: 'Clients', page: 'clients' },
      { icon: 'fa-project-diagram', label: 'Projets', page: 'projects' },
      { icon: 'fa-tasks', label: 'Tâches', page: 'tasks' },
      { icon: 'fa-file-invoice', label: 'Factures', page: 'invoices' },
      { icon: 'fa-money-bill-wave', label: 'Transactions', page: 'transactions' },
      { icon: 'fa-history', label: 'Historique', page: 'history' },
    ];

    return `
      <div class="p-6">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-700 to-primary-900 rounded-lg flex items-center justify-center">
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
          ${menuItems.map(item => `
            <li>
              <a href="/${item.page}.html" class="flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activePage === item.page 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'text-gray-700 hover:bg-gray-100'
              }">
                <i class="fas ${item.icon} w-5"></i>
                <span>${item.label}</span>
              </a>
            </li>
          `).join('')}
        </ul>
      </nav>

      <div class="border-t border-gray-200 p-4">
        <div class="flex items-center gap-3">
          <img src="/assets/avatar-default.png" alt="Avatar" class="w-8 h-8 rounded-full">
          <div class="flex-1">
            <p class="text-sm font-medium text-gray-900">${user?.name}</p>
            <p class="text-xs text-gray-500">${user?.role}</p>
          </div>
        </div>
      </div>
    `;
  }

  // === Initialisation des pages ===
  
  initLoginPage() {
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
          const response = await api.login({ email, password });
          if (response.success) {
            ui.showNotification('Connexion réussie !', 'success');
            await auth.checkAuth();
            app.navigateTo('dashboard');
          }
        } catch (error) {
          ui.showNotification(error.message, 'error');
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Se connecter';
        }
      });
    }
  }

  initRegisterPage() {
    const form = document.getElementById('registerForm');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const submitBtn = form.querySelector('button[type="submit"]');
        
        if (password !== confirmPassword) {
          ui.showNotification('Les mots de passe ne correspondent pas', 'error');
          return;
        }
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Création...';
        
        try {
          const response = await api.register({ name, email, password });
          if (response.success) {
            ui.showNotification('Compte créé avec succès !', 'success');
            await auth.checkAuth();
            app.navigateTo('dashboard');
          }
        } catch (error) {
          ui.showNotification(error.message, 'error');
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Créer mon compte';
        }
      });
    }
  }

  async initDashboardPage() {
    try {
      // Charger les statistiques
      const stats = await this.loadDashboardStats();
      this.updateDashboardStats(stats);
      
      // Charger l'activité récente
      const activity = await this.loadRecentActivity();
      this.updateRecentActivity(activity);
    } catch (error) {
      console.error('Erreur dashboard:', error);
      ui.showNotification('Erreur de chargement', 'error');
    }
  }

  async loadDashboardStats() {
    // Simulation - à remplacer avec de vrais appels API
    return {
      clients: 42,
      projects: 18,
      activeTasks: 23,
      revenue: 1250000
    };
  }

  updateDashboardStats(stats) {
    document.getElementById('totalClients').textContent = stats.clients;
    document.getElementById('totalProjects').textContent = stats.projects;
    document.getElementById('activeTasks').textContent = stats.activeTasks;
    document.getElementById('revenue').textContent = ui.formatCurrency(stats.revenue);
  }

  async loadRecentActivity() {
    // Simulation - à remplacer avec de vrais appels API
    return [
      { action: 'Nouveau client', details: 'Entreprise ABC', time: 'Il y a 2 heures' },
      { action: 'Projet terminé', details: 'Site web client XYZ', time: 'Il y a 5 heures' },
      { action: 'Facture payée', details: 'FA-2024-001 - 50 000 XAF', time: 'Hier' }
    ];
  }

  updateRecentActivity(activity) {
    const container = document.getElementById('recentActivity');
    if (container) {
      container.innerHTML = activity.map(item => `
        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div>
            <p class="font-medium text-gray-900">${item.action}</p>
            <p class="text-sm text-gray-500">${item.details}</p>
          </div>
          <span class="text-xs text-gray-500">${item.time}</span>
        </div>
      `).join('');
    }
  }

  // Pages placeholder (à implémenter)
  getClientsPage() { return '<div class="p-6"><h1 class="text-2xl font-bold">Clients</h1><p class="text-gray-600">En développement...</p></div>'; }
  getProjectsPage() { return '<div class="p-6"><h1 class="text-2xl font-bold">Projets</h1><p class="text-gray-600">En développement...</p></div>'; }
  getTasksPage() { return '<div class="p-6"><h1 class="text-2xl font-bold">Tâches</h1><p class="text-gray-600">En développement...</p></div>'; }
  getInvoicesPage() { return '<div class="p-6"><h1 class="text-2xl font-bold">Factures</h1><p class="text-gray-600">En développement...</p></div>'; }
  getTransactionsPage() { return '<div class="p-6"><h1 class="text-2xl font-bold">Transactions</h1><p class="text-gray-600">En développement...</p></div>'; }
  getHistoryPage() { return '<div class="p-6"><h1 class="text-2xl font-bold">Historique</h1><p class="text-gray-600">En développement...</p></div>'; }
  getProfilePage() { return '<div class="p-6"><h1 class="text-2xl font-bold">Profil</h1><p class="text-gray-600">En développement...</p></div>'; }
  getSettingsPage() { return '<div class="p-6"><h1 class="text-2xl font-bold">Paramètres</h1><p class="text-gray-600">En développement...</p></div>'; }
  
  getNotFoundPage() {
    return `
      <div class="min-h-screen flex items-center justify-center bg-gray-50">
        <div class="text-center">
          <i class="fas fa-exclamation-triangle text-6xl text-gray-400 mb-4"></i>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">Page non trouvée</h1>
          <p class="text-gray-600 mb-4">La page que vous cherchez n'existe pas</p>
          <button onclick="history.back()" class="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700">
            Retour
          </button>
        </div>
      </div>
    `;
  }
}

// Initialiser l'application
const app = new App();
window.app = app;
