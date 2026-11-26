// DENTIST 02 - Main Interactive Script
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
    const navLinks = document.querySelectorAll('#dentist2NavLinks .nav-btn-link');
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
                const navbarHeight = document.querySelector('#dentist02Nav').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - (navbarHeight + 10);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Collapse mobile navbar
                const navCollapse = document.getElementById('navDentist2');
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

    // 3. Initialize Swiper for Specialties
    if (typeof Swiper !== 'undefined') {
        new Swiper('.specSwiper', {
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
                nextEl: '.next-spec',
                prevEl: '.prev-spec',
            },
            breakpoints: {
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    // 3.5. Interactive Surgical Before/After Slider & Case Switcher
    const comparisonRange2 = document.getElementById('comparisonRange2');
    const comparisonOverlay2 = document.getElementById('comparisonOverlay2');
    const comparisonHandle2 = document.getElementById('comparisonHandle2');
    const compBeforeImg2 = document.getElementById('compBeforeImg2');
    const compAfterImg2 = document.getElementById('compAfterImg2');
    const beforeBadgeText2 = document.getElementById('beforeBadgeText2');
    const afterBadgeText2 = document.getElementById('afterBadgeText2');
    const casePatient2 = document.getElementById('casePatient2');
    const caseDiagnosis2 = document.getElementById('caseDiagnosis2');
    const caseTreatment2 = document.getElementById('caseTreatment2');
    const caseDuration2 = document.getElementById('caseDuration2');
    const caseTabBtns2 = document.querySelectorAll('.case-tab-btn-cyan');

    const clinicalCases2 = {
        crooked: {
            before: 'images/case_crooked_before.jpg',
            after: 'images/case_crooked_after.jpg',
            beforeBadge: '<i class="fa-solid fa-triangle-exclamation me-1"></i> BEFORE: 45° Crooked &amp; Overlapping',
            afterBadge: '<i class="fa-solid fa-circle-check me-1"></i> AFTER: 100% Leveled Straight Arch',
            patient: 'David R., Age 28',
            diagnosis: 'Severe anterior crowding, 45° rotated lower incisors & crossbite.',
            treatment: 'Computer-Guided 3D Orthodontic Realignment',
            duration: '100% Retained'
        },
        implant: {
            before: 'images/case_implant_before.jpg',
            after: 'images/case_implant_after.jpg',
            beforeBadge: '<i class="fa-solid fa-triangle-exclamation me-1"></i> BEFORE: Severe Molar Decay &amp; Root Fracture',
            afterBadge: '<i class="fa-solid fa-circle-check me-1"></i> AFTER: 3D Titanium Implant &amp; Zirconia Crown',
            patient: 'Robert H., Age 47',
            diagnosis: 'Sub-gingival molar fracture with localized bone resorption.',
            treatment: 'Atraumatic Laser Extraction + Guided Immediate Implant',
            duration: 'Same-Day Loaded'
        },
        veneer: {
            before: 'images/case_veneer_before.jpg',
            after: 'images/case_veneer_after.jpg',
            beforeBadge: '<i class="fa-solid fa-triangle-exclamation me-1"></i> BEFORE: Severe Enamel Erosion &amp; Stains',
            afterBadge: '<i class="fa-solid fa-circle-check me-1"></i> AFTER: 8 Micro-Thin Ceramic Veneers',
            patient: 'Sarah M., Age 34',
            diagnosis: 'Tetracycline discolored incisors with micro-fractures.',
            treatment: 'Bio-Inert CAD/CAM Ceramic Veneer Reconstruction',
            duration: '2 Clean Visits'
        },
        openbite: {
            before: 'images/case_openbite_before.jpg',
            after: 'images/case_openbite_after.jpg',
            beforeBadge: '<i class="fa-solid fa-triangle-exclamation me-1"></i> BEFORE: Anterior Open Bite &amp; Malocclusion',
            afterBadge: '<i class="fa-solid fa-circle-check me-1"></i> AFTER: Fully Restored Occlusal Contact',
            patient: 'Elena V., Age 31',
            diagnosis: 'Anterior vertical clearance preventing normal incisal cutting.',
            treatment: 'Digital Guided Arch Alignment &amp; Functional Balance',
            duration: '14 Months'
        }
    };

    if (comparisonRange2 && comparisonOverlay2 && comparisonHandle2) {
        function updateComparison2(val) {
            comparisonOverlay2.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;
            comparisonHandle2.style.left = `${val}%`;
        }

        comparisonRange2.addEventListener('input', (e) => {
            updateComparison2(e.target.value);
        });

        updateComparison2(50);
    }

    if (caseTabBtns2.length > 0) {
        caseTabBtns2.forEach(btn => {
            btn.addEventListener('click', function() {
                const caseKey = this.getAttribute('data-case');
                const data = clinicalCases2[caseKey];
                if (!data) return;

                caseTabBtns2.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                if (compBeforeImg2) compBeforeImg2.src = data.before;
                if (compAfterImg2) compAfterImg2.src = data.after;
                if (beforeBadgeText2) beforeBadgeText2.innerHTML = data.beforeBadge;
                if (afterBadgeText2) afterBadgeText2.innerHTML = data.afterBadge;
                if (casePatient2) casePatient2.textContent = data.patient;
                if (caseDiagnosis2) caseDiagnosis2.textContent = data.diagnosis;
                if (caseTreatment2) caseTreatment2.textContent = data.treatment;
                if (caseDuration2) caseDuration2.textContent = data.duration;

                if (comparisonRange2) {
                    comparisonRange2.value = 50;
                    comparisonOverlay2.style.clipPath = `polygon(0 0, 50% 0, 50% 100%, 0 100%)`;
                    comparisonHandle2.style.left = `50%`;
                }
            });
        });
    }

    // 4. Interactive Treatment & Financing Calculator
    const calcProcSelect = document.getElementById('calcProcSelect');
    const calcQuantitySlider = document.getElementById('calcQuantitySlider');
    const calcQuantityVal = document.getElementById('calcQuantityVal');
    const totalCalcOutput = document.getElementById('totalCalcOutput');
    const monthlyCalcOutput = document.getElementById('monthlyCalcOutput');
    const loanTerms = document.querySelectorAll('input[name="loanTerm2"]');

    function calculateTreatment() {
        if (!calcProcSelect || !calcQuantitySlider) return;

        const base = parseInt(calcProcSelect.value, 10);
        const qty = parseInt(calcQuantitySlider.value, 10);
        
        let term = 12;
        loanTerms.forEach(radio => {
            if (radio.checked) term = parseInt(radio.value, 10);
        });

        if (calcQuantityVal) calcQuantityVal.textContent = qty;

        const total = base * qty;
        const interestMult = term === 36 ? 1.05 : 1.0;
        const monthly = Math.round((total * interestMult) / term);

        if (totalCalcOutput) totalCalcOutput.textContent = `$${total.toLocaleString()}`;
        if (monthlyCalcOutput) monthlyCalcOutput.textContent = `$${monthly.toLocaleString()} / mo`;
    }

    if (calcProcSelect) calcProcSelect.addEventListener('change', calculateTreatment);
    if (calcQuantitySlider) calcQuantitySlider.addEventListener('input', calculateTreatment);
    loanTerms.forEach(radio => radio.addEventListener('change', calculateTreatment));

    // Initial calculation run
    calculateTreatment();

    // 5. Insurance Check Form
    const insuranceCheckForm = document.getElementById('insuranceCheckForm');
    if (insuranceCheckForm) {
        insuranceCheckForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = insuranceCheckForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Verifying Clearinghouse Coverage...';

            setTimeout(() => {
                alert('Coverage Verified! Your policy covers up to 80% of preventive & emergency surgical procedures. Claim reference #NY-8829.');
                insuranceCheckForm.reset();
                btn.disabled = false;
                btn.innerHTML = 'Check Eligibility Now';
            }, 1100);
        });
    }

    // 6. Contact Form
    const dentist2ContactForm = document.getElementById('dentist2ContactForm');
    if (dentist2ContactForm) {
        dentist2ContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = dentist2ContactForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Registering with Surgical Desk...';

            setTimeout(() => {
                alert('Appointment Request Received! Our triage coordinator will confirm your slot via SMS in 10 minutes.');
                dentist2ContactForm.reset();
                btn.disabled = false;
                btn.innerHTML = 'Confirm Appointment Request';
            }, 1000);
        });
    }

    // 7. Modal Form
    const modalQuickForm2 = document.getElementById('modalQuickForm2');
    if (modalQuickForm2) {
        modalQuickForm2.addEventListener('submit', (e) => {
            e.preventDefault();
            const modalEl = document.getElementById('bookModal2');
            const modal = bootstrap.Modal.getInstance(modalEl);
            alert('Your booking has been received. Our clinical staff is scheduling your procedure.');
            modalQuickForm2.reset();
            if (modal) modal.hide();
        });
    }
});
