// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

// Make hero content visible immediately if user is at top of page
if (window.scrollY === 0) {
    gsap.set(['.hero-title', '.hero-subtitle', '.hero .btn-primary'], { opacity: 1 });
}

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// HERO SECTION - Visible immediately (no animation on load)
// ============================================
// Hero content is visible by default, only animates on scroll if needed
gsap.set(['.hero-title', '.hero-subtitle', '.hero .btn-primary'], { opacity: 1, y: 0 });

// ============================================
// ABOUT SECTION - Slide in from sides
// ============================================
gsap.fromTo('#about .section-header h2',
    { opacity: 0, scale: 0.8 },
    {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 85%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        scale: 1,
        ease: 'back.out(1.7)'
    }
);

gsap.fromTo('#about .divider',
    { width: 0 },
    {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 85%',
            once: true
        },
        duration: 0.8,
        width: '80px',
        ease: 'power2.out',
        delay: 0.3
    }
);

gsap.fromTo('.about-text',
    { opacity: 0, x: -60 },
    {
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
            once: true
        },
        duration: 0.7,
        opacity: 1,
        x: 0,
        ease: 'power3.out'
    }
);

gsap.fromTo('.about-image',
    { opacity: 0, x: 60 },
    {
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
            once: true
        },
        duration: 0.7,
        opacity: 1,
        x: 0,
        ease: 'power3.out'
    }
);

gsap.fromTo('.feature',
    { opacity: 0, scale: 0.5, rotation: -10 },
    {
        scrollTrigger: {
            trigger: '.about-features',
            start: 'top 85%',
            once: true
        },
        duration: 0.5,
        opacity: 1,
        scale: 1,
        rotation: 0,
        stagger: 0.15,
        ease: 'back.out(1.7)'
    }
);

// ============================================
// MENU SECTION - Bounce in from bottom
// ============================================
gsap.fromTo('#menu .section-header h2',
    { opacity: 0, y: -30 },
    {
        scrollTrigger: {
            trigger: '#menu',
            start: 'top 85%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        y: 0,
        ease: 'bounce.out'
    }
);

gsap.fromTo('#menu .divider',
    { scaleX: 0 },
    {
        scrollTrigger: {
            trigger: '#menu',
            start: 'top 85%',
            once: true
        },
        duration: 0.6,
        scaleX: 1,
        ease: 'power2.out',
        delay: 0.3
    }
);

gsap.fromTo('#menu .section-header p',
    { opacity: 0, y: 10 },
    {
        scrollTrigger: {
            trigger: '#menu',
            start: 'top 85%',
            once: true
        },
        duration: 0.5,
        opacity: 1,
        y: 0,
        ease: 'power2.out',
        delay: 0.5
    }
);

gsap.fromTo('.menu-item',
    { opacity: 0, y: 40, rotationX: -15 },
    {
        scrollTrigger: {
            trigger: '.menu-grid',
            start: 'top 80%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        y: 0,
        rotationX: 0,
        stagger: 0.1,
        ease: 'power3.out'
    }
);

// Favorite items hover effect
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        gsap.to(item, {
            duration: 0.3,
            y: -8,
            boxShadow: '0 20px 50px rgba(212, 165, 116, 0.3)',
            ease: 'power2.out'
        });
    });
    
    item.addEventListener('mouseleave', () => {
        gsap.to(item, {
            duration: 0.3,
            y: 0,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
            ease: 'power2.out'
        });
    });
});

// ============================================
// GALLERY SECTION - Zoom and rotate in
// ============================================
gsap.fromTo('#gallery .section-header h2',
    { opacity: 0, letterSpacing: '20px' },
    {
        scrollTrigger: {
            trigger: '#gallery',
            start: 'top 85%',
            once: true
        },
        duration: 0.7,
        opacity: 1,
        letterSpacing: 'normal',
        ease: 'power2.out'
    }
);

gsap.fromTo('#gallery .divider',
    { opacity: 0, scaleX: 0 },
    {
        scrollTrigger: {
            trigger: '#gallery',
            start: 'top 85%',
            once: true
        },
        duration: 0.5,
        opacity: 1,
        scaleX: 1,
        ease: 'power2.out',
        delay: 0.3
    }
);

gsap.fromTo('.gallery-item',
    { opacity: 0, scale: 0.3, rotation: 45 },
    {
        scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 80%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        scale: 1,
        rotation: 0,
        stagger: {
            amount: 0.6,
            from: 'random'
        },
        ease: 'back.out(1.7)'
    }
);

