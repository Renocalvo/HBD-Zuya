/* ==========================================================
   GLOBAL CONFIG
========================================================== */
// Set the next birthday date here (month is 1-12)
const BIRTHDAY_CONFIG = {
  month: 6,   // March
  day: 16,     // 3rd
};

const BIRTHDAY_MESSAGE =
  "Selamat ulang tahun. Semoga hari-harimu selalu dipenuhi kebahagiaan, kesehatan, dan cinta yang tak pernah habis. Semoga setiap langkah yang kau ambil membawamu lebih dekat pada impian-impianmu, dan semoga kasih sayang yang kau berikan kepada dunia akan selalu kembali padamu berkali lipat. Terima kasih untuk selalu menjadi cahaya bagi orang-orang di sekitarmu.";

/* ==========================================================
   LOADER
========================================================== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1400);
});

/* ==========================================================
   FLOATING GOLD PARTICLES (Canvas)
========================================================== */
const particleCanvas = document.getElementById('particles');
const pctx = particleCanvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = document.body.scrollHeight;
}
resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

function initParticles() {
  const count = Math.floor((window.innerWidth * window.innerHeight) / 18000);
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * particleCanvas.width,
      y: Math.random() * particleCanvas.height,
      radius: Math.random() * 2 + 0.5,
      speedY: Math.random() * 0.4 + 0.1,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1,
      flicker: Math.random() * 0.02
    });
  }
}
initParticles();

function animateParticles() {
  pctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

  const scrollY = window.scrollY;
  const viewTop = scrollY;
  const viewBottom = scrollY + window.innerHeight;

  particles.forEach(p => {
    // Only draw particles within or near the viewport for performance
    if (p.y > viewTop - 100 && p.y < viewBottom + 100) {
      pctx.beginPath();
      pctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      pctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
      pctx.shadowColor = 'rgba(212, 175, 55, 0.8)';
      pctx.shadowBlur = 6;
      pctx.fill();
    }

    p.y -= p.speedY;
    p.x += p.speedX;
    p.opacity += (Math.random() - 0.5) * p.flicker;
    p.opacity = Math.max(0.05, Math.min(0.6, p.opacity));

    if (p.y < -10) {
      p.y = particleCanvas.height + 10;
      p.x = Math.random() * particleCanvas.width;
    }
    if (p.x < -10) p.x = particleCanvas.width + 10;
    if (p.x > particleCanvas.width + 10) p.x = -10;
  });

  requestAnimationFrame(animateParticles);
}
animateParticles();

// Recalculate canvas height after content loads / resizes
window.addEventListener('load', () => {
  setTimeout(() => {
    resizeCanvas();
    initParticles();
  }, 1600);
});

/* ==========================================================
   ROSE PETALS ANIMATION
========================================================== */
const petalsContainer = document.getElementById('petals-container');

function createPetal() {
  const petal = document.createElement('div');
  petal.classList.add('petal');

  const size = Math.random() * 14 + 8;
  const startX = Math.random() * window.innerWidth;
  const duration = Math.random() * 8 + 8;
  const rotateStart = Math.random() * 360;
  const swayAmount = Math.random() * 100 - 50;

  petal.style.width = `${size}px`;
  petal.style.height = `${size}px`;
  petal.style.left = `${startX}px`;
  petal.style.transform = `rotate(${rotateStart}deg)`;
  petal.style.opacity = (Math.random() * 0.5 + 0.4).toString();

  petalsContainer.appendChild(petal);

  const animation = petal.animate(
    [
      { transform: `translate(0, -5vh) rotate(${rotateStart}deg)`, opacity: petal.style.opacity },
      { transform: `translate(${swayAmount * 0.5}px, 50vh) rotate(${rotateStart + 180}deg)`, opacity: petal.style.opacity },
      { transform: `translate(${swayAmount}px, 110vh) rotate(${rotateStart + 360}deg)`, opacity: 0 }
    ],
    {
      duration: duration * 1000,
      easing: 'ease-in-out',
      fill: 'forwards'
    }
  );

  animation.onfinish = () => petal.remove();
}

