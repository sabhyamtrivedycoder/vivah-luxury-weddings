(() => {
  // Sanitize user input to prevent injection or malformed query strings
  function cleanInput(str, maxLen) {
    return String(str || '')
      .replace(/[<>`"'\\]/g, '')
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLen);
  }

  // Mobile navigation drawer
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Smooth scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Interactive Destination Wedding Scope Estimator (index.html)
  const regionSel = document.getElementById('estRegion');
  const guestsSel = document.getElementById('estGuests');
  const daysSel = document.getElementById('estDays');
  const tierOut = document.getElementById('estTier');
  const notesOut = document.getElementById('estNotes');
  const waBtn = document.getElementById('estWaBtn');

  function updateEstimate() {
    if (!regionSel || !guestsSel || !daysSel || !tierOut) return;
    const region = cleanInput(regionSel.value, 80);
    const guests = Math.min(1000, Math.max(50, parseInt(guestsSel.value, 10) || 200));
    const days = Math.min(7, Math.max(1, parseInt(daysSel.value, 10) || 3));

    let minCr = 0.65;
    let maxCr = 1.1;
    let scope = 'Turnkey Venue Sourcing, Architectural Mandap & Hospitality Desk';

    if (region.includes('Rajasthan') || region.includes('Goa')) {
      minCr = 1.25;
      maxCr = 2.6;
      scope = 'Palace Buyout Logistics, Heritage Decor Styling & Artist Management';
    } else if (region.includes('Dubai') || region.includes('Oman')) {
      minCr = 1.8;
      maxCr = 3.8;
      scope = 'International Visa & Charter Concierge, Waterfront Production & F&B Curation';
    } else if (region.includes('Thailand') || region.includes('Italy')) {
      minCr = 2.1;
      maxCr = 4.5;
      scope = 'Cross-Border Villa/Resort Takeover, Multi-Day Event Design & Production Crew';
    }

    const scale = (guests / 200) * (days / 3);
    const lo = Math.max(0.5, minCr * Math.max(0.85, scale)).toFixed(2);
    const hi = Math.max(0.95, maxCr * Math.max(0.9, scale)).toFixed(2);

    tierOut.textContent = `INR ${lo} Cr - ${hi} Cr`;
    notesOut.textContent = `${region} • ~${guests} guests • ${days} celebration days. Includes ${scope}.`;

    const msg = encodeURIComponent(
      `Hi Vivah Luxury Weddings team, we are exploring a ${days}-day celebration in ${region} for ~${guests} guests (Est. scope: INR ${lo} Cr - ${hi} Cr). Would love to schedule a private planning consultation.`
    );
    if (waBtn) {
      waBtn.href = `https://wa.me/919999278742?text=${msg}`;
    }
  }

  [regionSel, guestsSel, daysSel].forEach((el) => {
    if (el) el.addEventListener('change', updateEstimate);
  });
  updateEstimate();

  // Destination filter pills (destinations.html)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterCards = document.querySelectorAll('[data-region]');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.filter;
        filterCards.forEach((card) => {
          const match = target === 'all' || card.dataset.region === target;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  // Contact page sanitized WhatsApp brief builder + honeypot & cooldown guard
  const contactForm = document.getElementById('vlwContactForm');
  let lastSubmitAt = 0;
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const honeypot = document.getElementById('cWebsite');
      if (honeypot && honeypot.value.trim() !== '') {
        return; // Silently drop automated bot submissions
      }
      const now = Date.now();
      if (now - lastSubmitAt < 3000) return;
      lastSubmitAt = now;

      const consent = document.getElementById('cConsent');
      if (consent && !consent.checked) {
        consent.focus();
        return;
      }

      const name = cleanInput(document.getElementById('cName')?.value, 80) || 'Guest';
      const city = cleanInput(document.getElementById('cDest')?.value, 80) || 'Undecided Destination';
      const month = cleanInput(document.getElementById('cMonth')?.value, 60) || 'Upcoming Season';
      const brief = cleanInput(document.getElementById('cBrief')?.value, 320) || 'Full wedding planning & decor inquiry';

      const msg = encodeURIComponent(
        `Hi Vivah Luxury Weddings team, this is ${name}. Destination: ${city} | Timeline: ${month}. Notes: ${brief}`
      );
      window.open(`https://wa.me/919999278742?text=${msg}`, '_blank', 'noopener,noreferrer');
    });
  }

  // Privacy / Essential Cookie Consent Notice
  const consentKey = 'vlw_privacy_consent_v1';
  const banner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('cookieAccept');
  const resetBtn = document.getElementById('resetConsentBtn');

  try {
    if (banner && !localStorage.getItem(consentKey)) {
      banner.classList.add('show');
    }
    if (acceptBtn && banner) {
      acceptBtn.addEventListener('click', () => {
        localStorage.setItem(consentKey, 'essential_accepted');
        banner.classList.remove('show');
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        localStorage.removeItem(consentKey);
        if (banner) banner.classList.add('show');
      });
    }
  } catch (_) {
    // Storage disabled in private mode; no-op
  }
})();
