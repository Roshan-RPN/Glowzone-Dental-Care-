/* Glowzone Dental Centre — Interactive Clinic Experience */

const DEPARTMENTS = {
  pediatric: {
    kicker: 'Glowzone Heroes · أبطال جلوزون',
    title: 'Pediatric Dentistry & Comfort Sedation',
    ar: 'طب أسنان الأطفال والغاز الضاحك',
    image: 'assets/pediatric-comfort.jpg',
    imageAlt: 'Omani pediatric dentist gently explaining dental care to a smiling child at Glowzone Dental Centre',
    tag: 'Led by Dr. Khalifa · Senior Pediatric Specialist',
    description:
      'Designed from the waiting room to the chair so children look forward to visiting the dentist. Gentle communication, nitrous oxide (laughing gas) sedation, and electronic painless anesthesia remove fear from every checkup.',
    procedures: [
      'Laughing gas (nitrous oxide) comfort sedation',
      'Electronic painless local anesthesia',
      'Gentle fillings & preventive fluoride sealants',
      'Dedicated indoor & outdoor kids play areas',
    ],
    techNote: '<strong>Comfort Tech:</strong> Nitrous oxide relaxation + electronic micro-dose anesthesia',
  },
  orthodontics: {
    kicker: 'Precision Alignment',
    title: 'Orthodontics & Clear Aligners',
    ar: 'تقويم الأسنان المعدني والشفاف',
    image: 'assets/smile-care-aesthetic.jpg',
    imageAlt: 'Clear orthodontic aligners and dental aesthetics instruments on stone surface',
    tag: 'Digital Cephalometric & Panoramic Planning',
    description:
      'Specialist orthodontic treatment for children, teens, and adults using high-precision metal brackets or discreet removable clear aligners — planned with digital panoramic and cephalometric radiography.',
    procedures: [
      'Conventional & self-ligating metal braces',
      'Custom removable clear aligners',
      'Early pediatric jaw & bite guidance',
      'Digital panoramic & cephalometric X-rays',
    ],
    techNote: '<strong>Diagnostics:</strong> In-house digital panoramic & cephalometric imaging',
  },
  implants: {
    kicker: 'Restorative Surgery',
    title: 'Dental Implants & Oral Surgery',
    ar: 'زراعة الأسنان وخلع سن العقل',
    image: 'assets/hero-clinic-suite.jpg',
    imageAlt: 'Modern surgical dental suite at Glowzone Dental Centre in Nizwa',
    tag: 'Titanium Implantology Systems',
    description:
      'Permanent, natural-looking tooth replacement using internationally certified titanium implant systems, alongside calm, atraumatic wisdom tooth and surgical extractions.',
    procedures: [
      'Single & multi-tooth titanium dental implants',
      'Impacted wisdom tooth surgical extraction',
      'Atraumatic routine & complex extractions',
      'Custom porcelain implant crowns & bridges',
    ],
    techNote: '<strong>Surgical Care:</strong> Dedicated implantology suite & 3D panoramic assessment',
  },
  laser: {
    kicker: 'Soft-Tissue Precision',
    title: 'Laser Gum Care & Periodontics',
    ar: 'توريد اللثة وعلاجها بالليزر',
    image: 'assets/dept-laser-care.jpg',
    imageAlt: 'Precision dental diode laser handpiece on sterile porcelain tray with sage linen at Glowzone Dental Centre',
    tag: 'Minimal-Discomfort Soft-Tissue Laser',
    description:
      'Modern dental laser technology allows bloodless, suture-free gum depigmentation, gentle gum contouring for balanced smiles, and targeted periodontal healing with rapid recovery.',
    procedures: [
      'Laser gum depigmentation (gum lightening)',
      'Aesthetic laser gum sculpting & contouring',
      'Deep periodontal pocket therapy',
      'Gentle ultrasonic scaling & root planing',
    ],
    techNote: '<strong>Laser Advantage:</strong> Suture-free precision with rapid soft-tissue healing',
  },
  cosmetic: {
    kicker: 'Aesthetic Dentistry',
    title: 'Cosmetic Care & German Flash Whitening',
    ar: 'تبييض الأسنان والحشوات التجميلية',
    image: 'assets/dept-whitening-aesthetics.jpg',
    imageAlt: 'Radiant natural smile of an Omani patient after cosmetic care and German Flash whitening at Glowzone',
    tag: 'German Flash Clinical Whitening',
    description:
      'Natural-shade aesthetic dentistry that brightens and restores without an artificial look. Featuring clinical German Flash whitening and seamless tooth-colored composite restorations.',
    procedures: [
      'German Flash in-clinic teeth whitening',
      'Shade-matched aesthetic composite fillings',
      'Enamel polishing & stain removal',
      'Conservative cosmetic smile enhancement',
    ],
    techNote: '<strong>Whitening System:</strong> Sensitivity-conscious German Flash light-activated whitening',
  },
  preventive: {
    kicker: 'Family & Diagnostic Care',
    title: 'Preventive Care & Digital Diagnostics',
    ar: 'الفحص الشامل والأشعة البانورامية',
    image: 'assets/dept-panoramic-diagnostics.jpg',
    imageAlt: 'Digital panoramic and cephalometric dental imaging suite at Glowzone Dental Centre in Nizwa',
    tag: 'Same-Visit Panoramic X-Rays',
    description:
      'Thorough routine checkups, pain-free therapeutic fillings, and full-mouth digital diagnostics under one roof — tailored for individuals and multi-generational families in Al Dakhiliyah.',
    procedures: [
      'Comprehensive dental exams & care plans',
      'Ultrasonic scaling, polishing & gum check',
      'Therapeutic root & restorative fillings',
      'Full-arch digital panoramic radiography',
    ],
    techNote: '<strong>Convenience:</strong> Separate men & women lounges + private family parking',
  },
};

