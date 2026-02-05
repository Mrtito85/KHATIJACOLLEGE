function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('nav-active');
}

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(11, 2, 22, 0.95)';
    } else {
        header.style.background = 'rgba(11, 2, 22, 0.85)';
    }
});
