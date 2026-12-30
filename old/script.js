document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('theme-toggle');
    const vcToggleBtn = document.getElementById('vc-theme-toggle');
    const icon = toggleBtn.querySelector('i');

    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }

    const savedTheme = localStorage.getItem('portfolio_theme') || 'light';
    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = (currentTheme === 'dark' || currentTheme === 'vice-city') ? 'light' : 'dark';
        applyTheme(newTheme);
    });

    vcToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'vice-city' ? 'light' : 'vice-city';
        applyTheme(newTheme);
    });

    function applyTheme(themeName) {
        document.documentElement.setAttribute('data-theme', themeName);
        localStorage.setItem('portfolio_theme', themeName);
        updateIcon(themeName);
        updateProfilePic(themeName);
    }

    function updateIcon(theme) {
        if (theme === 'dark' || theme === 'vice-city') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
});

window.updateProfilePic = function(theme) {
    const profilePic = document.getElementById('profile-pic');
    if (!profilePic) return;

    if (theme === 'vice-city') {
        profilePic.src = 'assets/vc_pp.jpg';
    } else {
        profilePic.src = 'assets/pp.jpg';
    }
};