// Create petals periodically (subtle, elegant rate)
setInterval(createPetal, 1200);
// Initial burst
for (let i = 0; i < 5; i++) {
  setTimeout(createPetal, i * 400);
}

/* ==========================================================
   ENVELOPE OPEN ANIMATION + SCROLL TO LETTER
========================================================== */
const openGiftBtn = document.getElementById('openGiftBtn');
const envelopeOverlay = document.getElementById('envelope-overlay');
const letterSection = document.getElementById('letter');

openGiftBtn.addEventListener('click', () => {
  openGiftBtn.classList.add('hidden');
  envelopeOverlay.classList.add('active');

  // Trigger flap opening after a brief moment
  setTimeout(() => {
    envelopeOverlay.classList.add('open');
  }, 400);

  // After animation completes, hide overlay and scroll to letter section
  setTimeout(() => {
    envelopeOverlay.classList.remove('active');
    envelopeOverlay.classList.remove('open');
    letterSection.scrollIntoView({ behavior: 'smooth' });
  }, 2600);
});

/* ==========================================================
   TYPING ANIMATION FOR LETTER
========================================================== */
const typingText = document.getElementById('typingText');
const typingCursor = document.querySelector('.typing-cursor');
let typingStarted = false;

function typeMessage(text, element, speed = 35) {
  let i = 0;
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      typingCursor.classList.add('done');
    }
  }
  type();
}

/* ==========================================================
   FADE-UP ON SCROLL (Intersection Observer)
========================================================== */
const fadeElements = document.querySelectorAll('.fade-up');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Trigger typing animation when letter section is visible
      if (entry.target.closest('#letter') && !typingStarted) {
        typingStarted = true;
        setTimeout(() => typeMessage(BIRTHDAY_MESSAGE, typingText), 500);
      }
    }
  });
}, {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(el => fadeObserver.observe(el));

// Stagger animation delays for wish cards and gallery items
document.querySelectorAll('.wish-card.fade-up').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.gallery-item.fade-up').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.1}s`;
});

/* ==========================================================
   LIGHTBOX / MODAL FOR GALLERY
========================================================== */
const galleryItems = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

const galleryImages = Array.from(galleryItems).map(img => img.src);
let currentImageIndex = 0;

function openLightbox(index) {
  currentImageIndex = index;
  lightboxImg.src = galleryImages[index];
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function showImage(index) {
  if (index < 0) index = galleryImages.length - 1;
  if (index >= galleryImages.length) index = 0;
  currentImageIndex = index;
  lightboxImg.style.opacity = 0;
  setTimeout(() => {
    lightboxImg.src = galleryImages[currentImageIndex];
    lightboxImg.style.opacity = 1;
  }, 150);
}

galleryItems.forEach((img, index) => {
  img.closest('.gallery-item').addEventListener('click', () => openLightbox(index));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => showImage(currentImageIndex - 1));
lightboxNext.addEventListener('click', () => showImage(currentImageIndex + 1));

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showImage(currentImageIndex - 1);
  if (e.key === 'ArrowRight') showImage(currentImageIndex + 1);
});

/* ==========================================================
   COUNTDOWN TO NEXT BIRTHDAY
========================================================== */
function getNextBirthday() {
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, BIRTHDAY_CONFIG.month - 1, BIRTHDAY_CONFIG.day, 0, 0, 0);

  if (target.getTime() <= now.getTime()) {
    target = new Date(year + 1, BIRTHDAY_CONFIG.month - 1, BIRTHDAY_CONFIG.day, 0, 0, 0);
  }
  return target;
}

const cdDays = document.getElementById('cd-days');
const cdHours = document.getElementById('cd-hours');
const cdMinutes = document.getElementById('cd-minutes');
const cdSeconds = document.getElementById('cd-seconds');

function pad(num) {
  return num.toString().padStart(2, '0');
}

function updateCountdown() {
  const now = new Date().getTime();
  const target = getNextBirthday().getTime();
  let diff = target - now;

  if (diff < 0) diff = 0;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  cdDays.textContent = pad(days);
  cdHours.textContent = pad(hours);
  cdMinutes.textContent = pad(minutes);
  cdSeconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ==========================================================
   SMOOTH SCROLL (extra safety for older browsers)
========================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
