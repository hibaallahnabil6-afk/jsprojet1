// js/pages/modifier-utilisateur.js
const ModifierUtilisateurPage = {
    render: async (userId) => {
        try {
            const user = await api.getUser(userId);
            
            return `
                <h1>Modifier Utilisateur</h1>
                <form id="editUserForm" class="form-section">
                    <div class="form-row">
                        <label>Nom:</label>
                        <input type="text" id="editNom" value="${user.nom}" required>
                    </div>
                    <div class="form-row">
                        <label>Prénom:</label>
                        <input type="text" id="editPrenom" value="${user.prenom}" required>
                    </div>
                    <div class="form-row">
                        <label>Pseudo:</label>
                        <input type="text" id="editPseudo" value="${user.pseudo}" required>
                    </div>
                    <div class="form-row">
                        <label>Email:</label>
                        <input type="email" id="editEmail" value="${user.email}" required>
                    </div>
                    <div class="form-row">
                        <label>Âge:</label>
                        <input type="number" id="editAge" value="${user.age}" required>
                    </div>
                    <div class="form-row">
                        <label>Type:</label>
                        <select id="editAdmin">
                            <option value="false" ${!user.admin ? 'selected' : ''}>Visiteur</option>
                            <option value="true" ${user.admin ? 'selected' : ''}>Admin</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <label>Pays:</label>
                        <input type="text" id="editPays" value="${user.Pays}" required>
                    </div>
                    <div class="form-row">
                        <label>Couleur:</label>
                        <input type="text" id="editCouleur" value="${user.couleur}" required>
                    </div>
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-save"></i> Enregistrer
                    </button>
                    <button type="button" class="btn btn-secondary" onclick="Router.navigate('liste-utilisateurs')">
                        <i class="fas fa-arrow-left"></i> Annuler
                    </button>
                </form>
                <div id="editMessage" style="margin-top: 15px;"></div>
            `;
        } catch (error) {
            return `<div class="alert alert-danger">Erreur: ${error.message}</div>`;
        }
    },

    init: (userId) => {
        const form = document.getElementById('editUserForm');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const updatedData = {
                nom: document.getElementById('editNom').value,
                prenom: document.getElementById('editPrenom').value,
                pseudo: document.getElementById('editPseudo').value,
                email: document.getElementById('editEmail').value,
                age: document.getElementById('editAge').value,
                admin: document.getElementById('editAdmin').value === 'true',
                Pays: document.getElementById('editPays').value,
                couleur: document.getElementById('editCouleur').value
            };
            
            try {
                await api.updateUser(userId, updatedData);
                document.getElementById('editMessage').innerHTML = 
                    '<div class="alert alert-success">Utilisateur modifié avec succès!</div>';
                setTimeout(() => Router.navigate('liste-utilisateurs'), 1500);
            } catch (error) {
                document.getElementById('editMessage').innerHTML = 
                    '<div class="alert alert-danger">Erreur lors de la modification</div>';
            }
        });
    }
};