// Sriscart Technologies Pvt. Ltd. - Main JavaScript
// AI-Native Software Development Company

// ===== PARTICLE CANVAS =====
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles.forEach(p => {
      p.x = Math.max(0, Math.min(canvas.width, p.x));
      p.y = Math.max(0, Math.min(canvas.height, p.y));
    });
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 60;
  const COLORS = ['rgba(14,165,233,', 'rgba(99,102,241,', 'rgba(16,185,129,'];

  function createParticle() {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1,
      alpha: Math.random() * 0.4 + 0.1,
      color: color
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(createParticle());

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(14,165,233,' + (0.08 * (1 - dist / 120)) + ')';
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
})();

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', function() {
  if (navbar) {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  // Back to top
  const btn = document.getElementById('back-to-top');
  if (btn) {
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }
}, { passive: true });

// ===== MOBILE MENU =====
let menuOpen = false;
function toggleMobileMenu() {
  menuOpen = !menuOpen;
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('nav-overlay');
  const icon = document.getElementById('hamburger-icon');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  if (menu) menu.classList.toggle('active', menuOpen);
  if (overlay) overlay.classList.toggle('active', menuOpen);
  if (icon) {
    icon.className = menuOpen ? 'fas fa-times' : 'fas fa-bars';
  }
  if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', String(menuOpen));
  document.body.style.overflow = menuOpen ? 'hidden' : '';
}
function closeMobileMenu() {
  menuOpen = false;
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('nav-overlay');
  const icon = document.getElementById('hamburger-icon');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  if (menu) menu.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  if (icon) icon.className = 'fas fa-bars';
  if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
const navOverlay = document.getElementById('nav-overlay');
if (navOverlay) navOverlay.addEventListener('click', closeMobileMenu);
window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && menuOpen) closeMobileMenu();
});

// ===== SMOOTH SCROLL =====
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current);
    }, 16);
  });
}

// ===== INTERSECTION OBSERVER - REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// Counter trigger via Intersection Observer
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.getElementById('stats-section');
if (statsSection) statsObserver.observe(statsSection);

// ===== TOAST NOTIFICATION =====
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast-banner');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 3500);
}

function handleSocialClick(e, platform) {
  e.preventDefault();
  showToast('Sriscart Technologies Pvt. Ltd. ' + platform + ' link coming soon — reach us via WhatsApp or Email!');
}

// ===== CONTACT & INTERNSHIP FORM VALIDATION =====
let formSuccessTimer;
let internSuccessTimer;
let lastInternshipSummary = '';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s-]{7,18}$/;

function isValidOptionalHttpUrl(val) {
  if (!val) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch (err) {
    return false;
  }
}

const FIELD_RULES = {
  'form-name': {
    errId: 'err-name',
    check: el => (el.value.trim().length < 2 ? 'Please enter your full name (at least 2 characters).' : '')
  },
  'form-email': {
    errId: 'err-email',
    check: el => (!EMAIL_PATTERN.test(el.value.trim()) ? 'Please enter a valid email address.' : '')
  },
  'form-service': {
    errId: 'err-service',
    check: el => (!el.value.trim() ? 'Please select a service.' : '')
  },
  'form-message': {
    errId: 'err-message',
    check: el => (el.value.trim().length < 5 ? 'Please share a brief overview of your project (at least 5 characters).' : '')
  },
  'intern-name': {
    errId: 'err-intern-name',
    check: el => (el.value.trim().length < 2 ? 'Please enter your full name (at least 2 characters).' : '')
  },
  'intern-email': {
    errId: 'err-intern-email',
    check: el => (!EMAIL_PATTERN.test(el.value.trim()) ? 'Please enter a valid student or personal email address.' : '')
  },
  'intern-phone': {
    errId: 'err-intern-phone',
    check: el => (!PHONE_PATTERN.test(el.value.trim()) ? 'Please enter a valid phone or WhatsApp number.' : '')
  },
  'intern-role': {
    errId: 'err-intern-role',
    check: el => (!el.value.trim() ? 'Please select an internship track.' : '')
  },
  'intern-college': {
    errId: 'err-intern-college',
    check: el => (el.value.trim().length < 3 ? 'Please enter your college/university name and academic year.' : '')
  },
  'intern-start': {
    errId: 'err-intern-start',
    check: el => (!el.value.trim() ? 'Please select your preferred joining window.' : '')
  },
  'intern-skills': {
    errId: 'err-intern-skills',
    check: el => (el.value.trim().length < 2 ? 'Please list your primary technical or design skills.' : '')
  },
  'intern-portfolio': {
    errId: 'err-intern-portfolio',
    check: el => (!isValidOptionalHttpUrl(el.value.trim()) ? 'Please enter a valid URL starting with https:// or http://.' : '')
  },
  'intern-motivation': {
    errId: 'err-intern-motivation',
    check: el => (el.value.trim().length < 15 ? 'Please tell us briefly why you want to join (at least 15 characters).' : '')
  },
  'intern-terms-agree': {
    errId: 'err-intern-terms',
    check: el => (!el.checked ? 'You must accept the Internship Terms & Conditions to apply.' : '')
  }
};

