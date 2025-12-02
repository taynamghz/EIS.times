// script.js
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', function(e) {
    const menu = document.getElementById('mobileMenu');
    const navIcon = document.querySelector('.nav-icon');
    
    if (!menu.contains(e.target) && !navIcon.contains(e.target)) {
        menu.classList.remove('active');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
document.querySelector(".hero-button").addEventListener("click", function() {
    const container = document.querySelector(".releases-container");
    const firstCard = container.querySelector(".release-card");
    setTimeout(() => {
        firstCard.scrollIntoView({ behavior: "smooth", inline: "center" });
    }, 600);
});
