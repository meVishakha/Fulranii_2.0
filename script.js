// Sequential Popup Animation System
document.addEventListener('DOMContentLoaded', function() {
    // Initialize sequential popup animations
    initSequentialPopups();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize enhanced hover effects
    initHoverEffects();
    
    // Initialize loading animations
    initLoadingAnimations();
    
    // Initialize form animations
    enhanceFormAnimations();
    
    // Initialize parallax effects
    initParallaxEffect();
});

// Sequential popup animation system
function initSequentialPopups() {
    // Page load sequence
    window.addEventListener('load', () => {
        // Show page body
        document.body.classList.add('loaded');
        
        // Animate hero elements in sequence
        setTimeout(() => {
            const heroTitle = document.querySelector('.hero-title');
            if (heroTitle) heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'scale(1) translateY(0)';
        }, 100);
        
        setTimeout(() => {
            const heroSubtitle = document.querySelector('.hero-subtitle');
            if (heroSubtitle) {
                heroSubtitle.style.opacity = '1';
                heroSubtitle.style.transform = 'scale(1) translateY(0)';
            }
        }, 300);
        
        setTimeout(() => {
            const heroBadge = document.querySelector('.hero-badge');
            if (heroBadge) {
                heroBadge.style.opacity = '1';
                heroBadge.style.transform = 'scale(1) translateY(0)';
            }
        }, 500);
        
        setTimeout(() => {
            const heroButtons = document.querySelector('.hero-buttons');
            if (heroButtons) {
                heroButtons.style.opacity = '1';
                heroButtons.style.transform = 'scale(1) translateY(0)';
            }
        }, 700);
        
        setTimeout(() => {
            const heroVisual = document.querySelector('.hero-visual');
            if (heroVisual) {
                heroVisual.style.opacity = '1';
                heroVisual.style.transform = 'scale(1) translateY(0)';
            }
        }, 900);
        
        // Animate navigation
        setTimeout(() => {
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                navbar.style.opacity = '1';
                navbar.style.transform = 'translateY(0)';
            }
        }, 200);
        
        // Animate sections as they come into view
        animateSectionsOnScroll();
        
        // Animate footer when it comes into view
        animateFooterOnScroll();
    });
}

// Animate sections as they scroll into view
function animateSectionsOnScroll() {
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const section = entry.target;
                
                // Animate section title
                const sectionTitle = section.querySelector('.section-title');
                if (sectionTitle) {
                    setTimeout(() => {
                        sectionTitle.style.opacity = '1';
                        sectionTitle.style.transform = 'scale(1) translateY(0)';
                    }, 100);
                }
                
                // Animate section subtitle
                const sectionSubtitle = section.querySelector('.section-subtitle');
                if (sectionSubtitle) {
                    setTimeout(() => {
                        sectionSubtitle.style.opacity = '1';
                        sectionSubtitle.style.transform = 'scale(1) translateY(0)';
                    }, 200);
                }
                
                // Animate cards in sequence
                const cards = section.querySelectorAll('.testimonial-card, .award-card, .service-card, .service-item');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1) translateY(0)';
                    }, 300 + (index * 150));
                });
                
                // Animate counter items
                const counterItems = section.querySelectorAll('.counter-item');
                counterItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1) translateY(0)';
                    }, 400 + (index * 100));
                });
                
                // Animate other elements
                const otherElements = section.querySelectorAll('.popup-animation');
                otherElements.forEach((element, index) => {
                    setTimeout(() => {
                        element.classList.add('visible');
                    }, 500 + (index * 100));
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

// Animate footer when it comes into view
function animateFooterOnScroll() {
    const footer = document.querySelector('.footer');
    if (!footer) return;
    
    // Set initial state
    footer.style.opacity = '0';
    footer.style.transform = 'translateY(30px)';
    footer.style.transition = 'all 0.6s ease';
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    footer.style.opacity = '1';
                    footer.style.transform = 'translateY(0)';
                }, 200);
            }
        });
    }, observerOptions);
    
    observer.observe(footer);
}

