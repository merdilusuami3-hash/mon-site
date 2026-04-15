// ⚠️ REMPLACE CETTE URL PAR CELLE DE TON GOOGLE APPS SCRIPT ⚠️
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzlmqRO1vTcmXF7QbA2jXuNmHnHYjKeBKeg186LTysLNZtJxCPWWrkN6GtTxAtr5mf9/exec";

// Navigation mobile
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Animation des barres de compétences
const skillCards = document.querySelectorAll('.skill-card');
const observerOptions = { threshold: 0.5, rootMargin: '0px 0px -100px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.skill-progress');
            if (progressBar) {
                const width = progressBar.style.width;
                progressBar.style.width = '0';
                setTimeout(() => { progressBar.style.width = width; }, 100);
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);
skillCards.forEach(card => observer.observe(card));

// Formulaire de contact
const form = document.getElementById('contactForm');
const statusDiv = document.getElementById('statusMessage');
const submitBtn = document.getElementById('submitBtn');

if (form) {
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        statusDiv.innerHTML = '';
        
        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message })
            });
            
            statusDiv.innerHTML = '✅ Message envoyé avec succès ! Je vous répondrai rapidement.';
            statusDiv.className = 'success';
            form.reset();
            
        } catch (error) {
            statusDiv.innerHTML = '❌ Erreur lors de l\'envoi. Veuillez réessayer.';
            statusDiv.className = 'error';
            
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Envoyer le message';
            setTimeout(() => { statusDiv.innerHTML = ''; }, 5000);
        }
    });
}

// Navbar au scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
});

// Lien actif
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});