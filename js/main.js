/* ========================================
   Dana's Landscaping & Tree Service
   Premium Website — JavaScript Engine
   GSAP + Lenis + Custom Interactions
   ======================================== */

(function () {
    'use strict';

    var lenis;
    var isMobile = window.innerWidth < 1024;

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

        function dismissLoader() {
            if (loader.dataset.dismissed) return;
            loader.dataset.dismissed = '1';
            gsap.to(loader, {
                opacity: 0,
                duration: 0.6,
                delay: 0.15,
                ease: 'power2.inOut',
                onComplete: function () {
                    loader.style.display = 'none';
                    document.body.classList.remove('loading');
                    initHeroAnimations();
                }
            });
        }

        setTimeout(dismissLoader, 1500);
        window.addEventListener('load', dismissLoader);
    }

    // ========================================
    // Lenis Smooth Scroll
    // ========================================
    function initLenis() {
        if (typeof Lenis === 'undefined') return;

        lenis = new Lenis({
            duration: 1.4,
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
    // Custom Cursor (smooth lerp follow)
    // ========================================
    function initCursor() {
        if (isMobile) return;

        var cursor = document.getElementById('cursor');
        if (!cursor) return;

        var mouseX = -100, mouseY = -100;
        var cursorX = -100, cursorY = -100;
        var speed = 0.12;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth lerp follow - much smoother than instant snap
        gsap.ticker.add(function () {
            var dx = mouseX - cursorX;
            var dy = mouseY - cursorY;
            cursorX += dx * speed;
            cursorY += dy * speed;
            cursor.style.transform = 'translate3d(' + cursorX + 'px,' + cursorY + 'px, 0)';
        });

        // Hover states
        var interactives = document.querySelectorAll('a, button, .town-tag, .gallery-item, .ba-handle, .season-card, .credential-item, [data-cursor]');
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
        if (isMobile) return;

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

        tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 1 }, 0.1)
          .from(heroLines, { y: 100, opacity: 0, duration: 1.2, stagger: 0.18 }, 0.3)
          .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.9 }, 0.9)
          .from('.hero-actions .btn', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, 1.1)
          .from('.hero-stat, .hero-stat-divider', { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, 1.4)
          .from('.hero-scroll-indicator', { opacity: 0, y: 10, duration: 0.8 }, 1.7);

        // Parallax layers
        gsap.to('.hero-parallax-1', {
            y: -150,
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
        });
        gsap.to('.hero-parallax-2', {
            y: -250,
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
        });

        // Content fade on scroll with parallax
        gsap.to('.hero-content', {
            y: -80,
            opacity: 0,
            scrollTrigger: { trigger: '.hero', start: '40% top', end: '90% top', scrub: 1 }
        });

        // Hero background slow zoom
        gsap.to('.hero', {
            backgroundSize: '110%',
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 2 }
        });

        // Counter animation for hero stats
        document.querySelectorAll('.hero-stat-number').forEach(function (el) {
            var text = el.textContent;
            var num = parseInt(text);
            if (!isNaN(num) && num > 0 && num <= 200) {
                el.textContent = '0';
                gsap.to({ val: 0 }, {
                    val: num,
                    duration: 2,
                    delay: 1.5,
                    ease: 'power2.out',
                    onUpdate: function () {
                        el.textContent = Math.round(this.targets()[0].val) + (text.includes('+') ? '+' : '') + (text.includes('%') ? '%' : '');
                    }
                });
            }
        });
    }

    // ========================================
    // Navigation (hide/show on scroll direction)
    // ========================================
    function initNavigation() {
        var navbar = document.getElementById('navbar');
        var navToggle = document.getElementById('navToggle');
        var navLinks = document.getElementById('navLinks');
        var lastScrollY = 0;
        var ticking = false;

        // Scroll-based navbar background + hide/show
        function updateNav() {
            var scrollY = window.scrollY || document.documentElement.scrollTop;

            // Background
            navbar.classList.toggle('scrolled', scrollY > 80);

            // Hide on scroll down, show on scroll up (only after hero)
            if (scrollY > window.innerHeight) {
                if (scrollY > lastScrollY + 5) {
                    navbar.classList.add('nav-hidden');
                } else if (scrollY < lastScrollY - 5) {
                    navbar.classList.remove('nav-hidden');
                }
            } else {
                navbar.classList.remove('nav-hidden');
            }

            lastScrollY = scrollY;
            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                requestAnimationFrame(updateNav);
                ticking = true;
            }
        }, { passive: true });

        // Scroll progress bar
        var progressBar = document.querySelector('.nav-progress');
        if (progressBar) {
            gsap.set(progressBar, { scaleX: 0 });
            gsap.to(progressBar, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: document.documentElement,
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
    // Scroll Animations (premium timing)
    // ========================================
    function initScrollAnimations() {
        var defaults = { toggleActions: 'play none none none' };

        // Section tags
        gsap.utils.toArray('.section-tag').forEach(function (tag) {
            gsap.from(tag, {
                x: -30, opacity: 0, duration: 0.9, ease: 'power2.out',
                scrollTrigger: Object.assign({ trigger: tag, start: 'top 88%' }, defaults)
            });
        });

        // Section display headings - word reveal
        gsap.utils.toArray('.section-display').forEach(function (heading) {
            splitText(heading, 'words');
            gsap.from(heading.querySelectorAll('.word-inner'), {
                y: '110%', duration: 0.8, ease: 'power3.out', stagger: 0.035,
                scrollTrigger: Object.assign({ trigger: heading, start: 'top 82%' }, defaults)
            });
        });

        // About section
        var aboutTl = gsap.timeline({
            scrollTrigger: Object.assign({ trigger: '.about', start: 'top 70%' }, defaults)
        });
        aboutTl.from('.about-image-main', { y: 80, opacity: 0, duration: 1.2, ease: 'power2.out' }, 0)
            .from('.about-image-secondary', { y: 50, opacity: 0, duration: 1, ease: 'power2.out' }, 0.25)
            .from('.about-experience-badge', { scale: 0.6, opacity: 0, duration: 0.7, ease: 'back.out(2.5)' }, 0.5)
            .from('.about-content > *', { y: 35, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power2.out' }, 0.3);

        // About parallax on images
        gsap.to('.about-image-main', {
            y: -40, ease: 'none',
            scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 2 }
        });
        gsap.to('.about-image-secondary', {
            y: -20, ease: 'none',
            scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 2.5 }
        });

        // Service items with stagger
        gsap.utils.toArray('.service-item--large').forEach(function (item) {
            var mediaSide = item.querySelector('.service-item__media');
            var contentSide = item.querySelector('.service-item__content');
            var tl = gsap.timeline({
                scrollTrigger: Object.assign({ trigger: item, start: 'top 80%' }, defaults)
            });
            tl.from(mediaSide, { x: item.classList.contains('service-item--reverse') ? 60 : -60, opacity: 0, duration: 1, ease: 'power2.out' }, 0)
              .from(contentSide, { x: item.classList.contains('service-item--reverse') ? -40 : 40, opacity: 0, duration: 1, ease: 'power2.out' }, 0.15);
        });

        gsap.utils.toArray('.service-item--card').forEach(function (item, i) {
            gsap.from(item, {
                y: 50, opacity: 0, duration: 0.9, ease: 'power2.out',
                delay: (i % 2) * 0.15,
                scrollTrigger: Object.assign({ trigger: item, start: 'top 82%' }, defaults)
            });
        });

        // Process steps - cascading timeline
        var processTl = gsap.timeline({
            scrollTrigger: Object.assign({ trigger: '.process-timeline', start: 'top 78%' }, defaults)
        });
        document.querySelectorAll('.process-step').forEach(function (step, i) {
            processTl.from(step.querySelector('.process-step__number'), {
                scale: 0.4, opacity: 0, duration: 0.6, ease: 'back.out(2.5)'
            }, i * 0.25)
            .from(step.querySelector('.process-step__content'), {
                x: 40, opacity: 0, duration: 0.7, ease: 'power2.out'
            }, i * 0.25 + 0.1);

            var connector = step.querySelector('.process-step__connector');
            if (connector) {
                processTl.from(connector, {
                    scaleY: 0, transformOrigin: 'top', duration: 0.6, ease: 'power2.out'
                }, i * 0.25 + 0.2);
            }
        });

        // Community
        gsap.from('.initiative', {
            x: -40, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.community-initiatives', start: 'top 78%' }, defaults)
        });
        gsap.from('.community-quote-wrapper', {
            y: 50, opacity: 0, duration: 1, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.community-quote-wrapper', start: 'top 80%' }, defaults)
        });

        // Testimonials
        gsap.from('.testimonial-card', {
            y: 50, opacity: 0, duration: 0.8, stagger: 0.18, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.testimonials', start: 'top 75%' }, defaults)
        });

        // Gallery - clip path reveals with stagger
        gsap.utils.toArray('.gallery-item').forEach(function (item, i) {
            gsap.fromTo(item,
                { clipPath: 'inset(100% 0 0 0)', opacity: 0.3 },
                {
                    clipPath: 'inset(0% 0 0 0)',
                    opacity: 1,
                    duration: 1.1,
                    ease: 'power3.inOut',
                    delay: (i % 4) * 0.1,
                    scrollTrigger: Object.assign({ trigger: item, start: 'top 88%' }, defaults)
                }
            );
        });

        // Before/After
        gsap.from('.ba-item', {
            y: 50, opacity: 0, duration: 0.9, stagger: 0.2, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.before-after', start: 'top 75%' }, defaults)
        });

        // Seasons - staggered scale from center
        gsap.from('.season-card', {
            scale: 0.85, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.seasons', start: 'top 75%' }, defaults)
        });

        // Credentials
        gsap.from('.credential-item', {
            y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.credentials', start: 'top 75%' }, defaults)
        });

        // FAQ
        gsap.from('.faq-item', {
            x: 40, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.faq', start: 'top 75%' }, defaults)
        });

        // Contact
        var contactTl = gsap.timeline({
            scrollTrigger: Object.assign({ trigger: '.contact', start: 'top 70%' }, defaults)
        });
        contactTl.from('.contact-info > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power2.out' }, 0)
            .from('.contact-form-wrapper', { y: 50, opacity: 0, duration: 1, ease: 'power2.out' }, 0.15);

        // Service Area
        gsap.from('.area-content', {
            x: -50, opacity: 0, duration: 1, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.service-area', start: 'top 75%' }, defaults)
        });
        gsap.from('.area-map', {
            x: 50, opacity: 0, duration: 1, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.service-area', start: 'top 75%' }, defaults)
        });

        // Section parallax on images inside service items
        gsap.utils.toArray('.service-item__media .image-placeholder').forEach(function (img) {
            gsap.to(img, {
                y: -20, ease: 'none',
                scrollTrigger: {
                    trigger: img.closest('.service-item'),
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 2
                }
            });
        });

        // Town tags stagger
        gsap.from('.town-tag', {
            scale: 0.8, opacity: 0, duration: 0.4, stagger: 0.06, ease: 'back.out(2)',
            scrollTrigger: Object.assign({ trigger: '.area-towns', start: 'top 85%' }, defaults)
        });

        // Footer newsletter
        gsap.from('.footer-newsletter', {
            y: 30, opacity: 0, duration: 0.8, ease: 'power2.out',
            scrollTrigger: Object.assign({ trigger: '.footer-newsletter', start: 'top 90%' }, defaults)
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

                // Close all with animation
                faqItems.forEach(function (other) {
                    if (other !== item || isOpen) {
                        other.classList.remove('faq-item--open');
                        gsap.to(other.querySelector('.faq-answer'), {
                            maxHeight: 0, duration: 0.35, ease: 'power2.inOut'
                        });
                    }
                });

                // Open clicked with GSAP
                if (!isOpen) {
                    item.classList.add('faq-item--open');
                    var h = answer.scrollHeight;
                    gsap.fromTo(answer, { maxHeight: 0 }, {
                        maxHeight: h, duration: 0.45, ease: 'power2.out'
                    });
                }
            });
        });
    }

    // ========================================
    // Before/After Slider (smooth GSAP drag)
    // ========================================
    function initBeforeAfter() {
        document.querySelectorAll('.ba-slider').forEach(function (slider) {
            var handle = slider.querySelector('.ba-handle');
            var afterEl = slider.querySelector('.ba-after');
            var isDragging = false;
            var currentPercent = 50;

            function updatePosition(x) {
                var rect = slider.getBoundingClientRect();
                var percent = ((x - rect.left) / rect.width) * 100;
                percent = Math.max(3, Math.min(97, percent));
                currentPercent = percent;
                // Smooth GSAP update instead of direct style
                gsap.to(handle, { left: percent + '%', duration: 0.15, ease: 'power2.out', overwrite: true });
                gsap.to(afterEl, { clipPath: 'inset(0 0 0 ' + percent + '%)', duration: 0.15, ease: 'power2.out', overwrite: true });
            }

            handle.addEventListener('mousedown', function (e) { e.preventDefault(); isDragging = true; slider.classList.add('ba-active'); });
            handle.addEventListener('touchstart', function () { isDragging = true; slider.classList.add('ba-active'); }, { passive: true });

            window.addEventListener('mousemove', function (e) {
                if (isDragging) { e.preventDefault(); updatePosition(e.clientX); }
            });
            window.addEventListener('touchmove', function (e) {
                if (isDragging) updatePosition(e.touches[0].clientX);
            }, { passive: true });

            window.addEventListener('mouseup', function () { isDragging = false; slider.classList.remove('ba-active'); });
            window.addEventListener('touchend', function () { isDragging = false; slider.classList.remove('ba-active'); });

            // Also allow clicking anywhere on slider
            slider.addEventListener('click', function (e) {
                if (!isDragging) updatePosition(e.clientX);
            });

            // Initialize at 50%
            handle.style.left = '50%';
            afterEl.style.clipPath = 'inset(0 0 0 50%)';
        });
    }

    // ========================================
    // Testimonials Auto-Scroll
    // ========================================
    function initTestimonials() {
        var cards = document.querySelectorAll('.testimonial-card');
        if (cards.length < 2 || isMobile) return;

        var current = 0;
        var autoTimer;

        function highlightCard(index) {
            cards.forEach(function (card, i) {
                if (i === index) {
                    gsap.to(card, { scale: 1.03, boxShadow: '0 10px 40px rgba(0,0,0,0.1)', duration: 0.5, ease: 'power2.out' });
                } else {
                    gsap.to(card, { scale: 1, boxShadow: '0 0 0 rgba(0,0,0,0)', duration: 0.5, ease: 'power2.out' });
                }
            });
        }

        function next() {
            current = (current + 1) % cards.length;
            highlightCard(current);
        }

        highlightCard(0);
        autoTimer = setInterval(next, 4000);

        cards.forEach(function (card, i) {
            card.addEventListener('mouseenter', function () {
                clearInterval(autoTimer);
                current = i;
                highlightCard(i);
            });
            card.addEventListener('mouseleave', function () {
                autoTimer = setInterval(next, 4000);
            });
        });
    }

    // ========================================
    // Contact Form
    // ========================================
    function initContactForm() {
        var form = document.getElementById('contactForm');
        if (!form) return;

        var uploadZone = document.getElementById('uploadZone');
        var fileInput = document.getElementById('photos');

        if (uploadZone && fileInput) {
            uploadZone.addEventListener('click', function () { fileInput.click(); });
            uploadZone.addEventListener('dragover', function (e) { e.preventDefault(); uploadZone.classList.add('dragover'); });
            uploadZone.addEventListener('dragleave', function () { uploadZone.classList.remove('dragover'); });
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
                label.textContent = fileInput.files.length > 0
                    ? Array.from(fileInput.files).map(function (f) { return f.name; }).join(', ')
                    : 'Drag photos here or click to browse';
            }
        }

        // Smooth form focus effects
        form.querySelectorAll('input, select, textarea').forEach(function (field) {
            field.addEventListener('focus', function () {
                gsap.to(this.closest('.form-group'), { y: -2, duration: 0.3, ease: 'power2.out' });
            });
            field.addEventListener('blur', function () {
                gsap.to(this.closest('.form-group'), { y: 0, duration: 0.3, ease: 'power2.out' });
            });
        });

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

            var btn = form.querySelector('button[type="submit"]');
            var originalText = btn.textContent;

            // Animated button state
            gsap.to(btn, {
                scale: 0.95, duration: 0.15, ease: 'power2.in',
                onComplete: function () {
                    btn.textContent = 'Sent!';
                    btn.disabled = true;
                    gsap.to(btn, { scale: 1, backgroundColor: '#3f8a62', duration: 0.3, ease: 'back.out(2)' });
                }
            });

            showFormMessage(
                'Thank you, ' + name.value.split(' ')[0] + '! We\'ll get back to you within 24 hours.',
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
                gsap.to(btn, { backgroundColor: '', duration: 0.3 });
            }, 3000);
        });

        function showFormMessage(text, type) {
            var existing = form.querySelector('.form-message');
            if (existing) existing.remove();

            var msg = document.createElement('div');
            msg.className = 'form-message';
            msg.textContent = text;
            msg.style.cssText =
                'padding: 16px 20px; border-radius: 4px; margin-top: 14px; font-family: var(--font-heading); font-size: 0.85rem; text-align: center; opacity: 0; transform: translateY(10px); ' +
                (type === 'success'
                    ? 'background: var(--green-50); color: var(--green-800); border: 1px solid var(--green-300);'
                    : 'background: #fde8e8; color: #9b1c1c; border: 1px solid #f5c6c6;');

            form.appendChild(msg);

            // Animate in
            gsap.to(msg, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });

            setTimeout(function () {
                gsap.to(msg, {
                    opacity: 0, y: -10, duration: 0.3, ease: 'power2.in',
                    onComplete: function () { msg.remove(); }
                });
            }, 6000);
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

            gsap.to(btn, {
                scale: 0.95, duration: 0.1,
                onComplete: function () {
                    btn.textContent = 'Subscribed!';
                    gsap.to(btn, { scale: 1, backgroundColor: '#3f8a62', color: '#fff', duration: 0.3, ease: 'back.out(2)' });
                }
            });
            input.value = '';

            setTimeout(function () {
                btn.textContent = 'Subscribe';
                gsap.to(btn, { backgroundColor: '', color: '', duration: 0.3 });
            }, 3000);
        });
    }

    // ========================================
    // Back to Top (smooth show/hide)
    // ========================================
    function initBackToTop() {
        var btn = document.getElementById('backToTop');
        if (!btn) return;

        ScrollTrigger.create({
            start: 600,
            onUpdate: function (self) {
                var show = self.scroll() > 600;
                if (show && !btn.classList.contains('visible')) {
                    btn.classList.add('visible');
                    gsap.from(btn, { scale: 0.5, duration: 0.4, ease: 'back.out(2)' });
                } else if (!show) {
                    btn.classList.remove('visible');
                }
            }
        });

        btn.addEventListener('click', function () {
            if (lenis) {
                lenis.scrollTo(0, { duration: 1.8 });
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
            el.innerHTML = el.innerHTML.replace(/2026/, new Date().getFullYear());
        }
    }

    // ========================================
    // Lazy Image Loading
    // ========================================
    function initLazyImages() {
        var placeholders = document.querySelectorAll('.image-placeholder[style*="background-image"]');
        if (!('IntersectionObserver' in window)) return;

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('img-loaded');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '200px' });

        placeholders.forEach(function (el) { observer.observe(el); });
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
        initTestimonials();
        initContactForm();
        initNewsletter();
        initBackToTop();
        initFooterYear();
        initLazyImages();
    });

})();
