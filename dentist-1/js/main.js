// DENTIST 01 - Main Interactive Script
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS Animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 80
        });
    }

    // 2. Flawless Single-Page Navigation & Active State Selection
    const navLinks = document.querySelectorAll('.nav-btn-link');
    const sections = document.querySelectorAll('header[id], section[id]');

    // Handle Click Selection
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                // Immediately update active class on clicked button
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                // Smooth scroll to target with offset
                const navbarHeight = document.querySelector('#dentistNav').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - (navbarHeight + 10);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Collapse mobile menu if expanded
                const navCollapse = document.getElementById('navContent');
                if (navCollapse && navCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            }
        });
    });

    // Handle ScrollSpy Active State on Scroll
    window.addEventListener('scroll', () => {
        let scrollPos = window.scrollY + 200;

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

    // 3. Initialize Swiper Slider for Services
    if (typeof Swiper !== 'undefined') {
        new Swiper('.servicesSwiper', {
            slidesPerView: 1,
            spaceBetween: 24,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.next-service',
                prevEl: '.prev-service',
            },
            breakpoints: {
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    // 4. Interactive Draggable Before / After Image Comparison Slider & Case Switcher
    const comparisonRange = document.getElementById('comparisonRange');
    const comparisonOverlay = document.getElementById('comparisonOverlay');
    const comparisonHandle = document.getElementById('comparisonHandle');
    const compBeforeImg = document.getElementById('compBeforeImg');
    const compAfterImg = document.getElementById('compAfterImg');
    const beforeBadgeText = document.getElementById('beforeBadgeText');
    const afterBadgeText = document.getElementById('afterBadgeText');
    const casePatient = document.getElementById('casePatient');
    const caseDiagnosis = document.getElementById('caseDiagnosis');
    const caseTreatment = document.getElementById('caseTreatment');
    const caseDuration = document.getElementById('caseDuration');
    const caseTabBtns = document.querySelectorAll('.case-tab-btn');

    const clinicalCases = {
        veneer: {
            before: 'images/case_veneer_before.jpg',
            after: 'images/case_veneer_after.jpg',
            beforeBadge: '<i class="fa-solid fa-triangle-exclamation me-1"></i> BEFORE: Stained & Chipped Enamel',
            afterBadge: '<i class="fa-solid fa-sparkles me-1"></i> AFTER: 8 Swiss E.Max Veneers',
            patient: 'Sarah M., Age 34 — Beverly Hills',
            diagnosis: 'Grade 3 tetracycline yellowing, micro-cracks & worn incisal edges.',
            treatment: 'Minimal-prep Swiss E.Max Veneers + Gum Laser',
            duration: '2 Visits / 14 Days'
        },
        crooked: {
            before: 'images/case_crooked_before.jpg',
            after: 'images/case_crooked_after.jpg',
            beforeBadge: '<i class="fa-solid fa-triangle-exclamation me-1"></i> BEFORE: 45° Crooked & Overlapping',
            afterBadge: '<i class="fa-solid fa-sparkles me-1"></i> AFTER: Leveled Straight Dental Arch',
            patient: 'David R., Age 28 — Santa Monica',
            diagnosis: 'Severe anterior crowding, 45° rotated lower incisors & crossbite.',
            treatment: '3D Clear Ceramic Orthodontic Alignment',
            duration: '11 Months / Zero Extractions'
        },
        openbite: {
            before: 'images/case_openbite_before.jpg',
            after: 'images/case_openbite_after.jpg',
            beforeBadge: '<i class="fa-solid fa-triangle-exclamation me-1"></i> BEFORE: Anterior Open Bite & Malocclusion',
            afterBadge: '<i class="fa-solid fa-sparkles me-1"></i> AFTER: Symmetrical Closed Bite Arc',
            patient: 'Elena V., Age 31 — Manhattan',
            diagnosis: 'Lack of incisal contact preventing chewing & speech clarity.',
            treatment: 'Digital Bite Mechanics & Orthodontic Leveling',
            duration: '14 Months / Full Occlusion'
        },
        gap: {
            before: 'images/case_gap_before.jpg',
            after: 'images/case_gap_after.jpg',
            beforeBadge: '<i class="fa-solid fa-triangle-exclamation me-1"></i> BEFORE: 3.5mm Midline Diastema Gap',
            afterBadge: '<i class="fa-solid fa-sparkles me-1"></i> AFTER: Seamless Natural Contact Point',
            patient: 'Marcus T., Age 26 — West Hollywood',
            diagnosis: 'Pronounced central diastema gap causing phonetic whistling.',
            treatment: 'Biometric Space Closure & Biological Bonding',
            duration: '7 Months / Lifetime Stability'
        }
    };

    if (comparisonRange && comparisonOverlay && comparisonHandle) {
        function updateComparison(val) {
            comparisonOverlay.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;
            comparisonHandle.style.left = `${val}%`;
        }

        comparisonRange.addEventListener('input', (e) => {
            updateComparison(e.target.value);
        });

        // Initialize at 50%
        updateComparison(50);
    }

    // Case Switcher Tabs Logic
    if (caseTabBtns.length > 0) {
        caseTabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const caseKey = this.getAttribute('data-case');
                const data = clinicalCases[caseKey];
                if (!data) return;

                caseTabBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                // Smoothly update images and texts
                if (compBeforeImg) compBeforeImg.src = data.before;
                if (compAfterImg) compAfterImg.src = data.after;
                if (beforeBadgeText) beforeBadgeText.innerHTML = data.beforeBadge;
                if (afterBadgeText) afterBadgeText.innerHTML = data.afterBadge;
                if (casePatient) casePatient.textContent = data.patient;
                if (caseDiagnosis) caseDiagnosis.textContent = data.diagnosis;
                if (caseTreatment) caseTreatment.textContent = data.treatment;
                if (caseDuration) caseDuration.textContent = data.duration;

                // Reset slider to 50%
                if (comparisonRange) {
                    comparisonRange.value = 50;
                    comparisonOverlay.style.clipPath = `polygon(0 0, 50% 0, 50% 100%, 0 100%)`;
                    comparisonHandle.style.left = `50%`;
                }
            });
        });
    }

    // 5. Interactive Smile Quiz
    const btnRunQuiz = document.getElementById('btnRunQuiz');
    const quizStepContainer = document.getElementById('quizStepContainer');
    const quizOutputBox = document.getElementById('quizOutputBox');
    const btnResetQuiz = document.getElementById('btnResetQuiz');
    const quizOutputTitle = document.getElementById('quizOutputTitle');
    const quizOutputDesc = document.getElementById('quizOutputDesc');
    const quizOutputPrice = document.getElementById('quizOutputPrice');

    if (btnRunQuiz) {
        btnRunQuiz.addEventListener('click', () => {
            const selected = document.querySelector('input[name="dentistGoal"]:checked');
            if (!selected) return;

            quizStepContainer.classList.add('d-none');
            quizOutputBox.classList.remove('d-none');

            switch (selected.value) {
                case 'whitening':
                    quizOutputTitle.textContent = 'Recommended: Zoom! Laser Teeth Whitening';
                    quizOutputDesc.textContent = 'Lift up to 8 shades in a 45-minute clinical appointment with zero tooth sensitivity.';
                    quizOutputPrice.textContent = '$495 complete';
                    break;
                case 'veneers':
                    quizOutputTitle.textContent = 'Recommended: Swiss Porcelain Veneers';
                    quizOutputDesc.textContent = 'Individually sculpted feldspathic porcelain shells engineered for lifelike optical depth and durability.';
                    quizOutputPrice.textContent = '$1,150 - $1,450 / tooth';
                    break;
                case 'invisalign':
                    quizOutputTitle.textContent = 'Recommended: Invisalign® Diamond Clear Alignment';
                    quizOutputDesc.textContent = 'Discrete orthodontic alignment with 3D AI outcome simulation. Straighten teeth in 4 to 8 months.';
                    quizOutputPrice.textContent = '$3,900 - $5,200 full arch';
                    break;
                case 'implants':
                    quizOutputTitle.textContent = 'Recommended: 3D Guided Biocompatible Implants';
                    quizOutputDesc.textContent = 'Permanent tooth replacement utilizing computer-guided navigation for immediate natural chewing strength.';
                    quizOutputPrice.textContent = '$1,850 / fixture';
                    break;
            }
        });
    }

    if (btnResetQuiz) {
        btnResetQuiz.addEventListener('click', () => {
            quizOutputBox.classList.add('d-none');
            quizStepContainer.classList.remove('d-none');
        });
    }

    // 6. Pricing VIP Switcher (-20%)
    const pricingVIPSwitch = document.getElementById('pricingVIPSwitch');
    const priceTextElements = document.querySelectorAll('.price-text');

    if (pricingVIPSwitch) {
        pricingVIPSwitch.addEventListener('change', () => {
            const isVip = pricingVIPSwitch.checked;
            priceTextElements.forEach(el => {
                const target = isVip ? el.getAttribute('data-vip') : el.getAttribute('data-standard');
                el.style.opacity = '0';
                setTimeout(() => {
                    el.textContent = target;
                    el.style.opacity = '1';
                }, 150);
            });
        });
    }

    // 7. Contact Form Simulation
    const dentistContactForm = document.getElementById('dentistContactForm');
    if (dentistContactForm) {
        dentistContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = dentistContactForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Locking In Your VIP Slot...';

            setTimeout(() => {
                alert('VIP Reservation Confirmed! Our Beverly Hills concierge will call you within 15 minutes with calendar invite details.');
                dentistContactForm.reset();
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-lock me-2"></i>Secure Confidential Appointment';
            }, 1000);
        });
    }

    // 8. Modal Booking Form
    const modalBookingForm = document.getElementById('modalBookingForm');
    if (modalBookingForm) {
        modalBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const modalEl = document.getElementById('bookModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            alert('Your consultation request has been received. Our clinical concierge will confirm your appointment shortly.');
            modalBookingForm.reset();
            if (modal) modal.hide();
        });
    }
});
