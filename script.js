// ============================================
// Parallax Scrolling Effect
// ============================================
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-speed]');
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.getAttribute('data-speed'));
            const yPos = -(scrolled * speed);
            element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }
    
    // Use requestAnimationFrame for smooth performance
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Initial call
    updateParallax();
}

// ============================================
// Scroll Reveal Animations
// ============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optionally unobserve after revealing
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// ============================================
// Navigation Active State
// ============================================
function initNavigation() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to current link
                const activeLink = document.querySelector(`.nav-link[href="#${currentId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, {
        threshold: 0.5
    });
    
    sections.forEach(section => {
        navObserver.observe(section);
    });
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// Animated Progress Bars (Tech Section)
// ============================================
function initProgressBars() {
    const techCards = document.querySelectorAll('.tech-card');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const techBar = entry.target.querySelector('.tech-bar');
                if (techBar) {
                    // Trigger animation by adding class
                    techBar.style.opacity = '1';
                }
                progressObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    techCards.forEach(card => {
        progressObserver.observe(card);
    });
}

// ============================================
// Mouse Movement Parallax (Hero Section)
// ============================================
function initMouseParallax() {
    const hero = document.querySelector('.hero-section');
    const heroLayers = hero.querySelectorAll('.parallax-layer');
    
    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const moveX = (clientX - centerX) / centerX;
        const moveY = (clientY - centerY) / centerY;
        
        heroLayers.forEach((layer, index) => {
            const depth = (index + 1) * 20;
            const x = moveX * depth;
            const y = moveY * depth;
            
            layer.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Reset on mouse leave
    hero.addEventListener('mouseleave', () => {
        heroLayers.forEach(layer => {
            layer.style.transform = 'translate(0, 0)';
        });
    });
}

// ============================================
// Navbar Background on Scroll
// ============================================
function initNavbarScroll() {
    const navbar = document.querySelector('.nav-bar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.05)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ============================================
// Stars Animation (Cosmos Section)
// ============================================
function initStarsAnimation() {
    const starsLayer = document.querySelector('.stars-layer');
    
    if (starsLayer) {
        let scrollPos = 0;
        
        window.addEventListener('scroll', () => {
            const cosmosSection = document.querySelector('.cosmos-section');
            if (cosmosSection) {
                const rect = cosmosSection.getBoundingClientRect();
                
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    scrollPos = window.pageYOffset;
                    const rotation = (scrollPos * 0.05) % 360;
                    starsLayer.style.transform = `rotate(${rotation}deg)`;
                }
            }
        });
    }
}

// ============================================
// Page Load Animation
// ============================================
function initPageLoad() {
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
}

// ============================================
// Initialize All Functions
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initParallax();
    initScrollReveal();
    initNavigation();
    initProgressBars();
    initMouseParallax();
    initNavbarScroll();
    initStarsAnimation();
    initPageLoad();
    
    console.log('🚀 Journey Through Time initialized successfully!');
});

// ============================================
// Performance Optimization
// ============================================
// Throttle function for scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Preload images for better performance
window.addEventListener('load', () => {
    const imageUrls = [
        'C:/Users/NWOFOR CHUKWUMA/.gemini/antigravity/brain/a8efb438-7ba5-46da-815e-075ba3a63d36/ancient_era_background_1770120024215.png',
        'C:/Users/NWOFOR CHUKWUMA/.gemini/antigravity/brain/a8efb438-7ba5-46da-815e-075ba3a63d36/future_era_background_1770120078810.png'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
});
