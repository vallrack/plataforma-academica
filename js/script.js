const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX - 6 + 'px';
  cursor.style.top = mouseY - 6 + 'px';
});
function animateCursor() {
  ringX += (mouseX - ringX - 18) * 0.12;
  ringY += (mouseY - ringY - 18) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('button, a, .tech-card, .model-card, .feature-item, .mode-btn, .sustain-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'scale(2)'; cursorRing.style.transform = 'scale(1.6)'; cursorRing.style.borderColor = 'rgba(0,229,255,0.8)'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'scale(1)'; cursorRing.style.transform = 'scale(1)'; cursorRing.style.borderColor = 'rgba(0,229,255,0.5)'; });
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

// ===== PARTICLES =====
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = -Math.random() * 0.5 - 0.1;
    this.alpha = Math.random() * 0.4 + 0.1;
    this.size = Math.random() * 2 + 0.5;
    this.life = 0;
    this.maxLife = Math.random() * 200 + 100;
  }
  update() {
    this.x += this.vx; this.y += this.vy; this.life++;
    if (this.life > this.maxLife) this.reset();
  }
  draw() {
    const progress = this.life / this.maxLife;
    const a = this.alpha * (1 - progress);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = Math.random() > 0.7 ? '#00e5ff' : '#ffffff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
for (let i = 0; i < 120; i++) particles.push(new Particle());
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== COUNTERS =====
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const els = entry.target.querySelectorAll('.counter, .counter-num');
      els.forEach(el => {
        const target = parseInt(el.dataset.target);
        const duration = 1800;
        const start = performance.now();
        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current >= 1000 ? current.toLocaleString() : current;
          if (progress < 1) requestAnimationFrame(update);
          else el.textContent = target >= 1000 ? target.toLocaleString() : target;
        }
        requestAnimationFrame(update);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.charging-stats, .sustain-counters').forEach(el => counterObserver.observe(el));

// ===== PROGRESS BARS =====
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.progress-bar, .perf-bar').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.sustain-counters, .perf-stats').forEach(el => barObserver.observe(el));

// ===== SPEEDOMETER =====
const speedArc = document.getElementById('speedArc');
const speedDisplay = document.getElementById('speedDisplay');
const needle = document.getElementById('needle');
const maxDash = 440;
let speedAnimated = false;
const speedObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !speedAnimated) {
      speedAnimated = true;
      const targetSpeed = 217;
      const targetDashOffset = maxDash - (maxDash * 0.88);
      speedArc.style.strokeDashoffset = targetDashOffset;
      const needleAngle = -130 + (0.88 * 260);
      needle.setAttribute('transform', `rotate(${needleAngle} 170 170)`);
      needle.style.transition = 'transform 2s cubic-bezier(0.23,1,0.32,1)';
      const duration = 2000;
      const start = performance.now();
      function updateSpeed(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        speedDisplay.textContent = Math.floor(eased * targetSpeed);
        if (progress < 1) requestAnimationFrame(updateSpeed);
        else speedDisplay.textContent = targetSpeed;
      }
      requestAnimationFrame(updateSpeed);
    }
  });
}, { threshold: 0.4 });
const speedSection = document.getElementById('performance');
if (speedSection) speedObserver.observe(speedSection);

// Build tick marks
const ticksGroup = document.getElementById('ticks');
if (ticksGroup) {
  for (let i = 0; i <= 12; i++) {
    const angle = -130 + (i * 260 / 12);
    const rad = angle * Math.PI / 180;
    const cx = 170, cy = 170, r1 = 148, r2 = i % 3 === 0 ? 133 : 141;
    const x1 = cx + r1 * Math.cos(rad), y1 = cy + r1 * Math.sin(rad);
    const x2 = cx + r2 * Math.cos(rad), y2 = cy + r2 * Math.sin(rad);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1); line.setAttribute('y1', y1);
    line.setAttribute('x2', x2); line.setAttribute('y2', y2);
    line.setAttribute('stroke', i % 3 === 0 ? '#00e5ff' : '#1a3050');
    line.setAttribute('stroke-width', i % 3 === 0 ? '2' : '1');
    ticksGroup.appendChild(line);
  }
}

