document.addEventListener('DOMContentLoaded', () => {
    // 1. Custom Cursor Implementation
    const cursor = document.getElementById('custom-cursor');
    const oldFollower = document.getElementById('custom-cursor-follower');
    if (oldFollower) oldFollower.remove(); // We will use dynamic tails instead

    // Check if device is touch capable (mobile)
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    
    if (!isTouchDevice && cursor) {
        cursor.className = 'comet-cursor';

        const tails = [];
        const numTails = 25; // Increased for a longer tail
        
        for (let i = 0; i < numTails; i++) {
            const tail = document.createElement('div');
            tail.className = 'comet-tail';
            const scale = 1 - (i / numTails);
            tail.style.opacity = 1 - (i / numTails); // Visible everywhere by default
            tail.style.transform = `translate(-50%, -50%) scale(${scale})`;
            tail.style.transition = 'opacity 0.3s ease';
            document.body.appendChild(tail);
            tails.push({ el: tail, x: 0, y: 0, scale: scale });
        }

        let mouseX = 0, mouseY = 0;
        let isHovering = false;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateComet() {
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
            
            let prevX = mouseX;
            let prevY = mouseY;
            
            for (let i = 0; i < numTails; i++) {
                const tail = tails[i];
                // Adjusted from 0.4 to 0.3 for a longer, more delayed stretch effect
                tail.x += (prevX - tail.x) * 0.3;
                tail.y += (prevY - tail.y) * 0.3;
                
                tail.el.style.left = tail.x + 'px';
                tail.el.style.top = tail.y + 'px';
                
                prevX = tail.x;
                prevY = tail.y;
            }
            requestAnimationFrame(animateComet);
        }
        animateComet();
        
        // Add hover effect for links and buttons
        const hoverElements = document.querySelectorAll('a, button, .hover-target, input, textarea');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                isHovering = true;
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.background = 'var(--accent-red)';
                tails.forEach((t, i) => {
                    t.el.style.opacity = 1 - (i / numTails);
                });
            });
            
            el.addEventListener('mouseleave', () => {
                isHovering = false;
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.background = 'var(--pearl-white)';
                tails.forEach((t, i) => {
                    t.el.style.opacity = 1 - (i / numTails);
                });
            });
        });

        // Hide custom cursor completely when hovering over the map container
        const mapContainer = document.querySelector('.map-container');
        if (mapContainer) {
            mapContainer.addEventListener('mouseenter', () => {
                cursor.style.opacity = '0';
                tails.forEach(t => t.el.style.display = 'none');
            });
            mapContainer.addEventListener('mouseleave', () => {
                cursor.style.opacity = '1';
                tails.forEach(t => t.el.style.display = 'block');
            });
        }
    }

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 3. Swiper Initialization
    // Fleet Swiper
    const fleetSwiper = new Swiper('.fleet-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        centeredSlides: true,
        grabCursor: true,
        loop: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
            }
        }
    });
    // Testimonial Swiper
    const testimonialSwiper = new Swiper('.testimonial-swiper', {
        spaceBetween: 30,
        centeredSlides: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        loop: true,
    });

    // 4. GSAP Animations & ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animations
    const heroTl = gsap.timeline();
    heroTl.from('.hero-title', { opacity: 0, y: 50, duration: 1, ease: 'power3.out', delay: 0.2 })
          .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' }, '-=0.5')
          .from('.hero-btns a', { opacity: 0, y: 20, duration: 0.6, stagger: 0.2, ease: 'power3.out' }, '-=0.4');

    // Section Titles Animation
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power2.out'
        });
    });

    // Premium Cards Staggered Animation (Applies to both Services & Why Choose Us)
    gsap.utils.toArray('.premium-service-card').forEach(card => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power2.out'
        });
    });

    // About Section Parallax and Fade
    gsap.from('.about-image-wrapper', {
        scrollTrigger: {
            trigger: '.about-container',
            start: 'top 75%',
        },
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power2.out'
    });

    gsap.from('.about-content', {
        scrollTrigger: {
            trigger: '.about-container',
            start: 'top 75%',
        },
        opacity: 0,
        x: 50,
        duration: 1,
        ease: 'power2.out'
    });

    // Animated Counters (triggered on scroll)
    const counters = document.querySelectorAll('.counter-number');
    let counted = false;

    ScrollTrigger.create({
        trigger: '.counters',
        start: 'top 80%',
        onEnter: () => {
            if (!counted) {
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current) + (target > 1000 ? '+' : '');
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target + (target > 1000 ? '+' : '');
                        }
                    };
                    updateCounter();
                });
                counted = true;
            }
        }
    });

    // Features Cards Animation
    gsap.from('.feature-card', {
        scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 80%',
        },
        opacity: 0,
        scale: 0.9,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)'
    });
});
