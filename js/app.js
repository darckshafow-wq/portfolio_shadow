/* ============================================================
   DARK SHADOW - PORTFOLIO ENGINE (js/app.js)
   ============================================================ */

let currentLang = getInitialLanguage();
let activeProjectModalId = null;
let lastModalTrigger = null;

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch (_) {
    // Ignore storage access errors
  }
  return 'fr';
}

function saveLanguage(lang) {
  try {
    localStorage.setItem('portfolio_lang', lang);
  } catch (_) {
    // Ignore storage access errors
  }
}

function getNestedString(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

function t(path) {
  const dict = typeof i18nStrings !== 'undefined' ? (i18nStrings[currentLang] || i18nStrings.fr) : null;
  return dict ? (getNestedString(dict, path) ?? path) : path;
}

function getActivePortfolioData() {
  if (typeof portfolioDataByLang === 'undefined') return null;
  return portfolioDataByLang[currentLang] || portfolioDataByLang.fr;
}

/* ============================================================
   BOOTSTRAPPING & BFCACHE SAFETY
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  applyTranslations();

  if (document.body.classList.contains('landing-page')) {
    initTypewriter('Dark Shadow');
    initLandingParallax();
  }

  if (document.body.classList.contains('portfolio-page')) {
    renderPortfolioSections();
    initModalEvents();
    initNavbar();
    initMobileMenu();
    initScrollSpy();
    initContactCopyAndForm();
    initVisitorCounter();
    initScrollReveal();
    initSkillBarObservers();
    initCounterObservers();
  }

  initPageTransitions();
});

// Clear transition state when navigating back via browser bfcache
window.addEventListener('pageshow', () => {
  document.body.classList.remove('is-exiting', 'is-entering');
});

/* ============================================================
   LANGUAGE SWITCHER (FR / EN)
   ============================================================ */

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (!nextLang || nextLang === currentLang) return;
      setLanguage(nextLang);
    });
  });
}

function setLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'fr';
  saveLanguage(currentLang);
  applyTranslations();

  if (document.body.classList.contains('portfolio-page')) {
    renderPortfolioSections();
    // Re-observe dynamically re-rendered cards & immediately show visible ones
    initScrollReveal();
    initSkillBarObservers();
    initCounterObservers();
    updateVisitorCounterLabel();

    if (activeProjectModalId) {
      openProjectModal(activeProjectModalId, false);
    }
  }
}

function applyTranslations() {
  document.documentElement.lang = currentLang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key);
    if (translated) el.textContent = translated;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const translated = t(key);
    if (translated) el.innerHTML = translated;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const translated = t(key);
    if (translated) el.setAttribute('placeholder', translated);
  });

  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-label', expanded ? t('nav.closeMenu') : t('nav.openMenu'));
  }

  const closeModalBtn = document.getElementById('modal-close-btn');
  if (closeModalBtn) {
    closeModalBtn.setAttribute('aria-label', t('projects.closeModal'));
  }
}

/* ============================================================
   LANDING PAGE ANIMATIONS (TYPEWRITER, PARALLAX, TRANSITIONS)
   ============================================================ */

function initTypewriter(fullText) {
  const target = document.getElementById('typing-name');
  const caret = document.getElementById('typing-caret');
  if (!target) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    target.textContent = fullText;
    if (caret) caret.classList.add('is-done');
    return;
  }

  target.textContent = '';
  let index = 0;

  setTimeout(() => {
    const step = () => {
      index += 1;
      target.textContent = fullText.slice(0, index);
      if (index < fullText.length) {
        setTimeout(step, 75);
      } else if (caret) {
        caret.classList.add('is-done');
      }
    };
    step();
  }, 420);
}

