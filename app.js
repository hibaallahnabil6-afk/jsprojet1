// js/app.js (Routeur principal)
const Router = {
    currentPage: 'accueil',
    currentParam: null,

    init: () => {
        // Vérifier authentification
        if (!Auth.checkAuth()) return;

        // Initialiser UI
        const user = Auth.getCurrentUser();
        document.getElementById('userNameDisplay').textContent = `${user.prenom} ${user.nom}`;
        
        // Déconnexion
        document.getElementById('logoutBtn').addEventListener('click', Auth.logout);

        // Appliquer couleur de fond
        UI.applyBackgroundColor();

        // Rendre les menus
        UI.renderMenu('menuHorizontal', true);
        UI.renderMenu('menuVertical', false);

        // Gestion du hash pour la navigation
        window.addEventListener('hashchange', Router.handleHashChange);
        
        // Navigation initiale
        const hash = window.location.hash.replace('#', '');
        if (hash) {
            const [page, param] = hash.split('/');
            Router.navigate(page, param);
        } else {
            Router.navigate('accueil');
        }
    },

    handleHashChange: () => {
        const hash = window.location.hash.replace('#', '');
        const [page, param] = hash.split('/');
        Router.navigate(page, param);
    },

    navigate: async (page, param = null) => {
        Router.currentPage = page;
        Router.currentParam = param;

        const contentDiv = document.getElementById('pageContent');
        contentDiv.innerHTML = '<p>Chargement...</p>';

        UI.setActiveMenu(page);

        try {
            let html = '';
            
            switch(page) {
                case 'accueil':
                    html = AccueilPage.render();
                    break;
                    
                case 'profile':
                    html = ProfilePage.render();
                    break;
                    
                case 'modifier-couleur':
                    html = ModifierCouleurPage.render();
                    // Initialiser après rendu
                    setTimeout(() => {
                        if (typeof ModifierCouleurPage.init === 'function') {
                            ModifierCouleurPage.init();
                        }
                    }, 0);
                    break;
                    
                case 'liste-utilisateurs':
                    html = await ListeUtilisateursPage.render();
                    break;
                    
                case 'details-utilisateur':
                    html = await DetailsUtilisateurPage.render(param);
                    break;
                    
                case 'modifier-utilisateur':
                    html = await ModifierUtilisateurPage.render(param);
                    setTimeout(() => ModifierUtilisateurPage.init(param), 0);
                    break;
                    
                case 'ajouter-utilisateur':
                    html = AjouterUtilisateurPage.render();
                    setTimeout(() => AjouterUtilisateurPage.init(), 0);
                    break;
                    
                case 'demandes':
                    html = DemandesPage.render();
                    setTimeout(() => DemandesPage.init(), 0);
                    break;
                    
                default:
                    html = AccueilPage.render();
            }

            contentDiv.innerHTML = html;
            window.location.hash = param ? `${page}/${param}` : page;
            
        } catch (error) {
            contentDiv.innerHTML = `<div class="alert alert-danger">Erreur: ${error.message}</div>`;
        }
    }
};

// Démarrer l'application
document.addEventListener('DOMContentLoaded', Router.init);