function setFieldError(inputEl, errEl, message) {
  if (!inputEl || !errEl) return;
  if (message) {
    inputEl.classList.add('invalid');
    inputEl.setAttribute('aria-invalid', 'true');
    errEl.textContent = message;
    errEl.classList.add('visible');
  } else {
    inputEl.classList.remove('invalid');
    inputEl.removeAttribute('aria-invalid');
    errEl.textContent = '';
    errEl.classList.remove('visible');
  }
}

function validateField(fieldId) {
  const rule = FIELD_RULES[fieldId];
  const el = document.getElementById(fieldId);
  if (!rule || !el) return true;
  const errEl = document.getElementById(rule.errId);
  const errorMsg = rule.check(el);
  setFieldError(el, errEl, errorMsg);
  return !errorMsg;
}

function validateFormFields(fieldIds) {
  let firstInvalid = null;
  fieldIds.forEach(id => {
    const ok = validateField(id);
    if (!ok && !firstInvalid) firstInvalid = document.getElementById(id);
  });
  if (firstInvalid) {
    firstInvalid.focus();
    return false;
  }
  return true;
}

function setDispatchLinks(emailLink, whatsappLink, subject, summaryBody) {
  if (emailLink) {
    emailLink.href =
      'mailto:contact@sriscart.live?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(summaryBody);
  }
  if (whatsappLink) {
    whatsappLink.href =
      'https://wa.me/919415461062?text=' + encodeURIComponent(summaryBody);
  }
}

Object.keys(FIELD_RULES).forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  const eventName = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
  el.addEventListener(eventName, () => {
    if (el.classList.contains('invalid')) validateField(id);
  });
});

function handleFormSubmit(e) {
  e.preventDefault();
  const fieldIds = ['form-name', 'form-email', 'form-service', 'form-message'];
  if (!validateFormFields(fieldIds)) return;

  const name = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();
  const phone = document.getElementById('form-phone').value.trim();
  const service = document.getElementById('form-service').value.trim();
  const budget = document.getElementById('form-budget').value.trim() || 'Not specified';
  const message = document.getElementById('form-message').value.trim();

  const btn = document.getElementById('submit-btn');
  const btnText = document.getElementById('btn-text');
  const btnIcon = document.getElementById('btn-icon');
  const successMsg = document.getElementById('form-success');
  const successText = document.getElementById('form-success-text');
  const emailLink = document.getElementById('success-email-link');
  const whatsappLink = document.getElementById('success-whatsapp-link');

  const summaryBody =
    'Hello Sriscart Technologies Pvt. Ltd.,\n\n' +
    'Name: ' + name + '\n' +
    'Email: ' + email + '\n' +
    (phone ? 'Phone: ' + phone + '\n' : '') +
    'Service: ' + service + '\n' +
    'Budget: ' + budget + '\n\n' +
    'Project Details:\n' + message;

  setDispatchLinks(emailLink, whatsappLink, 'Project Inquiry (' + service + ') - ' + name, summaryBody);

  btn.classList.add('loading');
  btnText.textContent = 'Preparing Inquiry...';
  btnIcon.className = 'fas fa-spinner fa-spin';
  btn.disabled = true;

  clearTimeout(formSuccessTimer);
  setTimeout(() => {
    btn.classList.remove('loading');
    btnText.textContent = 'Send Message';
    btnIcon.className = 'fas fa-paper-plane';
    btn.disabled = false;
    if (successText) {
      successText.textContent =
        'Thanks, ' + name + '! Your ' + service + ' inquiry is ready — send it instantly via Email or WhatsApp below.';
    }
    successMsg.style.display = 'flex';
    document.getElementById('contact-form').reset();
    formSuccessTimer = setTimeout(() => {
      successMsg.style.display = 'none';
    }, 15000);
  }, 600);
}

