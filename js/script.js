// =========================================================
// Yil — footer
// =========================================================

const yearElement = document.getElementById('year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =========================================================
// Reduced motion tekshiruvi
// =========================================================

const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


// =========================================================
// Hero terminal — "typing" effekti
// =========================================================

function typeHeroCommand() {
    const el = document.getElementById('typedCmd');
    const output = document.getElementById('termOutput');
    const cursor = document.getElementById('cursor');

    if (!el || !output) return;

    const command = 'whoami --verbose';

    if (prefersReducedMotion) {
        el.textContent = command;
        output.hidden = false;

        if (cursor) {
            cursor.style.display = 'none';
        }

        return;
    }

    let i = 0;

    function typeNext() {
        if (i <= command.length) {
            el.textContent = command.slice(0, i);
            i++;

            setTimeout(typeNext, 55);
        } else {
            setTimeout(() => {
                output.hidden = false;

                if (cursor) {
                    cursor.style.display = 'none';
                }
            }, 300);
        }
    }

    typeNext();
}


// =========================================================
// Mobil menyu
// =========================================================

const navToggle = document.getElementById('navToggle');
const pipelineNav = document.querySelector('.pipeline-nav');

if (navToggle && pipelineNav) {

    navToggle.addEventListener('click', () => {
        const isOpen =
            pipelineNav.classList.toggle('nav-open');

        navToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );
    });

    document
        .querySelectorAll('.pipeline-stages a')
        .forEach(link => {

            link.addEventListener('click', () => {
                pipelineNav.classList.remove('nav-open');

                navToggle.setAttribute(
                    'aria-expanded',
                    'false'
                );
            });

        });
}


// =========================================================
// Scroll-reveal
// =========================================================

function initScrollReveal() {

    const targets = document.querySelectorAll(
        '.about-grid, .skills-grid .skill-card, .projects-grid .project-card, .timeline-item, .contact-grid'
    );

    targets.forEach(target => {
        target.classList.add('reveal');
    });

    if (
        prefersReducedMotion ||
        !('IntersectionObserver' in window)
    ) {
        targets.forEach(target => {
            target.classList.add('is-visible');
        });

        return;
    }

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        'is-visible'
                    );

                    observer.unobserve(
                        entry.target
                    );
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    targets.forEach(target => {
        observer.observe(target);
    });
}


// =========================================================
// Aktiv nav bosqichini ta'kidlash — scroll-spy
// =========================================================

function initScrollSpy() {

    const sections = document.querySelectorAll(
        'main section[id]'
    );

    const navLinks = document.querySelectorAll(
        '.pipeline-stages a'
    );

    if (!('IntersectionObserver' in window)) {
        return;
    }

    const spy = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                const id =
                    entry.target.getAttribute('id');

                const link = document.querySelector(
                    `.pipeline-stages a[href="#${id}"]`
                );

                if (!link) return;

                if (entry.isIntersecting) {

                    navLinks.forEach(navLink => {
                        navLink.classList.remove(
                            'is-active'
                        );
                    });

                    link.classList.add(
                        'is-active'
                    );
                }

            });

        },
        {
            rootMargin: '-40% 0px -50% 0px'
        }
    );

    sections.forEach(section => {
        spy.observe(section);
    });
}


// =========================================================
// Kontakt formasi — o'z backendimiz
// =========================================================

function initContactForm() {

    const contactForm =
        document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener(
        'submit',
        async event => {

            event.preventDefault();

            const status =
                document.getElementById('formStatus');

            const button =
                contactForm.querySelector(
                    'button[type="submit"]'
                );

            if (!status || !button) return;

            const originalButtonText =
                button.textContent;

            // Buttonni bloklash
            button.disabled = true;

            button.textContent =
                './yuborilmoqda...';

            // Eski statusni tozalash
            status.textContent = '';

            status.classList.remove(
                'form-status-error'
            );

            try {

                // Form ma'lumotlarini olish
                const payload = {
                    name:
                        contactForm.elements.name.value.trim(),

                    email:
                        contactForm.elements.email.value.trim(),

                    message:
                        contactForm.elements.message.value.trim()
                };


                // =================================================
                // MUHIM:
                // Nginx -> /api/contact -> Backend :3001
                // =================================================

                const response = await fetch(
                    '/api/contact',
                    {
                        method: 'POST',

                        headers: {
                            'Content-Type':
                                'application/json'
                        },

                        body: JSON.stringify(payload)
                    }
                );


                // Backend javobini olish
                const data =
                    await response.json();


                // Muvaffaqiyat
                if (response.ok && data.ok) {

                    status.textContent =
                        '[OK] Xabar muvaffaqiyatli yuborildi. Tez orada javob beraman!';

                    contactForm.reset();

                    return;
                }


                // Backend xatosi
                status.textContent =
                    `[ERROR] ${
                        data.error ||
                        'Xabar yuborilmadi.'
                    }`;

                status.classList.add(
                    'form-status-error'
                );

            } catch (error) {

                console.error(
                    'Contact form error:',
                    error
                );

                status.textContent =
                    '[ERROR] Backend bilan bog‘lanib bo‘lmadi.';

                status.classList.add(
                    'form-status-error'
                );

            } finally {

                button.disabled = false;

                button.textContent =
                    originalButtonText;
            }
        }
    );
}


// =========================================================
// Init
// =========================================================

document.addEventListener(
    'DOMContentLoaded',
    () => {

        typeHeroCommand();

        initScrollReveal();

        initScrollSpy();

        initContactForm();

    }
);