// js/pages/modifier-couleur.js
const ModifierCouleurPage = {
    render: () => {
        const user = Auth.getCurrentUser();
        
        // Si visiteur et moins de 15 ans
        if (!user.admin && parseInt(user.age) < 15) {
            return `
                <h1>Modifier Couleur</h1>
                <div class="alert alert-warning">
                    <i class="fas fa-exclamation-triangle"></i>
                    Désolé, vous devez avoir au moins 15 ans pour modifier votre couleur préférée.
                </div>
            `;
        }

        const colors = [
            'maroon', 'red', 'blue', 'green', 'yellow', 'purple', 
            'orange', 'pink', 'cyan', 'lime', 'teal', 'navy',
            'black', 'white', 'gray', 'brown', 'coral', 'gold'
        ];

        return `
            <h1>Modifier ma Couleur Préférée</h1>
            <div class="form-section">
                <div class="form-row">
                    <label>Couleur actuelle:</label>
                    <div style="width: 50px; height: 50px; background: ${user.couleur}; border-radius: 4px; border: 2px solid #ddd;"></div>
                    <span style="margin-left: 10px;">${user.couleur}</span>
                </div>
                <div class="form-row">
                    <label for="newColor">Nouvelle couleur:</label>
                    <select id="newColor">
                        ${colors.map(c => `<option value="${c}" ${c === user.couleur ? 'selected' : ''}>${c}</option>`).join('')}
                    </select>
                </div>
                <button class="btn btn-primary" onclick="ModifierCouleurPage.save()">
                    <i class="fas fa-save"></i> Valider
                </button>
                <div id="colorMessage" style="margin-top: 15px;"></div>
            </div>
        `;
    },

    save: async () => {
        const newColor = document.getElementById('newColor').value;
        const user = Auth.getCurrentUser();
        
        try {
            // Mise à jour API
            await api.updateUser(user.id, { ...user, couleur: newColor });
            
            // Mise à jour sessionStorage
            Auth.updateUserColor(newColor);
            
            // Appliquer la couleur
            UI.applyBackgroundColor();
            
            document.getElementById('colorMessage').innerHTML = 
                '<div class="alert alert-success">Couleur mise à jour avec succès!</div>';
        } catch (error) {
            document.getElementById('colorMessage').innerHTML = 
                '<div class="alert alert-danger">Erreur lors de la mise à jour</div>';
        }
    }
};