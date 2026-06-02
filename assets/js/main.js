/* ======================================================
   TRI TANGTU DI BUANA — main.js
   Interactivity, Animations & UX
   ====================================================== */

'use strict';

/* =====================
   NAVBAR
   ===================== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

// Scroll: add .scrolled class
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile toggle
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* =====================
   SCROLL REVEAL
   ===================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* =====================
   FLIP CARDS
   ===================== */
document.querySelectorAll('.pilar-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
  // Also support keyboard
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('flipped');
    }
  });
});

/* =====================
   PARTICLE CANVAS
   ===================== */
const particleContainer = document.getElementById('particles');

function initParticles() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  particleContainer.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width = particleContainer.offsetWidth;
    H = canvas.height = particleContainer.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['rgba(201,168,76,', 'rgba(74,124,89,', 'rgba(139,58,58,', 'rgba(245,236,215,'];

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * 2000,
      y: Math.random() * 1000,
      r: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x % W, p.y % H, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x > W) p.x = 0;
      if (p.x < 0) p.x = W;
      if (p.y > H) p.y = 0;
      if (p.y < 0) p.y = H;
    });
    requestAnimationFrame(draw);
  }
  draw();
}
initParticles();

/* =====================
   TYPEWRITER EFFECT
   ===================== */
const quotes = [
  '"Ucap, Tekad, Lampah — apa yang diucapkan, diniati, dan dilakukan harus selaras."',
  '"Silih asah, silih asih, silih asuh — saling mengasah, mengasihi, dan mengasuh."',
  '"Tri Tangtu: tiga ketentuan yang menjaga keseimbangan kehidupan di buana."',
  '"Ngagurat lemah — bijaksana dan membumi dalam setiap keputusan untuk rakyat."',
  '"Saciduh metu saucap nyata — apa yang dikatakan harus selaras dengan perbuatan."',
];

let quoteIndex = 0, charIndex = 0, isDeleting = false, twTimer;
const twEl = document.getElementById('typewriterText');

function typeWrite() {
  const current = quotes[quoteIndex];
  if (isDeleting) {
    charIndex--;
    twEl.textContent = current.substring(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      quoteIndex = (quoteIndex + 1) % quotes.length;
      clearTimeout(twTimer);
      twTimer = setTimeout(typeWrite, 400);
      return;
    }
  } else {
    charIndex++;
    twEl.textContent = current.substring(0, charIndex);
    if (charIndex === current.length) {
      clearTimeout(twTimer);
      twTimer = setTimeout(() => { isDeleting = true; typeWrite(); }, 2800);
      return;
    }
  }
  twTimer = setTimeout(typeWrite, isDeleting ? 30 : 55);
}

// Start when section visible
const twSection = document.querySelector('.sejarah');
const twObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    typeWrite();
    twObserver.disconnect();
  }
}, { threshold: 0.3 });
if (twSection) twObserver.observe(twSection);

/* =====================
   VIDEO LIGHTBOX
   ===================== */
const videoModal = document.getElementById('videoModal');
const videoIframe = document.getElementById('videoIframe');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

function openVideoModal(src) {
  videoIframe.src = src + '?autoplay=1';
  videoModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeVideoModal() {
  videoIframe.src = '';
  videoModal.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {
    const videoSrc = card.dataset.video;
    if (videoSrc) openVideoModal(videoSrc);
  });
});
if (modalOverlay) modalOverlay.addEventListener('click', closeVideoModal);
if (modalClose) modalClose.addEventListener('click', closeVideoModal);

/* =====================
   GALLERY LIGHTBOX
   ===================== */
const galleryModal = document.getElementById('galleryModal');
const galleryOverlay = document.getElementById('galleryOverlay');
const galleryClose = document.getElementById('galleryClose');
const lbImageWrap = document.getElementById('lbImageWrap');
const lbCaption = document.getElementById('lbCaption');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');

const galleryItems = document.querySelectorAll('.gallery-item');
let currentGalleryIndex = 0;

