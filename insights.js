/* ============================================================
   INSIGHTS.JS – City Bowl Armed Response Security Insights
   ============================================================
   1.  DOM Ready
   2.  Loading Screen
   3.  Sticky Navbar
   4.  Mobile Menu
   5.  Scroll Indicator
   6.  Live Search
   7.  Category Filtering
   8.  Load More
   9.  Newsletter Form
   10. Smooth Scrolling
   11. Button Ripple Effect
   12. Intersection Observer (Reveal)
   13. Close menu on resize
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
       6. LIVE SEARCH
       ---------------------------------------------- */
    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.article-card');

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();

            cards.forEach(function(card) {
                const title = card.dataset.title || card.querySelector('.article-card-title')?.textContent?.toLowerCase() || '';
                const summary = card.querySelector('.article-card-summary')?.textContent?.toLowerCase() || '';
                const category = card.querySelector('.article-category')?.textContent?.toLowerCase() || '';

                const matches = title.includes(query) || summary.includes(query) || category.includes(query);

                if (query === '') {
                    card.style.display = '';
                } else if (matches) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });

            // Re-apply category filter after search
            applyCategoryFilter();
        });
    }

    /* ----------------------------------------------
       7. CATEGORY FILTERING
       ---------------------------------------------- */
    const filterPills = document.querySelectorAll('.filter-pill');
    let activeCategory = 'all';

    function applyCategoryFilter() {
        const searchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';

        cards.forEach(function(card) {
            const category = card.dataset.category || '';
            const isVisible = card.style.display !== 'none';
            const matchesCategory = activeCategory === 'all' || category === activeCategory;

            if (isVisible && matchesCategory) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterPills.forEach(function(pill) {
        pill.addEventListener('click', function() {
            // Update active pill
            filterPills.forEach(function(p) { p.classList.remove('active'); });
            this.classList.add('active');

            activeCategory = this.dataset.filter;
            applyCategoryFilter();
        });
    });

    /* ----------------------------------------------
       8. LOAD MORE
       ---------------------------------------------- */
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    let hiddenCardsRevealed = false;

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const hiddenCards = document.querySelectorAll('.article-card.hidden-card');

            if (hiddenCards.length > 0) {
                hiddenCards.forEach(function(card, index) {
                    setTimeout(function() {
                        card.classList.remove('hidden-card');
                        card.style.display = '';
                        card.classList.add('fade-in');
                    }, index * 100);
                });

                hiddenCardsRevealed = true;
                this.textContent = 'All Articles Loaded';
                this.disabled = true;
                this.style.opacity = '0.5';
                this.style.cursor = 'default';
            }
        });
    }

    /* ----------------------------------------------
       9. NEWSLETTER FORM
       ---------------------------------------------- */
    const newsletterForm = document.getElementById('newsletterForm');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('.newsletter-input');
            const email = input.value.trim();

            if (email && email.includes('@') && email.includes('.')) {
                const btn = this.querySelector('.btn');
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Subscribed! <i class="fas fa-check"></i>';
                btn.style.background = '#2ecc71';
                btn.style.borderColor = '#2ecc71';
                input.value = '';

                setTimeout(function() {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.borderColor = '';
                }, 3000);
            }
        });
    }

    /* ----------------------------------------------
       10. SMOOTH SCROLLING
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
       11. BUTTON RIPPLE EFFECT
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
       12. INTERSECTION OBSERVER (Reveal)
       ---------------------------------------------- */
    const fadeElements = document.querySelectorAll('.fade-up, .article-card:not(.hidden-card), .resource-card, .alert-card');

    if (fadeElements.length > 0) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

        fadeElements.forEach(function(el, index) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.transitionDelay = (index * 0.05) + 's';
            observer.observe(el);
        });

        // Check for any that might already be visible
        setTimeout(function() {
            fadeElements.forEach(function(el) {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }
            });
        }, 100);
    }

    /* ----------------------------------------------
       13. CLOSE MOBILE MENU ON RESIZE TO DESKTOP
       ---------------------------------------------- */
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1024 && mobileMenu && mobileMenu.classList.contains('active')) {
            toggleMenu(false);
        }
    });

    /* ----------------------------------------------
       14. HERO PARALLAX ZOOM EFFECT
       ---------------------------------------------- */
    const heroBg = document.querySelector('.insights-hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', function() {
            const scrolled = window.scrollY;
            const hero = document.getElementById('insightsHero');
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