function initLandingParallax() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const bg = document.querySelector('.landing-bg');
  const icons = document.querySelector('.floating-icons');
  if (prefersReduced || !finePointer || !bg) return;

  let rafId = null;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener('mousemove', (e) => {
    if (document.body.classList.contains('is-exiting')) return;
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;

    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        bg.style.transform = `scale(1.03) translate3d(${targetX * -10}px, ${targetY * -8}px, 0)`;
        if (icons) {
          icons.style.transform = `translate3d(${targetX * 14}px, ${targetY * 10}px, 0)`;
        }
        rafId = null;
      });
    }
  }, { passive: true });
}

function initPageTransitions() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.transition-link').forEach(link => {
    link.addEventListener('click', function (e) {
      const targetUrl = this.getAttribute('href');
      if (!targetUrl || targetUrl.startsWith('#')) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      e.preventDefault();
      if (prefersReduced) {
        window.location.href = targetUrl;
        return;
      }

      document.body.classList.add('is-exiting');
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 450);
    });
  });
}

/* ============================================================
   NAVBAR, SCROLL-SPY & MOBILE MENU
   ============================================================ */

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const updateNavbar = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };

  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;

  const setMenuState = (open) => {
    links.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? t('nav.closeMenu') : t('nav.openMenu'));

    const icon = toggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars', !open);
      icon.classList.toggle('fa-times', open);
    }
  };

  toggle.addEventListener('click', () => {
    setMenuState(!links.classList.contains('active'));
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('active')) {
      setMenuState(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (links.classList.contains('active') && !links.contains(e.target) && !toggle.contains(e.target)) {
      setMenuState(false);
    }
  });
}

function initScrollSpy() {
  const sectionIds = ['bio', 'skills', 'projects', 'contact'];
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-section]'));
  if (navLinks.length === 0) return;

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 180;
    let activeId = sectionIds[0];

    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section && section.offsetTop <= scrollPos) {
        activeId = id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = 'contact';
    }

    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === activeId);
    });
  };

  updateActiveLink();
  window.addEventListener('scroll', updateActiveLink, { passive: true });
}

/* ============================================================
   DYNAMIC PORTFOLIO SECTIONS RENDERING
   ============================================================ */

function renderPortfolioSections() {
  injectBio();
  injectStats();
  injectSkills();
  renderProjects();
  injectContact();
}

function injectBio() {
  const data = getActivePortfolioData()?.bio;
  const container = document.getElementById('bio-content');
  if (!data || !container) return;

  container.innerHTML = `
    <h3>${t('bio.heading')}</h3>
    <p>${data.short}</p>
    <p>${data.long}</p>
    <div class="bio-tags">
      ${data.tags.map(tag => `<span class="bio-tag">${tag}</span>`).join('')}
    </div>
  `;
}

function injectStats() {
  const stats = getActivePortfolioData()?.stats;
  const container = document.getElementById('stats-grid');
  if (!stats || !container) return;

  container.innerHTML = stats.map((stat, idx) => {
    const strVal = String(stat.number || '');
    const hasDigits = /\d/.test(strVal);

    if (hasDigits) {
      const rawNumber = parseInt(strVal.replace(/[^0-9]/g, ''), 10) || 0;
      const suffix = strVal.replace(/[0-9]/g, '');

      return `
        <div class="stat-card reveal-item" style="--reveal-delay: ${idx * 75}ms;">
          <div class="stat-label">${stat.label}</div>
          <div class="stat-number" data-target="${rawNumber}" data-suffix="${suffix}">0</div>
          <div class="stat-desc">${stat.desc || ''}</div>
        </div>
      `;
    }

    return `
      <div class="stat-card reveal-item" style="--reveal-delay: ${idx * 75}ms;">
        <div class="stat-label">${stat.label}</div>
        <div class="stat-number static-stat">${strVal}</div>
        <div class="stat-desc">${stat.desc || ''}</div>
      </div>
    `;
  }).join('');
}

