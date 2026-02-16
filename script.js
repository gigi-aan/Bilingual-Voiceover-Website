// ===================================
// MOBILE NAVIGATION
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = this.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(10px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// CONTACT FORM HANDLING
// ===================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submissionDetails = document.getElementById('submissionDetails');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            company: document.getElementById('company').value || 'N/A',
            phone: document.getElementById('phone').value || 'N/A',
            project: document.getElementById('project').value || 'N/A',
            message: document.getElementById('message').value
        };
        
        // Display submission details
        submissionDetails.innerHTML = `
            <h4 style="margin-bottom: 1rem; color: var(--color-primary);">Your Submission:</h4>
            <p><strong>Name:</strong> ${formData.name}</p>
            <p><strong>Email:</strong> ${formData.email}</p>
            <p><strong>Company:</strong> ${formData.company}</p>
            <p><strong>Phone:</strong> ${formData.phone}</p>
            <p><strong>Project Type:</strong> ${formData.project}</p>
            <p><strong>Message:</strong> ${formData.message}</p>
            <p style="margin-top: 1rem; font-style: italic; color: var(--color-text-light);">
                Copy this information for your records. In a production environment, 
                this would be sent via email or saved to a database.
            </p>
        `;
        
        // Hide form and show success message
        contactForm.style.display = 'none';
        formSuccess.classList.add('active');
        
        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

// ===================================
// AUDIO PLAYER FUNCTIONALITY
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const playButtons = document.querySelectorAll('.play-btn');
    let currentlyPlaying = null;
    
    playButtons.forEach(button => {
        const audioId = button.getAttribute('data-audio');
        const audioElement = document.getElementById(`audio-${audioId}`);
        const progressFill = document.querySelector(`.progress-fill[data-audio="${audioId}"]`);
        const progressBar = progressFill?.parentElement;
        const timeDisplay = button.parentElement.querySelector('.time-display');
        
        if (!audioElement) return;
        
        // Play/Pause functionality
        button.addEventListener('click', function() {
            // Pause currently playing audio if different
            if (currentlyPlaying && currentlyPlaying !== audioElement) {
                currentlyPlaying.pause();
                const otherButton = document.querySelector(`.play-btn[data-audio="${currentlyPlaying.id.replace('audio-', '')}"]`);
                if (otherButton) otherButton.classList.remove('playing');
            }
            
            if (audioElement.paused) {
                audioElement.play();
                button.classList.add('playing');
                currentlyPlaying = audioElement;
            } else {
                audioElement.pause();
                button.classList.remove('playing');
                currentlyPlaying = null;
            }
        });
        
        // Update progress bar
        audioElement.addEventListener('timeupdate', function() {
            if (progressFill && audioElement.duration) {
                const percent = (audioElement.currentTime / audioElement.duration) * 100;
                progressFill.style.width = percent + '%';
                
                // Update time display
                if (timeDisplay) {
                    const currentMinutes = Math.floor(audioElement.currentTime / 60);
                    const currentSeconds = Math.floor(audioElement.currentTime % 60);
                    const durationMinutes = Math.floor(audioElement.duration / 60);
                    const durationSeconds = Math.floor(audioElement.duration % 60);
                    
                    timeDisplay.textContent = 
                        `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')} / ` +
                        `${durationMinutes}:${durationSeconds.toString().padStart(2, '0')}`;
                }
            }
        });
        
        // When audio ends
        audioElement.addEventListener('ended', function() {
            button.classList.remove('playing');
            if (progressFill) progressFill.style.width = '0%';
            currentlyPlaying = null;
        });
        
        // Click on progress bar to seek
        if (progressBar) {
            progressBar.addEventListener('click', function(e) {
                if (audioElement.duration) {
                    const rect = progressBar.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    audioElement.currentTime = percent * audioElement.duration;
                }
            });
        }
        
        // Load metadata to get duration
        audioElement.addEventListener('loadedmetadata', function() {
            if (timeDisplay && audioElement.duration) {
                const minutes = Math.floor(audioElement.duration / 60);
                const seconds = Math.floor(audioElement.duration % 60);
                timeDisplay.textContent = `0:00 / ${minutes}:${seconds.toString().padStart(2, '0')}`;
            }
        });
    });
});

// ===================================
// SCROLL ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
        '.feature-card, .service-card, .demo-card, .value-item, .skill-card, .process-step'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===================================
// NAVBAR BACKGROUND ON SCROLL
// ===================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// ACTIVE NAV LINK HIGHLIGHTING
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('#')[0];
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// ===================================
// FORM VALIDATION
// ===================================
if (contactForm) {
    const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = 'var(--color-border)';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = 'var(--color-accent)';
        });
    });
}

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c🎤 Bilingual Voiceovers', 'font-size: 20px; font-weight: bold; color: #d4af37;');
console.log('%cProfessional Voice Acting Services', 'font-size: 14px; color: #666;');
console.log('%c\nWebsite built with HTML, CSS, and JavaScript', 'font-size: 12px; color: #999;');
