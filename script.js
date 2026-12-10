// ---------------------------------------------
// Theme toggle (light / dark)
// The initial theme is set by a small script in <head>.
// ---------------------------------------------
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

function updateThemeButton(theme) {
    themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
}

updateThemeButton(root.getAttribute('data-theme'));

themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    updateThemeButton(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
});

// ---------------------------------------------
// Mobile menu
// ---------------------------------------------
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

function setMenu(open) {
    siteNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
    setMenu(!siteNav.classList.contains('is-open'));
});

siteNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 980) setMenu(false);
});

// ---------------------------------------------
// Highlight the nav link for the section in view
// ---------------------------------------------
const navLinks = Array.from(siteNav.querySelectorAll('a[href^="#"]'));
const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(link => {
                link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(section => observer.observe(section));
}

// ---------------------------------------------
// Footer year
// ---------------------------------------------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