function injectSkills() {
  const skills = getActivePortfolioData()?.skills;
  const container = document.getElementById('skills-grid');
  if (!skills || !container) return;

  container.innerHTML = skills.map((skill, idx) => `
    <div class="skill-card reveal-item" style="--reveal-delay: ${(idx % 3) * 70}ms;">
      <div class="skill-header">
        <span class="skill-title-group">
          <span class="skill-icon"><i class="${skill.icon || 'fas fa-code'}"></i></span>
          <span class="skill-name">${skill.name}</span>
        </span>
        <span class="skill-percent">${skill.percent}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-progress" data-progress="${skill.percent}"></div>
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  const projectsList = getActivePortfolioData()?.projects;
  if (!projectsGrid || !projectsList) return;

  projectsGrid.innerHTML = projectsList.map((project, idx) => {
    const statusClass = project.isDeployed ? 'status-deployed' : 'status-pending';

    return `
      <article class="project-card reveal-item" data-id="${project.id}" style="--reveal-delay: ${(idx % 3) * 70}ms;">
        <div class="project-visual" style="--card-accent: ${project.accent || 'rgba(56, 189, 248, 0.25)'};">
          <div class="project-visual-grid" aria-hidden="true"></div>
          <span class="project-badge">${project.badge || project.type}</span>
          ${project.status ? `<span class="project-status-badge ${statusClass}">${project.status}</span>` : ''}
          <div class="project-visual-icon" aria-hidden="true">
            <i class="${project.icon || 'fas fa-code'}"></i>
          </div>
        </div>
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.subtitle || ''}</p>
          <div class="project-tags">
            ${project.tags ? project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('') : ''}
          </div>
          <button class="btn-open-modal" type="button" aria-label="${t('projects.detailsBtn')} — ${project.title}">
            <span>${t('projects.detailsBtn')}</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function injectContact() {
  const data = getActivePortfolioData()?.contact;
  const infoContainer = document.getElementById('contact-info');
  if (!data || !infoContainer) return;

  infoContainer.innerHTML = `
    <h3>${t('contact.heading')}</h3>
    <p>${t('contact.intro')}</p>
    <div class="contact-item">
      <div class="contact-item-main">
        <span class="contact-item-icon"><i class="fas fa-envelope"></i></span>
        <span class="contact-item-text">${data.email}</span>
      </div>
      <button type="button" class="btn-copy-email" data-email="${data.email}">
        <i class="far fa-copy"></i>
        <span>${t('contact.copy')}</span>
      </button>
    </div>
    <div class="contact-item">
      <div class="contact-item-main">
        <span class="contact-item-icon"><i class="fas fa-map-marker-alt"></i></span>
        <span class="contact-item-text">${data.location}</span>
      </div>
    </div>
    <div class="social-links">
      ${data.socials.map(s => `
        <a href="${s.url}" title="${s.name}" aria-label="${s.name}" target="_blank" rel="noopener noreferrer">
          <i class="${s.icon}"></i>
        </a>
      `).join('')}
    </div>
  `;
}

/* ============================================================
   PROJECT MODAL
   ============================================================ */

function initModalEvents() {
  const projectsGrid = document.getElementById('projects-grid');
  const modal = document.getElementById('project-modal');
  const closeModalBtn = document.getElementById('modal-close-btn');
  if (!projectsGrid || !modal) return;

  projectsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    lastModalTrigger = card.querySelector('.btn-open-modal') || card;
    openProjectModal(card.dataset.id, true);
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeProjectModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-overlay')) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeProjectModal();
    }
  });
}

