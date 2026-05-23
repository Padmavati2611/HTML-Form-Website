/* ============================================
   FORMIFY - Modern Interactive HTML Forms Website
   Full interactivity, validation, animations
   ============================================ */

'use strict';

// ============================================
// PRELOADER WITH PROGRESS
// ============================================
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const barFill = document.getElementById('loaderBarFill');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 100) progress = 100;
    barFill.style.width = progress + '%';
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => preloader.classList.add('hidden'), 300);
    }
  }, 200);
})();

// ============================================
// SCROLL PROGRESS BAR
// ============================================
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  scrollProgress.style.width = progress + '%';
});

// ============================================
// CUSTOM CURSOR
// ============================================
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

if (window.innerWidth > 768) {
  document.addEventListener('mousemove', e => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    cursorOutline.style.left = e.clientX + 'px';
    cursorOutline.style.top = e.clientY + 'px';
  });

  document.addEventListener('mousedown', () => {
    cursorDot.style.transform = 'translate(-50%, -50%) scale(0.8)';
    cursorOutline.style.transform = 'translate(-50%, -50%) scale(0.8)';
  });
  document.addEventListener('mouseup', () => {
    cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
  });

  document.querySelectorAll('a, button, .btn, input, select, textarea, .emoji, .service-card, .faq-question').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.classList.add('hover');
      cursorOutline.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('hover');
      cursorOutline.classList.remove('hover');
    });
  });
}

