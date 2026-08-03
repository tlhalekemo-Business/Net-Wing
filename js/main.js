/* ==========================================================================
   NETWING Website - Main JavaScript
   Modern animations, scroll effects, interactive components.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    /* ======================================================================
       DOM Element References
       ====================================================================== */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('nav ul li a');
    const header = document.querySelector('header');
    const contactForm = document.getElementById('contactForm');
    const popupModal = document.getElementById('popupModal');
    const popupClose = document.getElementById('popupClose');
    const popupSkip = document.getElementById('popupSkip');
    const popupSubmit = document.getElementById('popupSubmit');
    const popupOptions = document.querySelectorAll('.popup-option');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotOptions = document.querySelectorAll('.chatbot-option');
    const chatbotInputField = document.getElementById('chatbotInputField');
    const logoInstructions = document.getElementById('logoInstructions');

    /* ======================================================================
       Configuration
       ====================================================================== */
    const config = {
        animationThreshold: 0.1,
        animationRootMargin: '0px 0px -50px 0px',
        staggerDelay: 100,
        counterDuration: 2000,
        parallaxStrength: 0.5,
        popupDelay: 3000,
        logoInstructionsDelay: 3000
    };

    let selectedOption = null;
    let scrollObserver = null;

    /* ======================================================================
       Initialization
       ====================================================================== */
    init();

    function init() {
        loadCustomLogo();
        showLogoInstructions();
        showPopup();
        initMobileMenu();
        initSmoothScrolling();
        initScrollAnimations();
        initAnimatedCounters();
        initParallax();
        initTextReveal();
        initHeaderScrollEffect();
        initPopup();
        initChatbot();
        initContactForm();
        initStaggerAnimations();
        initMouseParallax();
        createParticles();
    }

    /* ======================================================================
       Mobile Menu Toggle
       ====================================================================== */
    function initMobileMenu() {
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                mobileMenuBtn.innerHTML = navMenu.classList.contains('active')
                    ? '<i class="fas fa-times"></i>'
                    : '<i class="fas fa-bars"></i>';
            });
        }

        // Close mobile menu when clicking a link
        if (navLinks.length > 0) {
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    navMenu.classList.remove('active');
                    if (mobileMenuBtn) {
                        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    }
                });
            });
        }
    }

    /* ======================================================================
       Smooth Scrolling
       ====================================================================== */
    function initSmoothScrolling() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');

        anchorLinks.forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const targetElement = document.querySelector(href);

                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Close mobile menu after scroll
                    if (navMenu) {
                        navMenu.classList.remove('active');
                        if (mobileMenuBtn) {
                            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                        }
                    }
                }
            });
        });
    }

    /* ======================================================================
       Scroll Animations (Intersection Observer)
       ====================================================================== */
    function initScrollAnimations() {
        const observerOptions = {
            threshold: config.animationThreshold,
            rootMargin: config.animationRootMargin
        };

        scrollObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');

                    // Apply stagger delay to child elements
                    const staggerItems = entry.target.querySelectorAll('.stagger-item');
                    if (staggerItems.length > 0) {
                        staggerItems.forEach((item, index) => {
                            setTimeout(() => {
                                item.style.transitionDelay = (index * config.staggerDelay) + 'ms';
                                item.classList.add('visible');
                            }, index * config.staggerDelay);
                        });
                    }

                    // Unobserve after animation triggers
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all elements with animation classes
        const animatedElements = document.querySelectorAll(
            '.animate-on-scroll, .animate-fade-up, .animate-fade-down, ' +
            '.animate-fade-left, .animate-fade-right, .animate-scale, ' +
            '.animate-text-reveal, .stagger-children, .counter'
        );

        animatedElements.forEach(el => {
            scrollObserver.observe(el);
        });

        // Initialize first section as visible
        const firstSection = document.querySelector('.page-section');
        if (firstSection) {
            firstSection.classList.add('visible');
        }
    }

    /* ======================================================================
       Animated Counters
       ====================================================================== */
    function initAnimatedCounters() {
        const counters = document.querySelectorAll('.counter');

        if (counters.length === 0) return;

        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target') || counter.textContent);
                    const isPercent = counter.textContent.includes('%');

                    animateCounter(counter, target, config.counterDuration, isPercent);
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            // Store original text content as target
            const text = counter.textContent.trim();
            const numericValue = parseInt(text.replace(/[^0-9]/g, ''));
            if (!isNaN(numericValue)) {
                counter.setAttribute('data-target', numericValue);
                counter.textContent = '0';
                counterObserver.observe(counter);
            }
        });
    }

    function animateCounter(element, target, duration, isPercent) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        const isDecimal = target === 100 && isPercent;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            if (isDecimal && current >= 99) {
                element.textContent = '100%';
            } else if (isPercent) {
                element.textContent = Math.floor(current) + '%';
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    /* ======================================================================
       Parallax Effects
       ====================================================================== */
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.parallax-element');

        if (parallaxElements.length === 0) return;

        let ticking = false;

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    parallaxElements.forEach(el => {
                        const scrolled = window.pageYOffset;
                        const rate = scrolled * config.parallaxStrength;
                        el.style.transform = `translateY(${rate}px)`;
                    });
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    /* ======================================================================
       Text Reveal Animation
       ====================================================================== */
    function initTextReveal() {
        const revealElements = document.querySelectorAll('.animate-text-reveal');

        if (revealElements.length === 0) return;

        const revealObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    }

    /* ======================================================================
       Gradient Shift Animation
       ====================================================================== */
    function initGradientShift() {
        // Gradient shift is handled by CSS animation
        // This function is reserved for dynamic gradient control
        const gradientElements = document.querySelectorAll('.gradient-shift');

        gradientElements.forEach(el => {
            // Ensure the animation is running
            el.style.animationPlayState = 'running';
        });
    }

    /* ======================================================================
       Stagger Animations
       ====================================================================== */
    function initStaggerAnimations() {
        const staggerParents = document.querySelectorAll('.stagger-children');

        if (staggerParents.length === 0) return;

        const staggerObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const items = entry.target.querySelectorAll('.stagger-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.transitionDelay = (index * config.staggerDelay) + 'ms';
                            item.classList.add('visible');
                        }, index * config.staggerDelay);
                    });
                    entry.target.classList.add('visible');
                    staggerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        staggerParents.forEach(parent => {
            staggerObserver.observe(parent);
        });
    }

    /* ======================================================================
       Mouse Parallax (3D effect on hero image)
       ====================================================================== */
    function initMouseParallax() {
        const heroImage = document.querySelector('.hero-image');

        if (!heroImage) return;

        let isHovered = false;

        heroImage.addEventListener('mouseenter', function() {
            isHovered = true;
        });

        heroImage.addEventListener('mouseleave', function() {
            isHovered = false;
            heroImage.style.transform = 'translateY(-50%)';
        });

        document.addEventListener('mousemove', function(e) {
            if (!isHovered) return;

            const rect = heroImage.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * 5;
            const rotateY = (x - centerX) / centerX * 5;

            heroImage.style.transform = `translateY(-50%) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    }

    /* ======================================================================
       Header Scroll Effect
       ====================================================================== */
    function initHeaderScrollEffect() {
        if (!header) return;

        let lastScroll = 0;
        let ticking = false;

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    const currentScroll = window.pageYOffset;

                    if (currentScroll > 100) {
                        header.classList.add('scrolled');
                    } else {
                        header.classList.remove('scrolled');
                    }

                    lastScroll = currentScroll;
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    /* ======================================================================
       Popup Modal
       ====================================================================== */
    function showPopup() {
        if (!popupModal) return;

        setTimeout(() => {
            if (!localStorage.getItem('popupShown')) {
                popupModal.classList.add('active');
            }
        }, config.popupDelay);
    }

    function initPopup() {
        if (!popupModal) return;

        popupClose.addEventListener('click', function() {
            popupModal.classList.remove('active');
            localStorage.setItem('popupShown', 'true');
        });

        popupSkip.addEventListener('click', function() {
            popupModal.classList.remove('active');
            localStorage.setItem('popupShown', 'true');
        });

        if (popupOptions.length > 0) {
            popupOptions.forEach(option => {
                option.addEventListener('click', function() {
                    popupOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                    selectedOption = this.getAttribute('data-value');
                });
            });
        }

        popupSubmit.addEventListener('click', function() {
            if (selectedOption) {
                localStorage.setItem('userInterest', selectedOption);

                // Scroll to contact section
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }

                popupModal.classList.remove('active');
                localStorage.setItem('popupShown', 'true');

                // Show chatbot with relevant options
                setTimeout(() => {
                    if (chatbotContainer) {
                        chatbotContainer.classList.add('active');
                    }
                }, 1000);
            } else {
                alert('Please select an option to continue.');
            }
        });
    }

    /* ======================================================================
       Chatbot Functionality
       ====================================================================== */
    function initChatbot() {
        if (!chatbotToggle) return;

        chatbotToggle.addEventListener('click', function() {
            chatbotContainer.classList.add('active');
        });

        chatbotClose.addEventListener('click', function() {
            chatbotContainer.classList.remove('active');
        });

        function addBotMessage(message) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message bot-message';
            messageDiv.textContent = message;
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function addUserMessage(message) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message user-message';
            messageDiv.textContent = message;
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function handleChatbotOption(optionType) {
            addUserMessage(event.target.textContent);

            // Clear options
            document.getElementById('chatbotOptions').innerHTML = '';

            // Bot responses based on option
            setTimeout(() => {
                let botResponse = '';
                let newOptions = '';

                switch(optionType) {
                    case 'pricing':
                        botResponse = 'Our pricing starts at R1,999 for the Starter package, R4,499 for Professional, and R8,499 for Business. All packages include optional monthly maintenance plans from R500-R900. Would you like to:';
                        newOptions = `
                            <div class="chatbot-option" data-option="starter">Starter Package (R1,999)</div>
                            <div class="chatbot-option" data-option="professional">Professional Package (R4,499)</div>
                            <div class="chatbot-option" data-option="business">Business Package (R8,499)</div>
                            <div class="chatbot-option" data-option="maintenance">Monthly Maintenance Plans</div>
                            <div class="chatbot-option" data-option="back">Back to main menu</div>
                        `;
                        break;
                    case 'services':
                        botResponse = 'We offer: Custom Website Development, Responsive Design, E-commerce Solutions, SEO Optimization, Website Maintenance, and Speed Optimization. Which service are you interested in?';
                        newOptions = `
                            <div class="chatbot-option" data-option="website-dev">Website Development</div>
                            <div class="chatbot-option" data-option="ecommerce">E-commerce Store</div>
                            <div class="chatbot-option" data-option="seo">SEO Services</div>
                            <div class="chatbot-option" data-option="maintenance">Maintenance Plans</div>
                            <div class="chatbot-option" data-option="back">Back to main menu</div>
                        `;
                        break;
                    case 'timeline':
                        botResponse = 'Our typical timeline is 2 weeks for Starter, 4 weeks for Professional, and 6 weeks for Business packages. Would you like more details about our process?';
                        newOptions = `
                            <div class="chatbot-option" data-option="process">View Our Process</div>
                            <div class="chatbot-option" data-option="contact">Contact for Specific Timeline</div>
                            <div class="chatbot-option" data-option="back">Back to main menu</div>
                        `;
                        break;
                    case 'support':
                        botResponse = 'We provide 1 month free support with Starter, 3 months with Professional, and 6 months with Business packages. After that, our monthly maintenance plans (R500-R900) include ongoing support. Would you like details about:';
                        newOptions = `
                            <div class="chatbot-option" data-option="support-details">Support Details</div>
                            <div class="chatbot-option" data-option="maintenance">Monthly Maintenance Plans</div>
                            <div class="chatbot-option" data-option="back">Back to main menu</div>
                        `;
                        break;
                    case 'contact':
                        botResponse = "I'll connect you with our team. Please provide your name and I'll have someone contact you right away.";
                        newOptions = '';
                        document.getElementById('chatbotInput').style.display = 'block';
                        document.getElementById('chatbotInputField').focus();
                        break;
                    case 'back':
                        botResponse = 'How else can I help you?';
                        newOptions = `
                            <div class="chatbot-option" data-option="pricing">What are your prices?</div>
                            <div class="chatbot-option" data-option="services">What services do you offer?</div>
                            <div class="chatbot-option" data-option="timeline">How long does it take?</div>
                            <div class="chatbot-option" data-option="support">What support do you provide?</div>
                            <div class="chatbot-option" data-option="contact">Contact a human agent</div>
                        `;
                        break;
                    case 'starter':
                    case 'professional':
                    case 'business':
                        const priceMap = { starter: '1,999', professional: '4,499', business: '8,499' };
                        botResponse = `Great choice! The ${optionType} package starts at R${priceMap[optionType]}. Would you like to discuss this package further?`;
                        newOptions = `
                            <div class="chatbot-option" data-option="contact">Yes, contact me about this package</div>
                            <div class="chatbot-option" data-option="pricing">View other packages</div>
                            <div class="chatbot-option" data-option="back">Back to main menu</div>
                        `;
                        break;
                    case 'maintenance':
                        botResponse = 'Our monthly maintenance plans start from R500-R900 depending on your needs. This includes security updates, backups, performance monitoring, and technical support. Would you like:';
                        newOptions = `
                            <div class="chatbot-option" data-option="contact">Contact me about maintenance plans</div>
                            <div class="chatbot-option" data-option="pricing">View package pricing</div>
                            <div class="chatbot-option" data-option="back">Back to main menu</div>
                        `;
                        break;
                    default:
                        botResponse = 'Thank you! Our team will contact you shortly. In the meantime, is there anything else I can help you with?';
                        newOptions = `
                            <div class="chatbot-option" data-option="pricing">What are your prices?</div>
                            <div class="chatbot-option" data-option="services">What services do you offer?</div>
                            <div class="chatbot-option" data-option="timeline">How long does it take?</div>
                            <div class="chatbot-option" data-option="support">What support do you provide?</div>
                            <div class="chatbot-option" data-option="contact">Contact a human agent</div>
                        `;
                        break;
                }

                addBotMessage(botResponse);

                if (newOptions) {
                    document.getElementById('chatbotOptions').innerHTML = newOptions;
                    attachChatbotOptionListeners();
                }
            }, 500);
        }

        function attachChatbotOptionListeners() {
            const options = document.querySelectorAll('.chatbot-option');
            options.forEach(option => {
                option.addEventListener('click', function() {
                    const optionType = this.getAttribute('data-option');
                    addUserMessage(this.textContent);
                    document.getElementById('chatbotOptions').innerHTML = '';

                    setTimeout(() => {
                        handleChatbotOption.call(this, optionType);
                    }, 500);
                });
            });
        }

        // Attach initial listeners
        attachChatbotOptionListeners();

        // Chatbot input handling
        if (chatbotInputField) {
            chatbotInputField.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    const userMessage = this.value.trim();
                    if (userMessage) {
                        addUserMessage(userMessage);
                        this.value = '';

                        setTimeout(() => {
                            addBotMessage('Thank you! Our team will contact you shortly. In the meantime, is there anything else I can help you with?');
                            document.getElementById('chatbotInput').style.display = 'none';
                            document.getElementById('chatbotOptions').innerHTML = `
                                <div class="chatbot-option" data-option="pricing">What are your prices?</div>
                                <div class="chatbot-option" data-option="services">What services do you offer?</div>
                                <div class="chatbot-option" data-option="timeline">How long does it take?</div>
                                <div class="chatbot-option" data-option="support">What support do you provide?</div>
                                <div class="chatbot-option" data-option="contact">Contact a human agent</div>
                            `;
                            attachChatbotOptionListeners();
                        }, 1000);
                    }
                }
            });
        }
    }

    /* ======================================================================
       Contact Form
       ====================================================================== */
    function initContactForm() {
        if (!contactForm) return;

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            // Create WhatsApp message
            const whatsappMessage = `Hi NETWING!%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0AService: ${service}%0AMessage: ${message}`;

            // Open WhatsApp with pre-filled message
            window.open(`https://wa.me/27659286392?text=${whatsappMessage}`, '_blank');

            // Reset form
            contactForm.reset();

            // Show success message
            alert('Thank you for your message! You will now be redirected to WhatsApp to complete your inquiry.');
        });
    }

    /* ======================================================================
       Logo Loading
       ====================================================================== */
    function loadCustomLogo() {
        const logoPaths = [
            'netwing-logo.png',
            'logo.png',
            'images/netwing-logo.png',
            'images/logo.png',
            'assets/netwing-logo.png',
            'assets/logo.png',
            'NETWING Website Development Logo.png',
            'images/NETWING Website Development Logo.png'
        ];

        const customLogo = document.getElementById('customLogo');
        const footerLogo = document.getElementById('footerLogo');

        if (!customLogo || !footerLogo) return;

        logoPaths.forEach(path => {
            const img = new Image();
            img.src = path;
            img.onload = function() {
                customLogo.src = path;
                footerLogo.src = path;
                customLogo.alt = 'NETWING Website Development Logo';
                footerLogo.alt = 'NETWING Website Development Logo';
                customLogo.style.display = 'block';
                footerLogo.style.display = 'block';
                document.getElementById('fallbackLogo').style.display = 'none';
            };
        });
    }

    function setLogoUrl(url) {
        const customLogo = document.getElementById('customLogo');
        const footerLogo = document.getElementById('footerLogo');

        if (!customLogo || !footerLogo) return;

        customLogo.src = url;
        footerLogo.src = url;
        customLogo.style.display = 'block';
        footerLogo.style.display = 'block';
        document.getElementById('fallbackLogo').style.display = 'none';
        console.log('Logo URL set to:', url);
    }

    function showLogoInstructions() {
        if (!logoInstructions) return;

        if (!localStorage.getItem('logoInstructionsShown')) {
            setTimeout(() => {
                logoInstructions.style.display = 'block';
            }, config.logoInstructionsDelay);
        }
    }

    function hideInstructions() {
        if (logoInstructions) {
            logoInstructions.style.display = 'none';
            localStorage.setItem('logoInstructionsShown', 'true');
        }
    }

    /* ======================================================================
       Particle Background Effect
       ====================================================================== */
    function createParticles() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('parallax-element');
            particle.style.position = 'absolute';
            particle.style.width = '2px';
            particle.style.height = '2px';
            particle.style.backgroundColor = 'rgba(37, 99, 235, 0.3)';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.zIndex = '1';
            particle.style.animation = `floating ${3 + Math.random() * 4}s ease-in-out infinite`;
            hero.appendChild(particle);
        }
    }

    /* ======================================================================
       Console Branding
       ====================================================================== */
    console.log("%cNETWING Website Development", "color: #2563eb; font-size: 20px; font-weight: bold;");
    console.log("%cTo add your custom logo:", "color: #0f172a; font-size: 16px;");
    console.log("%c1. Save your logo file in the same folder as this HTML file", "color: #64748b;");
    console.log("%c2. Name it 'netwing-logo.png' or use setLogoUrl('your-logo.png')", "color: #64748b;");
    console.log("%c3. Common names: logo.png, netwing-logo.png, NETWING Website Development Logo.png", "color: #64748b;");
    console.log("%cContact: +27 65 928 6392 | netwing.sa@gmail.com", "color: #2563eb; font-weight: bold;");
    console.log("%cMonthly Maintenance Plans: R500-R900", "color: #f59e0b; font-weight: bold;");

    // Instructions for using your logo:
    console.log("\n\n=== HOW TO USE YOUR LOGO ===");
    console.log("Option 1: Save your logo file as 'netwing-logo.png' in the same folder as this HTML file");
    console.log("Option 2: Call setLogoUrl('your-logo-filename.png') in the browser console");
    console.log("Option 3: Edit the 'logoPaths' array in the JavaScript to include your logo filename");

    /* ======================================================================
       Window Resize Handler
       ====================================================================== */
    window.addEventListener('resize', function() {
        // Re-initialize parallax on resize
        initParallax();
    });

    /* ======================================================================
       Export functions for global access
       ====================================================================== */
    window.hideInstructions = hideInstructions;
    window.setLogoUrl = setLogoUrl;
    window.loadCustomLogo = loadCustomLogo;
});
