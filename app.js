// ==================== Novahrm Deeptech Services - JavaScript ==================== 

// ==================== Loading Screen Animation ==================== 
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hide');
        }, 2500);
    }
});

// Handle page visibility to ensure loading screen doesn't appear again
if (document.readyState === 'complete') {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hide');
    }
}

// ==================== Sidebar Menu ==================== 
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.close-icon');

menu.addEventListener("click", function() {
    sideBar.classList.remove("close-sidebar");
    sideBar.classList.add("open-sidebar");
});

closeIcon.addEventListener("click", function() {
    sideBar.classList.remove("open-sidebar");
    sideBar.classList.add("close-sidebar");
});

// Close sidebar when a link is clicked
const sidebarLinks = document.querySelectorAll('.sidebar ul a');
sidebarLinks.forEach(link => {
    link.addEventListener("click", function() {
        sideBar.classList.remove("open-sidebar");
        sideBar.classList.add("close-sidebar");
    });
});

// ==================== Smooth Scroll ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ==================== Scroll Down Animation ==================== 
const scrollDown = document.querySelector('.scroll-down');
if (scrollDown) {
    scrollDown.addEventListener('click', function() {
        window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    });
}

// ==================== Form Submission ====================
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Show success message
        showSuccessMessage('Message sent successfully! We will contact you soon.');
        
        // Reset form
        this.reset();
        
        // In production, you would send this data to a server
        console.log('Form Data:', { name, email, message });
    });
}

// Show success message
function showSuccessMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #0096ff, #00d4ff);
        color: #0a0e27;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 0 30px rgba(0, 150, 255, 0.5);
        z-index: 10000;
        animation: slideIn 0.5s ease;
        font-weight: 600;
        font-size: 15px;
    `;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => messageDiv.remove(), 500);
    }, 3000);
}

// ==================== CTA Button Handlers ====================
const ctaButtons = document.querySelectorAll('.price-cta, .price-cta-secondary, .btn-primary');
ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('Get Started') || this.textContent.includes('Get Quote') || this.textContent.includes('Get')) {
            e.preventDefault();
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ==================== AOS Initialization ====================
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: false,
        mirror: true
    });
}

// ==================== Nav Link Active State ====================
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    const navLinks = document.querySelectorAll('.nav-links a, .sidebar a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== Dynamic Year Update ====================
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    const year = new Date().getFullYear();
    yearElement.textContent = `© ${year} Novahrm. All rights reserved.`;
}

// ==================== Contact Form Validation ====================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

const emailInput = document.querySelector('.contact-form input[type="email"]');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            this.style.borderColor = '#ff4444';
        } else {
            this.style.borderColor = 'rgba(0, 150, 255, 0.2)';
        }
    });
}

// ==================== Service Card Hover Effect ====================
const serviceCards = document.querySelectorAll('.service-card, .why-card, .pricing-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== WhatsApp Integration ====================
const whatsappButtons = document.querySelectorAll('.whatsapp-btn, .whatsapp-float');
whatsappButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        const phoneNumber = '919999999999'; // Replace with actual number
        const message = 'Hello Novahrm! I\'m interested in your services.';
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    });
});

// ==================== Animations Init ====================
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .nav-links a.active {
        color: #00d4ff;
        border-bottom: 2px solid #00d4ff;
    }
`;
document.head.appendChild(styleSheet);

// ==================== Lazy Loading for Images ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==================== Page Load Optimization ====================
window.addEventListener('load', function() {
    // Trigger AOS refresh after all images are loaded
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
});

console.log('Novahrm - Deeptech Services | Website Loaded Successfully ✨');

