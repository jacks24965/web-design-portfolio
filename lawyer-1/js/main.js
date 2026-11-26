// LAWYER 01 - Main Interactive Script
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 80
        });
    }

    // 2. Flawless Single-Page Navigation & Active State Selection
    const navLinks = document.querySelectorAll('#lawyer1NavLinks .nav-btn-link');
    const sections = document.querySelectorAll('header[id], section[id]');

    // Click Selection
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                // Immediately select active class on clicked button
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                // Smooth scroll with navbar offset
                const navbarHeight = document.querySelector('#lawyer01Nav').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - (navbarHeight + 10);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Collapse mobile navbar
                const navCollapse = document.getElementById('navLawyer1');
                if (navCollapse && navCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            }
        });
    });

    // ScrollSpy active indicator
    window.addEventListener('scroll', () => {
        let scrollPos = window.scrollY + 220;

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // 3. Initialize Swiper for Verdicts
    if (typeof Swiper !== 'undefined') {
        new Swiper('.verdictSwiper', {
            slidesPerView: 1,
            spaceBetween: 24,
            loop: true,
            autoplay: {
                delay: 4500,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.next-verdict',
                prevEl: '.prev-verdict',
            },
            breakpoints: {
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    // 4. Contact Form
    const lawyer1ContactForm = document.getElementById('lawyer1ContactForm');
    if (lawyer1ContactForm) {
        lawyer1ContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = lawyer1ContactForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing Conflict Clearance...';

            setTimeout(() => {
                alert('Your matter brief has been securely transmitted to the Managing Partners under strict privilege. We will contact you within 4 business hours.');
                lawyer1ContactForm.reset();
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-lock me-2"></i>Transmit Confidential Brief';
            }, 1000);
        });
    }

    // 5. Modal Retainer Form
    const modalCounselForm = document.getElementById('modalCounselForm');
    if (modalCounselForm) {
        modalCounselForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const modalEl = document.getElementById('counselModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            alert('Your retainer inquiry has been submitted. A senior partner will contact you directly.');
            modalCounselForm.reset();
            if (modal) modal.hide();
        });
    }
});
