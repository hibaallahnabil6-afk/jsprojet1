// js/pages/demandes.js
const DemandesPage = {
    // Stockage local des demandes (simulation)
    getDemandes: () => {
        return JSON.parse(localStorage.getItem('demandes') || '[]');
    },

    saveDemandes: (demandes) => {
        localStorage.setItem('demandes', JSON.stringify(demandes));
    },

    render: () => {
        const user = Auth.getCurrentUser();
        const isAdmin = user.admin === true;
        
        if (isAdmin) {
            return DemandesPage.renderAdmin();
        } else {
            return DemandesPage.renderUser();
        }
    },

    renderUser: () => {
        const user = Auth.getCurrentUser();
        const demandes = DemandesPage.getDemandes().filter(d => d.userId === user.id);
        
        return `
            <h1>Mes Demandes</h1>
            
            <div class="card">
                <h2>Nouvelle Demande</h2>
                <form id="newDemandeForm" class="form-section" style="max-width: 500px;">
                    <div class="form-row">
                        <label>Titre:</label>
                        <input type="text" id="demandeTitre" required>
                    </div>
                    <div class="form-row">
                        <label>Description:</label>
                        <textarea id="demandeDesc" rows="4" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-paper-plane"></i> Soumettre
                    </button>
                </form>
            </div>

            <div class="card" style="margin-top: 20px;">
                <h2>Liste de mes Demandes</h2>
                ${demandes.length === 0 ? '<p>Aucune demande</p>' : `
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Titre</th>
                                <th>Description</th>
                                <th>Statut</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${demandes.map(d => `
                                <tr>
                                    <td>${d.titre}</td>
                                    <td>${d.description}</td>
                                    <td><span class="badge badge-${d.statut}">${d.statut}</span></td>
                                    <td>${d.date}</td>
                                    <td>
                                        ${d.statut === 'pending' ? `
                                            <button class="btn btn-danger" onclick="DemandesPage.cancelDemande('${d.id}')">
                                                <i class="fas fa-times"></i> Annuler
                                            </button>
                                        ` : '-'}
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `}
            </div>
        `;
    },

    renderAdmin: () => {
        const demandes = DemandesPage.getDemandes();
        const pending = demandes.filter(d => d.statut === 'pending');
        const approved = demandes.filter(d => d.statut === 'approved');
        const rejected = demandes.filter(d => d.statut === 'rejected');

        const renderTable = (title, items) => `
            <div class="card" style="margin-top: 20px;">
                <h2>${title} (${items.length})</h2>
                ${items.length === 0 ? '<p>Aucune demande</p>' : `
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Utilisateur</th>
                                <th>Titre</th>
                                <th>Description</th>
                                <th>Statut</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${items.map(d => `
                                <tr>
                                    <td>${d.userName}</td>
                                    <td>${d.titre}</td>
                                    <td>${d.description}</td>
                                    <td><span class="badge badge-${d.statut}">${d.statut}</span></td>
                                    <td>${d.date}</td>
                                    <td class="actions">
                                        <button class="btn btn-success" onclick="DemandesPage.changeStatut('${d.id}', 'approved')">
                                            <i class="fas fa-check"></i> Approuver
                                        </button>
                                        <button class="btn btn-danger" onclick="DemandesPage.changeStatut('${d.id}', 'rejected')">
                                            <i class="fas fa-times"></i> Rejeter
                                        </button>
                                        <button class="btn btn-warning" onclick="DemandesPage.changeStatut('${d.id}', 'pending')">
                                            <i class="fas fa-clock"></i> En attente
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `}
            </div>
        `;

        return `
            <h1>Gestion des Demandes</h1>
            ${renderTable('Demandes en Attente', pending)}
            ${renderTable('Demandes Approuvées', approved)}
            ${renderTable('Demandes Rejetées', rejected)}
        `;
    },

    init: () => {
        const form = document.getElementById('newDemandeForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const user = Auth.getCurrentUser();
                const demandes = DemandesPage.getDemandes();
                
                const newDemande = {
                    id: Date.now().toString(),
                    userId: user.id,
                    userName: `${user.prenom} ${user.nom}`,
                    titre: document.getElementById('demandeTitre').value,
                    description: document.getElementById('demandeDesc').value,
                    statut: 'pending',
                    date: new Date().toLocaleDateString('fr-FR')
                };
                
                demandes.push(newDemande);
                DemandesPage.saveDemandes(demandes);
                
                alert('Demande soumise avec succès!');
                Router.navigate('demandes');
            });
        }
    },

    cancelDemande: (id) => {
        if (!confirm('Annuler cette demande?')) return;
        const demandes = DemandesPage.getDemandes();
        const updated = demandes.filter(d => d.id !== id);
        DemandesPage.saveDemandes(updated);
        Router.navigate('demandes');
    },

    changeStatut: (id, newStatut) => {
        const demandes = DemandesPage.getDemandes();
        const demande = demandes.find(d => d.id === id);
        if (demande) {
            demande.statut = newStatut;
            DemandesPage.saveDemandes(demandes);
            Router.navigate('demandes');
        }
    }
};