// ============================================
// RESERVATION SECTION - Fade and scale up
// ============================================
gsap.fromTo('#reservation .section-header h2',
    { opacity: 0, y: 30 },
    {
        scrollTrigger: {
            trigger: '#reservation',
            start: 'top 85%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        y: 0,
        ease: 'power3.out'
    }
);

gsap.fromTo('#reservation .divider',
    { opacity: 0, width: 0 },
    {
        scrollTrigger: {
            trigger: '#reservation',
            start: 'top 85%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        width: '80px',
        ease: 'power2.out',
        delay: 0.2
    }
);

gsap.fromTo('.reservation-form',
    { opacity: 0, scale: 0.9, y: 40 },
    {
        scrollTrigger: {
            trigger: '.reservation-form',
            start: 'top 85%',
            once: true
        },
        duration: 0.7,
        opacity: 1,
        scale: 1,
        y: 0,
        ease: 'power3.out'
    }
);

gsap.fromTo('.form-row',
    { opacity: 0, x: -30 },
    {
        scrollTrigger: {
            trigger: '.reservation-form',
            start: 'top 80%',
            once: true
        },
        duration: 0.5,
        opacity: 1,
        x: 0,
        stagger: 0.15,
        ease: 'power2.out',
        delay: 0.3
    }
);

gsap.fromTo('.reservation-form .btn-primary',
    { opacity: 0, scale: 0.8 },
    {
        scrollTrigger: {
            trigger: '.reservation-form',
            start: 'top 80%',
            once: true
        },
        duration: 0.5,
        opacity: 1,
        scale: 1,
        ease: 'back.out(1.7)',
        delay: 0.8
    }
);

// ============================================
// CONTACT SECTION - Slide and fade from sides
// ============================================
gsap.fromTo('#contact .contact-info h2',
    { opacity: 0, x: -50 },
    {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 85%',
            once: true
        },
        duration: 0.7,
        opacity: 1,
        x: 0,
        ease: 'power3.out'
    }
);

gsap.fromTo('#contact .divider',
    { opacity: 0, scaleX: 0, transformOrigin: 'left' },
    {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 85%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        scaleX: 1,
        ease: 'power2.out',
        delay: 0.3
    }
);

gsap.fromTo('.info-item',
    { opacity: 0, x: -40, rotationY: -20 },
    {
        scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        x: 0,
        rotationY: 0,
        stagger: 0.15,
        ease: 'power2.out',
        delay: 0.4
    }
);

gsap.fromTo('.contact-map',
    { opacity: 0, x: 60, scale: 0.9 },
    {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            once: true
        },
        duration: 0.7,
        opacity: 1,
        x: 0,
        scale: 1,
        ease: 'power3.out'
    }
);

// ============================================
// FOOTER SECTION - Rise up from bottom
// ============================================
gsap.fromTo('.footer-section',
    { opacity: 0, y: 40 },
    {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            once: true
        },
        duration: 0.6,
        opacity: 1,
        y: 0,
        stagger: 0.2,
        ease: 'power3.out'
    }
);

gsap.fromTo('.footer-bottom',
    { opacity: 0 },
    {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            once: true
        },
        duration: 0.5,
        opacity: 1,
        ease: 'power2.out',
        delay: 0.8
    }
);

