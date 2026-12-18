(() => {
  // Mobile menu toggle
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
    }, { threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Interactive Destination Wedding Investment & Brief Estimator (index.html)
  const regionSel = document.getElementById('estRegion');
  const guestsSel = document.getElementById('estGuests');
  const daysSel = document.getElementById('estDays');
  const tierOut = document.getElementById('estTier');
  const notesOut = document.getElementById('estNotes');
  const waBtn = document.getElementById('estWaBtn');

  function updateEstimate() {
    if (!regionSel || !guestsSel || !daysSel || !tierOut) return;
    const region = regionSel.value;
    const guests = parseInt(guestsSel.value, 10);
    const days = parseInt(daysSel.value, 10);

    let minCr = 0.65;
    let maxCr = 1.1;
    let scope = 'Turnkey Venue Sourcing, Architectural Mandap & Hospitality Desk';

    if (region.includes('Rajasthan')) {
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

  // Contact page WhatsApp brief builder (contact.html)
  const contactForm = document.getElementById('vlwContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName')?.value.trim() || 'Guest';
      const city = document.getElementById('cDest')?.value.trim() || 'Undecided Destination';
      const month = document.getElementById('cMonth')?.value.trim() || 'Upcoming Season';
      const brief = document.getElementById('cBrief')?.value.trim() || 'Full wedding planning & decor inquiry';
      const msg = encodeURIComponent(
        `Hi Vivah Luxury Weddings team, this is ${name}. Destination: ${city} | Timeline: ${month}. Notes: ${brief}`
      );
      window.open(`https://wa.me/919999278742?text=${msg}`, '_blank', 'noopener');
    });
  }
})();