// ===== CHARGING MAP DOTS =====
const mapVisual = document.getElementById('mapVisual');
if (mapVisual) {
  const mapDotPositions = [
    {l:'18%',t:'35%'},{l:'25%',t:'55%'},{l:'35%',t:'28%'},{l:'42%',t:'45%'},
    {l:'55%',t:'32%'},{l:'62%',t:'50%'},{l:'70%',t:'28%'},{l:'78%',t:'42%'},
    {l:'48%',t:'62%'},{l:'30%',t:'68%'},{l:'65%',t:'68%'},{l:'85%',t:'55%'}
  ];
  mapDotPositions.forEach((pos, i) => {
    const dot = document.createElement('div');
    dot.className = 'map-dot';
    dot.style.left = pos.l; dot.style.top = pos.t;
    dot.style.animationDelay = (i * 0.2) + 's';
    mapVisual.appendChild(dot);
  });
}

// ===== FEATURES TABS =====
const featureItems = document.querySelectorAll('.feature-item');
featureItems.forEach(item => {
  item.addEventListener('click', () => {
    document.querySelector('.feature-item.active')?.classList.remove('active');
    item.classList.add('active');
  });
});

// ===== REVIEWS SLIDER =====
const track = document.getElementById('reviewsTrack');
const dotsContainer = document.getElementById('sliderDots');
const cards = document.querySelectorAll('.review-card');
let currentSlide = 0;
let cardsVisible = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;

function buildDots() {
  dotsContainer.innerHTML = '';
  const total = Math.ceil(cards.length - cardsVisible + 1);
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}
function goToSlide(n) {
  const maxSlide = cards.length - cardsVisible;
  currentSlide = Math.max(0, Math.min(n, maxSlide));
  const cardWidth = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}
document.getElementById('prevBtn').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToSlide(currentSlide + 1));
buildDots();
window.addEventListener('resize', () => {
  cardsVisible = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;
  goToSlide(0); buildDots();
});

// ===== FORM VALIDATION =====
function scrollToBooking() { document.getElementById('booking').scrollIntoView({ behavior: 'smooth' }); }
function selectModel(model) {
  document.getElementById('vehicleModel').value = model;
  scrollToBooking();
}
function selectMode(btn) {
  document.querySelector('.mode-btn.selected')?.classList.remove('selected');
  btn.classList.add('selected');
}

const form = document.getElementById('bookingForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  const fields = [
    { id: 'firstName', errorId: 'firstNameError', check: v => v.trim().length > 1 },
    { id: 'lastName', errorId: 'lastNameError', check: v => v.trim().length > 1 },
    { id: 'email', errorId: 'emailError', check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'phone', errorId: 'phoneError', check: v => v.trim().length > 7 },
    { id: 'vehicleModel', errorId: 'modelError', check: v => v !== '' },
    { id: 'driveDate', errorId: 'dateError', check: v => v !== '' },
  ];
  fields.forEach(f => {
    const input = document.getElementById(f.id);
    const error = document.getElementById(f.errorId);
    if (!f.check(input.value)) {
      input.classList.add('error');
      error.classList.add('show');
      valid = false;
    } else {
      input.classList.remove('error');
      error.classList.remove('show');
    }
  });
  if (valid) {
    document.getElementById('successPopup').classList.add('show');
    form.reset();
  }
});

// Input validation on change
document.querySelectorAll('.form-input, .form-select').forEach(input => {
  input.addEventListener('input', () => {
    input.classList.remove('error');
    const errorEl = document.getElementById(input.id + 'Error');
    if (errorEl) errorEl.classList.remove('show');
  });
});

// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroCar = document.querySelector('.hero-car');
  const heroContent = document.querySelector('.hero-content');
  if (heroCar) heroCar.style.transform = `translateY(${scrollY * 0.15}px)`;
  if (heroContent) heroContent.style.transform = `translateY(${scrollY * 0.08}px)`;
});

// ===== TILT EFFECT =====
document.querySelectorAll('.model-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-10px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s cubic-bezier(0.23,1,0.32,1)';
  });
});

console.log('%cVOLTA MOTORS — Electric Reimagined', 'color: #00e5ff; font-size: 20px; font-weight: bold; font-family: monospace; letter-spacing: 4px;');