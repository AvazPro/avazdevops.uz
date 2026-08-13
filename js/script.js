// =========================================================
// Yil — footer
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// Reduced motion tekshiruvi
// =========================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// =========================================================
// Hero terminal — "typing" effekti
// =========================================================
function typeHeroCommand() {
  const el = document.getElementById('typedCmd');
  const output = document.getElementById('termOutput');
  const cursor = document.getElementById('cursor');
  if (!el) return;

  const command = 'whoami --verbose';

  if (prefersReducedMotion) {
    el.textContent = command;
    output.hidden = false;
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
        cursor.style.display = 'none';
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

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = pipelineNav.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.pipeline-stages a').forEach(link => {
    link.addEventListener('click', () => {
      pipelineNav.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// =========================================================
// Scroll-reveal — bo'limlarni asta ko'rsatish
// =========================================================
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.about-grid, .skills-grid .skill-card, .projects-grid .project-card, .timeline-item, .contact-grid'
  );
  targets.forEach(t => t.classList.add('reveal'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach(t => t.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(t => observer.observe(t));
}

// =========================================================
// Aktiv nav bosqichini ta'kidlash (scroll-spy)
// =========================================================
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.pipeline-stages a');

  if (!('IntersectionObserver' in window)) return;

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`.pipeline-stages a[href="#${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('is-active'));
        link.classList.add('is-active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(s => spy.observe(s));
}

// =========================================================
// Kontakt formasi — demo yuborish (backend bo'lmagani uchun)
// =========================================================
// =========================================================
// Kontakt formasi — email backend
// =========================================================
// Agar o'zingizning backend serveringizni deploy qilgan bo'lsangiz,
// shu yerga uning to'liq manzilini yozing (masalan: 'https://api.avazdevops.uz/api/contact').
// Bo'sh qoldirilsa, forma avtomatik ravishda Formspree'ga (index.html'dagi
// action="...") murojaat qiladi.
const CUSTOM_BACKEND_URL = '';

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = btn.textContent;

    btn.textContent = './yuborilmoqda...';
    btn.disabled = true;
    status.textContent = '';
    status.classList.remove('form-status-error');

    const usingCustomBackend = Boolean(CUSTOM_BACKEND_URL);
    const endpoint = usingCustomBackend ? CUSTOM_BACKEND_URL : contactForm.action;

    try {
      let response;
      if (usingCustomBackend) {
        // O'z backend'imizga JSON formatda yuboramiz
        const payload = Object.fromEntries(new FormData(contactForm).entries());
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // Formspree'ga standart FormData formatida yuboramiz
        response = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' }
        });
      }

      const data = await response.json().catch(() => null);

      if (response.ok) {
        status.textContent = '[OK] Xabar muvaffaqiyatli yuborildi. Tez orada javob beraman!';
        contactForm.reset();
      } else {
        const errMsg = usingCustomBackend
          ? (data && data.error) || 'Nomalum xatolik yuz berdi.'
          : (data && data.errors ? data.errors.map(err => err.message).join(', ') : 'Nomalum xatolik yuz berdi.');
        status.textContent = `[ERROR] Xabar yuborilmadi: ${errMsg}`;
        status.classList.add('form-status-error');
      }
    } catch (err) {
      status.textContent = '[ERROR] Internet aloqasi bilan muammo. Birozdan so\'ng qayta urinib ko\'ring.';
      status.classList.add('form-status-error');
    } finally {
      btn.textContent = originalBtnText;
      btn.disabled = false;
    }
  });
}

// =========================================================
// Init
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  typeHeroCommand();
  initScrollReveal();
  initScrollSpy();
});