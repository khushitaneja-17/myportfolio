document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const navMenu = document.getElementById('navMenu');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const page = body.dataset.page;

  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (page) {
    const links = document.querySelectorAll('.nav-links a');
    links.forEach((link) => {
      const target = link.getAttribute('data-page');
      if (target === page) {
        link.classList.add('active');
      }
    });
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      const cards = document.querySelectorAll('.project-card');
      document.querySelectorAll('.filter-btn').forEach((btn) => btn.classList.toggle('active', btn === button));
      cards.forEach((card) => {
        const categories = card.dataset.category ? card.dataset.category.split(' ') : [];
        const show = filter === 'all' || categories.includes(filter);
        card.style.display = show ? 'block' : 'none';
      });
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = document.getElementById('formStatus');
      if (status) {
        status.textContent = 'Thanks for reaching out. This is a frontend-only form in the current static portfolio.';
      }
      contactForm.reset();
    });
  }

  const yearEl = document.getElementById('siteYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