// ===== INTERNSHIP APPLICATION =====
function selectInternshipRole(roleName) {
  const roleSelect = document.getElementById('intern-role');
  if (roleSelect) {
    roleSelect.value = roleName;
    validateField('intern-role');
  }
  scrollToSection('internship-apply');
  setTimeout(() => {
    const nameInput = document.getElementById('intern-name');
    if (nameInput) nameInput.focus();
  }, 450);
}

function handleInternshipSubmit(e) {
  e.preventDefault();
  const fieldIds = [
    'intern-name',
    'intern-email',
    'intern-phone',
    'intern-role',
    'intern-college',
    'intern-start',
    'intern-skills',
    'intern-portfolio',
    'intern-motivation',
    'intern-terms-agree'
  ];
  if (!validateFormFields(fieldIds)) return;

  const name = document.getElementById('intern-name').value.trim();
  const email = document.getElementById('intern-email').value.trim();
  const phone = document.getElementById('intern-phone').value.trim();
  const role = document.getElementById('intern-role').value.trim();
  const college = document.getElementById('intern-college').value.trim();
  const start = document.getElementById('intern-start').value.trim();
  const skills = document.getElementById('intern-skills').value.trim();
  const portfolio = document.getElementById('intern-portfolio').value.trim() || 'Not provided';
  const motivation = document.getElementById('intern-motivation').value.trim();

  const btn = document.getElementById('intern-submit-btn');
  const btnText = document.getElementById('intern-btn-text');
  const btnIcon = document.getElementById('intern-btn-icon');
  const successMsg = document.getElementById('intern-form-success');
  const successText = document.getElementById('intern-success-text');
  const emailLink = document.getElementById('intern-email-link');
  const whatsappLink = document.getElementById('intern-whatsapp-link');

  lastInternshipSummary =
    'Internship Application - Sriscart Technologies Pvt. Ltd. (3-Month On-Site)\n\n' +
    'Applicant Name: ' + name + '\n' +
    'Email: ' + email + '\n' +
    'Phone / WhatsApp: ' + phone + '\n' +
    'Preferred Track: ' + role + '\n' +
    'Duration & Mode: 3 Months (On-Site)\n' +
    'College & Year: ' + college + '\n' +
    'Joining Window: ' + start + '\n' +
    'Primary Skills: ' + skills + '\n' +
    'Portfolio / GitHub: ' + portfolio + '\n' +
    'Terms & Conditions Accepted: Yes\n\n' +
    'Motivation:\n' + motivation;

  setDispatchLinks(
    emailLink,
    whatsappLink,
    '3-Month On-Site Internship Application (' + role + ') - ' + name,
    lastInternshipSummary
  );

  btn.classList.add('loading');
  btnText.textContent = 'Preparing Application...';
  btnIcon.className = 'fas fa-spinner fa-spin';
  btn.disabled = true;

  clearTimeout(internSuccessTimer);
  setTimeout(() => {
    btn.classList.remove('loading');
    btnText.textContent = 'Submit Internship Application';
    btnIcon.className = 'fas fa-paper-plane';
    btn.disabled = false;
    if (successText) {
      successText.textContent =
        'Thanks, ' + name + '! Your 3-month on-site application for ' + role + ' is ready — submit via Email, WhatsApp, or Copy Details below.';
    }
    successMsg.style.display = 'flex';
    document.getElementById('internship-form').reset();
    internSuccessTimer = setTimeout(() => {
      successMsg.style.display = 'none';
    }, 30000);
  }, 600);
}

function copyInternshipSummary() {
  if (!lastInternshipSummary) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(lastInternshipSummary).then(() => {
      showToast('Internship application details copied to clipboard!');
    }).catch(() => {
      showToast('Please use Submit via Email or WhatsApp to send your application.');
    });
  } else {
    showToast('Please use Submit via Email or WhatsApp to send your application.');
  }
}

