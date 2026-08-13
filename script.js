/* ==========================================================================
   MERIDIAN DENTAL STUDIO — INTERACTIVE CLIENT LOGIC & MOTION SYSTEM
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMeridianScrollLine();
  initIntersectionObserver();
  initBookingDateMin();
  initHeaderScrollEffect();
});

/* 1. Signature Meridian Vertical Scroll Line Tracker */
function initMeridianScrollLine() {
  const meridianFill = document.getElementById('meridianFill');
  const meridianNode = document.getElementById('meridianNode');

  if (!meridianFill || !meridianNode) return;

  function updateMeridian() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100) : 0;

    meridianFill.style.height = `${scrollPercent}%`;
    meridianNode.style.top = `${scrollPercent}%`;
  }

  window.addEventListener('scroll', updateMeridian, { passive: true });
  updateMeridian();
}

/* 2. Header Glassmorphism & Scroll Hide/Show Effect */
function initHeaderScrollEffect() {
  const header = document.getElementById('mainHeader');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 100) {
      header.style.backgroundColor = 'rgba(247, 245, 240, 0.95)';
      header.style.boxShadow = '0 4px 20px rgba(22, 33, 28, 0.04)';
    } else {
      header.style.backgroundColor = 'rgba(247, 245, 240, 0.85)';
      header.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

/* 3. Reveal Observer for Eased Motion */
function initIntersectionObserver() {
  const revealElements = document.querySelectorAll('.reveal-up');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* 4. Services Section — Collapsible Row Drawer */
function toggleService(rowId) {
  const row = document.getElementById(rowId);
  if (!row) return;

  const isOpen = row.classList.contains('open');

  // Close all rows for clean accordion behavior
  document.querySelectorAll('.service-row').forEach(r => {
    r.classList.remove('open');
  });

  // Toggle clicked row
  if (!isOpen) {
    row.classList.add('open');
  }
}

function selectBookingService(serviceName) {
  const radio = document.querySelector(`input[name="treatmentType"][value="${serviceName}"]`);
  if (radio) {
    radio.checked = true;
  }
}

/* 5. Sensory Comfort Protocol Tab Switcher */
const comfortData = [
  {
    image: 'images/comfort.jpg',
    title: 'Acoustic Isolation Suite',
    desc: 'Experience complete detachment from clinical sounds with our wireless noise-canceling headphone system.'
  },
  {
    image: 'images/hero.jpg',
    title: 'Calming Organic Aromatherapy',
    desc: 'Private treatment suites feature subtle diffusion of wild lavender, white tea, and bergamot.'
  },
  {
    image: 'images/suite.jpg',
    title: 'Gentle Pacing & Zen Garden View',
    desc: 'Floor-to-ceiling glass walls looking onto serene Japanese bamboo greenery during your procedure.'
  }
];

function setComfortTab(index, btnElement) {
  const buttons = document.querySelectorAll('.comfort-tab-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');

  const img = document.getElementById('comfortImg');
  const title = document.getElementById('comfortCaptionTitle');
  const desc = document.getElementById('comfortCaptionDesc');

  if (img && comfortData[index]) {
    img.style.opacity = '0.3';
    setTimeout(() => {
      img.src = comfortData[index].image;
      title.textContent = comfortData[index].title;
      desc.textContent = comfortData[index].desc;
      img.style.opacity = '1';
    }, 200);
  }
}

/* 6. Multi-Step Appointment Booking Form Handler */
let currentBookingStep = 1;

function initBookingDateMin() {
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }
}

function goToStep(stepNum) {
  // Validate current step before advancing
  if (stepNum > currentBookingStep) {
    if (currentBookingStep === 2) {
      const dateVal = document.getElementById('bookingDate').value;
      if (!dateVal) {
        alert('Please select a preferred date for your appointment.');
        return;
      }
    }
  }

  // Hide all steps
  document.querySelectorAll('.form-step').forEach(step => {
    step.classList.remove('active');
  });

  // Show target step
  const targetStep = document.getElementById(`step${stepNum}`);
  if (targetStep) {
    targetStep.classList.add('active');
    currentBookingStep = stepNum;
  }

  // Update step indicator nodes
  for (let i = 1; i <= 3; i++) {
    const node = document.getElementById(`node${i}`);
    if (node) {
      if (i === stepNum) {
        node.className = 'step-node active';
      } else if (i < stepNum) {
        node.className = 'step-node completed';
      } else {
        node.className = 'step-node';
      }
    }
  }
}

function handleBookingSubmit(event) {
  event.preventDefault();

  const nameVal = document.getElementById('patientName').value.trim() || 'Valued Patient';
  const emailVal = document.getElementById('patientEmail').value.trim() || 'patient@example.com';
  const randomCode = `MDS-${Math.floor(10000 + Math.random() * 90000)}`;

  document.getElementById('confirmedName').textContent = nameVal;
  document.getElementById('confirmedEmail').textContent = emailVal;
  document.getElementById('confirmedCode').textContent = randomCode;

  // Hide form, show success confirmation
  document.getElementById('bookingForm').style.display = 'none';
  document.getElementById('stepIndicator').style.display = 'none';

  const successCard = document.getElementById('bookingSuccess');
  if (successCard) {
    successCard.classList.add('active');
  }
}

function resetBookingForm() {
  document.getElementById('bookingForm').reset();
  initBookingDateMin();

  document.getElementById('bookingForm').style.display = 'block';
  document.getElementById('stepIndicator').style.display = 'flex';
  document.getElementById('bookingSuccess').classList.remove('active');

  goToStep(1);
}

/* Mobile Menu Toggle */
const mobileBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileBtn && navMenu) {
  mobileBtn.addEventListener('click', () => {
    const isExpanded = navMenu.style.display === 'flex';
    if (isExpanded) {
      navMenu.style.display = 'none';
    } else {
      navMenu.style.display = 'flex';
      navMenu.style.flexDirection = 'column';
      navMenu.style.position = 'absolute';
      navMenu.style.top = '84px';
      navMenu.style.left = '0';
      navMenu.style.right = '0';
      navMenu.style.backgroundColor = 'var(--bg-porcelain)';
      navMenu.style.padding = '2rem';
      navMenu.style.borderBottom = '1px solid var(--border-hairline)';
    }
  });
}
