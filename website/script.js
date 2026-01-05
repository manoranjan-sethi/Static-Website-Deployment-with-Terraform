/* ==================== Navigation Active Link ==================== */
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Scroll to section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
});

/* ==================== Booking Button ==================== */
const bookingBtn = document.querySelector('.booking-btn');
const ctaButton = document.querySelector('.cta-button');

if (bookingBtn) {
    bookingBtn.addEventListener('click', function() {
        alert('Booking feature coming soon! Contact us at info@seaviewhotel.com');
    });
}

if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        const roomsSection = document.querySelector('#rooms');
        if (roomsSection) {
            roomsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

/* ==================== Hero Image Carousel ==================== */
// Carousel removed - using glass morphism design instead

/* ==================== Contact Form Submission ==================== */
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        if (name && email && message) {
            // Show success message
            alert(`Thank you ${name}! Your message has been received. We'll contact you at ${email} soon.`);
            
            // Reset form
            this.reset();
        }
    });
}

/* ==================== Smooth Fade In Animation on Scroll ==================== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe room cards and gallery items
document.querySelectorAll('.room-card, .gallery-item, .about-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

/* ==================== Room Card Interactions ==================== */
document.querySelectorAll('.room-card').forEach(card => {
    card.addEventListener('click', function() {
        const roomTitle = this.querySelector('.room-info h3').textContent;
        alert(`You selected: ${roomTitle}. Click the "Book Now" button to proceed with your reservation.`);
    });
});

/* ==================== Gallery Lightbox Effect ==================== */
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const imgSrc = img.src;
        const imgAlt = img.alt;
        
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            cursor: pointer;
        `;
        
        const lightboxImg = document.createElement('img');
        lightboxImg.src = imgSrc;
        lightboxImg.alt = imgAlt;
        lightboxImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border-radius: 10px;
        `;
        
        lightbox.appendChild(lightboxImg);
        document.body.appendChild(lightbox);
        
        // Close lightbox on click
        lightbox.addEventListener('click', function() {
            this.remove();
        });
        
        // Close lightbox on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && document.body.contains(lightbox)) {
                lightbox.remove();
            }
        });
    });
});

/* ==================== Scroll Effects ==================== */
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

/* ==================== Keyboard Navigation ==================== */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open modals or lightboxes
        const lightbox = document.querySelector('div[style*="position: fixed"]');
        if (lightbox) {
            lightbox.remove();
        }
    }
});

console.log('SeaView Hotel website loaded successfully!');
