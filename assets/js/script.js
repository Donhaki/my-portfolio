/**
 * HAKI PORTFOLIO â€” Scripts
 * Handles: mobile nav, header scroll, anchor scrolling,
 * active nav link, reveal-on-scroll, magnetic button, back-to-top, footer year.
 */

(() => {
  'use strict';

  // ---------- HEADER SCROLL ----------
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (backToTop) backToTop.classList.toggle('show', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- MOBILE NAV ----------
  const navToggle = document.getElementById('navToggle');
  const navToggleIcon = document.getElementById('navToggleIcon');
  const navMenu = document.getElementById('navMenu');

  function setNav(open) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (navToggleIcon) {
      navToggleIcon.className = open ? 'bi bi-x-lg' : 'bi bi-list';
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('open');
      setNav(!isOpen);
    });
  }

  // Close menu when a nav link is clicked
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setNav(false));
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu || !navToggle) return;
    const open = navMenu.classList.contains('open');
    if (open && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      setNav(false);
    }
  });

  // ---------- ACTIVE NAV LINK ON SCROLL ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  function updateActiveLink() {
    const offset = 120;
    let currentId = '';
    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      const match = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', match);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // ---------- REVEAL ON SCROLL ----------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // ---------- BACK TO TOP ----------
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- ANCHOR SCROLL (accounts for fixed header) ----------
  function scrollToSection(target) {
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      scrollToSection(target);
      history.pushState(null, '', href);
    });
  });

  // ---------- MAGNETIC CONTACT BUTTON ----------
  const magneticBtn = document.getElementById('contactMeBtn');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (magneticBtn && finePointer && !reducedMotion) {
    const magneticIcon = magneticBtn.querySelector('.chat-typing-icon, i');
    const strength = 0.28;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = null;

    function paintMagnet() {
      currentX = targetX;
      currentY = targetY;
      magneticBtn.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      if (magneticIcon) {
        magneticIcon.style.transform = `translate3d(${currentX * 0.4}px, ${currentY * 0.4}px, 0)`;
      }
      frame = null;
    }

    function queueMagnet() {
      if (frame === null) frame = requestAnimationFrame(paintMagnet);
    }

    magneticBtn.addEventListener('mousemove', (e) => {
      // Use the untransformed centre so the effect doesn't drift as the button moves.
      const rect = magneticBtn.getBoundingClientRect();
      const centreX = rect.left - currentX + rect.width / 2;
      const centreY = rect.top - currentY + rect.height / 2;
      targetX = (e.clientX - centreX) * strength;
      targetY = (e.clientY - centreY) * strength - 2;
      queueMagnet();
    });

    magneticBtn.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
      queueMagnet();
    });
  }

  // ---------- PROJECT GALLERY ----------
  const gallery = document.getElementById('projectGallery');
  const track = document.getElementById('galleryTrack');
  const dotsWrap = document.getElementById('galleryDots');
  const counter = document.getElementById('galleryCounter');
  const prevBtn = document.getElementById('prevProject');
  const nextBtn = document.getElementById('nextProject');

  if (gallery && track) {
    const slides = Array.from(track.querySelectorAll('.project-card'));
    const total = slides.length;
    let current = 0;

    const pad = (n) => String(n).padStart(2, '0');

    function render() {
      track.style.transform = `translate3d(-${current * 100}%, 0, 0)`;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.inert = !active;
        slide.setAttribute('aria-hidden', String(!active));
      });
      if (dotsWrap) {
        Array.from(dotsWrap.children).forEach((dot, i) => {
          const active = i === current;
          dot.classList.toggle('active', active);
          if (active) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      }
      if (counter) counter.textContent = `${pad(current + 1)} / ${pad(total)}`;
    }

    function goTo(index) {
      current = ((index % total) + total) % total;
      render();
    }

    if (dotsWrap && total > 1) {
      slides.forEach((slide, i) => {
        const title = slide.querySelector('h3')?.textContent.trim() || `Project ${i + 1}`;
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'gallery-dot';
        dot.setAttribute('aria-label', `Go to project ${i + 1}: ${title}`);
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

    gallery.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(current - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(current + 1);
      }
    });

    // Swipe support on touch devices
    const stage = gallery.querySelector('.gallery-stage');
    if (stage) {
      let startX = 0;
      stage.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].clientX;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const delta = e.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 50) goTo(current + (delta < 0 ? 1 : -1));
      }, { passive: true });
    }

    render();
  }

  // ---------- FOOTER YEAR ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- CONTACT FORM (opens Gmail compose directly) ----------
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      const to = 'matthewvegba@gmail.com';
      const mailSubject = encodeURIComponent(subject || `Portfolio message from ${name}`);
      const mailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${mailSubject}&body=${mailBody}`;

      const opened = window.open(gmailUrl, '_blank', 'noopener');
      if (!opened) window.location.href = gmailUrl;

      const status = document.getElementById('formStatus');
      if (status) {
        status.textContent = 'Opening Gmail â€” your message is ready to send.';
        status.classList.add('show');
      }
      form.reset();
    });
  }
})();