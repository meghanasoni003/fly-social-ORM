// Enhanced Interactive Website JavaScript
document.addEventListener('DOMContentLoaded', function() {

    // ===== HERO SLIDER WITH ARROWS =====
    const heroSliderImages = document.querySelectorAll('.hero-slider-image');
    const heroSliderDots = document.querySelectorAll('.hero-dot');
    const heroSliderCaption = document.querySelector('.hero-slider-caption');
    const heroArrowLeft = document.querySelector('.hero-arrow-left');
    const heroArrowRight = document.querySelector('.hero-arrow-right');

    // Slide names for caption
    const slideNames = [
        'Review Responder',
        'Negative Review Alert',
        'Profile Protection Alert',
        'Review Generator',
        'Weekly Insight'
    ];

    if (heroSliderImages.length > 0) {
        let currentSlide = 0;
        let autoRotateInterval;
        const slideDuration = 4000; // 4 seconds per slide

        function switchToSlide(index) {
            // Handle wrapping
            if (index >= heroSliderImages.length) index = 0;
            if (index < 0) index = heroSliderImages.length - 1;

            // Remove active class from all images and dots
            heroSliderImages.forEach(img => img.classList.remove('active'));
            heroSliderDots.forEach(dot => dot.classList.remove('active'));

            // Add active class to selected image and dot
            heroSliderImages[index].classList.add('active');
            heroSliderDots[index].classList.add('active');

            // Update caption with animation
            if (heroSliderCaption) {
                heroSliderCaption.style.animation = 'none';
                heroSliderCaption.offsetHeight; // Trigger reflow
                heroSliderCaption.textContent = slideNames[index];
                heroSliderCaption.style.animation = 'captionFadeIn 0.4s ease-out';
            }

            currentSlide = index;
        }

        function startAutoRotate() {
            autoRotateInterval = setInterval(() => {
                switchToSlide(currentSlide + 1);
            }, slideDuration);
        }

        function resetAutoRotate() {
            clearInterval(autoRotateInterval);
            startAutoRotate();
        }

        // Arrow click handlers
        if (heroArrowLeft) {
            heroArrowLeft.addEventListener('click', () => {
                switchToSlide(currentSlide - 1);
                resetAutoRotate();
            });
        }

        if (heroArrowRight) {
            heroArrowRight.addEventListener('click', () => {
                switchToSlide(currentSlide + 1);
                resetAutoRotate();
            });
        }

        // Dot click handlers
        heroSliderDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                switchToSlide(index);
                resetAutoRotate();
            });
        });

        // Start auto-rotation
        startAutoRotate();
    }

    // ===== CURRENCY TOGGLE =====
    const currencyBtns = document.querySelectorAll('.currency-btn');
    const priceAmounts = document.querySelectorAll('.price .amount[data-usd]');
    const planDescriptions = document.querySelectorAll('.plan-description[data-usd]');

    currencyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            currencyBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const currency = this.dataset.currency;

            // Update prices
            priceAmounts.forEach(amount => {
                if (currency === 'usd') {
                    amount.textContent = amount.dataset.usd;
                } else if (currency === 'inr') {
                    amount.textContent = amount.dataset.inr;
                }
            });

            // Update plan descriptions
            planDescriptions.forEach(desc => {
                if (currency === 'usd' && desc.dataset.usd) {
                    desc.textContent = desc.dataset.usd;
                } else if (currency === 'inr' && desc.dataset.inr) {
                    desc.textContent = desc.dataset.inr;
                }
            });
        });
    });

    // ===== HEADER SCROLL EFFECT =====
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ===== SMOOTH SCROLL FOR NAVIGATION =====
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ===== SCROLL REVEAL ANIMATIONS =====
    const revealElements = document.querySelectorAll(
        '.step-item, .reputation-card, .pricing-card, .testimonial-card, .point-item, .stat-item'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.classList.add('reveal-item');
        revealObserver.observe(el);
    });

    // ===== SEE IT IN ACTION ANIMATIONS =====
    const actionFeatures = document.querySelectorAll('.action-feature');

    const actionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 150);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    });

    actionFeatures.forEach(feature => {
        actionObserver.observe(feature);
    });

    // Add reveal styles dynamically
    const revealStyles = document.createElement('style');
    revealStyles.textContent = `
        .reveal-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .reveal-item.revealed {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(revealStyles);

    // ===== COUNTER ANIMATION FOR STATS =====
    function animateCounter(element, target, suffix = '', prefix = '') {
        let current = 0;
        const increment = target / 50;
        const duration = 2000;
        const stepTime = duration / 50;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = prefix + target.toLocaleString() + suffix;
                clearInterval(timer);
            } else {
                element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
            }
        }, stepTime);
    }

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach(num => {
                        if (!num.classList.contains('animated')) {
                            num.classList.add('animated');
                            const text = num.textContent;
                            const value = parseInt(text.replace(/[^\d]/g, ''));
                            animateCounter(num, value, '+');
                        }
                    });
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

    // ===== ANIMATED POINTS STAGGER =====
    const animatedPoints = document.querySelectorAll('.point-item');
    const pointsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animatedPoints.forEach((point, index) => {
                point.style.animationDelay = `${index * 0.1}s`;
                point.classList.add('animate-point');
            });
        }
    }, { threshold: 0.2 });

    if (animatedPoints.length > 0) {
        pointsObserver.observe(animatedPoints[0].parentElement);
    }

    // ===== TYPING EFFECT FOR HERO =====
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // ===== PARALLAX EFFECT =====
    const parallaxElements = document.querySelectorAll('.hero-video, .whatsapp-mockup');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        parallaxElements.forEach(el => {
            const rate = scrolled * -0.1;
            el.style.transform = `translateY(${rate}px)`;
        });
    });

    // ===== MOUSE MOVE EFFECT FOR CARDS =====
    const cards = document.querySelectorAll('.reputation-card, .pricing-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ===== RIPPLE EFFECT FOR BUTTONS =====
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple styles
    const rippleStyles = document.createElement('style');
    rippleStyles.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyles);

    // ===== FLOATING LABELS FOR MOCKUP =====
    const mockupMessages = document.querySelectorAll('.message');
    mockupMessages.forEach((msg, index) => {
        msg.style.animationDelay = `${index * 0.2}s`;
    });

    // ===== WHATSAPP FLOAT BUTTON EFFECTS =====
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        // Add tooltip
        const tooltip = document.createElement('span');
        tooltip.className = 'whatsapp-tooltip';
        tooltip.textContent = 'Chat with us!';
        whatsappFloat.appendChild(tooltip);

        // Add tooltip styles
        const tooltipStyles = document.createElement('style');
        tooltipStyles.textContent = `
            .whatsapp-tooltip {
                position: absolute;
                right: 70px;
                top: 50%;
                transform: translateY(-50%);
                background: #1a1a1a;
                color: #fff;
                padding: 8px 16px;
                border-radius: 8px;
                font-size: 14px;
                white-space: nowrap;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            .whatsapp-tooltip::after {
                content: '';
                position: absolute;
                right: -8px;
                top: 50%;
                transform: translateY(-50%);
                border: 8px solid transparent;
                border-left-color: #1a1a1a;
            }
            .whatsapp-float:hover .whatsapp-tooltip {
                opacity: 1;
                visibility: visible;
                right: 80px;
            }
        `;
        document.head.appendChild(tooltipStyles);
    }

    // ===== SECTION TITLE ANIMATION =====
    const sectionTitles = document.querySelectorAll('h2');
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('title-animated');
            }
        });
    }, { threshold: 0.5 });

    sectionTitles.forEach(title => titleObserver.observe(title));

    const titleStyles = document.createElement('style');
    titleStyles.textContent = `
        h2 {
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.6s ease;
        }
        h2.title-animated {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(titleStyles);

    // ===== SCROLL PROGRESS INDICATOR =====
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    const progressStyles = document.createElement('style');
    progressStyles.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #25D366, #7c3aed);
            z-index: 9999;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(progressStyles);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = progress + '%';
    });

    // ===== LAZY LOAD IMAGES =====
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));

    // ===== KEYBOARD NAVIGATION =====
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close any open modals or reset states
            document.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
        }
    });

    // ===== PRELOADER =====
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

    // ===== DARK MODE DETECTION =====
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // User prefers dark mode - could add dark mode styles here
        console.log('Dark mode preference detected');
    }

    // ===== VIDEO SLIDESHOW =====
    const videoSlideshow = document.querySelector('.video-slideshow');
    if (videoSlideshow) {
        const slides = videoSlideshow.querySelectorAll('.video-slide');
        const dots = videoSlideshow.querySelectorAll('.dot');
        const prevBtn = videoSlideshow.querySelector('.prev-btn');
        const nextBtn = videoSlideshow.querySelector('.next-btn');
        let currentSlide = 0;
        let autoAdvanceInterval;

        function showSlide(index) {
            // Handle wrapping
            if (index >= slides.length) index = 0;
            if (index < 0) index = slides.length - 1;
            currentSlide = index;

            // Update slides and pause/play videos
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
                const video = slide.querySelector('video');
                if (video) {
                    if (i === index) {
                        // Don't auto-play, let user control
                        video.currentTime = 0;
                    } else {
                        video.pause();
                        video.currentTime = 0;
                    }
                }
            });

            // Update dots
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        // Pause auto-advance when a video is playing
        slides.forEach(slide => {
            const video = slide.querySelector('video');
            if (video) {
                video.addEventListener('play', () => {
                    clearInterval(autoAdvanceInterval);
                });
                video.addEventListener('ended', () => {
                    // Resume auto-advance when video ends
                    autoAdvanceInterval = setInterval(() => {
                        showSlide(currentSlide + 1);
                    }, 8000);
                });
            }
        });

        // Next button
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
            });
        }

        // Previous button
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
            });
        }

        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
            });
        });

        // Auto-advance slideshow every 8 seconds
        autoAdvanceInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 8000);
    }

    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // ===== PERFORMANCE OPTIMIZATION =====
    // Debounce scroll events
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

    // ===== COPY TO CLIPBOARD FOR PRICING =====
    const priceElements = document.querySelectorAll('.amount');
    priceElements.forEach(price => {
        price.style.cursor = 'pointer';
        price.title = 'Click to copy price';

        price.addEventListener('click', () => {
            navigator.clipboard.writeText(price.textContent).then(() => {
                const original = price.textContent;
                price.textContent = 'Copied!';
                setTimeout(() => {
                    price.textContent = original;
                }, 1000);
            });
        });
    });

    // ===== EASTER EGG =====
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);

        if (konamiCode.join(',') === konamiSequence.join(',')) {
            document.body.style.animation = 'rainbow 2s linear';
            setTimeout(() => {
                document.body.style.animation = '';
            }, 2000);
        }
    });

    // Add rainbow animation
    const rainbowStyles = document.createElement('style');
    rainbowStyles.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(rainbowStyles);

    console.log('🚀 Fly Social website loaded with enhanced animations!');
});
