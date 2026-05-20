/* ============================================
   STYLEVIBE CLOTHING CO. — script.js
   Behavioural Layer: Navigation, Filters,
   Form Validation, Animations
   ============================================ */

/* ------------------------------------------
   MOBILE NAVIGATION TOGGLE
   ------------------------------------------ */
function initNav() {
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('mainNav');
  if (!hamburger || !mainNav) return;

  hamburger.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mainNav.classList.remove('open'));
  });

  // Highlight active page link
  const page = window.location.pathname.split('/').pop() || 'index.html';
  mainNav.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ------------------------------------------
   COLLECTIONS FILTER
   ------------------------------------------ */
function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.product-card[data-category]');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.style.display = match ? 'block' : 'none';
        if (match) {
          card.style.animation = 'none';
          card.offsetHeight;                    // reflow
          card.style.animation = 'fadeInUp 0.4s ease both';
        }
      });
    });
  });
}

/* ------------------------------------------
   CONTACT FORM VALIDATION
   ------------------------------------------ */
function validateContact() {
  const name    = document.getElementById('cname');
  const email   = document.getElementById('cemail');
  const subject = document.getElementById('csubject');
  const message = document.getElementById('cmessage');
  const msgEl   = document.getElementById('contactMsg');

  const errors = [];
  if (!name?.value.trim())    errors.push('Full Name is required.');
  if (!email?.value.trim())   errors.push('Email address is required.');
  if (!subject?.value.trim()) errors.push('Subject is required.');
  if (!message?.value.trim()) errors.push('Message is required.');

  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email?.value && !emailRx.test(email.value)) {
    errors.push('Please enter a valid email address.');
  }

  if (errors.length) {
    showMsg(msgEl, '❌ ' + errors[0], 'error');
    return false;
  }
  showMsg(msgEl, '✅ Message sent! We\'ll get back to you within 24 hours.', 'success');
  return true;
}

/* ------------------------------------------
   FEEDBACK FORM VALIDATION
   ------------------------------------------ */
function validateFeedback() {
  const name     = document.getElementById('fname');
  const email    = document.getElementById('femail');
  const rating   = document.querySelector('input[name="rating"]:checked');
  const category = document.getElementById('fcategory');
  const text     = document.getElementById('ftext');
  const msgEl    = document.getElementById('feedbackMsg');

  const errors = [];
  if (!name?.value.trim())    errors.push('Your name is required.');
  if (!email?.value.trim())   errors.push('Email address is required.');
  if (!rating)                errors.push('Please rate your experience.');
  if (!category?.value)       errors.push('Please select a feedback category.');
  if (!text?.value.trim())    errors.push('Please write your feedback.');

  if (errors.length) {
    showMsg(msgEl, '❌ ' + errors[0], 'error');
    return false;
  }
  showMsg(msgEl, '✅ Thank you! Your feedback has been received.', 'success');
  return true;
}

/* ------------------------------------------
   HELPER: Display inline alert
   ------------------------------------------ */
function showMsg(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.className = `alert ${type} show`;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ------------------------------------------
   SCROLL ANIMATIONS (Intersection Observer)
   ------------------------------------------ */
function initScrollAnims() {
  if (!('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll(
    '.product-card, .value-card, .arrival-item, .info-item, .size-table, .form-card, .contact-info-card'
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  targets.forEach(el => observer.observe(el));
}

/* ------------------------------------------
   SMOOTH SCROLL FOR ANCHOR LINKS
   ------------------------------------------ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ------------------------------------------
   STICKY HEADER SHADOW ON SCROLL
   ------------------------------------------ */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 30
      ? '0 4px 24px rgba(232,96,10,0.25)'
      : '0 2px 20px rgba(232,96,10,0.15)';
  }, { passive: true });
}

/* ------------------------------------------
   INIT
   ------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFilter();
  initScrollAnims();
  initSmoothScroll();
  initHeaderScroll();
});