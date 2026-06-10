/**
 * Agro-Maquinario — scripty.js
 * Interações: menu mobile, scroll da navbar, animações de revelação,
 * formulário de contato, e scroll suave.
 */
document.addEventListener('DOMContentLoaded', function () {

    // ==================== ELEMENTOS ====================
    var navbar = document.getElementById('navbar');
    var menuToggle = document.getElementById('menuToggle');
    var navLinks = document.getElementById('navLinks');
    var contactForm = document.getElementById('contactForm');
    var submitBtn = document.getElementById('submitBtn');
    var formSuccess = document.getElementById('formSuccess');

    // ==================== 1. MENU MOBILE ====================
    menuToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Fecha menu ao clicar em link
    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Fecha menu ao clicar fora
    document.addEventListener('click', function (e) {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });

    // ==================== 2. NAVBAR SCROLL ====================
    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', updateNavbar);
    updateNavbar(); // verifica posição inicial

    // ==================== 3. REVEAL NO SCROLL ====================
    var observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(function (el) {
        revealObserver.observe(el);
    });

    // ==================== 4. SCROLL SUAVE PARA ÂNCORAS ====================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ==================== 5. FORMULÁRIO DE CONTATO ====================
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // UI de envio
            var btnText = submitBtn.querySelector('.btn-text');
            var btnLoading = submitBtn.querySelector('.btn-loading');
            btnText.style.display = 'none';
            btnLoading.style.display = 'flex';
            submitBtn.classList.add('sending');

            // Simula envio (1.2s)
            setTimeout(function () {
                // Reset form
                contactForm.reset();

                // UI de sucesso
                btnLoading.style.display = 'none';
                btnText.style.display = 'inline';
                submitBtn.classList.remove('sending');
                formSuccess.style.display = 'flex';

                // Esconde mensagem de sucesso após 6s
                setTimeout(function () {
                    formSuccess.style.display = 'none';
                }, 6000);
            }, 1200);
        });
    }

    // ==================== 6. CONTADOR ANIMADO (ESTATÍSTICAS) ====================
    var statsAnimated = false;
    var statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    var statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) statsObserver.observe(statsGrid);

    function animateStats() {
        var stats = document.querySelectorAll('.stat-value');
        stats.forEach(function (stat) {
            var text = stat.textContent.trim();
            // Detecta números com "+" ou "%"
            var isPercentage = text.includes('%');
            var suffix = isPercentage ? '%' : (text.includes('+') ? '+' : '');
            var numericPart = parseFloat(text.replace(/[^0-9.]/g, ''));

            if (isNaN(numericPart)) return;

            var start = 0;
            var duration = 1800;
            var startTime = null;

            function step(timestamp) {
                if (!startTime) startTime = timestamp;
                var progress = Math.min((timestamp - startTime) / duration, 1);
                // Easing ease-out
                var eased = 1 - Math.pow(1 - progress, 3);
                var current = Math.round(numericPart * eased);
                stat.textContent = current + suffix;
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    stat.textContent = text; // valor final exato
                }
            }

            requestAnimationFrame(step);
        });
    }

});
