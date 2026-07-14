/* ============================================================
   CONTACT.JS – City Bowl Armed Response Contact Page
   ============================================================
   1.  DOM Ready
   2.  Loading Screen
   3.  Sticky Navbar
   4.  Mobile Menu
   5.  Scroll Indicator
   6.  Form Validation & Submission
   7.  Smooth Scrolling
   8.  Button Ripple Effect
   9.  Close menu on resize
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

    'use strict';

    /* ----------------------------------------------
       2. LOADING SCREEN
       ---------------------------------------------- */
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.getElementById('loadingProgress');

    if (loadingScreen && loadingProgress) {
        let progress = 0;
        const interval = setInterval(function() {
            progress += Math.random() * 12 + 3;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(function() {
                    loadingScreen.classList.add('hidden');
                    document.body.style.overflow = '';
                }, 400);
            }
            loadingProgress.style.width = Math.min(progress, 100) + '%';
        }, 120);
    }

    /* ----------------------------------------------
       3. STICKY NAVBAR
       ---------------------------------------------- */
    const header = document.getElementById('siteHeader');

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        const scrollIndicator = document.getElementById('scrollIndicator');
        if (scrollIndicator) {
            if (currentScrollY > 200) {
                scrollIndicator.classList.add('hidden');
            } else {
                scrollIndicator.classList.remove('hidden');
            }
        }
    });

    /* ----------------------------------------------
       4. MOBILE MENU
       ---------------------------------------------- */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const body = document.body;

    function toggleMenu(open) {
        if (open) {
            mobileMenu.classList.add('active');
            hamburger.classList.add('active');
            hamburger.setAttribute('aria-expanded', 'true');
            body.classList.add('menu-open');
        } else {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            body.classList.remove('menu-open');
        }
    }

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            const isOpen = mobileMenu.classList.contains('active');
            toggleMenu(!isOpen);
        });

        const overlay = mobileMenu.querySelector('.mobile-menu-overlay');
        if (overlay) {
            overlay.addEventListener('click', function() {
                toggleMenu(false);
            });
        }

        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        mobileNavLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                toggleMenu(false);
            });
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                toggleMenu(false);
            }
        });
    }

    /* ----------------------------------------------
       5. SCROLL INDICATOR (handled in sticky)
       ---------------------------------------------- */

    /* ----------------------------------------------
       6. FADE-UP REVEAL
       ---------------------------------------------- */
    const fadeElements = document.querySelectorAll('.fade-up');

    if (fadeElements.length > 0) {
        const fadeObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        fadeElements.forEach(function(el) {
            fadeObserver.observe(el);
        });
    }

    /* ----------------------------------------------
       7. FORM VALIDATION & SUBMISSION
       ---------------------------------------------- */
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('formSuccess');

    if (form) {
        // Get all form elements with validation
        const nameInput = document.getElementById('fullName');
        const emailInput = document.getElementById('email');
        const subjectSelect = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const consentCheck = document.getElementById('consent');

        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const subjectError = document.getElementById('subjectError');
        const messageError = document.getElementById('messageError');
        const consentError = document.getElementById('consentError');

        // Real-time validation on blur
        function validateField(input, errorEl, condition) {
            if (!condition) {
                input.classList.add('error');
                errorEl.classList.add('visible');
                return false;
            } else {
                input.classList.remove('error');
                errorEl.classList.remove('visible');
                return true;
            }
        }

        if (nameInput) {
            nameInput.addEventListener('blur', function() {
                validateField(this, nameError, this.value.trim().length >= 2);
            });
        }

        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value.trim());
                validateField(this, emailError, isValid);
            });
        }

        if (subjectSelect) {
            subjectSelect.addEventListener('change', function() {
                validateField(this, subjectError, this.value !== '');
            });
        }

        if (messageInput) {
            messageInput.addEventListener('blur', function() {
                validateField(this, messageError, this.value.trim().length >= 10);
            });
        }

        if (consentCheck) {
            consentCheck.addEventListener('change', function() {
                validateField(this, consentError, this.checked);
            });
        }

        // Form submit
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate all fields
            const isNameValid = validateField(nameInput, nameError, nameInput.value.trim().length >= 2);
            const isEmailValid = validateField(emailInput, emailError, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()));
            const isSubjectValid = validateField(subjectSelect, subjectError, subjectSelect.value !== '');
            const isMessageValid = validateField(messageInput, messageError, messageInput.value.trim().length >= 10);
            const isConsentValid = validateField(consentCheck, consentError, consentCheck.checked);

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid && isConsentValid) {
                // Simulate form submission
                const submitBtn = form.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';

                setTimeout(function() {
                    successMsg.classList.add('visible');
                    form.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';

                    // Remove error states
                    document.querySelectorAll('.form-error').forEach(function(el) {
                        el.classList.remove('visible');
                    });
                    document.querySelectorAll('.error').forEach(function(el) {
                        el.classList.remove('error');
                    });

                    // Scroll to success message
                    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });

                    // Hide success after 8 seconds
                    setTimeout(function() {
                        successMsg.classList.remove('visible');
                    }, 8000);
                }, 1500);
            } else {
                // Focus first error
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                }
            }
        });
    }

    /* ----------------------------------------------
       7. SMOOTH SCROLLING
       ---------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    toggleMenu(false);
                }
            }
        });
    });

    /* ----------------------------------------------
       8. BUTTON RIPPLE EFFECT
       ---------------------------------------------- */
    document.querySelectorAll('.btn').forEach(function(button) {
        button.addEventListener('click', function(e) {
            const existingRipple = this.querySelector('.ripple');
            if (existingRipple) {
                existingRipple.remove();
            }

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255,255,255,0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple-animation 0.6s linear';
            ripple.style.pointerEvents = 'none';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(function() {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation keyframes if not already present
    if (!document.querySelector('style[data-ripple]')) {
        const styleSheet = document.createElement('style');
        styleSheet.setAttribute('data-ripple', 'true');
        styleSheet.textContent = `
            @keyframes ripple-animation {
                to { transform: scale(4); opacity: 0; }
            }
        `;
        document.head.appendChild(styleSheet);
    }

    /* ----------------------------------------------
       9. CLOSE MOBILE MENU ON RESIZE TO DESKTOP
       ---------------------------------------------- */
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1024 && mobileMenu && mobileMenu.classList.contains('active')) {
            toggleMenu(false);
        }
    });

    /* ----------------------------------------------
       10. HERO PARALLAX ZOOM EFFECT
       ---------------------------------------------- */
    const heroBg = document.querySelector('.contact-hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', function() {
            const scrolled = window.scrollY;
            const hero = document.getElementById('contactHero');
            if (hero) {
                const heroOffset = hero.offsetTop;
                const heroHeight = hero.offsetHeight;
                if (scrolled >= heroOffset && scrolled <= heroOffset + heroHeight) {
                    const progress = (scrolled - heroOffset) / heroHeight;
                    const scale = 1.05 + (progress * 0.06);
                    heroBg.style.transform = 'scale(' + scale + ')';
                }
            }
        });
    }

}); // End DOMContentLoaded