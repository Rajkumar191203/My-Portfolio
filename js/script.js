/* ==========================================================================
   R. Rajkumar — Portfolio Script
   Vanilla JavaScript only. No frameworks, no libraries.
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    setupTheme();
    setupHamburgerMenu();
    setupSmoothScrollAndActiveLink();
    setupStickyNavbarShadow();
    setupScrollTopButton();
    setupProjectFilter();
    setupContactFormValidation();
    setupScrollReveal();
    setupTypingAnimation();
    setupFooterYear();
  }

  /* ------------------------------------------------------------------
     1. Dark / Light theme toggle (persisted via localStorage)
     ------------------------------------------------------------------ */
  function setupTheme() {
    var root = document.documentElement;
    var toggleBtn = document.getElementById('themeToggle');
    var STORAGE_KEY = 'portfolio-theme';

    var savedTheme = null;
    try {
      savedTheme = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      savedTheme = null;
    }

    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    applyTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        var next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (err) {
          /* localStorage unavailable — theme still applies for this session */
        }
      });
    }

    function applyTheme(theme) {
      if (theme === 'dark') {
        root.setAttribute('data-theme', 'dark');
        if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'true');
      } else {
        root.removeAttribute('data-theme');
        if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'false');
      }
    }
  }

  /* ------------------------------------------------------------------
     2. Mobile hamburger menu with open/close animation
     ------------------------------------------------------------------ */
  function setupHamburgerMenu() {
    var hamburger = document.getElementById('hamburger');
    var navLinksWrap = document.getElementById('primaryNav');
    var navLinkItems = document.querySelectorAll('[data-nav]');

    if (!hamburger || !navLinksWrap) return;

    hamburger.addEventListener('click', function () {
      var isOpen = navLinksWrap.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    navLinkItems.forEach(function (link) {
      link.addEventListener('click', function () {
        navLinksWrap.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open navigation menu');
      });
    });
  }

  /* ------------------------------------------------------------------
     3. Smooth scrolling + active nav link while scrolling
     ------------------------------------------------------------------ */
  function setupSmoothScrollAndActiveLink() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
    var sections = navLinks
      .map(function (link) {
        var id = link.getAttribute('href');
        return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = link.getAttribute('href');
        var target = targetId ? document.querySelector(targetId) : null;
        if (target) {
          e.preventDefault();
          var navHeight = document.getElementById('navbar').offsetHeight;
          var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight + 1;
          window.scrollTo({ top: top, behavior: 'smooth' });
          history.pushState(null, '', targetId);
        }
      });
    });

    if (!sections.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = '#' + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ------------------------------------------------------------------
     4. Sticky navbar shadow on scroll
     ------------------------------------------------------------------ */
  function setupStickyNavbarShadow() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;

    function onScroll() {
      navbar.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------
     5. Scroll-to-top button
     ------------------------------------------------------------------ */
  function setupScrollTopButton() {
    var btn = document.getElementById('scrollTop');
    if (!btn) return;

    function onScroll() {
      btn.classList.toggle('is-visible', window.scrollY > 480);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
     6. Project filtering
     ------------------------------------------------------------------ */
  function setupProjectFilter() {
    var buttons = document.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.project-card');
    var emptyMsg = document.getElementById('projectsEmpty');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var filter = btn.getAttribute('data-filter');
        var visibleCount = 0;

        cards.forEach(function (card) {
          var tags = (card.getAttribute('data-tags') || '').split(',');
          var show = filter === 'all' || tags.indexOf(filter) !== -1;
          card.style.display = show ? '' : 'none';
          if (show) visibleCount++;
        });

        if (emptyMsg) emptyMsg.hidden = visibleCount !== 0;
      });
    });
  }

  /* ------------------------------------------------------------------
     7 & 8. Contact form validation with friendly messages
     ------------------------------------------------------------------ */
  function setupContactFormValidation() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var successMsg = document.getElementById('formSuccess');

    var fields = {
      name: {
        input: document.getElementById('name'),
        error: document.getElementById('nameError'),
        validate: function (value) {
          if (!value.trim()) return 'Please enter your name.';
          return '';
        }
      },
      email: {
        input: document.getElementById('email'),
        error: document.getElementById('emailError'),
        validate: function (value) {
          if (!value.trim()) return 'Please enter your email address.';
          var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!pattern.test(value.trim())) return 'Please enter a valid email address.';
          return '';
        }
      },
      phone: {
        input: document.getElementById('phone'),
        error: document.getElementById('phoneError'),
        validate: function (value) {
          if (!value.trim()) return 'Please enter your phone number.';
          var digitsOnly = value.replace(/[\s\-()+]/g, '');
          var pattern = /^\d{7,15}$/;
          if (!pattern.test(digitsOnly)) return 'Please enter a valid phone number.';
          return '';
        }
      },
      subject: {
        input: document.getElementById('subject'),
        error: document.getElementById('subjectError'),
        validate: function (value) {
          if (!value.trim()) return 'Please enter a subject.';
          return '';
        }
      },
      message: {
        input: document.getElementById('message'),
        error: document.getElementById('messageError'),
        validate: function (value) {
          if (!value.trim()) return 'Please enter a message.';
          return '';
        }
      }
    };

    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      if (!field.input) return;
      field.input.addEventListener('blur', function () {
        validateField(key);
      });
      field.input.addEventListener('input', function () {
        if (field.input.closest('.form-group').classList.contains('has-error')) {
          validateField(key);
        }
      });
    });

    function validateField(key) {
      var field = fields[key];
      var message = field.validate(field.input.value);
      var group = field.input.closest('.form-group');
      if (message) {
        group.classList.add('has-error');
        field.error.textContent = message;
      } else {
        group.classList.remove('has-error');
        field.error.textContent = '';
      }
      return !message;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (successMsg) successMsg.hidden = true;

      var allValid = Object.keys(fields).reduce(function (valid, key) {
        var fieldValid = validateField(key);
        return valid && fieldValid;
      }, true);

      if (!allValid) {
        var firstError = form.querySelector('.has-error input, .has-error textarea');
        if (firstError) firstError.focus();
        return;
      }

      /* No backend — simulate a successful submission. */
      form.reset();
      if (successMsg) successMsg.hidden = false;
    });
  }

  /* ------------------------------------------------------------------
     9. Scroll reveal animations + animated stat counters
     ------------------------------------------------------------------ */
  function setupScrollReveal() {
    var revealEls = document.querySelectorAll('[data-reveal]');
    var statNums = document.querySelectorAll('.stat-card__num');

    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      revealEls.forEach(function (el) { revealObserver.observe(el); });

      var countObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      statNums.forEach(function (num) { countObserver.observe(num); });
    } else {
      /* Fallback: show everything immediately */
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      statNums.forEach(function (num) { animateCount(num); });
    }
  }

  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 900;
    var startTime = null;

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var value = Math.floor(progress * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    window.requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------
     10. Typing animation for hero role
     ------------------------------------------------------------------ */
  function setupTypingAnimation() {
    var el = document.getElementById('typedRole');
    if (!el) return;

    var roles = [
      'Java Full Stack Developer',
      'Java Developer',
      'Software Developer',
      'Trainee Software Engineer'
    ];

    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      el.textContent = roles[0];
      return;
    }

    var roleIndex = 0;
    var charIndex = 0;
    var isDeleting = false;
    var typeSpeed = 70;
    var deleteSpeed = 40;
    var pauseAfterType = 1400;
    var pauseAfterDelete = 300;

    function tick() {
      var currentRole = roles[roleIndex];

      if (!isDeleting) {
        charIndex++;
        el.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          window.setTimeout(tick, pauseAfterType);
          return;
        }
        window.setTimeout(tick, typeSpeed);
      } else {
        charIndex--;
        el.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tick, pauseAfterDelete);
          return;
        }
        window.setTimeout(tick, deleteSpeed);
      }
    }

    window.setTimeout(tick, typeSpeed);
  }

  /* ------------------------------------------------------------------
     11. Current year in footer
     ------------------------------------------------------------------ */
  function setupFooterYear() {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

})();