function initClinicStatus() {
  const pill = document.getElementById('clinic-status-pill');
  const label = document.getElementById('clinic-status-text');
  if (!pill || !label) return;

  try {
    const now = new Date();
    const omanStr = now.toLocaleString('en-US', {
      timeZone: 'Asia/Muscat',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const [dayPart, timePart] = omanStr.split(',').map((s) => s.trim());
    const [hh, mm] = timePart.split(':').map(Number);
    const mins = hh * 60 + mm;

    if (dayPart === 'Fri') {
      pill.classList.add('is-closed');
      label.textContent = 'Closed Today';
    } else if (mins >= 8 * 60 && mins < 21 * 60) {
      pill.classList.remove('is-closed');
      label.textContent = 'Open Now';
    } else {
      pill.classList.add('is-closed');
      label.textContent = 'Opens 8:00 AM';
    }
  } catch {
    label.textContent = 'Sat–Thu Open';
  }
}

const DEPT_ORDER = ['pediatric', 'orthodontics', 'implants', 'laser', 'cosmetic', 'preventive'];
const DEPT_SHORT_LABELS = {
  pediatric: 'Kids & Sedation',
  orthodontics: 'Alignment',
  implants: 'Surgery',
  laser: 'Soft Tissue',
  cosmetic: 'Aesthetics',
  preventive: 'Diagnostics',
};

const DEPT_SHORT_TITLES = {
  pediatric: 'Pediatric Dentistry',
  orthodontics: 'Orthodontics & Aligners',
  implants: 'Implants & Surgery',
  laser: 'Laser Gum Care',
  cosmetic: 'Cosmetic & Whitening',
  preventive: 'Preventive & X-Rays',
};

function initDepartmentTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-dept]'));
  const kickerEl = document.getElementById('dept-kicker');
  const titleEl = document.getElementById('dept-title');
  const arEl = document.getElementById('dept-ar');
  const descEl = document.getElementById('dept-desc');
  const imgEl = document.getElementById('dept-img');
  const tagEl = document.getElementById('dept-tag');
  const listEl = document.getElementById('dept-procedures');
  const techEl = document.getElementById('dept-tech');
  const bookBtn = document.getElementById('dept-book-btn');
  const selectEl = document.getElementById('booking-department');

  const prevBtn = document.getElementById('dept-prev-btn');
  const nextBtn = document.getElementById('dept-next-btn');
  const mobileCounter = document.getElementById('mobile-dept-counter');
  const mobileKicker = document.getElementById('mobile-dept-kicker');
  const mobileName = document.getElementById('mobile-dept-name');
  const mobilePips = Array.from(document.querySelectorAll('#mobile-dept-pips span'));

  if (!tabs.length || !titleEl) return;

  let currentKey = 'pediatric';

  function renderDept(key, animate = false) {
    const data = DEPARTMENTS[key];
    if (!data) return;
    currentKey = key;

    const idx = DEPT_ORDER.indexOf(key);
    if (mobileCounter && idx !== -1) {
      mobileCounter.textContent = `0${idx + 1} / 0${DEPT_ORDER.length}`;
    }
    if (mobileKicker) mobileKicker.textContent = DEPT_SHORT_LABELS[key] || '';
    if (mobileName) mobileName.textContent = DEPT_SHORT_TITLES[key] || data.title;
    mobilePips.forEach((pip, i) => pip.classList.toggle('is-active', i === idx));

    tabs.forEach((btn) => {
      const active = btn.dataset.dept === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (kickerEl) kickerEl.textContent = data.kicker;
    titleEl.textContent = data.title;
    if (arEl) arEl.textContent = data.ar;
    if (descEl) descEl.textContent = data.description;
    if (imgEl) {
      imgEl.src = data.image;
      imgEl.alt = data.imageAlt;
    }
    if (tagEl) tagEl.textContent = data.tag;
    if (techEl) techEl.innerHTML = data.techNote;

    if (listEl) {
      listEl.innerHTML = data.procedures
        .map(
          (proc) => `
          <div class="proc-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
            <span>${proc}</span>
          </div>`
        )
        .join('');
    }

    if (bookBtn) {
      bookBtn.dataset.selectedDept = data.title;
    }

    if (animate && window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.gsap.fromTo(
        '.dept-panel-body > *',
        { opacity: 0.35, y: 10 },
        { opacity: 1, y: 0, duration: 0.36, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
      if (imgEl) {
        window.gsap.fromTo(
          imgEl,
          { opacity: 0.65, scale: 1.03 },
          { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    }
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => renderDept(btn.dataset.dept, true));
  });

  function stepDept(delta) {
    const idx = DEPT_ORDER.indexOf(currentKey);
    const nextIdx = (idx + delta + DEPT_ORDER.length) % DEPT_ORDER.length;
    renderDept(DEPT_ORDER[nextIdx], true);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => stepDept(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepDept(1));

  // Touch swipe support on the department card media for mobile
  const panelMedia = document.querySelector('.dept-panel-media');
  if (panelMedia) {
    let touchStartX = 0;
    panelMedia.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    panelMedia.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) stepDept(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );
  }

  if (bookBtn && selectEl) {
    bookBtn.addEventListener('click', () => {
      const targetTitle = bookBtn.dataset.selectedDept;
      const match = Array.from(selectEl.options).find((o) => o.value === targetTitle);
      if (match) selectEl.value = targetTitle;
    });
  }

  renderDept('pediatric');
}

function initMobileDrawer() {
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('drawer-close');
  const backdrop = document.getElementById('drawer-backdrop');
  const links = document.querySelectorAll('.drawer-link, .drawer-cta');

  if (!toggleBtn || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
    if (open && closeBtn) closeBtn.focus({ preventScroll: true });
  }

  toggleBtn.addEventListener('click', () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  if (backdrop) backdrop.addEventListener('click', () => setOpen(false));
  links.forEach((el) => el.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
  });
}

function initBookingForm() {
  const form = document.getElementById('appointment-form');
  const successBox = document.getElementById('booking-success');
  const summaryList = document.getElementById('booking-summary-list');
  const waBtn = document.getElementById('booking-whatsapp-link');
  const resetBtn = document.getElementById('booking-reset-btn');

  if (!form || !successBox) return;

  function setFieldError(inputId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(`${inputId}-error`);
    const field = input?.closest('.field');
    if (field) field.classList.toggle('has-error', Boolean(msg));
    if (err) err.textContent = msg || '';
  }

  function clearErrors() {
    ['booking-name', 'booking-phone', 'booking-department'].forEach((id) => setFieldError(id, ''));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById('booking-name').value.trim();
    const phone = document.getElementById('booking-phone').value.trim();
    const department = document.getElementById('booking-department').value;
    const slot = document.getElementById('booking-slot').value;
    const notes = document.getElementById('booking-notes').value.trim();

    let valid = true;
    if (name.length < 2) {
      setFieldError('booking-name', 'Please enter the patient’s full name.');
      valid = false;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setFieldError('booking-phone', 'Please enter a valid 8-digit Oman mobile number (e.g. 9550 9063).');
      valid = false;
    }

    if (!department) {
      setFieldError('booking-department', 'Please choose a dental service or consultation type.');
      valid = false;
    }

    if (!valid) return;

    const refCode = `GZ-${Math.floor(1000 + Math.random() * 9000)}`;
    if (summaryList) {
      summaryList.innerHTML = `
        <li><strong>Reference:</strong> ${refCode}</li>
        <li><strong>Patient:</strong> ${escapeHtml(name)}</li>
        <li><strong>Mobile:</strong> ${escapeHtml(phone)}</li>
        <li><strong>Department:</strong> ${escapeHtml(department)}</li>
        <li><strong>Preferred Time:</strong> ${escapeHtml(slot)}</li>
      `;
    }

    const waText = [
      `Hello Glowzone Dental Centre (Nizwa),`,
      `I would like to request an appointment (${refCode}):`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Service: ${department}`,
      `• Preferred Time: ${slot}`,
      notes ? `• Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    if (waBtn) {
      waBtn.href = `https://wa.me/96895509063?text=${encodeURIComponent(waText)}`;
    }

    form.style.display = 'none';
    successBox.classList.add('is-visible');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      clearErrors();
      successBox.classList.remove('is-visible');
      form.style.display = '';
    });
  }
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);
}

function initGsapAnimations() {
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeaderShadow = () => header.classList.toggle('is-scrolled', window.scrollY > 18);
    syncHeaderShadow();
    window.addEventListener('scroll', syncHeaderShadow, { passive: true });
  }

  // Active nav link scroll-spy
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sectionIds = navLinks.map((a) => a.getAttribute('href')?.replace('#', '')).filter(Boolean);
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (navLinks.length && sections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 0. Top scroll progress hairline
    const progressEl = document.getElementById('scroll-progress');
    if (progressEl) {
      gsap.to(progressEl, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });
    }

    // 1. Calm editorial hero entrance + floating badge + metric count-ups
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.72 } });
    heroTl
      .from('.hero-location-tag', { opacity: 0, y: 12, duration: 0.52, clearProps: 'transform,opacity' })
      .from('.display-title', { opacity: 0, y: 18, clearProps: 'transform,opacity' }, '-=0.36')
      .from('.hero-sub', { opacity: 0, y: 14, clearProps: 'transform,opacity' }, '-=0.45')
      .from('.hero-ctas .btn', { opacity: 0, y: 12, stagger: 0.08, clearProps: 'transform,opacity' }, '-=0.45')
      .from('.hero-meta-row > div', { opacity: 0, y: 14, stagger: 0.07, clearProps: 'transform,opacity' }, '-=0.42')
      .from('.hero-frame', { opacity: 0, scale: 0.985, duration: 0.85, clearProps: 'transform,opacity' }, 0.1)
      .from('.hero-floating-card', { opacity: 0, y: 16, duration: 0.65, clearProps: 'transform,opacity' }, 0.35);

    const animateNum = (el, end, decimals, suffix, prefix = '') => {
      if (!el) return;
      const counter = { val: 0 };
      gsap.to(counter, {
        val: end,
        duration: 1.05,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = `${prefix}${counter.val.toFixed(decimals)}${suffix}`;
        },
      });
    };

    const heroNums = document.querySelectorAll('.hero-stat-num');
    if (heroNums.length === 3) {
      animateNum(heroNums[0], 6, 0, ' Years');
      animateNum(heroNums[1], 4.7, 1, ' / 5');
      animateNum(heroNums[2], 100, 0, '%');
    }

    // 2. Desktop-only subtle editorial depth parallax on hero & exterior photo
    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        '.hero-frame img',
        { scale: 1.06, yPercent: -3 },
        {
          scale: 1.06,
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.collage-card.tall img',
        { scale: 1.06, yPercent: -2.5 },
        {
          scale: 1.06,
          yPercent: 2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: '#comfort',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // 3. Every section header + rating counter
    document.querySelectorAll('.section-header-split, .reviews-header, .social-showcase-head').forEach((hdr) => {
      gsap.from(hdr.children, {
        opacity: 0,
        y: 16,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: hdr,
          start: 'top 88%',
          once: true,
        },
      });
    });

    const ratingBig = document.querySelector('.rating-big');
    if (ratingBig) {
      const rCounter = { val: 0 };
      gsap.to(rCounter, {
        val: 4.7,
        duration: 1.0,
        ease: 'power2.out',
        scrollTrigger: { trigger: ratingBig, start: 'top 90%', once: true },
        onUpdate: () => {
          ratingBig.textContent = rCounter.val.toFixed(1);
        },
      });
    }

    // 4. Staggered section content choreography across EVERY section
    const groups = [
      { container: '.pillars-grid', items: '.pillar-cell', stagger: 0.07 },
      { container: '.treatments-shell', items: '.dept-tab', stagger: 0.05 },
      { container: '.treatments-shell', items: '.dept-panel', stagger: 0 },
      { container: '#comfort', items: '.space-collage .collage-card, .space-collage .collage-stat-box', stagger: 0.09 },
      { container: '.space-content', items: '.eyebrow, .section-title, .lead', stagger: 0.07 },
      { container: '.amenity-list', items: '.amenity-card', stagger: 0.07 },
      { container: '.team-intro-col', items: '.eyebrow, .section-title, .lead, .milestone-card', stagger: 0.08 },
      { container: '.specialists-grid', items: '.specialist-card', stagger: 0.09 },
      { container: '.reviews-tabs', items: '.reviews-tab', stagger: 0.05 },
      { container: '#reviews-grid', items: '.review-card', stagger: 0.08 },
      { container: '.social-grid', items: '.social-card', stagger: 0.09 },
      { container: '.contact-grid', items: '.booking-card, .visit-card', stagger: 0.1 },
      { container: '.visit-rows', items: '.visit-row', stagger: 0.08 },
      { container: '.map-embed-wrap', items: '.map-frame-box', stagger: 0 },
      { container: '.site-footer', items: '.footer-cta-band, .footer-grid > div, .footer-bottom', stagger: 0.07 },
    ];

    groups.forEach(({ container, items, stagger }) => {
      const triggerEl = document.querySelector(container);
      if (!triggerEl) return;
      const scopedSelector = items
        .split(',')
        .map((part) => `${container} ${part.trim()}`)
        .join(', ');
      const targets = document.querySelectorAll(scopedSelector);
      if (!targets.length) return;

      gsap.from(targets, {
        opacity: 0,
        y: 18,
        duration: 0.62,
        stagger,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 88%',
          once: true,
        },
      });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  });
}