function openProjectModal(projectId, shouldFocus = true) {
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-dynamic-content');
  const projectsList = getActivePortfolioData()?.projects;
  if (!modal || !modalBody || !projectsList) return;

  const project = projectsList.find(p => String(p.id) === String(projectId));
  if (!project) return;

  activeProjectModalId = project.id;
  const statusClass = project.isDeployed ? 'status-deployed' : 'status-pending';
  const hasLive = Boolean(project.live && project.live !== '#');
  const hasCode = Boolean(project.code && project.code !== '#');

  modalBody.innerHTML = `
    <div class="project-detail-wrapper">
      <header class="detail-header">
        <div class="detail-badge-group">
          <span class="detail-badge">${project.badge || project.type}</span>
          ${project.status ? `<span class="detail-status ${statusClass}">${project.status}</span>` : ''}
        </div>
        <h2 class="detail-title" id="modal-title">${project.title}</h2>
        ${project.subtitle ? `<p class="detail-subtitle">${project.subtitle}</p>` : ''}
      </header>

      <div class="detail-banner" style="--card-accent: ${project.accent || 'rgba(56, 189, 248, 0.25)'};">
        <div class="project-visual-grid" aria-hidden="true"></div>
        <div class="project-visual-icon" aria-hidden="true">
          <i class="${project.icon || 'fas fa-code'}"></i>
        </div>
      </div>

      <div class="detail-meta-grid">
        <div class="meta-box">
          <span class="meta-title">${t('projects.roleLabel')}</span>
          <span class="meta-value">${project.role}</span>
        </div>
        <div class="meta-box">
          <span class="meta-title">${t('projects.typeLabel')}</span>
          <span class="meta-value">${project.type}</span>
        </div>
        <div class="meta-box meta-full">
          <span class="meta-title">${t('projects.techLabel')}</span>
          <div class="tech-tags">
            ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="detail-body">
        <section class="detail-section">
          <h3><i class="fa-solid fa-circle-info"></i> ${t('projects.aboutTitle')}</h3>
          <p>${project.about}</p>
        </section>

        ${project.features && project.features.length > 0 ? `
          <section class="detail-section">
            <h3><i class="fa-solid fa-list-check"></i> ${t('projects.featuresTitle')}</h3>
            <ul class="detail-features">
              ${project.features.map(f => `<li><i class="fa-solid fa-check"></i> ${f}</li>`).join('')}
            </ul>
          </section>
        ` : ''}
      </div>

      <footer class="detail-actions">
        ${hasLive || hasCode ? `
          <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
            ${hasLive ? `
              <a href="${project.live}" class="btn-primary" target="_blank" rel="noopener noreferrer">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> ${t('projects.liveBtn')}
              </a>
            ` : ''}
            ${hasCode ? `
              <a href="${project.code}" class="btn-secondary" target="_blank" rel="noopener noreferrer">
                <i class="fa-brands fa-github"></i> ${t('projects.codeBtn')}
              </a>
            ` : ''}
          </div>
        ` : `
          <span class="detail-private-note">
            <i class="fas fa-lock"></i> ${t('projects.privateNote')}
          </span>
        `}
      </footer>
    </div>
  `;

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (shouldFocus) {
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  activeProjectModalId = null;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    lastModalTrigger.focus();
    lastModalTrigger = null;
  }
}

/* ============================================================
   CONFLICT-FREE SCROLL REVEAL, SKILL BARS & COUNTERS
   ============================================================ */

function markRevealed(el) {
  el.classList.add('active');
  const finishReveal = () => {
    el.classList.add('is-revealed');
  };

  el.addEventListener('transitionend', (e) => {
    if (e.target === el && (e.propertyName === 'opacity' || e.propertyName === 'transform')) {
      finishReveal();
    }
  }, { once: true });

  // Safety fallback in case transitionend doesn't fire (e.g., reduced motion)
  setTimeout(finishReveal, 850);
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-item:not(.active)');
  if (elements.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach(el => {
      el.classList.add('active', 'is-revealed');
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        markRevealed(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -30px 0px'
  });

  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0) {
      // Already scrolled past (e.g. direct #anchor load): reveal immediately
      el.classList.add('active', 'is-revealed');
    } else if (rect.top < window.innerHeight * 0.96) {
      // Currently visible in initial viewport: animate smoothly after first paint
      requestAnimationFrame(() => {
        requestAnimationFrame(() => markRevealed(el));
      });
    } else {
      observer.observe(el);
    }
  });
}

