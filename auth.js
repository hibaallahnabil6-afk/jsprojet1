// js/auth.js
const Auth = {
    getCurrentUser: () => {
        const user = sessionStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    },

    setCurrentUser: (user) => {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
    },

    logout: () => {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    },

    isLoggedIn: () => {
        return !!sessionStorage.getItem('currentUser');
    },

    isAdmin: () => {
        const user = Auth.getCurrentUser();
        return user && user.admin === true;
    },

    checkAuth: () => {
        if (!Auth.isLoggedIn()) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    },

    updateUserColor: (color) => {
        const user = Auth.getCurrentUser();
        if (user) {
            user.couleur = color;
            Auth.setCurrentUser(user);
        }
    }
};