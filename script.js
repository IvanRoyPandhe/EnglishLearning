// Smooth scrolling function
function scrollToLevels() {
    const levelsSection = document.getElementById('levels');
    if (levelsSection) {
        levelsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Scroll to any section function  
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Navigation active state
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');

    // Update active nav on scroll
    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        // Update desktop nav
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        // Update mobile bottom nav
        bottomNavItems.forEach(item => {
            item.classList.remove('active');
            const href = item.getAttribute('href');
            if (href === `#${current}`) {
                item.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            scrollToSection(targetId);
        });
    });

    // Smooth scroll for bottom nav links with hash
    bottomNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.replace('#', '');
                scrollToSection(targetId);
            }
        });
    });

    // Add hover effects for skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) { // Only on desktop
                this.style.transform = 'translate(-6px, -6px) scale(1.02)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0) scale(1)';
        });

        // Touch feedback for mobile
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });

        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.level-card, .feature-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Random color animation for floating cards (desktop only)
    const floatingCards = document.querySelectorAll('.floating-card');
    if (window.innerWidth > 768 && floatingCards.length > 0) {
        const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)', 'var(--success)'];
        
        setInterval(() => {
            floatingCards.forEach(card => {
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                card.style.backgroundColor = randomColor;
            });
        }, 3000);
    }

    // Parallax effect for hero section (desktop only)
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            const heroGraphic = document.querySelector('.hero-graphic');
            if (heroGraphic) {
                heroGraphic.style.transform = `translateY(${rate}px)`;
            }
        });
    }

    // Mobile performance optimizations
    let ticking = false;
    function optimizedScroll() {
        updateActiveNav();
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(optimizedScroll);
            ticking = true;
        }
    });

    // Prevent zoom on double tap for iOS
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
});

// Loading animation
window.addEventListener('load', function() {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
});

// Enhanced button click effects with mobile optimization
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cta-btn') || e.target.classList.contains('skill-card')) {
        // Create ripple effect (desktop only)
        if (window.innerWidth > 768) {
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = (e.clientX - e.target.offsetLeft) + 'px';
            ripple.style.top = (e.clientY - e.target.offsetTop) + 'px';
            ripple.style.width = ripple.style.height = '20px';
            
            e.target.style.position = 'relative';
            e.target.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    }
});

// Mobile-specific functions
function isMobile() {
    return window.innerWidth <= 768;
}

function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

function isAndroid() {
    return /Android/.test(navigator.userAgent);
}

// Vibration feedback for mobile interactions (if supported)
function vibrateOnInteraction() {
    if (navigator.vibrate && isMobile()) {
        navigator.vibrate(50); // Short vibration
    }
}

// Add vibration to important buttons
document.addEventListener('DOMContentLoaded', function() {
    const importantButtons = document.querySelectorAll('.cta-btn, .skill-btn, .bottom-nav-item');
    importantButtons.forEach(button => {
        button.addEventListener('click', vibrateOnInteraction);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);// Addit
ional JavaScript Features

// Scroll to Top Button
document.addEventListener('DOMContentLoaded', function() {
    // Create scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.onclick = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    document.body.appendChild(scrollTopBtn);

    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
});

// Progress Bar
document.addEventListener('DOMContentLoaded', function() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.prepend(progressBar);

    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
});

// Add Glitch Effect to Main Title
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.classList.add('glitch');
        heroTitle.setAttribute('data-text', heroTitle.textContent);
    }
});

// Enhanced Hover Effects for Cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.skill-card, .level-card, .feature-card, .lesson-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('tilt');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('tilt');
        });
    });
});

// Random Color Animation for Elements
document.addEventListener('DOMContentLoaded', function() {
    const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)', 'var(--success)'];
    const animatedElements = document.querySelectorAll('.level-badge');
    
    function randomizeColors() {
        animatedElements.forEach(element => {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            element.style.backgroundColor = randomColor;
        });
    }
    
    // Change colors every 4 seconds
    setInterval(randomizeColors, 4000);
});

// Shake Animation on Error/Alert
function addShakeEffect(element) {
    element.classList.add('shake');
    setTimeout(() => {
        element.classList.remove('shake');
    }, 500);
}

// Enhanced Show Coming Soon Function
function showComingSoon() {
    const messages = [
        '🚀 Coming Soon! This lesson will be available in the next update.',
        '⚡ Feature in Development! Stay tuned for awesome content.',
        '🎯 Almost Ready! This lesson is being prepared for you.',
        '🔥 Exciting Content Coming! Check back soon for this lesson.',
        '💫 Under Construction! Amazing lessons are on the way.'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Create custom modal instead of alert
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--light);
        border: 6px solid var(--dark);
        box-shadow: 8px 8px 0px var(--primary);
        padding: 40px;
        z-index: 10000;
        text-align: center;
        max-width: 400px;
        font-family: 'Space Grotesk', sans-serif;
    `;
    
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        z-index: 9999;
    `;
    
    modal.innerHTML = `
        <h3 style="margin-bottom: 20px; color: var(--dark); font-size: 1.5rem;">${randomMessage}</h3>
        <button onclick="this.parentElement.parentElement.removeChild(this.parentElement.previousElementSibling); this.parentElement.parentElement.removeChild(this.parentElement);" 
                style="background: var(--primary); color: var(--light); border: 3px solid var(--dark); padding: 12px 25px; font-weight: 700; cursor: pointer; font-family: inherit;">
            OK, GOT IT!
        </button>
    `;
    
    document.body.appendChild(overlay);
    document.body.appendChild(modal);
    
    // Auto close after 5 seconds
    setTimeout(() => {
        if (document.body.contains(modal)) {
            document.body.removeChild(overlay);
            document.body.removeChild(modal);
        }
    }, 5000);
}

// Add Tooltips
document.addEventListener('DOMContentLoaded', function() {
    const skillCards = document.querySelectorAll('.skill-card');
    const tooltips = {
        'READING': 'Improve your reading comprehension and vocabulary',
        'SPEAKING': 'Practice pronunciation and conversation skills',
        'LISTENING': 'Train your ear with audio exercises',
        'WRITING': 'Master grammar and composition techniques'
    };
    
    skillCards.forEach(card => {
        const skillTitle = card.querySelector('h4');
        if (skillTitle && tooltips[skillTitle.textContent]) {
            card.classList.add('tooltip');
            const tooltipText = document.createElement('span');
            tooltipText.className = 'tooltiptext';
            tooltipText.textContent = tooltips[skillTitle.textContent];
            card.appendChild(tooltipText);
        }
    });
});

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'Home':
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            break;
        case 'End':
            e.preventDefault();
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
            break;
        case 'ArrowUp':
            if (e.ctrlKey) {
                e.preventDefault();
                window.scrollBy({ top: -100, behavior: 'smooth' });
            }
            break;
        case 'ArrowDown':
            if (e.ctrlKey) {
                e.preventDefault();
                window.scrollBy({ top: 100, behavior: 'smooth' });
            }
            break;
    }
});

// Performance Optimization - Lazy Loading
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Add Easter Egg
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 
    'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 
    'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        // Easter egg: Make everything neon glow
        document.body.style.filter = 'hue-rotate(180deg) saturate(2)';
        const allElements = document.querySelectorAll('h1, h2, h3');
        allElements.forEach(el => el.classList.add('neon-glow'));
        
        setTimeout(() => {
            document.body.style.filter = '';
            allElements.forEach(el => el.classList.remove('neon-glow'));
        }, 5000);
        
        konamiCode = [];
    }
});