/**
 * Royal Paper & Plastic - 2026 UI Logic
 * Consolidated Production Script
 * * FEATURES:
 * 1. Compact Dropdown Nav (Mobile)
 * 2. Wide-Screen Scrolled Header Logic (New)
 * 3. Tactile Button Effects
 * 4. Dynamic Metric Counters
 * 5. Scroll-Reveal Observer
 * 6. Hero Card Tilt Effect
 */

document.addEventListener("DOMContentLoaded", () => {
    // --- GLOBAL SELECTORS ---
    const offcanvasElement = document.getElementById('mobileSidebar');
    const navButtons = document.querySelectorAll('.btn-custom');
    const glassNav = document.querySelector('.glass-nav');
    const heroCard = document.querySelector('.hero-card');

    // --- 1. COMPACT NAVIGATION & DROPDOWN LOGIC ---
    const handleNavigation = (e) => {
        const link = e.currentTarget;
        const destination = link.getAttribute('href');
        
        if (destination && destination !== '#' && !destination.startsWith('#')) {
            // Close the mobile menu if open
            if (offcanvasElement && typeof bootstrap !== 'undefined') {
                const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement) || 
                                    new bootstrap.Offcanvas(offcanvasElement);
                
                if (offcanvasElement.classList.contains('show')) {
                    bsOffcanvas.hide();
                    setTimeout(() => { window.location.href = destination; }, 350);
                    return;
                }
            }
            window.location.href = destination;
        }
    };

    // Auto-close menu on outside click
    document.addEventListener('click', (event) => {
        if (offcanvasElement && offcanvasElement.classList.contains('show')) {
            const isClickInside = offcanvasElement.contains(event.target);
            const isToggler = event.target.closest('.navbar-toggler');
            
            if (!isClickInside && !isToggler) {
                const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
                if (bsOffcanvas) bsOffcanvas.hide();
            }
        }
    });

    navButtons.forEach(btn => {
        // Tactile Press Effect
        btn.addEventListener('mousedown', () => btn.style.transform = "scale(0.95)");
        btn.addEventListener('mouseup', () => btn.style.transform = "translateY(-2px) scale(1)");
        btn.addEventListener('click', handleNavigation);
    });


    // --- 2. HEADER SCROLL EFFECT (NEW WIDE-SCREEN LOGIC) ---
    if (glassNav) {
        const handleHeaderStyles = () => {
            if (window.scrollY > 50) {
                // Apply compact/scrolled state
                glassNav.classList.add('scrolled');
                
                // Fallback direct styles for the dark/scrolled look
                glassNav.style.padding = "0.6rem 0";
                glassNav.style.background = "rgba(5, 5, 5, 0.98)";
            } else {
                // Apply expanded/hero state
                glassNav.classList.remove('scrolled');
                
                // Fallback direct styles for the luxury/transparent look
                glassNav.style.padding = "1.2rem 0";
                glassNav.style.background = "rgba(0, 0, 0, 0.85)";
            }
        };

        window.addEventListener('scroll', handleHeaderStyles);
        handleHeaderStyles(); // Initialize on page load
    }


    // --- 3. DYNAMIC COUNTER LOGIC ---
    const startCounter = (el) => {
        if (el.classList.contains('is-counting')) return; 
        el.classList.add('is-counting');
        
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000; 
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let currentFrame = 0;

        const animate = () => {
            currentFrame++;
            const progress = currentFrame / totalFrames;
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.round(target * easeOut);
            
            if (currentFrame <= totalFrames) {
                el.innerText = currentCount;
                requestAnimationFrame(animate);
            } else {
                el.innerText = target;
            }
        };
        requestAnimationFrame(animate);
    };


    // --- 4. GLOBAL OBSERVER (REVEALS & METRICS) ---
    const globalObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                const counters = entry.target.querySelectorAll('.metric-value');
                if (counters.length > 0) {
                    counters.forEach(counter => startCounter(counter));
                }
                
                globalObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    const elementsToReveal = document.querySelectorAll('.reveal-card, .reveal-industry, .goal-wrapper, .goal-metrics, .value-card');
    
    elementsToReveal.forEach((el, index) => {
        if(el.classList.contains('reveal-industry')) {
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        }
        globalObserver.observe(el);
    });


    // --- 5. HERO CARD TILT EFFECT ---
    if (heroCard) {
        document.addEventListener('mousemove', (e) => {
            let xAxis = (window.innerWidth / 2 - e.pageX) / 45;
            let yAxis = (window.innerHeight / 2 - e.pageY) / 45;
            heroCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
        
        document.addEventListener('mouseleave', () => {
            heroCard.style.transition = "all 0.5s ease";
            heroCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
        });
    }
});
