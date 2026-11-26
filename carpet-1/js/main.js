// CARPET 01 - Main Interactive Script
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
    const navLinks = document.querySelectorAll('#carpet1NavLinks .nav-btn-link');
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
                const navbarHeight = document.querySelector('#carpet01Nav').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - (navbarHeight + 10);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Collapse mobile navbar
                const navCollapse = document.getElementById('navCarpet1');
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

    // 3. Initialize Swiper for Rug Vault
    if (typeof Swiper !== 'undefined') {
        new Swiper('.rugSwiper', {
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
                nextEl: '.next-rug',
                prevEl: '.prev-rug',
            },
            breakpoints: {
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    // 4. Room Sizer Tool
    const carpetRoomSelect = document.getElementById('carpetRoomSelect');
    const carpetSizeOutput = document.getElementById('carpetSizeOutput');
    const carpetTipOutput = document.getElementById('carpetTipOutput');

    if (carpetRoomSelect) {
        carpetRoomSelect.addEventListener('change', () => {
            const opt = carpetRoomSelect.options[carpetRoomSelect.selectedIndex];
            if (carpetSizeOutput) carpetSizeOutput.textContent = opt.getAttribute('data-size');
            if (carpetTipOutput) carpetTipOutput.textContent = opt.getAttribute('data-tip');
        });
    }

    // 5. In-Home Trial Modal Form
    const modalTrialForm2 = document.getElementById('modalTrialForm2');
    if (modalTrialForm2) {
        modalTrialForm2.addEventListener('submit', (e) => {
            e.preventDefault();
            const modalEl = document.getElementById('trialModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            alert('Your In-Home White Glove Preview reservation has been submitted. Our master curator will contact you shortly to coordinate delivery of your 3 curated rugs.');
            modalTrialForm2.reset();
            if (modal) modal.hide();
        });
    }

    // 6. Contact Form
    const carpetContactForm = document.getElementById('carpetContactForm');
    if (carpetContactForm) {
        carpetContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = carpetContactForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Coordinating with Curator...';

            setTimeout(() => {
                alert('Showing Confirmed! Our Madison Avenue gallery curator has added your appointment to the private viewing calendar.');
                carpetContactForm.reset();
                btn.disabled = false;
                btn.innerHTML = 'Confirm Showing Request';
            }, 1000);
        });
    }
});
