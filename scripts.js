// ===================================
// MODERN JAVASCRIPT - Nature Tours
// Updated: 2025
// ===================================

// DOM Elements Selector Helper
const select = (selector) => document.querySelector(selector);
const selectAll = (selector) => document.querySelectorAll(selector);

// ===================================
// MOBILE NAVIGATION
// ===================================

const initMobileNav = () => {
    const openBtn = select('.open');
    const closeBtn = select('.close');
    const navList = select('.nav-list');

    if (!openBtn || !closeBtn || !navList) return;

    // Open mobile menu
    openBtn.addEventListener('click', () => {
        navList.classList.add('active');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    });

    // Close mobile menu
    closeBtn.addEventListener('click', () => {
        navList.classList.remove('active');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });

    // Close menu when clicking on a link
    const navLinks = selectAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                navList.classList.remove('active');
                openBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navList.classList.contains('active') &&
            !navList.contains(e.target) &&
            !openBtn.contains(e.target)) {
            navList.classList.remove('active');
            openBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
};

// ===================================
// HEADER SCROLL EFFECT
// ===================================

const initScrollHeader = () => {
    const header = select('#header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
};

// ===================================
// FORM VALIDATION (Booking Page)
// ===================================

const initFormValidation = () => {
    const form = select('#bookingForm');
    if (!form) return;

    // Set minimum date to today
    const dateInput = select('#date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Phone validation regex (basic international format)
    const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;

    // Show error message
    const showError = (inputId, errorId, message) => {
        const input = select(`#${inputId}`);
        const error = select(`#${errorId}`);
        if (input && error) {
            input.style.borderColor = '#e74c3c';
            error.textContent = message;
            error.classList.add('active');
        }
    };

    // Clear error message
    const clearError = (inputId, errorId) => {
        const input = select(`#${inputId}`);
        const error = select(`#${errorId}`);
        if (input && error) {
            input.style.borderColor = '';
            error.classList.remove('active');
        }
    };

    // Validate name
    const validateName = () => {
        const name = select('#name');
        if (!name) return true;

        if (name.value.trim().length < 2) {
            showError('name', 'nameError', 'Please enter your full name (at least 2 characters)');
            return false;
        }
        clearError('name', 'nameError');
        return true;
    };

    // Validate email
    const validateEmail = () => {
        const email = select('#email');
        if (!email) return true;

        if (!emailRegex.test(email.value.trim())) {
            showError('email', 'emailError', 'Please enter a valid email address');
            return false;
        }
        clearError('email', 'emailError');
        return true;
    };

    // Validate phone (optional but if filled, must be valid)
    const validatePhone = () => {
        const phone = select('#phone');
        if (!phone) return true;

        const phoneValue = phone.value.trim();
        if (phoneValue && !phoneRegex.test(phoneValue)) {
            showError('phone', 'phoneError', 'Please enter a valid phone number');
            return false;
        }
        clearError('phone', 'phoneError');
        return true;
    };

    // Real-time validation
    const nameInput = select('#name');
    const emailInput = select('#email');
    const phoneInput = select('#phone');

    if (nameInput) {
        nameInput.addEventListener('blur', validateName);
        nameInput.addEventListener('input', () => {
            if (nameInput.value.trim().length >= 2) {
                clearError('name', 'nameError');
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('blur', validateEmail);
        emailInput.addEventListener('input', () => {
            if (emailRegex.test(emailInput.value.trim())) {
                clearError('email', 'emailError');
            }
        });
    }

    if (phoneInput) {
        phoneInput.addEventListener('blur', validatePhone);
        phoneInput.addEventListener('input', () => {
            const phoneValue = phoneInput.value.trim();
            if (!phoneValue || phoneRegex.test(phoneValue)) {
                clearError('phone', 'phoneError');
            }
        });
    }

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();

        // If all validations pass
        if (isNameValid && isEmailValid && isPhoneValid) {
            // Show success message
            const successMsg = select('#formSuccess');
            if (successMsg) {
                successMsg.style.display = 'block';
                successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            // Reset form
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                if (successMsg) {
                    successMsg.style.display = 'none';
                }
            }, 5000);

            // In a real application, you would send the form data to a server here
            console.log('Form submitted successfully!');
        } else {
            // Scroll to first error
            const firstError = select('.form-error.active');
            if (firstError) {
                firstError.previousElementSibling.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
                firstError.previousElementSibling.focus();
            }
        }
    });
};

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================

const initSmoothScroll = () => {
    const links = selectAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = select(href);

            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
};

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

const initScrollAnimations = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with fade-in class (if you add them)
    const fadeElements = selectAll('.fade-in');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
};

// ===================================
// HANDLE KEYBOARD NAVIGATION
// ===================================

const initKeyboardNav = () => {
    const navList = select('.nav-list');
    const openBtn = select('.open');

    // Close menu with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navList && navList.classList.contains('active')) {
            navList.classList.remove('active');
            if (openBtn) {
                openBtn.setAttribute('aria-expanded', 'false');
                openBtn.focus();
            }
            document.body.style.overflow = '';
        }
    });
};

// ===================================
// PERFORMANCE: DEBOUNCE FUNCTION
// ===================================

const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// ===================================
// INITIALIZE ALL FEATURES
// ===================================

const init = () => {
    // Initialize features when DOM is ready
    initMobileNav();
    initScrollHeader();
    initFormValidation();
    initSmoothScroll();
    initScrollAnimations();
    initKeyboardNav();

    // Log initialization (remove in production)
    console.log('Nature Tours - Modern JavaScript initialized ✓');
};

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===================================
// HANDLE WINDOW RESIZE (with debounce)
// ===================================

window.addEventListener('resize', debounce(() => {
    const navList = select('.nav-list');
    const openBtn = select('.open');

    // Close mobile menu if window is resized to desktop size
    if (window.innerWidth >= 768 && navList && navList.classList.contains('active')) {
        navList.classList.remove('active');
        if (openBtn) {
            openBtn.setAttribute('aria-expanded', 'false');
        }
        document.body.style.overflow = '';
    }
}, 250));