// ============================================
// FLOATING PARTICLES
// ============================================
(function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.hue = Math.random() > 0.5 ? 190 : 260;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 70%, 60%, ${this.opacity})`;
      ctx.fill();
    }
  }

  const count = Math.min(80, Math.floor(canvas.width / 15));
  for (let i = 0; i < count; i++) particles.push(new Particle());

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    animationId = requestAnimationFrame(animate);
  }
  animate();
})();

// ============================================
// NAVIGATION
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

const sections = document.querySelectorAll('section[id]');
function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}
window.addEventListener('scroll', updateActiveLink);

// ============================================
// TYPING ANIMATION
// ============================================
const typingElement = document.getElementById('typingText');
const phrases = [
  'Modern Interactive Form Experience',
  'Professional UI/UX & Frontend Engineering',
  'Built with Advanced Web Technologies'
];
let phraseIndex = 0, charIndex = 0, isDeleting = false, typingSpeed = 60;

function typeEffect() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typingElement.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 30;
  } else {
    typingElement.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 60;
  }
  if (!isDeleting && charIndex === current.length) {
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 500;
  }
  setTimeout(typeEffect, typingSpeed);
}
typeEffect();

// ============================================
// HERO 3D MOUSE PARALLAX
// ============================================
const heroVisual = document.getElementById('heroVisual');
if (heroVisual) {
  heroVisual.addEventListener('mousemove', e => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    document.querySelectorAll('.floating-card').forEach(card => {
      const depth = parseFloat(card.dataset.depth) || 0.2;
      card.style.transform = `translate(${x * 30 * depth}px, ${y * 30 * depth}px)`;
    });
  });
  heroVisual.addEventListener('mouseleave', () => {
    document.querySelectorAll('.floating-card').forEach(card => {
      card.style.transform = '';
    });
  });
}

// ============================================
// FORM VALIDATION HELPERS
// ============================================
function validateField(input) {
  const errorEl = input.parentElement?.querySelector('.input-error');
  const value = input.value;
  let message = '';

  if (input.required && !value.trim()) {
    message = 'This field is required';
  } else if (input.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    message = 'Please enter a valid email address';
  } else if (input.minLength && value.length > 0 && value.length < parseInt(input.minLength)) {
    message = `Minimum ${input.minLength} characters required`;
  } else if (input.pattern && value) {
    const regex = new RegExp(input.pattern);
    if (!regex.test(value)) message = 'Invalid format';
  }

  input.classList.remove('error', 'valid');
  if (message) {
    input.classList.add('error');
    if (errorEl) errorEl.textContent = message;
    return false;
  } else if (value.trim()) {
    input.classList.add('valid');
    if (errorEl) errorEl.textContent = '';
    return true;
  }
  if (errorEl) errorEl.textContent = '';
  return false;
}

function showSuccess(container, message) {
  const el = container.querySelector('.form-success');
  if (!el) return;
  el.className = 'form-success show success';
  el.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  setTimeout(() => { el.classList.remove('show'); el.innerHTML = ''; }, 4000);
}

function showError(container, message) {
  const el = container.querySelector('.form-success');
  if (!el) return;
  el.className = 'form-success show error';
  el.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
  setTimeout(() => el.classList.remove('show'), 4000);
}

// ============================================
// MULTI-STEP FORM
// ============================================
const stepItems = document.querySelectorAll('.step-item');
const stepConnectors = document.querySelectorAll('.step-connector');
const formSteps = document.querySelectorAll('.form-step');
let currentStep = 1;

// Step 1 fields
const sName = document.getElementById('sName');
const sEmail = document.getElementById('sEmail');
const sPhone = document.getElementById('sPhone');
const sCountry = document.getElementById('sCountry');
const step1Inputs = [sName, sEmail, sPhone, sCountry];

step1Inputs.forEach(inp => {
  if (!inp) return;
  inp.addEventListener('blur', () => validateField(inp));
  inp.addEventListener('input', () => validateField(inp));
});

// Step 2: skills + experience
const sSkills = document.querySelectorAll('input[name="sSkills"]');
const sExperienceRadios = document.querySelectorAll('input[name="sExperience"]');
const sResume = document.getElementById('sResume');
const resumePreview = document.getElementById('resumePreview');
const resumeName = document.getElementById('resumeName');

sSkills.forEach(cb => cb.addEventListener('change', () => {
  document.getElementById('skillsError').textContent = '';
}));

sResume?.addEventListener('change', function() {
  if (this.files && this.files[0]) {
    resumePreview.classList.add('show');
    resumeName.textContent = this.files[0].name;
  }
});

// Step 3: emoji rating
const sEmojis = document.querySelectorAll('#sEmojiRating .emoji');
const sRatingValue = document.getElementById('sRatingValue');
const sRatingText = document.getElementById('sRatingText');
const ratingLabels = ['', 'Very Dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very Satisfied'];

sEmojis.forEach(emoji => {
  emoji.addEventListener('click', () => {
    sEmojis.forEach(e => e.classList.remove('active'));
    emoji.classList.add('active');
    sRatingValue.value = emoji.dataset.value;
    sRatingText.textContent = ratingLabels[emoji.dataset.value];
  });
  emoji.addEventListener('mouseenter', () => { emoji.style.transform = 'scale(1.3)'; });
  emoji.addEventListener('mouseleave', () => {
    if (!emoji.classList.contains('active')) emoji.style.transform = 'scale(1)';
  });
});

const sReferral = document.getElementById('sReferral');
const sMessage = document.getElementById('sMessage');
[sReferral, sMessage].forEach(inp => {
  if (!inp) return;
  inp.addEventListener('blur', () => validateField(inp));
  inp.addEventListener('input', () => validateField(inp));
});

// Step navigation
function goToStep(step) {
  currentStep = step;
  formSteps.forEach(s => s.classList.remove('active'));
  document.getElementById('step' + step).classList.add('active');

  stepItems.forEach((item, i) => {
    item.classList.remove('active', 'completed');
    if (i + 1 === step) item.classList.add('active');
    else if (i + 1 < step) item.classList.add('completed');
  });

  stepConnectors.forEach((conn, i) => {
    conn.classList.toggle('done', i + 1 < step);
  });

  document.getElementById('step' + step).scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function validateStep1() {
  let valid = true;
  step1Inputs.forEach(inp => { if (inp && !validateField(inp)) valid = false; });
  return valid;
}

function validateStep2() {
  let valid = true;
  const checked = document.querySelectorAll('input[name="sSkills"]:checked');
  if (checked.length === 0) {
    document.getElementById('skillsError').textContent = 'Select at least one skill';
    valid = false;
  } else {
    document.getElementById('skillsError').textContent = '';
  }
  const exp = document.querySelector('input[name="sExperience"]:checked');
  if (!exp) { valid = false; }
  return valid;
}

// Next/Prev buttons
document.querySelectorAll('.next-step').forEach(btn => {
  btn.addEventListener('click', function() {
    const next = parseInt(this.dataset.next);
    if (next === 2 && !validateStep1()) return;
    if (next === 3 && !validateStep2()) return;
    if (next === 4) populateReview();
    goToStep(next);
  });
});

document.querySelectorAll('.prev-step').forEach(btn => {
  btn.addEventListener('click', function() {
    goToStep(parseInt(this.dataset.prev));
  });
});

function populateReview() {
  document.getElementById('reviewName').textContent = sName.value || '—';
  document.getElementById('reviewEmail').textContent = sEmail.value || '—';
  document.getElementById('reviewPhone').textContent = sPhone.value || '—';
  document.getElementById('reviewCountry').textContent = sCountry.options[sCountry.selectedIndex]?.text || '—';

  const skills = [...document.querySelectorAll('input[name="sSkills"]:checked')].map(cb => cb.value).join(', ');
  document.getElementById('reviewSkills').textContent = skills || '—';
  const exp = document.querySelector('input[name="sExperience"]:checked');
  document.getElementById('reviewExperience').textContent = exp ? exp.value : '—';
  document.getElementById('reviewResume').textContent = sResume?.files?.[0]?.name || '—';

  document.getElementById('reviewReferral').textContent = sReferral.options[sReferral.selectedIndex]?.text || '—';
  document.getElementById('reviewRating').textContent = sRatingText.textContent || '—';
  document.getElementById('reviewMessage').textContent = sMessage.value || '—';
}

// Final submit
document.getElementById('finalSubmit')?.addEventListener('click', function() {
  showSuccess(document.getElementById('step4'), 'Application submitted successfully! Thank you for your interest.');
  this.disabled = true;
  this.innerHTML = '<span>Submitted ✓</span>';
});

// ============================================
// STATS COUNTER ANIMATION
// ============================================
const statNumbers = document.querySelectorAll('.stat-number');
const statsSection = document.getElementById('stats');

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      statNumbers.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const suffix = counter.closest('.stat-card')?.querySelector('.stat-label')?.textContent?.includes('%') ? '+' : '+';
        let current = 0;
        const increment = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = current + suffix;
        }, 25);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

if (statsSection) statsObserver.observe(statsSection);

// ============================================
// FAQ ACCORDION
// ============================================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', function() {
    const item = this.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

// ============================================
// GPS LIVE LOCATION
// ============================================
const getLocationBtn = document.getElementById('getLocationBtn');
const locationStatus = document.getElementById('locationStatus');
const mapGroup = document.getElementById('mapGroup');
const locationCoords = document.getElementById('locationCoords');
let userLat = null, userLng = null, mapInstance = null, mapMarker = null;

getLocationBtn?.addEventListener('click', function() {
  if (!navigator.geolocation) {
    locationStatus.className = 'location-status error';
    locationStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i> Geolocation not supported';
    return;
  }
  this.classList.add('loading');
  this.querySelector('span').textContent = 'Getting location...';
  locationStatus.className = 'location-status';
  locationStatus.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Accessing GPS...';

  navigator.geolocation.getCurrentPosition(
    position => {
      userLat = position.coords.latitude;
      userLng = position.coords.longitude;
      this.classList.remove('loading');
      this.classList.add('found');
      this.querySelector('span').textContent = 'Location Found ✓';
      this.querySelector('i').className = 'fas fa-check-circle';
      locationStatus.className = 'location-status success';
      locationStatus.innerHTML = `<i class="fas fa-check-circle"></i> Live location captured!`;
      locationCoords.textContent = `Latitude: ${userLat.toFixed(6)}, Longitude: ${userLng.toFixed(6)}`;
      mapGroup.style.display = 'block';
      setTimeout(() => mapGroup.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);

      if (mapInstance) {
        mapInstance.setView([userLat, userLng], 15);
        mapMarker.setLatLng([userLat, userLng]);
      } else {
        mapInstance = L.map('map', { center: [userLat, userLng], zoom: 15 });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap', maxZoom: 19
        }).addTo(mapInstance);
        mapMarker = L.marker([userLat, userLng]).addTo(mapInstance);
        mapMarker.bindPopup(`<div style="font-family:Poppins,sans-serif;"><strong style="color:#06b6d4;">📍 Your Location</strong><br><span style="font-size:0.85rem;color:#555;">${userLat.toFixed(6)}, ${userLng.toFixed(6)}</span></div>`).openPopup();
        setTimeout(() => mapInstance.invalidateSize(), 200);
      }
    },
    error => {
      this.classList.remove('loading');
      this.querySelector('span').textContent = 'Get My Live Location';
      let msg = 'Unable to retrieve location. ';
      if (error.code === 1) msg += 'Please allow location access.';
      else if (error.code === 2) msg += 'Location unavailable.';
      else if (error.code === 3) msg += 'Request timed out.';
      locationStatus.className = 'location-status error';
      locationStatus.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${msg}`;
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
  );
});