// ===== AI CHAT =====
let chatOpen = false;

const AI_RESPONSES = {
  'greeting': "Hello! Welcome to Sriscart Technologies Pvt. Ltd. 👋\n\nI can help you explore our AI-native software services, our 3-month on-site student internship program, pricing ranges, or how to get started!",
  'company': "Sriscart Technologies Pvt. Ltd. is an AI-native software development company located at DLF SEZ, Floors 8 & 9, DLF Cyber City Road, DLF Phase 3, Sector 135, Noida, 201304, India. We engineer custom mobile, web, desktop, AI, and automation systems and host 3-month on-site student internships.",
  'internship': "Sriscart Technologies Pvt. Ltd. offers a structured 3-Month On-Site Student Internship Program!\n\n• Duration: 3 Months (12 weeks)\n• Mode: On-Site at DLF SEZ, Floors 8 & 9, DLF Cyber City Road, DLF Phase 3, Sector 135, Noida, 201304, India\n• Open Tracks: Software Development, Full-Stack Development, AI & Automation, UI/UX Design, Data Science, and Mobile Application (Android / iOS)\n• Outcome: Real production experience, Completion Certificate, and Letter of Recommendation (merit-based)\n\nVisit the Internships page from the top menu to apply!",
  'terms': "Key Sriscart Internship Terms & Conditions:\n\n• Full 3-month on-site attendance commitment\n• Training engagement (stipend/unpaid status specified in Offer Letter)\n• Company IP ownership & strict confidentiality/NDA\n• Original work & professional conduct\n• Certificate & LOR awarded on successful 3-month completion\n\nFull details are in the Terms & Conditions section on the Internships page.",
  'services': "Sriscart Technologies Pvt. Ltd. offers Mobile Apps, Web Applications, Desktop Apps, AI Integration & LLMs, Task Automation, and Custom Solutions. Every service is AI-native by default!\n\nWould you like to know more about a specific service?",
  'pricing': "Our pricing is milestone-based and transparent — no surprise invoices!\n\nBudget ranges:\n• Below Rs.1 Lakh — Small tools & MVPs\n• Rs.1L–5L — Full mobile/web apps\n• Rs.5L–20L — Enterprise platforms\n• Rs.20L+ — Custom AI-native systems\n\nReach out via our contact form for a detailed quote!",
  'ai': "Sriscart Technologies Pvt. Ltd. is AI-native from the ground up! We integrate:\n• Large Language Models (GPT-4, Gemini)\n• Computer Vision & NLP\n• RAG systems & custom AI pipelines\n• Intelligent automation & chatbots\n• Predictive analytics\n\nEvery product we build has AI embedded at its core.",
  'tech': "We build with modern, battle-tested technologies including React, Next.js, Node.js, Python, FastAPI, PostgreSQL, Flutter, Docker, AWS, TensorFlow, OpenAI, and Gemini.",
  'started': "Getting started with Sriscart Technologies Pvt. Ltd. is easy!\n\n• For client projects: Fill out the Contact form and get a proposal within 24 hours.\n• For students: Visit our Internships page to apply for the 3-month on-site cohort.\n\nYou can also email contact@sriscart.live or WhatsApp us at +91 94154 61062."
};

function toggleAIChat() {
  chatOpen = !chatOpen;
  const popup = document.getElementById('ai-chat-popup');
  const floatBtn = document.getElementById('ai-float-btn');
  if (popup) popup.classList.toggle('active', chatOpen);
  if (floatBtn) floatBtn.setAttribute('aria-expanded', String(chatOpen));
  if (chatOpen) {
    setTimeout(() => {
      const input = document.getElementById('ai-chat-input');
      if (input) input.focus();
    }, 300);
  }
}

function sendSuggestion(btn) {
  const text = btn.textContent.replace(/\s+/g, ' ').trim().replace(/^[^a-zA-Z]*/, '');
  addUserMessage(text);
  btn.disabled = true;
  setTimeout(() => {
    const suggestions = document.getElementById('ai-suggestions');
    if (suggestions) suggestions.style.display = 'none';
  }, 200);
  generateResponse(text.toLowerCase());
}

