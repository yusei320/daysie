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

function loadDashboard() {
  const app = document.getElementById('app');
  if (!app) return;
  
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
              <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-100 text-blue-700">
                <i class="fas fa-home w-5"></i>
                <span>Tableau de bord</span>
              </a>
            </li>
            <li>
              <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                <i class="fas fa-users w-5"></i>
                <span>Clients</span>
              </a>
            </li>
            <li>
              <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                <i class="fas fa-project-diagram w-5"></i>
                <span>Projets</span>
              </a>
            </li>
            <li>
              <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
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
                  <p class="text-2xl font-bold text-gray-900">42</p>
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
                  <p class="text-2xl font-bold text-gray-900">18</p>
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
                  <p class="text-2xl font-bold text-gray-900">23</p>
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
                  <p class="text-2xl font-bold text-gray-900">1.25M XAF</p>
                </div>
                <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i class="fas fa-chart-line text-purple-600"></i>
                </div>
              </div>
            </div>
          </div>

          <!-- Welcome Message -->
          <div class="bg-white rounded-lg shadow">
            <div class="px-6 py-4 border-b border-gray-200">
              <h2 class="text-lg font-semibold text-gray-900">Bienvenue !</h2>
            </div>
            <div class="p-6">
              <p class="text-gray-600">
                TechService Manager est maintenant opérationnel ! Vous pouvez gérer vos clients, projets et tâches.
              </p>
              <div class="mt-4">
                <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Commencer
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `;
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
