// Rank Structure JavaScript

// Initialize the rank structure functionality
function initRankStructure() {
    // Toggle between SD and SW sections
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const rankSections = document.querySelectorAll('.rank-section');
    
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            
            // Update active button
            toggleButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update active section with fade effect
            rankSections.forEach(s => {
                s.classList.remove('active');
                s.style.opacity = '0';
            });
            
            // Delay to allow fade out
            setTimeout(() => {
                const targetSection = document.getElementById(section + '-section');
                targetSection.classList.add('active');
                targetSection.style.opacity = '1';
                
                // Reset and replay animations for the new section
                resetSectionAnimations(targetSection);
            }, 300);
        });
    });
    
    // Add click effects to officer cards
    const officerCards = document.querySelectorAll('.officer-card');
    officerCards.forEach(card => {
        card.addEventListener('click', function() {
            // Salute animation effect
            this.style.animation = 'salute 0.6s ease-in-out';
            
            // Create sparkle effect
            createSparkleEffect(this);
            
            // Reset animation after completion
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
            
            // Add a brief highlight effect
            this.style.boxShadow = '0 0 30px rgba(255, 215, 0, 0.8)';
            setTimeout(() => {
                this.style.boxShadow = '';
            }, 800);
        });
    });
    
    // Initialize intersection observer for scroll animations
    initScrollAnimations();
    
    // Add rank level connection line animations
    initConnectionLineAnimations();
    
    // Optimize animations for performance
    optimizeAnimations();
}

// Reset animations for section switching
function resetSectionAnimations(section) {
    const rankLevels = section.querySelectorAll('.rank-level');
    
    // Reset all animations
    rankLevels.forEach(level => {
        level.style.animation = 'none';
    });
    
    // Trigger reflow
    section.offsetHeight;
    
    // Reapply animations with staggered delays
    rankLevels.forEach((level, index) => {
        setTimeout(() => {
            if (level.classList.contains('suo')) {
                level.style.animation = 'marchIn 1s ease-out both';
            } else if (level.classList.contains('juo')) {
                level.style.animation = 'marchIn 1s ease-out both';
            } else if (level.classList.contains('middle')) {
                level.style.animation = 'marchIn 1s ease-out both';
            } else if (level.classList.contains('cpl')) {
                level.style.animation = 'marchIn 1s ease-out both';
            } else if (level.classList.contains('lcpl')) {
                level.style.animation = 'marchIn 1s ease-out both';
            }
        }, index * 200);
    });
}

// Initialize scroll-based animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all officer cards
    const officerCards = document.querySelectorAll('.officer-card');
    officerCards.forEach(card => observer.observe(card));
}

// Initialize connection line drawing animations
function initConnectionLineAnimations() {
    const hierarchies = document.querySelectorAll('.rank-hierarchy');
    
    hierarchies.forEach(hierarchy => {
        // Animate horizontal lines with delays
        const rankLevels = hierarchy.querySelectorAll('.rank-level');
        rankLevels.forEach((level, index) => {
            if (!level.classList.contains('suo') && !level.classList.contains('single')) {
                setTimeout(() => {
                    level.classList.add('draw-horizontal');
                }, 2000 + (index * 300));
            }
        });
    });
}

// Mobile device detection
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
           window.innerWidth <= 768;
}

// Add mobile-specific touch effects
function addMobileTouchEffects() {
    const officerCards = document.querySelectorAll('.officer-card');
    
    officerCards.forEach(card => {
        // Add touch feedback
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
    
    // Add smooth scrolling for mobile section switching
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                setTimeout(() => {
                    document.querySelector('.rank-hierarchy').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 400);
            }
        });
    });
}

// Create sparkle effect when clicking on officer cards
function createSparkleEffect(element) {
    const sparkles = [];
    const sparkleCount = 8;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: #FFD700;
            border-radius: 50%;
            pointer-events: none;
            animation: sparkleAnimation 1s ease-out forwards;
        `;
        
        const rect = element.getBoundingClientRect();
        const angle = (i / sparkleCount) * Math.PI * 2;
        const distance = 30;
        
        sparkle.style.left = (rect.left + rect.width/2 + Math.cos(angle) * distance) + 'px';
        sparkle.style.top = (rect.top + rect.height/2 + Math.sin(angle) * distance) + 'px';
        
        document.body.appendChild(sparkle);
        sparkles.push(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Performance optimization for animations
function optimizeAnimations() {
    // Reduce animations on low-performance devices
    if (navigator.hardwareConcurrency <= 2) {
        document.body.classList.add('low-performance');
    }
    
    // Pause animations when not visible
    document.addEventListener('visibilitychange', function() {
        const rankContainer = document.querySelector('.rank-container');
        
        if (document.hidden) {
            rankContainer.style.animationPlayState = 'paused';
        } else {
            rankContainer.style.animationPlayState = 'running';
        }
    });
    
    // Add mobile touch effects if needed
    if (isMobileDevice()) {
        addMobileTouchEffects();
    }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initRankStructure();
});