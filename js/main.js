// Main JavaScript for SwiftKhi Delivery Website

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initNavbar();
    initPricingCalculator();
    initStatsAnimation();
    initFormHandling();
    initSmoothScrolling();
    initAnimations();
    
    // Navbar scroll effect
    function initNavbar() {
        const navbar = document.querySelector('.navbar');
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // Pricing Calculator functionality
    function initPricingCalculator() {
        const serviceTypeSelect = document.getElementById('serviceType');
        const deliveryCountInput = document.getElementById('deliveryCount');
        const codAmountInput = document.getElementById('codAmount');
        const deliveryCostSpan = document.getElementById('deliveryCost');
        const codFeeSpan = document.getElementById('codFee');
        const totalCostSpan = document.getElementById('totalCost');
        
        if (!serviceTypeSelect || !deliveryCountInput || !codAmountInput) {
            return; // Calculator not present on this page
        }
        
        function calculatePricing() {
            const serviceRate = parseInt(serviceTypeSelect.value);
            const deliveryCount = parseInt(deliveryCountInput.value) || 1;
            const codAmount = parseInt(codAmountInput.value) || 0;
            
            // Apply volume discounts
            let discountRate = 0;
            if (deliveryCount >= 200) {
                discountRate = 0.20;
            } else if (deliveryCount >= 100) {
                discountRate = 0.15;
            } else if (deliveryCount >= 50) {
                discountRate = 0.10;
            }
            
            const discountedRate = serviceRate * (1 - discountRate);
            const deliveryCost = discountedRate * deliveryCount;
            const codFee = codAmount * 0.02; // 2% COD fee
            const totalCost = deliveryCost + codFee;
            
            // Update display
            deliveryCostSpan.textContent = `PKR ${Math.round(deliveryCost)}`;
            codFeeSpan.textContent = `PKR ${Math.round(codFee)}`;
            totalCostSpan.textContent = `PKR ${Math.round(totalCost)}`;
        }
        
        // Event listeners for calculator
        serviceTypeSelect.addEventListener('change', calculatePricing);
        deliveryCountInput.addEventListener('input', calculatePricing);
        codAmountInput.addEventListener('input', calculatePricing);
        
        // Initial calculation
        calculatePricing();
    }
    
    // Animated statistics counter
    function initStatsAnimation() {
        const statNumbers = document.querySelectorAll('[data-count]');
        
        function animateStats() {
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                const increment = target / 50; // Animation duration control
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current);
                }, 40);
            });
        }
        
        // Intersection Observer for stats animation
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateStats();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(statsSection);
        }
    }
    
    // Form handling and validation
    function initFormHandling() {
        const contactForm = document.querySelector('.contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                // Let Formspree handle the actual submission
                // Add visual feedback
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
                submitBtn.disabled = true;
                
                // Reset button after delay (Formspree will handle redirect)
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            });
            
            // Real-time form validation
            const requiredFields = contactForm.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                field.addEventListener('blur', validateField);
                field.addEventListener('input', clearFieldError);
            });
        }
        
        function validateField(e) {
            const field = e.target;
            const value = field.value.trim();
            
            // Remove existing error styling
            field.classList.remove('is-invalid');
            
            // Check if field is empty
            if (!value) {
                showFieldError(field, 'This field is required');
                return false;
            }
            
            // Email validation
            if (field.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    showFieldError(field, 'Please enter a valid email address');
                    return false;
                }
            }
            
            // Phone validation (Pakistani format)
            if (field.type === 'tel') {
                const phoneRegex = /^(\+92|0)?[0-9]{10,11}$/;
                if (value && !phoneRegex.test(value.replace(/\s+/g, ''))) {
                    showFieldError(field, 'Please enter a valid Pakistani phone number');
                    return false;
                }
            }
            
            field.classList.add('is-valid');
            return true;
        }
        
        function showFieldError(field, message) {
            field.classList.add('is-invalid');
            
            // Remove existing error message
            const existingError = field.parentNode.querySelector('.invalid-feedback');
            if (existingError) {
                existingError.remove();
            }
            
            // Add error message
            const errorDiv = document.createElement('div');
            errorDiv.className = 'invalid-feedback';
            errorDiv.textContent = message;
            field.parentNode.appendChild(errorDiv);
        }
        
        function clearFieldError(e) {
            const field = e.target;
            field.classList.remove('is-invalid');
            const errorMessage = field.parentNode.querySelector('.invalid-feedback');
            if (errorMessage) {
                errorMessage.remove();
            }
        }
    }
    
    // Smooth scrolling for anchor links
    function initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    // Animation on scroll
    function initAnimations() {
        const animatedElements = document.querySelectorAll('.feature-card, .service-detail-card, .pricing-card, .mvv-card, .trust-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(el => observer.observe(el));
    }
    
    // WhatsApp integration
    function initWhatsAppIntegration() {
        const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
        whatsappLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Track WhatsApp clicks for analytics
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'whatsapp_click', {
                        'event_category': 'contact',
                        'event_label': 'whatsapp_button'
                    });
                }
            });
        });
    }
    
    // Phone call tracking
    function initCallTracking() {
        const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
        phoneLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Track phone calls for analytics
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'phone_call', {
                        'event_category': 'contact',
                        'event_label': 'phone_button'
                    });
                }
            });
        });
    }
    
    // Initialize additional features
    initWhatsAppIntegration();
    initCallTracking();
    
    // Loading screen fade out
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
    
    // Mobile menu improvements
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        // Close mobile menu when clicking on a link
        navbarCollapse.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            });
        });
    }
    
    // Back to top button
    function initBackToTop() {
        const backToTopBtn = document.createElement('button');
        backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        backToTopBtn.className = 'back-to-top btn btn-primary';
        backToTopBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: none;
            z-index: 1000;
            border: none;
            box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);
        `;
        
        document.body.appendChild(backToTopBtn);
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    initBackToTop();
    
    // Initialize tooltips if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
        var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
    
    // Performance optimization: Lazy load images
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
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
        } else {
            // Fallback for browsers without IntersectionObserver
            images.forEach(img => {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
            });
        }
    }
    
    initLazyLoading();
    
    // Error handling for external resources
    window.addEventListener('error', function(e) {
        console.warn('Resource loading error:', e.target.src || e.target.href);
    });
    
    // Console branding (optional)
    console.log('%cSwiftKhi Delivery', 'color: #22c55e; font-size: 24px; font-weight: bold;');
    console.log('%cWebsite developed for dropshipping delivery services in Karachi', 'color: #64748b; font-size: 14px;');
});

// Additional utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-PK', {
        style: 'currency',
        currency: 'PKR',
        minimumFractionDigits: 0
    }).format(amount);
}

function validatePakistaniPhone(phone) {
    const cleanPhone = phone.replace(/\s+/g, '');
    const pakistaniPhoneRegex = /^(\+92|0)?[0-9]{10,11}$/;
    return pakistaniPhoneRegex.test(cleanPhone);
}

// Export functions for external use if needed
window.SwiftKhiDelivery = {
    formatCurrency,
    validatePakistaniPhone
};
