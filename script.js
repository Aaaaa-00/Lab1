// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializeModal();
    initializeContactForm();
    initializeCounterAnimation();
    initializeSmoothScrolling();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on nav links
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
}

// Modal functionality
function initializeModal() {
    const modal = document.getElementById('orderModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Quantity change handler
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        quantityInput.addEventListener('input', updateTotalPrice);
    }
}

// Ice cream flavor prices
const flavorPrices = {
    'Strawberry Delight': 5.00,
    'Chocolate Dream': 5.00,
    'Vanilla Classic': 4.50,
    'Mango Tropical': 5.50,
    'Cookies & Cream': 5.50,
    'Cherry Bliss': 5.00
};

// Order flavor function
function orderFlavor(flavorName) {
    const modal = document.getElementById('orderModal');
    const selectedFlavorSpan = document.getElementById('selectedFlavor');
    const quantityInput = document.getElementById('quantity');
    
    if (selectedFlavorSpan && quantityInput) {
        selectedFlavorSpan.textContent = flavorName;
        quantityInput.value = 1;
        updateTotalPrice();
        modal.style.display = 'block';
        
        // Add animation to modal
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.animation = 'none';
        setTimeout(() => {
            modalContent.style.animation = 'modalSlideIn 0.3s ease';
        }, 10);
    }
}

// Update total price
function updateTotalPrice() {
    const selectedFlavor = document.getElementById('selectedFlavor').textContent;
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    const price = flavorPrices[selectedFlavor] || 0;
    const total = (price * quantity).toFixed(2);
    
    document.getElementById('totalPrice').textContent = total;
}

// Confirm order function
function confirmOrder() {
    const selectedFlavor = document.getElementById('selectedFlavor').textContent;
    const quantity = document.getElementById('quantity').value;
    const total = document.getElementById('totalPrice').textContent;
    
    // Create success message
    showSuccessMessage(`Thank you for your order! ${quantity} ${selectedFlavor} for $${total}. Your contribution helps Lions Club serve the community!`);
    
    // Close modal
    document.getElementById('orderModal').style.display = 'none';
    
    // Reset form
    document.getElementById('quantity').value = 1;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show success message
function showSuccessMessage(message) {
    // Remove existing success message if any
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message show';
    successDiv.textContent = message;
    
    // Insert at the top of the page
    const hero = document.querySelector('.hero');
    hero.insertBefore(successDiv, hero.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.parentNode.removeChild(successDiv);
            }
        }, 500);
    }, 5000);
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                showSuccessMessage(`Thank you ${name}! Your message has been sent. We'll get back to you soon at ${email}.`);
                
                // Reset form
                contactForm.reset();
                
                // Scroll to top
                setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 1000);
            }
        });
    }
}

// Counter animation for impact stats
function initializeCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Animate counter function
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000; // 2 seconds
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
}

// Smooth scrolling functionality
function initializeSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll to section function (used by buttons)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Add scroll animations
function initializeScrollAnimations() {
    const animateElements = document.querySelectorAll('.about-card, .flavor-card');
    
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
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeScrollAnimations, 100);
});

// Add floating animation to ice cream icons
function addFloatingAnimation() {
    const flavorIcons = document.querySelectorAll('.flavor-icon');
    
    flavorIcons.forEach((icon, index) => {
        icon.style.animation = `float 3s ease-in-out infinite`;
        icon.style.animationDelay = `${index * 0.2}s`;
    });
}

// Initialize floating animation
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addFloatingAnimation, 500);
});

// Add parallax effect to hero section
function initializeParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroImage = document.querySelector('.ice-cream-illustration');
        
        if (hero && heroImage) {
            const rate = scrolled * -0.5;
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Initialize parallax effect
document.addEventListener('DOMContentLoaded', function() {
    initializeParallax();
});

// Add loading effect
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add stagger animation to flavor cards
    const flavorCards = document.querySelectorAll('.flavor-card');
    flavorCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Add hover sound effect (optional - can be enabled if audio files are added)
function addHoverEffects() {
    const buttons = document.querySelectorAll('.btn, .flavor-card');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Initialize hover effects
document.addEventListener('DOMContentLoaded', function() {
    addHoverEffects();
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close modal with Escape key
    if (e.key === 'Escape') {
        const modal = document.getElementById('orderModal');
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    }
    
    // Navigate with arrow keys (optional enhancement)
    if (e.key === 'ArrowDown') {
        window.scrollBy(0, 100);
    } else if (e.key === 'ArrowUp') {
        window.scrollBy(0, -100);
    }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(function() {
    // Any scroll-based animations or effects can be added here
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);