/* ============================================================
   JAVASCRIPT INDEX – City Bowl Armed Response
   ============================================================
   1.  DOM Ready
   2.  Loading Screen
   3.  Sticky Navbar
   4.  Mobile Menu (slide-in)
   5.  Hero Parallax & Zoom
   6.  Scroll Indicator
   7.  Counter Animation
   8.  Fade-Up Reveal
   9.  Testimonial Slider
   10. Smooth Scrolling
   11. Button Ripple Effect
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

    'use strict';

    /* ============================================================
       2. LOADING SCREEN
       ============================================================ */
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

    /* ============================================================
       3. STICKY NAVBAR
       ============================================================ */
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

    /* ============================================================
       4. MOBILE MENU
       ============================================================ */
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

    /* ============================================================
       5. HERO BACKGROUND
       ============================================================ */
    const heroBg = document.getElementById('heroBg');
    const heroParallax = document.getElementById('heroParallax');

    if (heroBg) {
        heroBg.classList.remove('zoomed');
        heroBg.style.transform = 'none';
    }

    if (heroParallax) {
        heroParallax.style.transform = 'none';
    }

    /* ============================================================
       6. SCROLL INDICATOR (handled in sticky navbar)
       ============================================================ */

    /* ============================================================
       7. COUNTER ANIMATION
       ============================================================ */
    const counters = document.querySelectorAll('.trust-number');

    function formatCounter(value) {
        return value.toLocaleString('fr-FR');
    }

    function animateCounter(element, target) {
        let current = 0;
        const duration = 1800;
        const steps = 70;
        const increment = Math.max(1, Math.ceil(target / steps));
        let elapsed = 0;

        const timer = setInterval(function() {
            elapsed++;
            current += increment;
            if (current >= target || elapsed >= steps) {
                element.textContent = formatCounter(target);
                clearInterval(timer);
            } else {
                element.textContent = formatCounter(current);
            }
        }, Math.floor(duration / steps));
    }

    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const item = entry.target.closest('.trust-item');
                    const target = parseInt(entry.target.dataset.count || item?.dataset.count, 10);
                    if (!isNaN(target)) {
                        animateCounter(entry.target, target);
                    }
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        counters.forEach(function(counter) {
            counterObserver.observe(counter);
        });
    }

    /* ============================================================
       8. FADE-UP REVEAL
       ============================================================ */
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

    /* ============================================================
       9. TESTIMONIAL SLIDER
       ============================================================ */
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');

    if (track && prevBtn && nextBtn && dots.length > 0) {
        let currentIndex = 0;
        const totalSlides = document.querySelectorAll('.testimonial-card').length;
        let slidesToShow = getSlidesToShow();
        let maxIndex = totalSlides - slidesToShow;

        function getSlidesToShow() {
            if (window.innerWidth < 768) return 1;
            if (window.innerWidth < 1024) return 2;
            return 3;
        }

        function updateSlider() {
            const slideWidth = track.querySelector('.testimonial-card').offsetWidth + 32;
            const translateX = -currentIndex * slideWidth;
            track.style.transform = 'translateX(' + translateX + 'px)';

            dots.forEach(function(dot, index) {
                dot.classList.remove('active');
                if (index === currentIndex) {
                    dot.classList.add('active');
                }
            });
        }

        function goToSlide(index) {
            const newIndex = Math.max(0, Math.min(index, maxIndex));
            if (newIndex !== currentIndex) {
                currentIndex = newIndex;
                updateSlider();
            }
        }

        prevBtn.addEventListener('click', function() {
            goToSlide(currentIndex - 1);
            resetAutoSlide();
        });

        nextBtn.addEventListener('click', function() {
            goToSlide(currentIndex + 1);
            resetAutoSlide();
        });

        dots.forEach(function(dot, index) {
            dot.addEventListener('click', function() {
                goToSlide(index);
                resetAutoSlide();
            });
        });

        let autoSlideInterval = setInterval(function() {
            if (currentIndex < maxIndex) {
                goToSlide(currentIndex + 1);
            } else {
                goToSlide(0);
            }
        }, 5500);

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(function() {
                if (currentIndex < maxIndex) {
                    goToSlide(currentIndex + 1);
                } else {
                    goToSlide(0);
                }
            }, 5500);
        }

        const sliderContainer = document.querySelector('.testimonial-slider');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', function() {
                clearInterval(autoSlideInterval);
            });
            sliderContainer.addEventListener('mouseleave', function() {
                resetAutoSlide();
            });
        }

        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                slidesToShow = getSlidesToShow();
                maxIndex = totalSlides - slidesToShow;
                if (currentIndex > maxIndex) {
                    currentIndex = maxIndex;
                }
                updateSlider();
            }, 250);
        });

        setTimeout(function() {
            updateSlider();
        }, 200);
    }

    /* ============================================================
       10. SMOOTH SCROLLING
       ============================================================ */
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

    /* ============================================================
       11. BUTTON RIPPLE EFFECT
       ============================================================ */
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

            this.appendChild(ripple);

            setTimeout(function() {
                ripple.remove();
            }, 600);
        });
    });

    /* ============================================================
       EXTRA: Close mobile menu on resize to desktop
       ============================================================ */
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1024 && mobileMenu && mobileMenu.classList.contains('active')) {
            toggleMenu(false);
        }
    });

}); // End DOMContentLoaded
// ABOUT PAGE ENHANCEMENTS
(function() {
    const revealItems = document.querySelectorAll('.reveal-up');
    if ('IntersectionObserver' in window && revealItems.length) {
        const revealObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' });
        revealItems.forEach(function(item, index) {
            item.style.transitionDelay = Math.min(index * 45, 240) + 'ms';
            revealObserver.observe(item);
        });
    } else {
        revealItems.forEach(function(item) { item.classList.add('is-visible'); });
    }

    const aboutCount = document.querySelector('.about-count');
    if (!aboutCount) return;
    const target = parseInt(aboutCount.dataset.count, 10) || 30;
    function runCount() {
        let current = 0;
        const steps = 30;
        const timer = setInterval(function() {
            current += 1;
            aboutCount.textContent = Math.min(current, target);
            if (current >= target) clearInterval(timer);
        }, 38);
    }
    if ('IntersectionObserver' in window) {
        const countObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    runCount();
                    countObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        countObserver.observe(aboutCount);
    } else {
        runCount();
    }
})();
