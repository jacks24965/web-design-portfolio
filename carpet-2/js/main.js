// CARPET 02 - Main Interactive Script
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
    const navLinks = document.querySelectorAll('#carpet2NavLinks .nav-btn-link');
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
                const navbarHeight = document.querySelector('#carpet02Nav').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - (navbarHeight + 10);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Collapse mobile navbar
                const navCollapse = document.getElementById('navCarpet2');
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

    // 3. Initialize Swiper for 6-Step Protocol
    if (typeof Swiper !== 'undefined') {
        new Swiper('.stepSwiper', {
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
                nextEl: '.next-step',
                prevEl: '.prev-step',
            },
            breakpoints: {
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            }
        });
    }

    // 4. Interactive Draggable Stain Comparison Slider
    const stainRange = document.getElementById('stainRange');
    const stainOverlay = document.getElementById('stainOverlay');
    const stainHandle = document.getElementById('stainHandle');

    if (stainRange && stainOverlay && stainHandle) {
        function updateStain(val) {
            stainOverlay.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;
            stainHandle.style.left = `${val}%`;
        }

        stainRange.addEventListener('input', (e) => {
            updateStain(e.target.value);
        });

        updateStain(50);
    }

    // 5. Interactive Room Cost Calculator
    let countRooms = 3;
    let countStairs = 1;
    let countCouches = 0;
    const pricePerRoom = 45;
    const pricePerStair = 40;
    const pricePerCouch = 75;
    const pricePet = 49;

    const valRooms2 = document.getElementById('valRooms2');
    const valStairs2 = document.getElementById('valStairs2');
    const valCouches2 = document.getElementById('valCouches2');
    const checkPet2 = document.getElementById('checkPet2');
    const totalPriceOutput2 = document.getElementById('totalPriceOutput2');

    function calculateTotalClean() {
        if (!totalPriceOutput2) return;
        let total = (countRooms * pricePerRoom) + (countStairs * pricePerStair) + (countCouches * pricePerCouch);
        if (checkPet2 && checkPet2.checked) total += pricePet;
        totalPriceOutput2.textContent = `$${total}`;
    }

    document.querySelectorAll('.calc-control-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            const action = btn.getAttribute('data-action');

            if (target === 'rooms') {
                if (action === 'inc') countRooms++;
                else if (action === 'dec' && countRooms > 1) countRooms--;
                if (valRooms2) valRooms2.textContent = countRooms;
            } else if (target === 'stairs') {
                if (action === 'inc') countStairs++;
                else if (action === 'dec' && countStairs > 0) countStairs--;
                if (valStairs2) valStairs2.textContent = countStairs;
            } else if (target === 'couches') {
                if (action === 'inc') countCouches++;
                else if (action === 'dec' && countCouches > 0) countCouches--;
                if (valCouches2) valCouches2.textContent = countCouches;
            }

            calculateTotalClean();
        });
    });

    if (checkPet2) checkPet2.addEventListener('change', calculateTotalClean);
    calculateTotalClean();

    // 6. Contact Form
    const carpet2ContactForm = document.getElementById('carpet2ContactForm');
    if (carpet2ContactForm) {
        carpet2ContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = carpet2ContactForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Dispatching Technician Unit...';

            setTimeout(() => {
                alert('Truck Dispatch Scheduled! Our driver will SMS you with a 30-minute GPS arrival alert.');
                carpet2ContactForm.reset();
                btn.disabled = false;
                btn.innerHTML = 'Confirm Cleaning Dispatch';
            }, 1000);
        });
    }

    // 7. Modal Form
    const modalDispatchForm = document.getElementById('modalDispatchForm');
    if (modalDispatchForm) {
        modalDispatchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const modalEl = document.getElementById('dispatchModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            alert('Your cleaning appointment has been secured. Our dispatch team is on the way.');
            modalDispatchForm.reset();
            if (modal) modal.hide();
        });
    }
});
