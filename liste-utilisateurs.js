// js/pages/liste-utilisateurs.js
const ListeUtilisateursPage = {
    users: [],

    render: async () => {
        try {
            ListeUtilisateursPage.users = await api.getAllUsers();
            
            return `
                <h1>Liste des Utilisateurs</h1>
                <div class="card">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nom</th>
                                <th>Prénom</th>
                                <th>Pseudo</th>
                                <th>Email</th>
                                <th>Âge</th>
                                <th>Type</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${ListeUtilisateursPage.users.map(user => `
                                <tr>
                                    <td>${user.id}</td>
                                    <td>${user.nom}</td>
                                    <td>${user.prenom}</td>
                                    <td>${user.pseudo}</td>
                                    <td>${user.email}</td>
                                    <td>${user.age}</td>
                                    <td>${user.admin ? 'Admin' : 'Visiteur'}</td>
                                    <td class="actions">
                                        <button class="btn btn-info" onclick="Router.navigate('details-utilisateur', '${user.id}')">
                                            <i class="fas fa-eye"></i>
                                        </button>
                                        <button class="btn btn-warning" onclick="Router.navigate('modifier-utilisateur', '${user.id}')">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-danger" onclick="ListeUtilisateursPage.deleteUser('${user.id}')">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } catch (error) {
            return `<div class="alert alert-danger">Erreur de chargement: ${error.message}</div>`;
        }
    },

    deleteUser: async (id) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur?')) return;
        
        try {
            await api.deleteUser(id);
            alert('Utilisateur supprimé avec succès');
            Router.navigate('liste-utilisateurs');
        } catch (error) {
            alert('Erreur lors de la suppression');
        }
    }
};