function initReviewsTabs() {
  const REVIEW_SETS = {
    all: [
      {
        quote:
          '“My son used to refuse entering any dental clinic, but the play area outside and Dr. Khalifa’s calm approach with laughing gas changed everything. Clean rooms and zero stress.”',
        author: 'Parent Review',
        meta: 'Pediatric Visit · Nizwa',
        badge: 'Google Review Theme',
      },
      {
        quote:
          '“Very spacious clinic with separate waiting halls for men and women, plenty of parking right off Hail-Firq road, and courteous Omani doctors who explain every step clearly.”',
        author: 'Family Visit',
        meta: 'Hail-Firq · Al Dakhiliyah',
        badge: 'Google Review Theme',
      },
      {
        quote:
          '“Had my panoramic X-ray, orthodontic consultation, and German Flash whitening scheduled smoothly in the evening. Spotless sterilization and punctual appointments.”',
        author: 'Orthodontic & Cosmetic Patient',
        meta: 'Evening Session · Nizwa',
        badge: 'Google Review Theme',
      },
    ],
    pediatric: [
      {
        quote:
          '“The indoor and outdoor play zones immediately put our children at ease before seeing Dr. Khalifa. Electronic anesthesia made the filling completely tear-free.”',
        author: 'Mother of Two',
        meta: 'Glowzone Heroes · Nizwa',
        badge: 'Pediatric Care',
      },
      {
        quote:
          '“Nitrous oxide sedation helped my anxious daughter complete her treatment calmly in one visit. We always appreciate how patient the Omani pediatric team is.”',
        author: 'Parent Review',
        meta: 'Laughing Gas Sedation',
        badge: 'Pediatric Care',
      },
      {
        quote:
          '“Separate men and women lounges, clean facilities, and welcoming reception staff. Easily the most family-friendly dental clinic in Al Dakhiliyah.”',
        author: 'Nizwa Family',
        meta: 'Hail-Firq · Nizwa',
        badge: 'Family Hospitality',
      },
    ],
    ortho: [
      {
        quote:
          '“Clear aligner planning with in-house panoramic and cephalometric X-rays saved me extra trips. Every follow-up visit ran right on schedule.”',
        author: 'Clear Aligner Patient',
        meta: 'Orthodontics · Nizwa',
        badge: 'Orthodontics',
      },
      {
        quote:
          '“Tried laser gum depigmentation and German Flash whitening before a family wedding—minimal discomfort, fast recovery, and natural-looking brightness.”',
        author: 'Cosmetic Care Patient',
        meta: 'Laser & Whitening',
        badge: 'Laser & Cosmetic',
      },
      {
        quote:
          '“My teenager’s braces journey has been smooth from day one. The orthodontist takes time to explain each adjustment clearly.”',
        author: 'Parent of Teen Patient',
        meta: 'Metal Braces · Nizwa',
        badge: 'Orthodontics',
      },
    ],
    implants: [
      {
        quote:
          '“Had an impacted wisdom tooth removed gently with virtually no swelling afterward. The surgical team checked on my recovery and made the process reassuring.”',
        author: 'Oral Surgery Patient',
        meta: 'Wisdom Tooth Care · Nizwa',
        badge: 'Oral Surgery',
      },
      {
        quote:
          '“Got my titanium dental implant placed after detailed panoramic imaging. Knowing everything is handled by Omani specialists under one roof gives real confidence.”',
        author: 'Implant Patient',
        meta: 'Implantology Suite',
        badge: 'Dental Implants',
      },
      {
        quote:
          '“Open until 9:00 PM Saturday through Thursday, which makes evening dental checkups and scaling super convenient after work in Nizwa.”',
        author: 'Regular Checkup Patient',
        meta: 'Evening Hours · Hail-Firq',
        badge: 'Preventive Care',
      },
    ],
  };

  const tabs = Array.from(document.querySelectorAll('[data-review-cat]'));
  const grid = document.getElementById('reviews-grid');
  if (!tabs.length || !grid) return;

  function renderReviews(cat) {
    const items = REVIEW_SETS[cat] || REVIEW_SETS.all;
    tabs.forEach((btn) => {
      const active = btn.dataset.reviewCat === cat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    grid.innerHTML = items
      .map(
        (item) => `
      <article class="review-card">
        <div>
          <div class="rating-stars" aria-label="5 stars">★★★★★</div>
          <p class="review-text">${item.quote}</p>
        </div>
        <div class="review-author">
          <div>
            <strong>${item.author}</strong>
            <span>${item.meta}</span>
          </div>
          <span class="floating-badge">${item.badge}</span>
        </div>
      </article>`
      )
      .join('');

    if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.gsap.fromTo(
        '#reviews-grid .review-card',
        { opacity: 0.3, y: 12 },
        { opacity: 1, y: 0, duration: 0.38, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => renderReviews(btn.dataset.reviewCat));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initClinicStatus();
  initDepartmentTabs();
  initReviewsTabs();
  initMobileDrawer();
  initBookingForm();
  initGsapAnimations();
});
