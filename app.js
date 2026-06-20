/* ============================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Interactive features, animations, and API calls
   ============================================ */

/* ============================================
   DOCUMENT READY & INITIALIZATION
   ============================================ */

// Wait for DOM to be fully loaded before initializing
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initializeLoadingScreen();
    initializeNavigation();
    initializeHeroTyping();
    initializeScrollAnimations();
    initializeCounterAnimation();
    initializeChatbot();
    initializeContactForm();
    initializeSmoothScroll();
});

/* ============================================
   LOADING SCREEN
   Display loading animation on page load
   ============================================ */

function initializeLoadingScreen() {
    // Get loading screen element
    const loadingScreen = document.getElementById('loadingScreen');

    // Remove loading screen after 3 seconds (fade out animation takes 0.8s starting at 2.5s)
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 3300);
}

/* ============================================
   NAVIGATION
   Smooth scrolling and mobile menu toggle
   ============================================ */

function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Animate hamburger
        hamburger.style.transform = navMenu.classList.contains('active') 
            ? 'rotate(90deg)' 
            : 'rotate(0deg)';
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.style.transform = 'rotate(0deg)';
        });
    });

    // Change navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.borderBottomColor = 'rgba(0, 212, 255, 0.2)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
            navbar.style.borderBottomColor = 'rgba(0, 212, 255, 0.1)';
        }
    });
}

/* ============================================
   HERO SECTION - TYPING EFFECT
   Animated text typing simulation
   ============================================ */

function initializeHeroTyping() {
    // Text to be typed out
    const textArray = [
        'Hello, I am Wonder Muwanguzi',
        'a Web Developer',
        'an AI Enthusiast',
        'a Full-Stack Engineer',
        'a Creative Developer',
        'a Problem Solver'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100; // Speed of typing
    let deletingSpeed = 50; // Speed of deleting
    let pauseDuration = 2000; // Pause before deleting

    const typingTextElement = document.getElementById('typingText');

    /**
     * Type the text one character at a time
     */
    function type() {
        const currentText = textArray[textIndex];
        const isComplete = charIndex === currentText.length;

        // If not deleting and text is complete, start deleting
        if (!isDeleting && isComplete) {
            isDeleting = true;
            setTimeout(type, pauseDuration);
            return;
        }

        // If deleting and at start, move to next text
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
            setTimeout(type, 500);
            return;
        }

        // Add or remove character
        if (!isDeleting) {
            charIndex++;
        } else {
            charIndex--;
        }

        // Update displayed text
        typingTextElement.textContent = currentText.substring(0, charIndex);

        // Calculate speed based on action
        const speed = isDeleting ? deletingSpeed : typingSpeed;

        // Continue typing
        setTimeout(type, speed);
    }

    // Start typing animation
    type();
}

/* ============================================
   SCROLL ANIMATIONS
   Fade in elements as they scroll into view
   ============================================ */

