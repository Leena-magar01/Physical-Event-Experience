import { views } from './views.js';

const routes = {
    '': views.home,
    '#home': views.home,
    '#event-details': views.eventDetails,
    '#register': views.register,
    '#dashboard': views.dashboard,
    '#contact': views.contact
};

const router = async () => {
    const app = document.getElementById('app');
    const loader = document.getElementById('global-loader');
    let hash = window.location.hash || '';

    // Simple fade out
    app.classList.remove('fade-enter');
    if (loader && !loader.classList.contains('hidden')) { /* already showing */ } 
    else if (loader) loader.classList.remove('hidden');
    
    // small delay for transition to feel like loading
    await new Promise(r => setTimeout(r, 400)); 
    
    const viewRenderFn = routes[hash] || views.home;
    await viewRenderFn(app);

    if (loader) loader.classList.add('hidden');

    // Fade in
    app.classList.add('fade-enter');

    // Update nav active state
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === hash || (hash === '' && link.getAttribute('href') === '#')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Close mobile nav if open
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.remove('active');
    }
};

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Initialization
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        const savedTheme = localStorage.getItem('nexgen-theme') || 'dark';
        if (savedTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            themeBtn.textContent = '☀️';
        }

        themeBtn.addEventListener('click', () => {
            if (document.documentElement.getAttribute('data-theme') === 'light') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('nexgen-theme', 'dark');
                themeBtn.textContent = '🌙';
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('nexgen-theme', 'light');
                themeBtn.textContent = '☀️';
            }
        });
    }

    // Initial Route
    router();
});