// ============================================
// SCROLL REVEAL
// ============================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay) || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    this.style.setProperty('--x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    this.style.setProperty('--y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  });
});

// ============================================
// 3D TILT ON SERVICE CARDS
// ============================================
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// ============================================
// TESTIMONIALS AUTO-SCROLL (mobile)
// ============================================
const testimonialContainer = document.querySelector('.testimonials-slider');
if (testimonialContainer) {
  const cards = testimonialContainer.querySelectorAll('.testimonial-card');
  let currentTestimonial = 0;
  function showNextTestimonial() {
    if (window.innerWidth <= 768) {
      cards.forEach((card, i) => {
        card.style.display = i === currentTestimonial ? 'block' : 'none';
        if (i === currentTestimonial) card.style.animation = 'fadeInUp 0.5s ease';
      });
      currentTestimonial = (currentTestimonial + 1) % cards.length;
    }
  }
  if (window.innerWidth <= 768) { showNextTestimonial(); setInterval(showNextTestimonial, 5000); }
  window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
      cards.forEach((card, i) => { card.style.display = i === currentTestimonial ? 'block' : 'none'; });
    } else {
      cards.forEach(card => card.style.display = 'block');
    }
  });
}

// ============================================
// INIT
// ============================================
updateActiveLink();