function initializeScrollAnimations() {
    // Get all elements with fade-in class
    const elementsToAnimate = document.querySelectorAll(
        '.service-card, .project-card, .stat-card, .info-item, ' +
        '.section-header, .contact-form'
    );

    // Create Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -100px 0px' // Start animation 100px before element is fully visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If element is in view, add visible class
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing this element to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements
    elementsToAnimate.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

/* ============================================
   COUNTER ANIMATION
   Animated number counters in stats section
   ============================================ */

function initializeCounterAnimation() {
    const counters = document.querySelectorAll('.counter');
    let hasAnimated = false;

    // Create Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Only animate once
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach(counter => {
                    animateCounter(counter);
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    // Observe first counter element
    if (counters.length > 0) {
        counterObserver.observe(counters[0].closest('.stat-card'));
    }
}

/**
 * Animate a single counter from 0 to target value
 * @param {Element} counterElement - The counter element to animate
 */
function animateCounter(counterElement) {
    const target = parseInt(counterElement.getAttribute('data-target'));
    const duration = 2000; // Animation duration in ms
    const increment = target / (duration / 50); // Calculate increment per frame
    let current = 0;

    const interval = setInterval(() => {
        current += increment;
        
        // Stop when target is reached
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }

        // Update counter display
        counterElement.textContent = Math.floor(current);
    }, 50);
}

/* ============================================
   CHATBOT WIDGET
   AI Assistant interactive chat
   ============================================ */

function initializeChatbot() {
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotWidget = document.getElementById('chatbotWidget');
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSendBtn = document.getElementById('chatbotSendBtn');
    const chatbotMessages = document.getElementById('chatbotMessages');

    /**
     * Toggle chatbot visibility
     */
    function toggleChatbot() {
        chatbotWidget.classList.toggle('active');
        chatbotButton.classList.toggle('active');

        // Focus input when opened
        if (chatbotWidget.classList.contains('active')) {
            chatbotInput.focus();
        }
    }

    /**
     * Send message to chatbot
     */
    function sendMessage() {
        const message = chatbotInput.value.trim();

        // Only send non-empty messages
        if (message === '') return;

        // Add user message to chat
        addMessage(message, 'user');

        // Clear input
        chatbotInput.value = '';
        chatbotInput.focus();

        // Show typing indicator
        showTypingIndicator();

        // Send message to Flask backend
        fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message })
        })
        .then(response => response.json())
        .then(data => {
            // Remove typing indicator
            removeTypingIndicator();

            // Add bot response
            if (data.reply) {
                addMessage(data.reply, 'bot');
            } else {
                addMessage('Sorry, I encountered an error. Please try again.', 'bot');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            removeTypingIndicator();
            addMessage('Sorry, I couldn\'t connect to the server.', 'bot');
        });
    }

    /**
     * Add message to chat display
     * @param {string} text - Message text
     * @param {string} type - 'user' or 'bot'
     */
    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${type}-message`);

        const messageParagraph = document.createElement('p');
        messageParagraph.textContent = text;

        messageDiv.appendChild(messageParagraph);
        chatbotMessages.appendChild(messageDiv);

        // Auto scroll to latest message
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    /**
     * Show typing indicator
     */
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('message', 'bot-message', 'typing-indicator');
        typingDiv.innerHTML = '<p><span></span><span></span><span></span></p>';
        chatbotMessages.appendChild(typingDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    /**
     * Remove typing indicator
     */
    function removeTypingIndicator() {
        const typingIndicator = document.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    // Event listeners
    chatbotButton.addEventListener('click', toggleChatbot);
    chatbotToggle.addEventListener('click', toggleChatbot);
    chatbotSendBtn.addEventListener('click', sendMessage);

    // Send message on Enter key
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

/* ============================================
   CONTACT FORM
   Form validation and submission
   ============================================ */

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    /**
     * Validate email format
     * @param {string} email - Email to validate
     * @returns {boolean} - True if valid
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validate form inputs
     * @returns {boolean} - True if all valid
     */
    function validateForm() {
        let isValid = true;

        // Get form fields
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        // Clear previous errors
        document.querySelectorAll('.form-error').forEach(error => {
            error.classList.remove('show');
        });

        // Validate name
        if (name.value.trim().length < 3) {
            showError('nameError', 'Name must be at least 3 characters');
            isValid = false;
        }

        // Validate email
        if (!isValidEmail(email.value.trim())) {
            showError('emailError', 'Please enter a valid email');
            isValid = false;
        }

        // Validate subject
        if (subject.value.trim().length < 5) {
            showError('subjectError', 'Subject must be at least 5 characters');
            isValid = false;
        }

        // Validate message
        if (message.value.trim().length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            isValid = false;
        }

        return isValid;
    }

    /**
     * Show error message
     * @param {string} errorId - ID of error element
     * @param {string} message - Error message text
     */
    function showError(errorId, message) {
        const errorElement = document.getElementById(errorId);
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    /**
     * Show form status message
     * @param {string} type - 'success' or 'error'
     * @param {string} message - Status message
     */
    function showStatus(type, message) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';

        // Auto-hide success message after 3 seconds
        if (type === 'success') {
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 3000);
        }
    }

    /**
     * Handle form submission
     */
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate form
        if (!validateForm()) {
            showStatus('error', 'Please fix the errors above');
            return;
        }

        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim()
        };

        // Disable submit button during submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {
            // Send form data to Flask backend
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                // Success
                showStatus('success', 'Message sent successfully! Thank you for contacting us.');
                contactForm.reset();
            } else {
                // Error from server
                showStatus('error', data.message || 'Failed to send message. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            showStatus('error', 'Network error. Please check your connection and try again.');
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
}

/* ============================================
   SMOOTH SCROLL
   Enhanced smooth scrolling for navigation
   ============================================ */

function initializeSmoothScroll() {
    // Already enabled via CSS smooth scroll behavior
    // This function can be extended for custom smooth scroll logic if needed
    
    // Add smooth scroll class to body for better performance
    document.documentElement.style.scrollBehavior = 'smooth';
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

/**
 * Debounce function for performance optimization
 * Prevents function from being called too frequently
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttle function for performance optimization
 * Limits function calls to once per specified interval
 * @param {Function} func - Function to throttle
 * @param {number} limit - Interval in milliseconds
 * @returns {Function} - Throttled function
 */
function throttle(func, limit) {
    let isThrottled = false;
    return function (...args) {
        if (!isThrottled) {
            func.apply(this, args);
            isThrottled = true;
            setTimeout(() => {
                isThrottled = false;
            }, limit);
        }
    };
}

/* ============================================
   PERFORMANCE & ACCESSIBILITY
   ============================================ */

// Preload critical resources
window.addEventListener('load', () => {
    console.log('Portfolio website loaded successfully!');
});

// Handle visibility change for battery efficiency on mobile
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden
        console.log('Page is hidden');
    } else {
        // Page is visible
        console.log('Page is visible');
    }
});

/* ============================================
   CONSOLE MESSAGE
   ============================================ */

// Welcome message in console
console.log(
    '%cWelcome to DevPortfolio!',
    'font-size: 24px; color: #00d4ff; font-weight: bold;'
);
console.log(
    '%cA modern, responsive, and animated portfolio website.',
    'font-size: 14px; color: #7c3aed;'
);