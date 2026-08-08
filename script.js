/* ==========================================================================
   Vadla Niharika — Portfolio
   Vanilla JS: content data, rendering, animation, interaction
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------------
     0. DATA
     --------------------------------------------------------------------- */
  const SKILLS = [
    { name:'HTML5',        icon:'</>', level:'Core' },
    { name:'CSS3',         icon:'#',   level:'Core' },
    { name:'JavaScript',   icon:'JS',  level:'Core' },
    { name:'React',        icon:'⚛',   level:'Core' },
    { name:'Next.js',      icon:'▲',   level:'Core' },
    { name:'Tailwind CSS', icon:'~',   level:'Core' },
    { name:'AWS Cloud',    icon:'☁',   level:'Learning' },
    { name:'Node.js',      icon:'⬢',   level:'Learning' },
    { name:'Python',       icon:'🐍',  level:'Core' },
    { name:'C',            icon:'C',   level:'Core' },
    { name:'MySQL',        icon:'▤',   level:'Core' },
    { name:'MongoDB',      icon:'▥',   level:'Learning' },
    { name:'Git & GitHub', icon:'⌥',   level:'Core' },
    { name:'VS Code',      icon:'{ }', level:'Core' },
    { name:'Figma',        icon:'◈',   level:'Core' },
  ];

  const PROJECTS = [
    {
      title:'Workout Website',
      desc:'A responsive fitness site with routine builders, progress tracking layouts, and a clean, motivating visual system.',
      tech:['HTML/CSS','JavaScript'],
      features:['Responsive layout for all devices','Interactive workout cards','Progress-focused UI patterns'],
      github:'#', demo:'#',
      tags:['JavaScript','CSS']
    },
    {
      title:'Restaurant Website',
      desc:'A warm, appetite-driven restaurant site with menu browsing, table reservation UI, and smooth scroll storytelling.',
      tech:['HTML/CSS','JavaScript'],
      features:['Interactive menu filtering','Reservation form with validation','Scroll-triggered animations'],
      github:'#', demo:'#',
      tags:['JavaScript','CSS']
    },
    {
      title:'Developer Portfolio',
      desc:'An earlier iteration of my personal portfolio — the practice run that led to the site you\'re looking at right now.',
      tech:['React','CSS'],
      features:['Component-based architecture','Custom animation system','Fully responsive grid'],
      github:'#', demo:'#',
      tags:['React','CSS']
    },
    {
      title:'AI Chatbot',
      desc:'A conversational chatbot interface with a typing indicator, message history, and a prompt-driven response engine.',
      tech:['JavaScript','API'],
      features:['Real-time typing indicator','Persistent chat history','Prompt-response engine'],
      github:'#', demo:'#',
      tags:['JavaScript','AI']
    },
  ];

  const EXPERIENCE = [
    {
      period:'2025 — Present',
      role:'Frontend Developer (Self-Directed Projects)',
      org:'Independent',
      desc:'Building and shipping full frontend projects — from workout trackers to AI chat interfaces — to sharpen React, JavaScript, and UI craft.'
    },
    {
      period:'2024 — 2025',
      role:'Cloud Computing — Self Study',
      org:'Independent',
      desc:'Started learning AWS fundamentals: compute, storage, and deployment basics, alongside frontend work.'
    },
  ];

  const EDUCATION = [
    {
      period:'Ongoing',
      role:'B.Tech, Computer Science',
      org:'College',
      desc:'Coursework spanning data structures, algorithms, databases, and web development, applied directly to personal projects.'
    },
  ];

  const CERTS = [
    { name:'AWS Cloud Practitioner', issuer:'Amazon Web Services', status:'progress', icon:'☁' },
    { name:'Frontend Development', issuer:'Self-paced / Project-based', status:'done', icon:'</>' },
  ];

  const SERVICES = [
    { icon:'◧', title:'Responsive Website Development', desc:'Full websites that look and work great on every screen size, from mobile to widescreen.' },
    { icon:'▣', title:'Landing Pages', desc:'Focused, fast-loading landing pages built to convert and to load in a blink.' },
    { icon:'◫', title:'Portfolio Websites', desc:'Personal or professional portfolios that present your work with the polish it deserves.' },
    { icon:'⌘', title:'Frontend Development', desc:'Clean, component-based frontend builds using React, Next.js, and modern CSS.' },
    { icon:'◔', title:'UI Implementation', desc:'Turning Figma designs into pixel-accurate, accessible, production-ready interfaces.' },
    { icon:'⚡', title:'Website Optimization', desc:'Performance passes focused on load time, Core Web Vitals, and Lighthouse scores.' },
  ];

  const BLOG = [
    { tag:'React', title:'What clicked when I finally understood hooks', excerpt:'A walkthrough of the mental model that made useState and useEffect click for me.', meta:'6 min read' },
    { tag:'Cloud', title:'My first week learning AWS', excerpt:'Notes from moving past the frontend and poking at compute and storage for the first time.', meta:'5 min read' },
    { tag:'JavaScript', title:'Debugging a bug that taught me closures', excerpt:'How one stubborn bug turned into the lesson that finally made closures make sense.', meta:'4 min read' },
    { tag:'Career', title:'Why I build in public as a CS student', excerpt:'Shipping small, imperfect projects has taught me more than any single course.', meta:'3 min read' },
  ];

  const ROLES = [
    'Frontend Developer',
    'Cloud Computing Enthusiast',
    'Computer Science Student',
    'React & Next.js Builder',
  ];

  /* ---------------------------------------------------------------------
     1. LOADER
     --------------------------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hidden'), 500);
  });
  // safety fallback in case 'load' already fired
  setTimeout(() => loader && loader.classList.add('hidden'), 2500);

  /* ---------------------------------------------------------------------
     2. CUSTOM CURSOR
     --------------------------------------------------------------------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const spotlight = document.getElementById('spotlight');
  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let ringX = mouseX, ringY = mouseY;

  if (window.matchMedia('(hover:hover)').matches) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      if (cursorDot) { cursorDot.style.left = mouseX + 'px'; cursorDot.style.top = mouseY + 'px'; }
      if (spotlight) { spotlight.style.setProperty('--mx', mouseX + 'px'); spotlight.style.setProperty('--my', mouseY + 'px'); }
    });
    (function animateRing(){
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (cursorRing) { cursorRing.style.left = ringX + 'px'; cursorRing.style.top = ringY + 'px'; }
      requestAnimationFrame(animateRing);
    })();

    document.querySelectorAll('a, button, .project-card, input, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing && cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing && cursorRing.classList.remove('active'));
    });
  } else if (cursorDot && cursorRing) {
    cursorDot.style.display = 'none';
    cursorRing.style.display = 'none';
  }

  /* ---------------------------------------------------------------------
     3. PARTICLES CANVAS
     --------------------------------------------------------------------- */
  const pCanvas = document.getElementById('particles');
  if (pCanvas) {
    const ctx = pCanvas.getContext('2d');
    let particles = [];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resizeCanvas() {
      pCanvas.width = window.innerWidth;
      pCanvas.height = window.innerHeight;
    }
    function initParticles() {
      const count = Math.min(70, Math.floor(window.innerWidth / 22));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * pCanvas.width,
        y: Math.random() * pCanvas.height,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        hue: Math.random() > 0.5 ? '34,229,255' : '157,107,255',
        a: Math.random() * 0.5 + 0.2,
      }));
    }
    function drawParticles() {
      ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = pCanvas.width; if (p.x > pCanvas.width) p.x = 0;
        if (p.y < 0) p.y = pCanvas.height; if (p.y > pCanvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.a})`;
        ctx.fill();
      });
      if (!reduceMotion) requestAnimationFrame(drawParticles);
    }
    resizeCanvas(); initParticles(); drawParticles();
    window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
  }

  /* ---------------------------------------------------------------------
     4. MATRIX RAIN (subtle)
     --------------------------------------------------------------------- */
  const mCanvas = document.getElementById('matrixRain');
  if (mCanvas) {
    const mctx = mCanvas.getContext('2d');
    const glyphs = '01<>/{}[]=+-*ABCDEFHJKMNPQRSTVWXYZ'.split('');
    let columns, drops;

    function setupMatrix() {
      mCanvas.width = window.innerWidth;
      mCanvas.height = window.innerHeight;
      columns = Math.floor(mCanvas.width / 22);
      drops = Array.from({ length: columns }, () => Math.random() * -100);
    }
    function drawMatrix() {
      mctx.fillStyle = 'rgba(5,6,10,0.06)';
      mctx.fillRect(0, 0, mCanvas.width, mCanvas.height);
      mctx.font = '14px monospace';
      for (let i = 0; i < drops.length; i++) {
        const text = glyphs[Math.floor(Math.random() * glyphs.length)];
        mctx.fillStyle = 'rgba(34,229,255,0.55)';
        mctx.fillText(text, i * 22, drops[i] * 22);
        if (drops[i] * 22 > mCanvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      requestAnimationFrame(drawMatrix);
    }
    setupMatrix();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) drawMatrix();
    window.addEventListener('resize', setupMatrix);
  }

  /* ---------------------------------------------------------------------
     5. NAVBAR — scroll state, active link, mobile toggle
     --------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar && navbar.classList.toggle('scrolled', window.scrollY > 30);
    toggleTopBtn();
  });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const sections = document.querySelectorAll('main section[id], section#home, .hero');
  const navAnchors = document.querySelectorAll('.nav-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => a.classList.toggle('active', a.dataset.section === id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  document.querySelectorAll('main > section, .hero').forEach(sec => sectionObserver.observe(sec));

  /* ---------------------------------------------------------------------
     6. TYPING ANIMATIONS — hero role + terminal code
     --------------------------------------------------------------------- */
  const typingEl = document.getElementById('typingText');
  if (typingEl) {
    let roleIndex = 0, charIndex = 0, deleting = false;
    function typeRole() {
      const current = ROLES[roleIndex];
      if (!deleting) {
        charIndex++;
        typingEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) { deleting = true; setTimeout(typeRole, 1600); return; }
      } else {
        charIndex--;
        typingEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % ROLES.length; }
      }
      setTimeout(typeRole, deleting ? 35 : 70);
    }
    typeRole();
  }

  const codeEl = document.getElementById('codeTyping');
  if (codeEl) {
    const codeLines = [
      '> whoami',
      'vadla-niharika',
      '',
      '> stack --frontend',
      '[react, next.js, tailwind]',
      '',
      '> stack --learning',
      '[aws, node.js, mongodb]',
      '',
      '> status',
      'building. always.'
    ];
    let li = 0, ci = 0, out = '';
    function typeCode() {
      if (li >= codeLines.length) { setTimeout(() => { out = ''; li = 0; ci = 0; codeEl.textContent=''; typeCode(); }, 2400); return; }
      const line = codeLines[li];
      if (ci <= line.length) {
        codeEl.textContent = out + line.slice(0, ci);
        ci++;
        setTimeout(typeCode, 26);
      } else {
        out += line + '\n';
        li++; ci = 0;
        setTimeout(typeCode, 220);
      }
    }
    typeCode();
  }

  /* ---------------------------------------------------------------------
     7. LIVE CLOCK
     --------------------------------------------------------------------- */
  const clockEl = document.getElementById('clockValue');
  if (clockEl) {
    function tickClock() {
      clockEl.textContent = new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit', second:'2-digit' });
    }
    tickClock(); setInterval(tickClock, 1000);
  }

  /* ---------------------------------------------------------------------
     8. SCROLL REVEAL
     --------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------------------
     9. ANIMATED COUNTERS
     --------------------------------------------------------------------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.counter').forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.counters').forEach(el => counterObserver.observe(el));

  /* ---------------------------------------------------------------------
     10. RENDER — Skills
     --------------------------------------------------------------------- */
  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) {
    skillsGrid.innerHTML = SKILLS.map(s => `
      <div class="skill-card reveal">
        <span class="skill-icon">${s.icon}</span>
        <span class="skill-name">${s.name}</span>
        <span class="skill-tag ${s.level === 'Learning' ? 'learning' : ''}">${s.level}</span>
      </div>
    `).join('');
    skillsGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------------------
     11. RENDER — Projects (+ search/filter)
     --------------------------------------------------------------------- */
  const projectsGrid = document.getElementById('projectsGrid');
  const noResults = document.getElementById('noResults');
  const searchInput = document.getElementById('projectSearch');
  const filterChips = document.getElementById('filterChips');
  let activeFilter = 'all';
  let searchTerm = '';

  function renderProjects() {
    if (!projectsGrid) return;
    const filtered = PROJECTS.filter(p => {
      const matchesFilter = activeFilter === 'all' || p.tags.includes(activeFilter) || p.tech.includes(activeFilter);
      const haystack = (p.title + ' ' + p.desc + ' ' + p.tech.join(' ')).toLowerCase();
      const matchesSearch = haystack.includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });

    projectsGrid.innerHTML = filtered.map(p => `
      <article class="project-card reveal in-view">
        <div class="project-media"><span>${p.title}</span></div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="project-tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
          <ul class="project-features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
          <div class="project-links">
            <a href="${p.github}" class="" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="${p.demo}" class="primary" target="_blank" rel="noopener noreferrer">Live Demo</a>
          </div>
        </div>
      </article>
    `).join('');

    if (noResults) noResults.hidden = filtered.length !== 0;

    // subtle tilt effect on new cards
    projectsGrid.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${py * -6}deg) rotateY(${px * 6}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }
  renderProjects();

  if (searchInput) {
    searchInput.addEventListener('input', (e) => { searchTerm = e.target.value; renderProjects(); });
  }
  if (filterChips) {
    filterChips.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        filterChips.querySelectorAll('.chip').forEach(c => { c.classList.remove('active'); c.setAttribute('aria-selected','false'); });
        chip.classList.add('active'); chip.setAttribute('aria-selected','true');
        activeFilter = chip.dataset.filter;
        renderProjects();
      });
    });
  }

  /* ---------------------------------------------------------------------
     12. RENDER — Experience & Education timelines
     --------------------------------------------------------------------- */
  function renderTimeline(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = items.map(item => `
      <div class="timeline-item reveal">
        <span class="timeline-dot"></span>
        <div class="glass-card timeline-card">
          <span class="timeline-period">${item.period}</span>
          <h3>${item.role}</h3>
          <h4>${item.org}</h4>
          <p>${item.desc}</p>
        </div>
      </div>
    `).join('');
    container.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }
  renderTimeline('experienceTimeline', EXPERIENCE);
  renderTimeline('educationTimeline', EDUCATION);

  /* ---------------------------------------------------------------------
     13. RENDER — Certifications
     --------------------------------------------------------------------- */
  const certGrid = document.getElementById('certGrid');
  if (certGrid) {
    certGrid.innerHTML = CERTS.map(c => `
      <div class="glass-card cert-card reveal">
        <span class="cert-badge">${c.icon}</span>
        <h3>${c.name}</h3>
        <p>${c.issuer}</p>
        <span class="cert-status ${c.status}">${c.status === 'done' ? 'Completed' : 'In progress'}</span>
      </div>
    `).join('');
    certGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------------------
     14. RENDER — Services
     --------------------------------------------------------------------- */
  const servicesGrid = document.getElementById('servicesGrid');
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map(s => `
      <div class="glass-card service-card reveal">
        <span class="service-icon">${s.icon}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
    `).join('');
    servicesGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------------------
     15. RENDER — Blog
     --------------------------------------------------------------------- */
  const blogGrid = document.getElementById('blogGrid');
  if (blogGrid) {
    blogGrid.innerHTML = BLOG.map(b => `
      <article class="glass-card blog-card reveal">
        <span class="blog-tag">${b.tag}</span>
        <h3>${b.title}</h3>
        <p>${b.excerpt}</p>
        <span class="blog-meta">${b.meta}</span>
      </article>
    `).join('');
    blogGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------------------
     16. CONTACT FORM — validation + fake submit
     --------------------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const fields = {
      name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
      email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
      subject: { input: document.getElementById('subject'), error: document.getElementById('subjectError') },
      message: { input: document.getElementById('message'), error: document.getElementById('messageError') },
    };
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(key, msg) {
      const f = fields[key];
      if (!f.input) return;
      const row = f.input.closest('.form-row');
      if (msg) { row && row.classList.add('invalid'); f.error.textContent = msg; }
      else { row && row.classList.remove('invalid'); f.error.textContent = ''; }
    }

    function validate() {
      let valid = true;
      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const messageVal = fields.message.input.value.trim();

      if (nameVal.length < 2) { setError('name', 'Please enter your name.'); valid = false; } else setError('name', '');
      if (!emailPattern.test(emailVal)) { setError('email', 'Please enter a valid email.'); valid = false; } else setError('email', '');
      if (subjectVal.length < 3) { setError('subject', 'Please add a short subject.'); valid = false; } else setError('subject', '');
      if (messageVal.length < 10) { setError('message', 'Message should be at least 10 characters.'); valid = false; } else setError('message', '');

      return valid;
    }

    Object.values(fields).forEach(f => {
      f.input && f.input.addEventListener('blur', validate);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate()) {
        formStatus.textContent = 'Please fix the highlighted fields.';
        formStatus.className = 'form-status error';
        return;
      }
      submitBtn.classList.add('loading');
      formStatus.textContent = '';
      formStatus.className = 'form-status';

      // Simulated submit — replace with a real endpoint (Formspree, EmailJS, etc.)
      setTimeout(() => {
        submitBtn.classList.remove('loading');
        formStatus.textContent = 'Message sent — thank you! I\'ll get back to you soon.';
        formStatus.className = 'form-status success';
        form.reset();
      }, 1200);
    });
  }

  /* ---------------------------------------------------------------------
     17. MAGNETIC BUTTONS
     --------------------------------------------------------------------- */
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  /* ---------------------------------------------------------------------
     18. SCROLL INDICATOR + SCROLL TO TOP + FOOTER YEAR
     --------------------------------------------------------------------- */
  const scrollIndicator = document.getElementById('scrollIndicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const toTop = document.getElementById('toTop');
  function toggleTopBtn() {
    if (!toTop) return;
    toTop.classList.toggle('visible', window.scrollY > 600);
  }
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