// Enhanced popup animation for specific elements
function addPopupAnimation(element, delay = 0) {
    element.style.opacity = '0';
    element.style.transform = 'scale(0.8) translateY(30px)';
    element.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    element.style.transitionDelay = `${delay}s`;
    
    setTimeout(() => {
        element.style.opacity = '1';
        element.style.transform = 'scale(1) translateY(0)';
    }, delay * 1000);
}

// Scroll-triggered animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Stagger animation for multiple elements
                if (entry.target.classList.contains('stagger-animation')) {
                    const siblings = entry.target.parentElement.querySelectorAll('.stagger-animation');
                    siblings.forEach((sibling, index) => {
                        setTimeout(() => {
                            sibling.classList.add('visible');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe all animation elements
    const animationElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .stagger-animation');
    animationElements.forEach(el => observer.observe(el));
}

// Enhanced hover effects
function initHoverEffects() {
    // Add floating animation to hero elements
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle');
    heroElements.forEach(el => {
        el.classList.add('float');
    });

    // Add pulse animation to important buttons
    const primaryButtons = document.querySelectorAll('.btn-primary');
    primaryButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.classList.add('pulse');
        });
        btn.addEventListener('mouseleave', () => {
            btn.classList.remove('pulse');
        });
    });

    // Enhanced card hover effects
    const cards = document.querySelectorAll('.testimonial-card, .award-card, .service-card');
    const serviceItems = document.querySelectorAll('.service-item');
    
    // Apply card-hover class to non-service items
    cards.forEach(card => {
        card.classList.add('card-hover');
        
        // Add tilt effect on mouse move (only for non-service items)
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
    
    // Service items get card-hover class but NO tilt effects
    serviceItems.forEach(item => {
        item.classList.add('card-hover');
        // No mousemove or mouseleave events for service items
    });
}

// Loading animations
function initLoadingAnimations() {
    // Page load animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Animate hero elements on load
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 200);
        });
    });

    // Smooth page transitions
    const links = document.querySelectorAll('a[href^="#"], a[href$=".html"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Enhanced form animations
function enhanceFormAnimations() {
    const formInputs = document.querySelectorAll('input, textarea, select');
    
    formInputs.forEach(input => {
        // Focus animation
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on load
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });
}

// Parallax scrolling effect
function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Simple counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.counter-number span:first-child');
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 20);
    });
}

// Intersection Observer for counter animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
});

// Only observe if the counter section exists (mainly on home page)
const counterSection = document.querySelector('.counter-section');
if (counterSection) {
    observer.observe(counterSection);
}

// Load footer from separate file
function loadFooter() {
    console.log('Loading footer...');
    const placeholder = document.getElementById('footer-placeholder');
    if (!placeholder) {
        console.error('Footer placeholder not found!');
        return;
    }
    
    // Add a small delay to ensure DOM is fully ready
    setTimeout(() => {
        fetch('footer.html')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(data => {
                console.log('Footer content loaded:', data.substring(0, 100) + '...');
                placeholder.innerHTML = data;
                console.log('Footer loaded successfully!');
            })
            .catch(error => {
                console.error('Error loading footer:', error);
                // Fallback: create a simple footer
                placeholder.innerHTML = '<div style="background: #333; color: white; padding: 20px; text-align: center; margin-top: 2rem;">Footer loaded with fallback</div>';
            });
    }, 100);
}

// Load footer when page loads
// document.addEventListener('DOMContentLoaded', loadFooter);

// Also try to load footer if DOMContentLoaded already fired
// if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', loadFooter);
// } else {
//     // DOM is already loaded
//     loadFooter();
// }

// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
mobileMenuBtn.addEventListener('click', function() {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!mobileMenuBtn.contains(e.target) && !navMenu.contains(e.target)) {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Campaign Slideshow Functionality
function initCampaignSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    let totalSlides = 2; // Default for desktop (3-image slides)
    
    // Check if we're on mobile and adjust total slides
    function updateSlideCount() {
        if (window.innerWidth <= 768) {
            totalSlides = 6; // 6 mobile slides (one for each image)
            // On mobile, start with the first mobile slide (index 2)
            if (currentSlide < 2) {
                currentSlide = 2;
            }
            // Update dot labels for mobile view
            updateDotLabels();
        } else {
            totalSlides = 2; // 2 desktop slides (3 images each)
            // On desktop, start with the first desktop slide (index 0)
            if (currentSlide >= 2) {
                currentSlide = 0;
            }
            // Update dot labels for desktop view
            updateDotLabels();
        }
    }
    
    // Function to update dot labels based on screen size
    function updateDotLabels() {
        if (window.innerWidth <= 768) {
            // Mobile view: each dot represents one image
            dots.forEach((dot, index) => {
                const campaignNumber = index + 1;
                dot.setAttribute('title', `Campaign ${campaignNumber}`);
            });
        } else {
            // Desktop view: first two dots represent groups of images
            dots.forEach((dot, index) => {
                if (index === 0) {
                    dot.setAttribute('title', 'Campaigns 1, 2, 3');
                } else if (index === 1) {
                    dot.setAttribute('title', 'Campaigns 4, 5, 6');
                }
            });
        }
    }
    
    // Function to show a specific slide
    function showSlide(index) {
        console.log('Showing slide:', index, 'Screen width:', window.innerWidth);
        
        // Hide all slides and remove active class from dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current slide and activate corresponding dot
        if (slides[index]) {
            slides[index].classList.add('active');
            console.log('Activated slide at index:', index);
        }
        
        // Map dot index based on screen size
        let dotIndex = index;
        if (window.innerWidth <= 768 && index >= 2) {
            dotIndex = index - 2; // Mobile slides map to dots 0-5
        }
        
        if (dots[dotIndex]) {
            dots[dotIndex].classList.add('active');
            console.log('Activated dot at index:', dotIndex);
        }
        
        currentSlide = index;
        
        // Update slide visibility based on screen size
        if (window.innerWidth <= 768) {
            console.log('Mobile view: Managing slide visibility');
            // On mobile, ensure only mobile slides are visible
            slides.forEach((slide, i) => {
                if (i < 2) {
                    slide.style.display = 'none'; // Hide desktop slides
                    console.log('Hiding desktop slide at index:', i);
                } else {
                    slide.style.display = i === index ? 'flex' : 'none'; // Show only active mobile slide
                    console.log('Mobile slide at index:', i, 'display:', i === index ? 'flex' : 'none');
                }
            });
        } else {
            console.log('Desktop view: Managing slide visibility');
            // On desktop, ensure only desktop slides are visible
            slides.forEach((slide, i) => {
                if (i < 2) {
                    slide.style.display = i === index ? 'flex' : 'none'; // Show only active desktop slide
                    console.log('Desktop slide at index:', i, 'display:', i === index ? 'flex' : 'none');
                } else {
                    slide.style.display = 'none'; // Hide mobile slides
                    console.log('Hiding mobile slide at index:', i);
                }
            });
        }
    }
    
    // Function to go to next slide
    function nextSlide() {
        if (window.innerWidth <= 768) {
            // Mobile: slides are indexed 2-7
            currentSlide = currentSlide >= 7 ? 2 : currentSlide + 1;
            console.log('Mobile nextSlide: currentSlide =', currentSlide);
        } else {
            // Desktop: slides are indexed 0-1
            currentSlide = (currentSlide + 1) % totalSlides;
            console.log('Desktop nextSlide: currentSlide =', currentSlide);
        }
        showSlide(currentSlide);
    }
    
    // Function to go to previous slide
    function prevSlide() {
        if (window.innerWidth <= 768) {
            // Mobile: slides are indexed 2-7
            currentSlide = currentSlide <= 2 ? 7 : currentSlide - 1;
            console.log('Mobile prevSlide: currentSlide =', currentSlide);
        } else {
            // Desktop: slides are indexed 0-1
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            console.log('Desktop prevSlide: currentSlide =', currentSlide);
        }
        showSlide(currentSlide);
    }
    
    // Add click functionality to navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    // Add click functionality to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            let slideIndex = index;
            console.log('Dot clicked:', index, 'Screen width:', window.innerWidth);
            
            // On mobile, map dots to mobile slides
            if (window.innerWidth <= 768) {
                slideIndex = index + 2; // All dots map to mobile slides (2, 3, 4, 5, 6, 7)
                console.log('Mobile: Dot', index, 'mapped to slide index:', slideIndex);
            } else {
                console.log('Desktop: Dot', index, 'maps to slide index:', slideIndex);
            }
            
            showSlide(slideIndex);
        });
    });
    
    // Auto-advance slides with different timing for mobile/desktop
    function startAutoAdvance() {
        const interval = window.innerWidth <= 768 ? 5000 : 7000; // 5s for mobile, 7s for desktop
        return setInterval(nextSlide, interval);
    }
    
    let autoAdvance = startAutoAdvance();
    
    // Pause auto-advance on hover
    const slideshow = document.querySelector('.campaign-slideshow');
    if (slideshow) {
        slideshow.addEventListener('mouseenter', () => {
            clearInterval(autoAdvance);
        });
        
        slideshow.addEventListener('mouseleave', () => {
            autoAdvance = startAutoAdvance();
        });
    }
    
    // Update slide count on window resize
    window.addEventListener('resize', () => {
        updateSlideCount();
        clearInterval(autoAdvance);
        autoAdvance = startAutoAdvance();
    });
    
    // Initialize
    updateSlideCount();
    // Start with appropriate slide based on screen size
    if (window.innerWidth <= 768) {
        currentSlide = 2; // Start with first mobile slide
        showSlide(currentSlide);
    } else {
        currentSlide = 0; // Start with first desktop slide
        showSlide(currentSlide);
    }
}