// Gallery data (can be replaced with real data)
const galleryData = [
  { bg: 'linear-gradient(160deg, #1A0A00, #4A7C59)', title: 'Karya Seni 1', artist: 'Seniman Sunda' },
  { bg: 'linear-gradient(160deg, #8B3A3A, #C9A84C)', title: 'Karya Seni 2', artist: 'Seniman Sunda' },
  { bg: 'linear-gradient(160deg, #2c1a4e, #8B3A3A)', title: 'Karya Seni 3', artist: 'Seniman Sunda' },
  { bg: 'linear-gradient(160deg, #1a3a4e, #4A7C59)', title: 'Karya Seni 4', artist: 'Seniman Sunda' },
  { bg: 'linear-gradient(160deg, #4A7C59, #C9A84C)', title: 'Karya Seni 5', artist: 'Seniman Sunda' },
  { bg: 'linear-gradient(160deg, #C9A84C, #8B3A3A)', title: 'Karya Seni 6', artist: 'Seniman Sunda' },
];

function openGalleryModal(index) {
  currentGalleryIndex = index;
  renderLightbox();
  galleryModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeGalleryModal() {
  galleryModal.classList.remove('open');
  document.body.style.overflow = '';
}
function renderLightbox() {
  const item = galleryData[currentGalleryIndex];
  const lb = document.getElementById('lbPlaceholder');
  if (lb) {
    lb.style.background = item.bg;
    lb.style.minHeight = '400px';
    lb.style.width = '100%';
    lb.style.borderRadius = '12px';
    lb.style.display = 'flex';
    lb.style.alignItems = 'center';
    lb.style.justifyContent = 'center';
    lb.style.color = 'rgba(255,255,255,0.4)';
    lb.style.fontFamily = "'Playfair Display', serif";
    lb.style.fontSize = '1.2rem';
    lb.textContent = item.title;
  }
  if (lbCaption) lbCaption.textContent = `${item.title} · ${item.artist}`;
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openGalleryModal(i));
});
if (galleryOverlay) galleryOverlay.addEventListener('click', closeGalleryModal);
if (galleryClose) galleryClose.addEventListener('click', closeGalleryModal);

if (lbPrev) {
  lbPrev.addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryData.length) % galleryData.length;
    renderLightbox();
  });
}
if (lbNext) {
  lbNext.addEventListener('click', () => {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryData.length;
    renderLightbox();
  });
}

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (galleryModal.classList.contains('open')) {
    if (e.key === 'ArrowLeft') lbPrev.click();
    if (e.key === 'ArrowRight') lbNext.click();
    if (e.key === 'Escape') closeGalleryModal();
  }
  if (videoModal.classList.contains('open') && e.key === 'Escape') closeVideoModal();
});

/* =====================
   SMOOTH ACTIVE NAV
   ===================== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveNav() {
  const scrollY = window.scrollY + 140;
  let current = '';
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--gold)'
      : '';
    a.style.background = a.getAttribute('href') === '#' + current
      ? 'var(--gold-dim)'
      : '';
  });
}
window.addEventListener('scroll', updateActiveNav);

/* =====================
   HERO PARALLAX
   ===================== */
const heroBg = document.querySelector('.hero::before');
window.addEventListener('scroll', () => {
  const heroEl = document.querySelector('.hero');
  if (!heroEl) return;
  const scrolled = window.scrollY;
  const rate = scrolled * 0.3;
  const heroStyle = document.querySelector('.hero');
  if (heroStyle) {
    heroStyle.style.backgroundPositionY = rate + 'px';
  }
}, { passive: true });

/* =====================
   FAKTA CARD COUNTER ANIMATION
   ===================== */
const faktaCards = document.querySelectorAll('.fakta-card');
const faktaObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.5s ease both';
    }
  });
}, { threshold: 0.2 });
faktaCards.forEach(c => faktaObserver.observe(c));

/* =====================
   PENERAPAN CARD HOVER GLOW
   ===================== */
document.querySelectorAll('.penerapan-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(201,168,76,0.06), var(--dark-card) 70%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

/* =====================
   APP CARD TILT EFFECT
   ===================== */
document.querySelectorAll('.app-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
  });
});

/* =====================
   INIT LOG
   ===================== */
console.log('%cTri Tangtu di Buana 🏛️', 'color:#C9A84C;font-family:serif;font-size:18px;font-weight:bold;');
console.log('%cFilosofi Luhur Masyarakat Sunda — Banten', 'color:#4A7C59;font-size:12px;');
