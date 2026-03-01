const app = {
    
    // --- Login Logic ---
    login: function() {
        document.getElementById('view-login').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
    },

    logout: function() {
        document.getElementById('main-app').classList.add('hidden');
        document.getElementById('view-login').classList.remove('hidden');
        this.switchTab('view-dashboard', 'Dashboard Overview');
    },

    // --- Sidebar Navigation ---
    switchTab: function(viewId, titleStr) {
        // Update Title
        document.getElementById('page-title').innerText = titleStr;

        // Hide all views
        document.querySelectorAll('.view-content').forEach(el => el.classList.add('hidden'));
        document.querySelectorAll('.view-content').forEach(el => el.classList.remove('active'));
        
        // Show target view
        const target = document.getElementById(viewId);
        target.classList.remove('hidden');
        setTimeout(() => target.classList.add('active'), 10);

        // Update nav active state (Sidebar instead of Bottom Nav)
        document.querySelectorAll('.side-nav .nav-item').forEach(el => el.classList.remove('active'));
        document.querySelector(`.side-nav .nav-item[data-target="${viewId}"]`).classList.add('active');
    },

    // --- Modal Handling ---
    openModal: function(modalId) {
        document.getElementById('modal-container').classList.remove('hidden');
        document.getElementById('modal-container').style.display = 'flex';
        
        // Hide all inner modals
        document.querySelectorAll('.modal-card').forEach(el => el.classList.add('hidden'));
        
        // Show specific modal
        document.getElementById(modalId).classList.remove('hidden');
    },

    closeModal: function() {
        document.getElementById('modal-container').classList.add('hidden');
        document.getElementById('modal-container').style.display = 'none';
        document.querySelectorAll('.modal-card').forEach(el => el.classList.add('hidden'));
    }
};

// Event Listeners initialization
document.addEventListener('DOMContentLoaded', () => {
    // Login form submit
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        app.login();
    });

    // Sidebar Navigation switching
    document.querySelectorAll('.side-nav .nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const target = item.getAttribute('data-target');
            // Extract the text for the dynamically updated title
            const titleStr = item.innerText.trim();
            if(target) {
                app.switchTab(target, titleStr);
            }
        });
    });
});