// Initialize campaign slideshow when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initCampaignSlideshow();
    initContactForm();
});

// Also try to initialize if DOMContentLoaded already fired
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCampaignSlideshow);
    document.addEventListener('DOMContentLoaded', initContactForm);
} else {
    // DOM is already loaded
    initCampaignSlideshow();
    initContactForm();
}

// Contact Form Functionality
function initContactForm() {
    const contactForm = document.querySelector('#contact-form form');
    if (!contactForm) return;

    // Add form submission handler for loading state only
    contactForm.addEventListener('submit', function(e) {
        const submitButton = e.target.querySelector('.form-submit');
        if (submitButton) {
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
        }
        // Let the form submit naturally to FormSubmit
    });
}

function showSuccessMessage(form) {
    // Remove any existing messages
    const existingMessage = form.parentNode.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'form-message success';
    messageDiv.innerHTML = `
        <div style="background: #d4edda; color: #155724; padding: 15px; border-radius: 5px; margin-top: 15px; border: 1px solid #c3e6cb;">
            <strong>Thank you!</strong> Your inquiry has been sent successfully to our team. We'll get back to you within 24 hours.
        </div>
    `;
    form.parentNode.appendChild(messageDiv);
    
    // Scroll to message
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showErrorMessage(form) {
    // Remove any existing messages
    const existingMessage = form.parentNode.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'form-message error';
    messageDiv.innerHTML = `
        <div style="background: #f8d7da; color: #721c24; padding: 15px; border-radius: 5px; margin-top: 15px; border: 1px solid #f5c6cb;">
            <strong>Oops!</strong> There was an error sending your inquiry. Please try again or contact us directly at <a href="mailto:fulrani.advt@gmail.com" style="color: #721c24; text-decoration: underline;">yesajivishu0904@gmail.com</a>
        </div>
    `;
    form.parentNode.appendChild(messageDiv);
    
    // Scroll to message
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}


