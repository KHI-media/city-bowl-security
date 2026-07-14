/* ============================================================
   FAQ.JS – City Bowl Armed Response
   ============================================================ */
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    /* ============================================================
       LOADING SCREEN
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
       STICKY NAVBAR
       ============================================================ */
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ============================================================
       MOBILE MENU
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
            toggleMenu(!mobileMenu.classList.contains('active'));
        });
        const overlay = mobileMenu.querySelector('.mobile-menu-overlay');
        if (overlay) {
            overlay.addEventListener('click', function() {
                toggleMenu(false);
            });
        }
        document.querySelectorAll('.mobile-nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                toggleMenu(false);
            });
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                toggleMenu(false);
            }
        });
        window.addEventListener('resize', function() {
            if (window.innerWidth > 1024 && mobileMenu.classList.contains('active')) {
                toggleMenu(false);
            }
        });
    }

    /* ============================================================
       FADE-UP REVEAL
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
       FAQ ACCORDION, SEARCH & FILTERS
       ============================================================ */
    const faqItems = document.querySelectorAll('.faq-item');
    const faqSearch = document.getElementById('faqSearch');
    const faqSearchClear = document.getElementById('faqSearchClear');
    const faqResultCount = document.getElementById('faqResultCount');
    const faqEmpty = document.getElementById('faqEmpty');
    const faqGrid = document.getElementById('faqGrid');
    const faqExpandAll = document.getElementById('faqExpandAll');
    const faqCategories = document.querySelectorAll('.faq-category');
    const sidebarCategoryLinks = document.querySelectorAll('[data-sidebar-category]');
    let activeCategory = 'all';
    let allExpanded = false;

    function setAnswerHeight(item) {
        const answer = item.querySelector('.faq-answer');
        if (answer) {
            item.style.setProperty('--faq-answer-height', answer.scrollHeight + 'px');
        }
    }

    function closeItem(item) {
        item.classList.remove('active');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    }

    function openItem(item) {
        setAnswerHeight(item);
        item.classList.add('active');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
    }

    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            if (isActive) {
                closeItem(item);
            } else {
                faqItems.forEach(function(otherItem) {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        closeItem(otherItem);
                    }
                });
                openItem(item);
            }
        });
    });

    window.addEventListener('resize', function() {
        document.querySelectorAll('.faq-item.active').forEach(setAnswerHeight);
    });

    function updateResultCount(visibleCount) {
        if (faqResultCount) {
            faqResultCount.textContent = visibleCount === 1
                ? 'Showing 1 question'
                : 'Showing ' + visibleCount + ' questions';
        }
    }

    function filterFaqs() {
        const query = faqSearch ? faqSearch.value.trim().toLowerCase() : '';
        let visibleCount = 0;

        faqItems.forEach(function(item) {
            const text = item.textContent.toLowerCase();
            const category = item.getAttribute('data-category');
            const matchesCategory = activeCategory === 'all' || category === activeCategory;
            const matchesSearch = !query || text.includes(query);
            const isVisible = matchesCategory && matchesSearch;

            item.classList.toggle('hidden', !isVisible);
            if (!isVisible && item.classList.contains('active')) {
                closeItem(item);
            }
            if (isVisible) {
                visibleCount += 1;
            }
        });

        updateResultCount(visibleCount);
        if (faqEmpty && faqGrid) {
            faqEmpty.hidden = visibleCount > 0;
            faqGrid.hidden = visibleCount === 0;
        }
        if (faqSearchClear) {
            faqSearchClear.hidden = !query;
        }
    }

    if (faqSearch) {
        faqSearch.addEventListener('input', filterFaqs);
    }

    if (faqSearchClear) {
        faqSearchClear.addEventListener('click', function() {
            faqSearch.value = '';
            filterFaqs();
            faqSearch.focus();
        });
    }

    faqCategories.forEach(function(button) {
        button.addEventListener('click', function() {
            activeCategory = button.getAttribute('data-category');
            faqCategories.forEach(function(cat) {
                const isActive = cat === button;
                cat.classList.toggle('active', isActive);
                cat.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
            filterFaqs();
        });
    });

    sidebarCategoryLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = link.getAttribute('data-sidebar-category');
            const targetButton = document.querySelector('.faq-category[data-category="' + category + '"]');
            if (targetButton) {
                targetButton.click();
                document.getElementById('faqSection').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if (faqExpandAll) {
        faqExpandAll.addEventListener('click', function() {
            allExpanded = !allExpanded;
            faqExpandAll.textContent = allExpanded ? 'Collapse all' : 'Expand all';

            faqItems.forEach(function(item) {
                if (item.classList.contains('hidden')) {
                    return;
                }
                if (allExpanded) {
                    openItem(item);
                } else {
                    closeItem(item);
                }
            });
        });
    }

    filterFaqs();

    /* ============================================================
       SMOOTH SCROLLING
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
       BUTTON RIPPLE EFFECT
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

    console.log('📋 FAQ page loaded successfully.');
});