// Form submission with WhatsApp integration
const reservationForm = document.getElementById('reservationForm');
reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(reservationForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const guests = formData.get('guests');
    const date = formData.get('date');
    const time = formData.get('time');
    const requests = formData.get('requests') || 'None';
    
    // Format WhatsApp message
    const message = `*New Reservation Request*%0A%0A` +
                   `*Name:* ${name}%0A` +
                   `*Email:* ${email}%0A` +
                   `*Phone:* ${phone}%0A` +
                   `*Guests:* ${guests}%0A` +
                   `*Date:* ${date}%0A` +
                   `*Time:* ${time}%0A` +
                   `*Special Requests:* ${requests}`;
    
    // Replace with your restaurant's WhatsApp number (with country code, no + or spaces)
    // Example: For India +91 9876543210, use: 919876543210
    const whatsappNumber = '919948318650'; // CHANGE THIS TO YOUR NUMBER
    
    // Open WhatsApp with pre-filled message
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
    
    // Show success message
    alert('Redirecting to WhatsApp to confirm your reservation!');
    reservationForm.reset();
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Enhanced hover animations for favorite items
document.querySelectorAll('.menu-item').forEach(item => {
    const image = item.querySelector('.menu-item-image');
    const content = item.querySelector('.menu-item-content');
    
    item.addEventListener('mouseenter', () => {
        gsap.to(image, {
            duration: 0.4,
            rotation: 10,
            scale: 1.1,
            ease: 'back.out(1.7)'
        });
        
        gsap.to(content, {
            duration: 0.3,
            x: 5,
            ease: 'power2.out'
        });
    });
    
    item.addEventListener('mouseleave', () => {
        gsap.to(image, {
            duration: 0.3,
            rotation: 0,
            scale: 1,
            ease: 'power2.out'
        });
        
        gsap.to(content, {
            duration: 0.3,
            x: 0,
            ease: 'power2.out'
        });
    });
});

// Gentle floating animation for feature icons
gsap.to('.feature-icon', {
    duration: 2.5,
    y: -6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    stagger: {
        each: 0.3,
        repeat: -1
    }
});

// ============================================
// THEME SWITCHER
// ============================================
const themeToggle = document.getElementById('themeToggle');
const themeOptions = document.getElementById('themeOptions');
const themeButtons = document.querySelectorAll('.theme-option');

// Theme color palettes
const themes = {
    default: {
        primary: '#d4a574',
        secondary: '#8b4513',
        accent: '#ff6347',
        dark: '#2c1810',
        text: '#3e2723',
        lightBg: '#fef5e7'
    },
    ocean: {
        primary: '#4facfe',
        secondary: '#00f2fe',
        accent: '#43e97b',
        dark: '#0a4d68',
        text: '#1a3a52',
        lightBg: '#e8f8ff'
    },
    sunset: {
        primary: '#fa709a',
        secondary: '#fee140',
        accent: '#ff6b6b',
        dark: '#5d1049',
        text: '#4a1942',
        lightBg: '#fff5f7'
    },
    forest: {
        primary: '#56ab2f',
        secondary: '#a8e063',
        accent: '#2d5016',
        dark: '#1a3409',
        text: '#2d4a1f',
        lightBg: '#f0f8e8'
    },
    royal: {
        primary: '#667eea',
        secondary: '#764ba2',
        accent: '#f093fb',
        dark: '#2d1b4e',
        text: '#3d2b5f',
        lightBg: '#f5f0ff'
    },
    elegant: {
        primary: '#bdc3c7',
        secondary: '#2c3e50',
        accent: '#34495e',
        dark: '#1a252f',
        text: '#2c3e50',
        lightBg: '#ecf0f1'
    }
};

// Toggle theme options panel
themeToggle.addEventListener('click', () => {
    themeOptions.classList.toggle('active');
});

// Close theme options when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.theme-switcher')) {
        themeOptions.classList.remove('active');
    }
});

// Apply theme
function applyTheme(themeName) {
    const theme = themes[themeName];
    const root = document.documentElement;

    // Update CSS variables with smooth transition
    root.style.setProperty('--primary-color', theme.primary);
    root.style.setProperty('--secondary-color', theme.secondary);
    root.style.setProperty('--accent-color', theme.accent);
    root.style.setProperty('--dark-color', theme.dark);
    root.style.setProperty('--text-color', theme.text);
    root.style.setProperty('--light-bg', theme.lightBg);

    // Update gradients
    root.style.setProperty('--gradient-1', `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`);
    root.style.setProperty('--gradient-2', `linear-gradient(135deg, ${theme.accent} 0%, ${theme.primary} 100%)`);
    root.style.setProperty('--gradient-3', `linear-gradient(135deg, ${theme.primary} 0%, ${theme.accent} 100%)`);
    root.style.setProperty('--gradient-4', `linear-gradient(135deg, ${theme.secondary} 0%, ${theme.primary} 100%)`);

    // Update hero overlay with theme colors
    const heroOverlay = document.querySelector('.hero-overlay');
    if (heroOverlay) {
        gsap.to(heroOverlay, {
            duration: 0.8,
            background: `linear-gradient(135deg, ${hexToRgba(theme.dark, 0.7)} 0%, ${hexToRgba(theme.secondary, 0.6)} 100%)`,
            ease: 'power2.inOut'
        });
    }

    // Save theme preference
    localStorage.setItem('selectedTheme', themeName);

    // Update active button
    themeButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-theme="${themeName}"]`).classList.add('active');

    // Animate theme change
    gsap.to('body', {
        duration: 0.5,
        ease: 'power2.inOut'
    });

    // Close theme options
    setTimeout(() => {
        themeOptions.classList.remove('active');
    }, 300);
}

// Helper function to convert hex to rgba
function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Theme button click handlers
themeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const themeName = button.getAttribute('data-theme');
        applyTheme(themeName);
    });
});

// Load saved theme on page load
const savedTheme = localStorage.getItem('selectedTheme') || 'default';
if (savedTheme !== 'default') {
    applyTheme(savedTheme);
}

}); // End DOMContentLoaded
