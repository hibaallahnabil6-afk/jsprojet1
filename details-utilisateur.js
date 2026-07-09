// js/pages/details-utilisateur.js
const DetailsUtilisateurPage = {
    render: async (userId) => {
        try {
            const user = await api.getUser(userId);
            
            return `
                <h1>Détails de l'Utilisateur</h1>
                <div class="profile-container">
                    <div class="profile-avatar">
                        <img src="${user.avatar}" alt="Avatar" onerror="this.src='https://via.placeholder.com/200'">
                    </div>
                    <div class="profile-info">
                        <div class="info-row">
                            <span class="info-label">ID:</span>
                            <span class="info-value">${user.id}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Nom:</span>
                            <span class="info-value">${user.nom}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Prénom:</span>
                            <span class="info-value">${user.prenom}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Pseudo:</span>
                            <span class="info-value">${user.pseudo}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Email:</span>
                            <span class="info-value">${user.email}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Âge:</span>
                            <span class="info-value">${user.age}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Pays:</span>
                            <span class="info-value">${user.Pays}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Devise:</span>
                            <span class="info-value">${user.Devise}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Couleur:</span>
                            <span class="info-value">${user.couleur}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Type:</span>
                            <span class="info-value">${user.admin ? 'Admin' : 'Visiteur'}</span>
                        </div>
                    </div>
                </div>
                <div style="margin-top: 20px;">
                    <button class="btn btn-secondary" onclick="Router.navigate('liste-utilisateurs')">
                        <i class="fas fa-arrow-left"></i> Retour
                    </button>
                </div>
            `;
        } catch (error) {
            return `<div class="alert alert-danger">Erreur: ${error.message}</div>`;
        }
    }
};