function initSkillBarObservers() {
  const skillCards = document.querySelectorAll('.skill-card');
  if (skillCards.length === 0) return;

  const fillBar = (card) => {
    const bar = card.querySelector('.skill-progress');
    if (!bar) return;
    const val = bar.dataset.progress || '0';
    bar.style.width = val.includes('%') ? val : `${val}%`;
  };

  if (!('IntersectionObserver' in window)) {
    skillCards.forEach(fillBar);
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        fillBar(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  skillCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      requestAnimationFrame(() => fillBar(card));
    } else {
      observer.observe(card);
    }
  });
}

function initCounterObservers() {
  const statCards = document.querySelectorAll('.stat-card');
  if (statCards.length === 0) return;

  const animateCardCounter = (card) => {
    const counter = card.querySelector('.stat-number:not(.static-stat)');
    if (!counter || counter.dataset.animated === 'true') return;
    counter.dataset.animated = 'true';

    const target = parseInt(counter.getAttribute('data-target') || '0', 10);
    const suffix = counter.getAttribute('data-suffix') || '';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      counter.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(easeOut * target);

      counter.textContent = `${current}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(update);
  };

  if (!('IntersectionObserver' in window)) {
    statCards.forEach(animateCardCounter);
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCardCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  statCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      animateCardCounter(card);
    } else {
      observer.observe(card);
    }
  });
}

/* ============================================================
   CONTACT INTERACTIONS & VISITOR COUNTER
   ============================================================ */

function initContactCopyAndForm() {
  const contactInfo = document.getElementById('contact-info');
  if (contactInfo) {
    contactInfo.addEventListener('click', async (e) => {
      const btn = e.target.closest('.btn-copy-email');
      if (!btn) return;
      const email = btn.dataset.email;
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        btn.classList.add('copied');
        const label = btn.querySelector('span');
        if (label) label.textContent = t('contact.copied');
        setTimeout(() => {
          btn.classList.remove('copied');
          if (label) label.textContent = t('contact.copy');
        }, 2000);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = document.getElementById('contact-submit-btn');
      if (!btn) return;

      btn.textContent = t('contact.sent');
      btn.classList.add('is-sent');

      setTimeout(() => {
        btn.classList.remove('is-sent');
        btn.textContent = t('contact.submit');
        form.reset();
      }, 2800);
    });
  }
}

let cachedVisitCount = null;

function updateVisitorCounterLabel() {
  const label = document.getElementById('visit-label');
  const countSpan = document.getElementById('visit-count');
  if (label) label.textContent = t('footer.visits');
  if (countSpan && cachedVisitCount !== null) {
    const locale = currentLang === 'en' ? 'en-US' : 'fr-FR';
    countSpan.textContent = Number(cachedVisitCount).toLocaleString(locale);
  }
}

function initVisitorCounter() {
  const footer = document.querySelector('.footer');
  if (!footer) return;

  let counterDiv = footer.querySelector('.visitor-counter');
  if (!counterDiv) {
    counterDiv = document.createElement('div');
    counterDiv.className = 'visitor-counter';
    counterDiv.innerHTML = `<i class="fas fa-eye"></i> <span id="visit-label">${t('footer.visits')}</span> : <span id="visit-count">...</span>`;
    footer.appendChild(counterDiv);
  }

  const namespace = 'darkshadow_portfolio';
  const key = 'visits';

  fetch(`https://api.counterapi.dev/v1/${namespace}/${key}/up`)
    .then(res => res.json())
    .then(data => {
      if (data && data.count !== undefined) {
        cachedVisitCount = data.count;
        updateVisitorCounterLabel();
      }
    })
    .catch(() => {
      let localCount = parseInt(localStorage.getItem('page_visits') || '120', 10) + 1;
      localStorage.setItem('page_visits', localCount.toString());
      cachedVisitCount = localCount;
      updateVisitorCounterLabel();
    });
}
