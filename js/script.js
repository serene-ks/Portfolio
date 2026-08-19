/* ==========================================================================
   DEVELOPER PORTFOLIO - JAVASCRIPT
   Author: Kanishka Singh
   Stack: Plain Vanilla JavaScript (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initMobileMenu();
    initScrollReveal();
    initContactForm();
});

/* ==========================================================================
   1. SUBTLE TYPING ANIMATION
   Types the role subtitle in hero section
   ========================================================================== */
function initTypingEffect() {
    const typingElem = document.getElementById('typingRole');
    if (!typingElem) return;

    const roles = [
        "AI/ML STUDENT IN TRAINING",
        "MACHINE LEARNING PRACTITIONER",
        "DATA SCIENCE ENTHUSIAST",
        "DEEP LEARNING EXPLORER"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let speed = 90;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingElem.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            speed = 40;
        } else {
            typingElem.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            speed = 90;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            speed = 2200; // Pause at end of text
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 300;
        }

        setTimeout(type, speed);
    }

    type();
}

/* ==========================================================================
   2. MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    if (!mobileToggle || !navMenu) return;

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a navigation link
    const links = navMenu.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   3. SMALL SCROLL REVEAL ANIMATIONS
   Subtle fade-in on scroll using IntersectionObserver with CSS class toggling
   ========================================================================== */
function initScrollReveal() {
    // Select the redesigned elements matching style.css rules
    const revealTargets = document.querySelectorAll(
        '.about-lead, .about-body, .skills-group, .project-featured, .project-card, .timeline-item'
    );

    // If browser supports CSS scroll timelines natively, we can let CSS handle it.
    // Otherwise, or as a reliable layout reveal, we use IntersectionObserver.
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px' // triggers slightly before entering the full screen
    });

    revealTargets.forEach(target => observer.observe(target));
}

/* ==========================================================================
   4. CONTACT FORM HANDLING
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showStatus('Please fill in all fields.', 'error');
            return;
        }

        // Quick basic email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showStatus('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        showStatus('Sending message...', 'success');
        
        setTimeout(() => {
            showStatus('Thank you for reaching out! I will get back to you soon.', 'success');
            form.reset();

            setTimeout(() => {
                status.style.display = 'none';
            }, 5000);
        }, 1000);
    });

    function showStatus(msg, type) {
        status.textContent = msg;
        status.className = `form-status ${type}`;
        status.style.display = 'block';
    }
}
