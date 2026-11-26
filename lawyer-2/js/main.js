// LAWYER 02 - Main Interactive Script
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
    const navLinks = document.querySelectorAll('#lawyer2NavLinks .nav-btn-link');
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
                const navbarHeight = document.querySelector('#lawyer02Nav').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - (navbarHeight + 10);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Collapse mobile navbar
                const navCollapse = document.getElementById('navLawyer2');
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

    // 3. Initialize Swiper for Practices
    if (typeof Swiper !== 'undefined') {
        new Swiper('.practiceSwiper', {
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
                nextEl: '.next-prac',
                prevEl: '.prev-prac',
            },
            breakpoints: {
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    // 4. Interactive Case Evaluator Wizard
    const btnRunEval = document.getElementById('btnRunEval');
    const evalStepBox = document.getElementById('evalStepBox');
    const evalResultCard = document.getElementById('evalResultCard');
    const btnResetEval = document.getElementById('btnResetEval');
    const evalResultTitle = document.getElementById('evalResultTitle');
    const evalResultDesc = document.getElementById('evalResultDesc');

    if (btnRunEval) {
        btnRunEval.addEventListener('click', () => {
            const selected = document.querySelector('input[name="caseType2"]:checked');
            if (!selected) return;

            evalStepBox.classList.add('d-none');
            evalResultCard.classList.remove('d-none');

            switch (selected.value) {
                case 'truck':
                    evalResultTitle.textContent = 'Commercial Fleet Crash: HIGH-VALUE POTENTIAL';
                    evalResultDesc.textContent = 'Trucking carriers maintain $1M to $5M+ policy limits. We must immediately issue a spoliation letter to seize ECM black box telemetry.';
                    break;
                case 'criminal':
                    evalResultTitle.textContent = 'Criminal Arrest: IMMEDIATE ACTION REQUIRED';
                    evalResultDesc.textContent = 'Do not speak to investigators. Exercise your 5th Amendment right to remain silent while our attorneys intervene at the precinct.';
                    break;
                case 'medmal':
                    evalResultTitle.textContent = 'Medical Malpractice: MERIT REVIEW RECOMMENDED';
                    evalResultDesc.textContent = 'Our board-certified medical experts will review surgical records and hospital protocols for actionable negligence standard deviations.';
                    break;
                case 'wrongful':
                    evalResultTitle.textContent = 'Wrongful Death Claim: TOP TIER PRIORITY';
                    evalResultDesc.textContent = 'Our condolences for your loss. We represent surviving families to secure lifetime financial security and hold wrongdoers strictly liable.';
                    break;
            }
        });
    }

    if (btnResetEval) {
        btnResetEval.addEventListener('click', () => {
            evalResultCard.classList.add('d-none');
            evalStepBox.classList.remove('d-none');
        });
    }

    // 5. Contact Form
    const lawyer2ContactForm = document.getElementById('lawyer2ContactForm');
    if (lawyer2ContactForm) {
        lawyer2ContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = lawyer2ContactForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Paging On-Call Trial Lawyer...';

            setTimeout(() => {
                alert('Emergency Brief Received! An active trial attorney has been paged and will call your phone number within 5 minutes.');
                lawyer2ContactForm.reset();
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-gavel me-2"></i>Send Case To On-Call Trial Lawyer';
            }, 1000);
        });
    }

    // 6. Modal Alert Form
    const modalAlertForm = document.getElementById('modalAlertForm');
    if (modalAlertForm) {
        modalAlertForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const modalEl = document.getElementById('alertModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            alert('Your request has been prioritized. An attorney is placing an outbound call to your phone right now.');
            modalAlertForm.reset();
            if (modal) modal.hide();
        });
    }
});
