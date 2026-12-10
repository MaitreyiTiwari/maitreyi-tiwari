// ---------------------------------------------
// Greeting based on the visitor's local time
// ---------------------------------------------
const greetingEl = document.getElementById('greeting');
if (greetingEl) {
    const hour = new Date().getHours();
    let greeting = 'Good night';
    if (hour >= 5 && hour < 12) greeting = 'Good morning';
    else if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
    else if (hour >= 17 && hour < 22) greeting = 'Good evening';
    greetingEl.textContent = greeting + ", I'm";
}

// ---------------------------------------------
// Hide project links that don't have a URL yet
// ---------------------------------------------
document.querySelectorAll('.project-links a').forEach(link => {
    if (!link.getAttribute('href')) link.hidden = true;
});
document.querySelectorAll('.project-links').forEach(group => {
    if (!group.querySelector('a:not([hidden])')) group.hidden = true;
});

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
// If an image file is missing, hide its box instead of showing a broken image
// ---------------------------------------------
function onImageFail(img, handler) {
    if (img.complete && img.naturalWidth === 0) handler();
    else img.addEventListener('error', handler);
}

const heroImg = document.querySelector('.hero-photo img');
if (heroImg) {
    onImageFail(heroImg, () => {
        heroImg.closest('.hero-photo').hidden = true;
        document.querySelector('.hero-grid').classList.add('no-photo');
    });
}

document.querySelectorAll('.logo-tile img').forEach(img => {
    onImageFail(img, () => {
        img.closest('.logo-tile').hidden = true;
        img.closest('.entry').classList.add('no-logo');
    });
});

// ---------------------------------------------
// Footer year
// ---------------------------------------------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
