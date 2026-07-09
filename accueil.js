// js/pages/accueil.js
const AccueilPage = {
    render: () => {
        const user = Auth.getCurrentUser();
        return `
            <div class="card">
                <div class="card-header">
                    <h1 class="card-title">Bienvenue ${user.prenom} ${user.nom}!</h1>
                </div>
                <div class="card-body">
                    <p>Vous êtes connecté en tant que <strong>${user.admin ? 'Administrateur' : 'Visiteur'}</strong>.</p>
                    <p>Utilisez le menu de navigation pour accéder aux différentes fonctionnalités.</p>
                    <div class="info-row" style="margin-top: 20px;">
                        <span class="info-label">Pseudo:</span>
                        <span class="info-value">${user.pseudo}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Email:</span>
                        <span class="info-value">${user.email}</span>
                    </div>
                </div>
            </div>
        `;
    }
};