function sendChatMessage() {
  const input = document.getElementById('ai-chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addUserMessage(text);
  const suggestions = document.getElementById('ai-suggestions');
  if (suggestions) suggestions.style.display = 'none';
  generateResponse(text.toLowerCase());
}

function handleChatKeydown(e) {
  if (e.key === 'Enter') sendChatMessage();
}

function addUserMessage(text) {
  const body = document.getElementById('ai-chat-body');
  const msg = document.createElement('div');
  msg.className = 'ai-msg ai-msg-user';
  msg.innerHTML = '<div class="ai-msg-bubble">' + escapeHtml(text) + '</div>';
  body.appendChild(msg);
  body.scrollTop = body.scrollHeight;
}

function addBotMessage(text) {
  const body = document.getElementById('ai-chat-body');
  const msg = document.createElement('div');
  msg.className = 'ai-msg ai-msg-bot';
  msg.innerHTML = '<div class="ai-msg-bubble" style="opacity:0.5">Thinking...</div>';
  body.appendChild(msg);
  body.scrollTop = body.scrollHeight;
  setTimeout(() => {
    const bubble = msg.querySelector('.ai-msg-bubble');
    if (!bubble) return;
    bubble.style.opacity = '1';
    bubble.innerHTML = escapeHtml(text).replace(/\n/g, '<br>');
    body.scrollTop = body.scrollHeight;
  }, 600);
}

function generateResponse(text) {
  let response = "Thanks for reaching out to Sriscart Technologies Pvt. Ltd.! Our team will get back to you shortly. For immediate assistance, please use our contact form or WhatsApp us at +91 94154 61062.\n\nIs there anything else I can help you with?";
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(text)) {
    response = AI_RESPONSES['greeting'];
  } else if (text.includes('term') || text.includes('condition') || text.includes('policy') || text.includes('nda') || text.includes('stipend') || text.includes('certificate') || text.includes('eligib')) {
    response = AI_RESPONSES['terms'];
  } else if (text.includes('intern') || text.includes('onsite') || text.includes('on-site') || text.includes('3 month') || text.includes('3-month') || text.includes('student') || text.includes('role') || text.includes('apply') || text.includes('data science') || text.includes('pandas') || text.includes('scikit') || text.includes('android') || text.includes('ios')) {
    response = AI_RESPONSES['internship'];
  } else if (text.includes('sriscart') || text.includes('company') || text.includes('who are') || text.includes('about') || text.includes('location') || text.includes('where')) {
    response = AI_RESPONSES['company'];
  } else if (text.includes('service') || text.includes('offer') || text.includes('build') || text.includes('mobile') || text.includes('web') || text.includes('desktop') || text.includes('app')) {
    response = AI_RESPONSES['services'];
  } else if (text.includes('pric') || text.includes('cost') || text.includes('budget') || text.includes('cheap') || text.includes('expensive') || text.includes('quote')) {
    response = AI_RESPONSES['pricing'];
  } else if (text.includes('ai') || text.includes('machine') || text.includes('llm') || text.includes('gpt') || text.includes('gemini') || text.includes('integrat') || text.includes('automat')) {
    response = AI_RESPONSES['ai'];
  } else if (text.includes('tech') || text.includes('stack') || text.includes('react') || text.includes('python') || text.includes('node') || text.includes('flutter')) {
    response = AI_RESPONSES['tech'];
  } else if (text.includes('start') || text.includes('begin') || text.includes('contact') || text.includes('get') || text.includes('hire')) {
    response = AI_RESPONSES['started'];
  }
  addBotMessage(response);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (chatOpen) toggleAIChat();
    if (menuOpen) closeMobileMenu();
  }
});

// ===== TECH SCROLL PAUSE ON HOVER =====
const techTrack = document.getElementById('tech-track');
if (techTrack) {
  techTrack.addEventListener('mouseenter', () => {
    techTrack.style.animationPlayState = 'paused';
  });
  techTrack.addEventListener('mouseleave', () => {
    techTrack.style.animationPlayState = 'running';
  });
}

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navTargetLinks = document.querySelectorAll('.nav-link[data-target], .mobile-nav-link[data-target]');

function updateActiveNavLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 140;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navTargetLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-target') === current);
  });
}

window.addEventListener('scroll', updateActiveNavLink, { passive: true });
updateActiveNavLink();
