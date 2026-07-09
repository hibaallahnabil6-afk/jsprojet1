// js/pages/ajouter-utilisateur.js
const AjouterUtilisateurPage = {
    render: () => {
        return `
            <h1>Ajouter un Utilisateur</h1>
            <form id="addUserForm" class="form-section">
                <div class="form-row">
                    <label>Nom:</label>
                    <input type="text" id="addNom" required>
                </div>
                <div class="form-row">
                    <label>Prénom:</label>
                    <input type="text" id="addPrenom" required>
                </div>
                <div class="form-row">
                    <label>Pseudo:</label>
                    <input type="text" id="addPseudo" required>
                </div>
                <div class="form-row">
                    <label>Email:</label>
                    <input type="email" id="addEmail" required>
                </div>
                <div class="form-row">
                    <label>Âge:</label>
                    <input type="number" id="addAge" required>
                </div>
                <div class="form-row">
                    <label>Mot de passe:</label>
                    <input type="password" id="addPassword" required>
                    <small class="password-hint">Min 8 caractères, majuscule, minuscule, chiffre, spécial</small>
                </div>
                <div class="form-row">
                    <label>Type:</label>
                    <select id="addAdmin">
                        <option value="false">Visiteur</option>
                        <option value="true">Admin</option>
                    </select>
                </div>
                <div class="form-row">
                    <label>Pays:</label>
                    <input type="text" id="addPays" required>
                </div>
                <div class="form-row">
                    <label>Couleur:</label>
                    <input type="text" id="addCouleur" required>
                </div>
                <div class="form-row">
                    <label>Devise:</label>
                    <input type="text" id="addDevise" required>
                </div>
                <div class="form-row">
                    <label>Avatar URL:</label>
                    <input type="url" id="addAvatar" required>
                </div>
                <div class="form-row">
                    <label>Photo URL:</label>
                    <input type="url" id="addPhoto" required>
                </div>
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-plus"></i> Ajouter
                </button>
                <button type="button" class="btn btn-secondary" onclick="Router.navigate('liste-utilisateurs')">
                    <i class="fas fa-arrow-left"></i> Annuler
                </button>
            </form>
            <div id="addMessage" style="margin-top: 15px;"></div>
        `;
    },

    init: () => {
        const form = document.getElementById('addUserForm');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const password = document.getElementById('addPassword').value;
            const pwdValidation = Validation.validatePassword(password);
            
            if (!pwdValidation.valid) {
                document.getElementById('addMessage').innerHTML = 
                    `<div class="alert alert-danger">${pwdValidation.errors.join('<br>')}</div>`;
                return;
            }
            
            const newUser = {
                id: Math.random().toString(36).substr(2, 9),
                nom: document.getElementById('addNom').value,
                prenom: document.getElementById('addPrenom').value,
                pseudo: document.getElementById('addPseudo').value,
                email: document.getElementById('addEmail').value,
                age: document.getElementById('addAge').value,
                MotDePasse: password,
                admin: document.getElementById('addAdmin').value === 'true',
                Pays: document.getElementById('addPays').value,
                couleur: document.getElementById('addCouleur').value,
                Devise: document.getElementById('addDevise').value,
                avatar: document.getElementById('addAvatar').value,
                photo: document.getElementById('addPhoto').value
            };
            
            try {
                await api.createUser(newUser);
                document.getElementById('addMessage').innerHTML = 
                    '<div class="alert alert-success">Utilisateur ajouté avec succès!</div>';
                setTimeout(() => Router.navigate('liste-utilisateurs'), 1500);
            } catch (error) {
                document.getElementById('addMessage').innerHTML = 
                    '<div class="alert alert-danger">Erreur lors de l\'ajout</div>';
            }
        });
    }
};