// js/api.js
const API_URL = 'https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire';

const api = {
    // GET all users
    getAllUsers: async () => {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erreur réseau');
        return response.json();
    },

    // GET single user
    getUser: async (id) => {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('Erreur réseau');
        return response.json();
    },

    // POST create user
    createUser: async (userData) => {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!response.ok) throw new Error('Erreur création');
        return response.json();
    },

    // PUT update user
    updateUser: async (id, userData) => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!response.ok) throw new Error('Erreur mise à jour');
        return response.json();
    },

    // DELETE user
    deleteUser: async (id) => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Erreur suppression');
        return response.json();
    }
};