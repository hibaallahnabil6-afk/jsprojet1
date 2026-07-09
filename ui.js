// js/ui.js
const UI = {
    renderMenu: (containerId, isHorizontal = false) => {
        const user = Auth.getCurrentUser();
        if (!user) return;

        const isAdmin = user.admin === true;
        const container = document.getElementById(containerId);
        
        const menuItems = [
            { page: 'accueil', label: 'Accueil', admin: true, visitor: true },
            { page: 'profile', label: 'Voir Mon Profile', admin: true, visitor: true },
            { page: 'modifier-couleur', label: 'Modifier Couleur', admin: true, visitor: false },
            { page: 'liste-utilisateurs', label: 'Liste Utilisateurs', admin: true, visitor: false },
            { page: 'ajouter-utilisateur', label: 'Ajouter Utilisateur', admin: true, visitor: false },
            { page: 'demandes', label: 'Demandes', admin: true, visitor: true }
        ];

        container.innerHTML = '';
        
        menuItems.forEach(item => {
            const show = isAdmin ? item.admin : item.visitor;
            if (show) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = `#${item.page}`;
                a.textContent = item.label;
                a.dataset.page = item.page;
                a.addEventListener('click', (e) => {
                    e.preventDefault();
                    Router.navigate(item.page);
                });
                li.appendChild(a);
                container.appendChild(li);
            }
        });
    },

    setActiveMenu: (page) => {
        document.querySelectorAll('.nav-bar a, .sidebar a').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });
    },

    showError: (message, containerId = 'pageContent') => {
        const container = document.getElementById(containerId);
        container.innerHTML = `<div class="alert alert-danger">${message}</div>`;
    },

    showSuccess: (message, containerId = 'pageContent') => {
        const container = document.getElementById(containerId);
        container.innerHTML = `<div class="alert alert-success">${message}</div>`;
    },

    applyBackgroundColor: () => {
        const user = Auth.getCurrentUser();
        if (user && user.couleur) {
            document.body.style.backgroundColor = user.couleur;
        }
    }
};