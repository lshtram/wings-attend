const app = {
    // --- Login & Nav Logic ---
    login: function() {
        document.getElementById('view-login').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
    },

    logout: function() {
        document.getElementById('main-app').classList.add('hidden');
        document.getElementById('view-login').classList.remove('hidden');
        this.switchTab('tab-home');
    },

    switchTab: function(tabId) {
        // Hide all tabs
        document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
        document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
        
        // Show target tab
        const target = document.getElementById(tabId);
        target.classList.remove('hidden');
        setTimeout(() => target.classList.add('active'), 10);

        // Update nav UI
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        document.querySelector(`.nav-item[data-target="${tabId}"]`).classList.add('active');
    },

    // --- Actions ---
    enroll: function(btnElement, courseName) {
        // Show success animation overlay
        const overlay = document.getElementById('success-overlay');
        overlay.classList.remove('hidden');
        overlay.style.display = 'flex';

        setTimeout(() => {
            overlay.classList.add('hidden');
            overlay.style.display = '';
            
            // Visual feedback on the button itself
            btnElement.innerText = "Enrolled";
            btnElement.classList.remove('btn-primary');
            btnElement.classList.add('btn-secondary');
            btnElement.disabled = true;

        }, 2000);
    }
};

// Event Listeners initialization
document.addEventListener('DOMContentLoaded', () => {
    // Login form submit
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        app.login();
    });

    // Bottom Navigation switching
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const target = item.getAttribute('data-target');
            if(target) {
                app.switchTab(target);
            }
        });
    });
});
