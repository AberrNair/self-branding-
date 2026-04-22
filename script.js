/* ── script.js — Abeer Nair Personal Website ── */

/* ══ NAVBAR SCROLL ══ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

/* ══ HAMBURGER ══ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ══ ACTIVE NAV HIGHLIGHT ══ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });
sections.forEach(s => observerNav.observe(s));

/* ══ SCROLL REVEAL ══ */
const revealEls = document.querySelectorAll(
  '.stat-card, .timeline-item, .lead-card, .edu-card, .contact-card, .sports-quote-card, .brand-card, .about-text, .about-stats'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), (i % 4) * 100);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

/* ══ PARTICLE CANVAS ══ */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let W, H;

function resizeCanvas() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 1.5 + 0.2;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.pulse = Math.random() * Math.PI * 2;
    // Randomize colors among accent palette
    const colors = ['79,172,254', '0,242,254', '167,139,250', '247,201,72'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.pulse += 0.01;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    const alpha = this.opacity * (0.7 + 0.3 * Math.sin(this.pulse));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${alpha})`;
    ctx.fill();
  }
}

// Create 120 particles
for (let i = 0; i < 120; i++) particles.push(new Particle());

// Draw connection lines between close particles
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(79,172,254,${0.04 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ══ MOUSE PARALLAX ON HERO ══ */
const heroContent = document.querySelector('.hero-content');
document.addEventListener('mousemove', (e) => {
  const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
  const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;
  if (heroContent) {
    heroContent.style.transform = `translate(${xRatio * -6}px, ${yRatio * -6}px)`;
  }
});

/* ══ ANIMATED COUNTER FOR STATS ══ */
function animateCounter(el, target, duration = 1500, isDecimal = false) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    if (isDecimal) {
      el.textContent = start.toFixed(1);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

/* ══ SCORE CIRCLE ANIMATION ══ */
const scoreObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const fills = e.target.querySelectorAll('.score-fill');
      fills.forEach(fill => {
        const target = parseFloat(fill.getAttribute('stroke-dasharray'));
        fill.style.strokeDasharray = '0, 100';
        setTimeout(() => {
          fill.style.transition = 'stroke-dasharray 1.5s ease';
          fill.style.strokeDasharray = `${target}, 100`;
        }, 200);
      });
      scoreObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.edu-card').forEach(el => scoreObserver.observe(el));

/* ══ SMOOTH CURSOR GLOW ══ */
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed; pointer-events: none; z-index: 9999;
  width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(79,172,254,0.04) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: left 0.15s ease, top 0.15s ease;
`;
document.body.appendChild(cursorGlow);
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

/* ══ TYPING EFFECT ON HERO TAGLINE ══ */
const taglineEl = document.querySelector('.hero-tagline');
const taglineText = taglineEl ? taglineEl.textContent : '';
if (taglineEl) {
  taglineEl.textContent = '';
  let i = 0;
  const typeTimer = setInterval(() => {
    taglineEl.textContent += taglineText[i];
    i++;
    if (i >= taglineText.length) clearInterval(typeTimer);
  }, 45);
}

/* ══ PILLS HOVER SOUND (VISUAL ONLY) ══ */
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('mouseenter', () => {
    pill.style.transform = 'translateY(-3px) scale(1.04)';
  });
  pill.addEventListener('mouseleave', () => {
    pill.style.transform = '';
  });
});

/* ══ YEAR DISPLAY IN FOOTER ══ */
const footerCopy = document.querySelector('.footer-copy');
if (footerCopy) {
  footerCopy.innerHTML = footerCopy.innerHTML.replace('2026', new Date().getFullYear().toString());
}
