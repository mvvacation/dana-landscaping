/* ========================================
   Dana's Landscaping & Tree Service
   Premium Website — JavaScript Engine
   GSAP + Lenis + Custom Interactions
   ======================================== */

(function () {
    'use strict';

    let lenis;

    // ========================================
    // Utility: Custom Text Split
    // ========================================
    function splitText(element, type) {
        if (!element) return;
        var text = element.textContent;
        element.setAttribute('aria-label', text);
        element.innerHTML = '';

        if (type === 'words') {
            text.split(' ').forEach(function (word, i, arr) {
                var outer = document.createElement('span');
                outer.className = 'word';
                var inner = document.createElement('span');
                inner.className = 'word-inner';
                inner.textContent = word;
                outer.appendChild(inner);
                element.appendChild(outer);
                if (i < arr.length - 1) {
                    element.appendChild(document.createTextNode(' '));
                }
            });
        }
    }

    // ========================================
    // Page Loader
    // ========================================
    function initLoader() {
        var loader = document.getElementById('pageLoader');
        if (!loader) {
            document.body.classList.remove('loading');
            initHeroAnimations();
            return;
        }

        // Dismiss loader after a short delay (don't wait for all images)
        function dismissLoader() {
            if (loader.dataset.dismissed) return;
            loader.dataset.dismissed = '1';
            gsap.to(loader, {
                opacity: 0,
                duration: 0.5,
                delay: 0.2,
                ease: 'power2.inOut',
                onComplete: function () {
                    loader.style.display = 'none';
                    document.body.classList.remove('loading');
                    initHeroAnimations();
                }
            });
        }

        // Dismiss after 1.5s max, or on window load, whichever first
        setTimeout(dismissLoader, 1500);
        window.addEventListener('load', dismissLoader);
    }

    // ========================================
    // Lenis Smooth Scroll
    // ========================================
    function initLenis() {
        if (typeof Lenis === 'undefined') return;

        lenis = new Lenis({
            duration: 1.2,
            easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            smoothTouch: false,
            touchMultiplier: 2
        });

        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
        gsap.ticker.lagSmoothing(0);
    }

    // ========================================
    // Custom Cursor
    // ========================================
    function initCursor() {
        if (window.innerWidth < 1024) return;

        var cursor = document.getElementById('cursor');
        if (!cursor) return;

        var mouseX = 0, mouseY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        gsap.ticker.add(function () {
            gsap.set(cursor, {
                x: mouseX,
                y: mouseY
            });
        });

        // Hover states
        var interactives = document.querySelectorAll('a, button, .town-tag, .gallery-item, .ba-handle, [data-cursor]');
        interactives.forEach(function (el) {
            el.addEventListener('mouseenter', function () {
                cursor.classList.add('cursor--hover');
                var text = el.getAttribute('data-cursor-text');
                if (text) {
                    cursor.querySelector('.cursor-text').textContent = text;
                    cursor.classList.add('cursor--text');
                }
            });
            el.addEventListener('mouseleave', function () {
                cursor.classList.remove('cursor--hover', 'cursor--text');
            });
        });

        document.addEventListener('mousedown', function () { cursor.classList.add('cursor--active'); });
        document.addEventListener('mouseup', function () { cursor.classList.remove('cursor--active'); });
    }

    // ========================================
    // Magnetic Buttons
    // ========================================
    function initMagneticButtons() {
        if (window.innerWidth < 1024) return;

        document.querySelectorAll('.btn-magnetic').forEach(function (btn) {
            btn.addEventListener('mousemove', function (e) {
                var rect = btn.getBoundingClientRect();
                var x = e.clientX - rect.left - rect.width / 2;
                var y = e.clientY - rect.top - rect.height / 2;
                gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' });
            });

            btn.addEventListener('mouseleave', function () {
                gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
            });
        });
    }

    // ========================================
    // Hero Animations
    // ========================================
    function initHeroAnimations() {
        if (typeof gsap === 'undefined') return;

        var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        var heroLines = document.querySelectorAll('.hero-line');

        tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.8 }, 0.1)
          .from(heroLines, { y: 80, opacity: 0, duration: 1, stagger: 0.15 }, 0.3)
          .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.8 }, 0.8)
          .from('.hero-actions .btn', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, 1.0)
          .from('.hero-stat, .hero-stat-divider', { y: 20, opacity: 0, duration: 0.5, stagger: 0.08 }, 1.2)
          .from('.hero-scroll-indicator', { opacity: 0, y: 10, duration: 0.6 }, 1.5);

        // Parallax layers
        gsap.to('.hero-parallax-1', {
            y: -120,
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
        });
        gsap.to('.hero-parallax-2', {
            y: -200,
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
        });

        // Content fade on scroll
        gsap.to('.hero-content', {
            y: -60,
            opacity: 0,
            scrollTrigger: { trigger: '.hero', start: '55% top', end: 'bottom top', scrub: 1 }
        });
    }

    // ========================================
    // Navigation
    // ========================================
    function initNavigation() {
        var navbar = document.getElementById('navbar');
        var navToggle = document.getElementById('navToggle');
        var navLinks = document.getElementById('navLinks');

        // Scroll background
        ScrollTrigger.create({
            start: 80,
            onUpdate: function (self) {
                navbar.classList.toggle('scrolled', self.scroll() > 80);
            }
        });

        // Scroll progress bar
        var progressBar = document.querySelector('.nav-progress');
        if (progressBar) {
            gsap.set(progressBar, { scaleX: 0 });
            gsap.to(progressBar, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: document.body,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.3
                }
            });
        }

        // Mobile menu
        if (navToggle && navLinks) {
            navToggle.addEventListener('click', function () {
                var isOpen = navLinks.classList.toggle('open');
                navToggle.classList.toggle('active');
                navToggle.setAttribute('aria-expanded', isOpen);
                if (lenis) { isOpen ? lenis.stop() : lenis.start(); }
            });

            navLinks.querySelectorAll('a').forEach(function (link) {
                link.addEventListener('click', function () {
                    navLinks.classList.remove('open');
                    navToggle.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                    if (lenis) lenis.start();
                });
            });
        }

        // Active section highlighting
        document.querySelectorAll('section[id]').forEach(function (section) {
            ScrollTrigger.create({
                trigger: section,
                start: 'top center',
                end: 'bottom center',
                onEnter: function () { setActiveNav(section.id); },
                onEnterBack: function () { setActiveNav(section.id); }
            });
        });

        function setActiveNav(id) {
            document.querySelectorAll('.nav-links a').forEach(function (link) {
                link.classList.remove('nav-active');
            });
            var active = document.querySelector('.nav-links a[href="#' + id + '"]');
            if (active) active.classList.add('nav-active');
        }

        // Smooth anchor scroll
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                var href = anchor.getAttribute('href');
                if (href === '#') return;
                var target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    var offset = -(navbar.offsetHeight + 20);
                    if (lenis) {
                        lenis.scrollTo(target, { offset: offset, duration: 1.2 });
                    } else {
                        var top = target.getBoundingClientRect().top + window.pageYOffset + offset;
                        window.scrollTo({ top: top, behavior: 'smooth' });
                    }
                }
            });
        });
    }

    // ========================================
    // Scroll Animations
    // ========================================
    function initScrollAnimations() {
        // Section tags
        gsap.utils.toArray('.section-tag').forEach(function (tag) {
            gsap.from(tag, {
                x: -30, opacity: 0, duration: 0.8, ease: 'power2.out',
                scrollTrigger: { trigger: tag, start: 'top 88%' }
            });
        });

        // Section display headings - word reveal
        gsap.utils.toArray('.section-display').forEach(function (heading) {
            splitText(heading, 'words');
            gsap.from(heading.querySelectorAll('.word-inner'), {
                y: '100%', duration: 0.7, ease: 'power3.out', stagger: 0.04,
                scrollTrigger: { trigger: heading, start: 'top 82%' }
            });
        });

        // About section
        gsap.from('.about-image-main', {
            y: 60, opacity: 0, duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: '.about', start: 'top 72%' }
        });
        gsap.from('.about-image-secondary', {
            y: 40, opacity: 0, duration: 0.8, delay: 0.2, ease: 'power2.out',
            scrollTrigger: { trigger: '.about', start: 'top 72%' }
        });
        gsap.from('.about-experience-badge', {
            scale: 0.7, opacity: 0, duration: 0.6, delay: 0.4, ease: 'back.out(2)',
            scrollTrigger: { trigger: '.about', start: 'top 72%' }
        });
        gsap.from('.about-content > *', {
            y: 30, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: '.about-content', start: 'top 78%' }
        });

        // About image parallax
        gsap.to('.about-image-main', {
            y: -30, ease: 'none',
            scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1.5 }
        });

        // Service items
        gsap.utils.toArray('.service-item--large, .service-item--card').forEach(function (item, i) {
            gsap.from(item, {
                y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
                scrollTrigger: { trigger: item, start: 'top 82%' }
            });
        });

        // Process steps
        gsap.utils.toArray('.process-step').forEach(function (step) {
            var tl = gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 82%' } });
            tl.from(step.querySelector('.process-step__number'), {
                scale: 0.5, opacity: 0, duration: 0.5, ease: 'back.out(2)'
            })
            .from(step.querySelector('.process-step__content'), {
                x: 30, opacity: 0, duration: 0.6, ease: 'power2.out'
            }, 0.15);

            var connector = step.querySelector('.process-step__connector');
            if (connector) {
                gsap.from(connector, {
                    scaleY: 0, transformOrigin: 'top', duration: 0.8, ease: 'power2.out',
                    scrollTrigger: { trigger: step, start: 'top 78%' }
                });
            }
        });

        // Community initiatives
        gsap.from('.initiative', {
            x: -30, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out',
            scrollTrigger: { trigger: '.community-initiatives', start: 'top 78%' }
        });

        gsap.from('.community-quote-wrapper', {
            y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
            scrollTrigger: { trigger: '.community-quote-wrapper', start: 'top 80%' }
        });

        // Testimonials
        gsap.from('.testimonial-card', {
            y: 40, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out',
            scrollTrigger: { trigger: '.testimonials', start: 'top 75%' }
        });

        // Gallery - clip path reveals
        gsap.utils.toArray('.gallery-item').forEach(function (item, i) {
            gsap.fromTo(item,
                { clipPath: 'inset(100% 0 0 0)' },
                {
                    clipPath: 'inset(0% 0 0 0)',
                    duration: 0.9,
                    ease: 'power3.inOut',
                    delay: (i % 4) * 0.08,
                    scrollTrigger: { trigger: item, start: 'top 88%' }
                }
            );
        });

        // Before/After
        gsap.from('.ba-item', {
            y: 40, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out',
            scrollTrigger: { trigger: '.before-after', start: 'top 75%' }
        });

        // Seasons
        gsap.from('.season-card', {
            scale: 0.9, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: '.seasons', start: 'top 75%' }
        });

        // Credentials
        gsap.from('.credential-item', {
            y: 30, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: '.credentials', start: 'top 75%' }
        });

        // FAQ
        gsap.from('.faq-item', {
            x: 30, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out',
            scrollTrigger: { trigger: '.faq', start: 'top 75%' }
        });

        // Contact
        gsap.from('.contact-form-wrapper', {
            y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
            scrollTrigger: { trigger: '.contact', start: 'top 72%' }
        });

        gsap.from('.contact-info > *', {
            y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power2.out',
            scrollTrigger: { trigger: '.contact-info', start: 'top 78%' }
        });

        // Service Area
        gsap.from('.area-content', {
            x: -40, opacity: 0, duration: 0.8, ease: 'power2.out',
            scrollTrigger: { trigger: '.service-area', start: 'top 75%' }
        });

        gsap.from('.area-map', {
            x: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
            scrollTrigger: { trigger: '.service-area', start: 'top 75%' }
        });
    }

    // ========================================
    // FAQ Accordion
    // ========================================
    function initFAQ() {
        var faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(function (item) {
            var question = item.querySelector('.faq-question');
            var answer = item.querySelector('.faq-answer');

            question.addEventListener('click', function () {
                var isOpen = item.classList.contains('faq-item--open');

                // Close all
                faqItems.forEach(function (other) {
                    other.classList.remove('faq-item--open');
                    other.querySelector('.faq-answer').style.maxHeight = '0';
                });

                // Toggle clicked
                if (!isOpen) {
                    item.classList.add('faq-item--open');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        });
    }

    // ========================================
    // Before/After Slider
    // ========================================
    function initBeforeAfter() {
        document.querySelectorAll('.ba-slider').forEach(function (slider) {
            var handle = slider.querySelector('.ba-handle');
            var after = slider.querySelector('.ba-after');
            var isDragging = false;

            function updatePosition(x) {
                var rect = slider.getBoundingClientRect();
                var percent = ((x - rect.left) / rect.width) * 100;
                percent = Math.max(5, Math.min(95, percent));
                handle.style.left = percent + '%';
                after.style.clipPath = 'inset(0 0 0 ' + percent + '%)';
            }

            handle.addEventListener('mousedown', function (e) { e.preventDefault(); isDragging = true; });
            handle.addEventListener('touchstart', function () { isDragging = true; }, { passive: true });

            window.addEventListener('mousemove', function (e) {
                if (isDragging) { e.preventDefault(); updatePosition(e.clientX); }
            });
            window.addEventListener('touchmove', function (e) {
                if (isDragging) updatePosition(e.touches[0].clientX);
            }, { passive: true });

            window.addEventListener('mouseup', function () { isDragging = false; });
            window.addEventListener('touchend', function () { isDragging = false; });

            // Initialize at 50%
            var rect = slider.getBoundingClientRect();
            if (rect.width > 0) {
                updatePosition(rect.left + rect.width / 2);
            }
        });
    }

    // ========================================
    // Contact Form
    // ========================================
    function initContactForm() {
        var form = document.getElementById('contactForm');
        if (!form) return;

        // File upload zone
        var uploadZone = document.getElementById('uploadZone');
        var fileInput = document.getElementById('photos');

        if (uploadZone && fileInput) {
            uploadZone.addEventListener('click', function () { fileInput.click(); });

            uploadZone.addEventListener('dragover', function (e) {
                e.preventDefault();
                uploadZone.classList.add('dragover');
            });

            uploadZone.addEventListener('dragleave', function () {
                uploadZone.classList.remove('dragover');
            });

            uploadZone.addEventListener('drop', function (e) {
                e.preventDefault();
                uploadZone.classList.remove('dragover');
                fileInput.files = e.dataTransfer.files;
                updateFileLabel();
            });

            fileInput.addEventListener('change', updateFileLabel);

            function updateFileLabel() {
                var label = uploadZone.querySelector('.upload-label');
                if (!label) return;
                if (fileInput.files.length > 0) {
                    var names = Array.from(fileInput.files).map(function (f) { return f.name; }).join(', ');
                    label.textContent = names;
                } else {
                    label.textContent = 'Drag photos here or click to browse';
                }
            }
        }

        // Form submission
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('name');
            var phone = document.getElementById('phone');
            var email = document.getElementById('email');

            if (!name.value.trim() || !phone.value.trim()) {
                showFormMessage('Please fill in your name and phone number.', 'error');
                return;
            }

            var phoneClean = phone.value.replace(/[\s\-\(\)\.]/g, '');
            if (phoneClean.length < 10 || !/^\+?\d+$/.test(phoneClean)) {
                showFormMessage('Please enter a valid phone number.', 'error');
                return;
            }

            if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Animated submit
            var btn = form.querySelector('button[type="submit"]');
            var originalText = btn.textContent;
            btn.textContent = 'Sent!';
            btn.disabled = true;
            btn.style.background = 'var(--green-500)';

            showFormMessage(
                'Thank you, ' + name.value.split(' ')[0] + '! We\'ll get back to you within 24 hours. You can also call us directly at (774) 521-7212.',
                'success'
            );

            form.reset();
            if (uploadZone) {
                var label = uploadZone.querySelector('.upload-label');
                if (label) label.textContent = 'Drag photos here or click to browse';
            }

            setTimeout(function () {
                btn.textContent = originalText;
                btn.disabled = false;
                btn.style.background = '';
            }, 3000);
        });

        function showFormMessage(text, type) {
            var existing = form.querySelector('.form-message');
            if (existing) existing.remove();

            var msg = document.createElement('div');
            msg.className = 'form-message';
            msg.textContent = text;
            msg.style.cssText =
                'padding: 16px 20px; border-radius: 4px; margin-top: 14px; font-family: var(--font-heading); font-size: 0.85rem; text-align: center; ' +
                (type === 'success'
                    ? 'background: var(--green-50); color: var(--green-800); border: 1px solid var(--green-300);'
                    : 'background: #fde8e8; color: #9b1c1c; border: 1px solid #f5c6c6;');

            form.appendChild(msg);

            setTimeout(function () {
                if (msg.parentNode) {
                    msg.style.opacity = '0';
                    msg.style.transition = 'opacity 0.3s ease';
                    setTimeout(function () { msg.remove(); }, 300);
                }
            }, 8000);
        }
    }

    // ========================================
    // Newsletter Form
    // ========================================
    function initNewsletter() {
        var form = document.getElementById('newsletterForm');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = form.querySelector('button');
            var input = form.querySelector('input');
            btn.textContent = 'Subscribed!';
            btn.style.background = 'var(--green-500)';
            btn.style.color = 'var(--white)';
            input.value = '';

            setTimeout(function () {
                btn.textContent = 'Subscribe';
                btn.style.background = '';
                btn.style.color = '';
            }, 3000);
        });
    }

    // ========================================
    // Back to Top
    // ========================================
    function initBackToTop() {
        var btn = document.getElementById('backToTop');
        if (!btn) return;

        ScrollTrigger.create({
            start: 500,
            onUpdate: function (self) {
                btn.classList.toggle('visible', self.scroll() > 500);
            }
        });

        btn.addEventListener('click', function () {
            if (lenis) {
                lenis.scrollTo(0, { duration: 1.5 });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // ========================================
    // Footer Year
    // ========================================
    function initFooterYear() {
        var el = document.querySelector('.footer-bottom p');
        if (el) {
            var year = new Date().getFullYear();
            el.innerHTML = el.innerHTML.replace(/2026/, year);
        }
    }

    // ========================================
    // Master Init
    // ========================================
    document.addEventListener('DOMContentLoaded', function () {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }

        initLenis();
        initLoader();
        initCursor();
        initMagneticButtons();
        initNavigation();
        initScrollAnimations();
        initFAQ();
        initBeforeAfter();
        initContactForm();
        initNewsletter();
        initBackToTop();
        initFooterYear();
    });

})();
