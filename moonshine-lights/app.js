document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------
     STICKY HEADER ON SCROLL
     ---------------------------------------------------- */
  const header = document.getElementById('main-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ----------------------------------------------------
     MOBILE MENU DROPDOWN
     ---------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle-btn');
  const mobileDropdown = document.getElementById('mobile-nav-dropdown');
  const toggleIcon = menuToggle.querySelector('.toggle-icon');
  
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileDropdown.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    toggleIcon.textContent = isOpen ? 'close' : 'menu';
  });

  // Close mobile dropdown when a nav link is clicked
  const mobileLinks = mobileDropdown.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDropdown.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      toggleIcon.textContent = 'menu';
    });
  });

  /* ----------------------------------------------------
     SCROLL REVEAL ANIMATIONS (Intersection Observer)
     ---------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active-reveal');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null, // Viewport
    threshold: 0.15, // Trigger when 15% visible
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(elem => {
    revealObserver.observe(elem);
  });

  /* ----------------------------------------------------
     STATS COUNTER ANIMATION
     ---------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const animateStats = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds
      const stepTime = Math.abs(Math.floor(duration / target));
      let current = 0;
      
      const timer = setInterval(() => {
        current += Math.ceil(target / 50); // Increment size based on speed
        if (current >= target) {
          stat.textContent = target;
          clearInterval(timer);
        } else {
          stat.textContent = current;
        }
      }, stepTime > 15 ? stepTime : 15);
    });
  };

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          animateStats();
          statsAnimated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    statsObserver.observe(statsSection);
  }

  /* ----------------------------------------------------
     SERVICES CAROUSEL SLIDER
     ---------------------------------------------------- */
  const track = document.getElementById('carousel-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  
  if (track && prevBtn && nextBtn) {
    const slides = Array.from(track.children);
    let slideWidth = slides[0].getBoundingClientRect().width;
    const gap = 32; // Matches gap in CSS
    let currentIndex = 0;

    // Recalculate slide width on window resize
    window.addEventListener('resize', () => {
      slideWidth = slides[0].getBoundingClientRect().width;
      updateCarouselPosition();
    });

    const updateCarouselPosition = () => {
      const offset = currentIndex * (slideWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;
      
      // Toggle button states based on position
      const visibleSlidesCount = Math.floor(track.parentElement.clientWidth / (slideWidth + gap)) || 1;
      const maxIndex = Math.max(0, slides.length - visibleSlidesCount);

      prevBtn.style.opacity = currentIndex === 0 ? '0.4' : '1';
      prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
      
      nextBtn.style.opacity = currentIndex >= maxIndex ? '0.4' : '1';
      nextBtn.style.pointerEvents = currentIndex >= maxIndex ? 'none' : 'auto';
    };

    nextBtn.addEventListener('click', () => {
      const visibleSlidesCount = Math.floor(track.parentElement.clientWidth / (slideWidth + gap)) || 1;
      const maxIndex = Math.max(0, slides.length - visibleSlidesCount);
      
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarouselPosition();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarouselPosition();
      }
    });

    // Run initial setup
    updateCarouselPosition();
  }

  /* ----------------------------------------------------
     TOAST NOTIFICATION SYSTEM
     ---------------------------------------------------- */
  const toastContainer = document.getElementById('toast-container');

  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = document.createElement('span');
    icon.className = 'material-symbols-outlined toast-icon';
    icon.textContent = type === 'success' ? 'check_circle' : 'info';
    
    const text = document.createElement('span');
    text.className = 'toast-message';
    text.textContent = message;
    
    toast.appendChild(icon);
    toast.appendChild(text);
    toastContainer.appendChild(toast);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      toast.style.animation = 'toastEntrance 0.35s cubic-bezier(0.25, 1, 0.5, 1) reverse forwards';
      setTimeout(() => {
        toast.remove();
      }, 350);
    }, 4000);
  };

  /* ----------------------------------------------------
     MODALS: QUOTE AND CONTACT
     ---------------------------------------------------- */
  const quoteModal = document.getElementById('quote-modal');
  const contactModal = document.getElementById('contact-modal');
  
  const quoteTriggers = document.querySelectorAll('.btn-quote-trigger');
  const quoteClose = document.getElementById('quote-close-btn');
  
  const contactTrigger = document.getElementById('hero-contact-btn');
  const supportTrigger = document.getElementById('footer-contact-link');
  const contactClose = document.getElementById('contact-close-btn');

  // Open Quote Modal
  quoteTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      quoteModal.classList.add('open');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    });
  });

  // Close Quote Modal
  const closeQuote = () => {
    quoteModal.classList.remove('open');
    document.body.style.overflow = '';
  };
  quoteClose.addEventListener('click', closeQuote);
  quoteModal.addEventListener('click', (e) => {
    if (e.target === quoteModal) closeQuote();
  });

  // Open Contact Modal
  const openContact = () => {
    contactModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  if (contactTrigger) contactTrigger.addEventListener('click', openContact);
  if (supportTrigger) supportTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    openContact();
  });

  // Close Contact Modal
  const closeContact = () => {
    contactModal.classList.remove('open');
    document.body.style.overflow = '';
  };
  contactClose.addEventListener('click', closeContact);
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeContact();
  });

  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('quote-name').value;
      const email = document.getElementById('quote-email').value;
      const city = document.getElementById('quote-city').value;
      const selectEl = document.getElementById('quote-requirement');
      const solution = selectEl ? selectEl.options[selectEl.selectedIndex].text : '';
      const message = document.getElementById('quote-message').value;
      
      // Construct a formatted WhatsApp B2B message
      const whatsappText = `Hello Moonshine Lights, I would like to request a quote.
*Name:* ${name}
*Email:* ${email}
*City/Organization:* ${city}
*Solution Needed:* ${solution}
*Message:* ${message}`;
      
      // URL encode the text
      const encodedText = encodeURIComponent(whatsappText);
      const whatsappUrl = `https://wa.me/919502722545?text=${encodedText}`;
      
      closeQuote();
      quoteForm.reset();
      
      // Open in new tab
      window.open(whatsappUrl, '_blank');
      
      showToast(`Thank you, ${name}! Redirecting your request to WhatsApp...`);
    });
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      closeContact();
      contactForm.reset();
      showToast(`Thank you, ${name}! Our lighting experts will get in touch shortly.`);
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletter-email').value;
      newsletterForm.reset();
      showToast(`Subscribed! Updates will be sent to ${email}.`);
    });
  }

  /* ----------------------------------------------------
     DYNAMIC PRODUCT DRAWER
     ---------------------------------------------------- */
  const productDrawer = document.getElementById('product-drawer');
  const drawerClose = document.getElementById('drawer-close-btn');
  const drawerContent = document.getElementById('drawer-content-area');
  const exploreTriggers = document.querySelectorAll('.explore-product-trigger, #hero-explore-btn');

  const productsData = {
    'street-lighting': {
      title: 'Industrial Street Lighting',
      category: 'Hardware Systems',
      desc: 'Engineered specifically for high-volume municipal streets and arterial urban routes. Built to endure environmental extremes with maximum energy conversion rates.',
      specs: [
        { label: 'Lifespan', val: '50,000+ Operational Hours' },
        { label: 'IP Protection', val: 'IP66 Rated Water & Dust Resistance' },
        { label: 'Energy Savings', val: 'Up to 80% compared to HPS/Metal Halide' },
        { label: 'Casing', val: 'Advanced Thermal Die-Cast Aluminum' },
        { label: 'Output Range', val: '8,000 - 32,000 Lumens' }
      ]
    },
    'smart-solutions': {
      title: 'Smart City Solutions & IoT Nodes',
      category: 'Smart Control & IoT',
      desc: 'Centralized light management systems integrated directly with localized hardware sensors. Enables automatic luminous adjustment based on traffic, daylight, and ambient conditions.',
      specs: [
        { label: 'Protocols', val: 'LoRaWAN, NB-IoT, Cellular Mesh' },
        { label: 'Sensors', val: 'Photometric, Motion, Ambient Temperature' },
        { label: 'Control Features', val: 'Remote Dimming, Scheduled Groups' },
        { label: 'Diagnostics', val: 'Real-time Fault Detection & Alerts' },
        { label: 'Integration', val: 'Centralized Dashboard API' }
      ]
    },
    'manufacturing': {
      title: 'Precision LED Manufacturing',
      category: 'Industrial Service',
      desc: 'Our state-of-the-art facility builds components using certified lead-free processes, precision heat sinks, and robust optical diffusers ensuring uniform light distribution.',
      specs: [
        { label: 'Facilities', val: 'ISO 9001 & ISO 14001 Certified' },
        { label: 'LED Chips', val: 'Top-tier high efficacy Osram/Cree cores' },
        { label: 'Color Rendering', val: 'CRI > 75 Standard, CRI 80 Optional' },
        { label: 'Surge Protection', val: '10kV / 20kV surge protection device' }
      ]
    },
    'smart-city': {
      title: 'Central Control Hub',
      category: 'Software Ecosystem',
      desc: 'Cloud platform monitoring energy output, status health, and ambient lighting grids. Gives urban operators immediate control of individual nodes or broad city networks.',
      specs: [
        { label: 'Platform Type', val: 'SaaS / Localized Deployment' },
        { label: 'Dashboard Lag', val: 'Real-time telemetry (less than 2s)' },
        { label: 'Accessibility', val: 'Web UI, Tablet-optimized, iOS/Android' },
        { label: 'Alert Actions', val: 'Automatic email/SMS dispatch to field crews' }
      ]
    },
    'consultation': {
      title: 'Architectural Consultation',
      category: 'Planning & ROI Models',
      desc: 'Consulting services for municipal retrofits and smart grid designs. We conduct full dialux simulations, calculate return of investment (ROI) forecasts, and schedule lighting schedules.',
      specs: [
        { label: 'Software', val: 'DiaLux EVO, AutoCad, AGi32' },
        { label: 'Auditing', val: 'On-site power and lux diagnostics' },
        { label: 'Outcome', val: 'Full CAD drawings, photometry reports, ROI breakdown' }
      ]
    },
    'certifications': {
      title: 'Certifications & Accreditations',
      category: 'Quality Assurance',
      desc: 'Our commitment to engineering excellence is verified by globally recognized laboratories and regulatory standards bodies.',
      specs: [
        { label: 'Ingress protection', val: 'IP66 certified' },
        { label: 'Impact rating', val: 'IK09 / IK10 impact resistant glass' },
        { label: 'Standard compliance', val: 'CE, RoHS, FCC, ENEC compliance' },
        { label: 'Eco efficiency', val: 'LEED rating contributor points' }
      ]
    },
    'retrofitting': {
      title: 'Municipal Retrofitting',
      category: 'Field Upgrades',
      desc: 'Seamless migration from high-pressure sodium and metal-halide fixtures to next-generation energy-efficient smart LED systems, minimizing urban service downtime.',
      specs: [
        { label: 'Compatible bases', val: 'NEMA 3-pin, 5-pin, 7-pin receptacles' },
        { label: 'Installation rate', val: 'Average 120 poles retrofitted per day' },
        { label: 'Standard offset', val: 'Immediate 65% power reduction' },
        { label: 'Deployment speed', val: 'Phase-based turn-key municipal installation' }
      ]
    },
    'maintenance': {
      title: 'SLA Maintenance & Support',
      category: 'Operational Support',
      desc: 'Comprehensive service agreements ensuring maximum uptime, automated telemetry diagnostic tracking, and direct field engineering response teams.',
      specs: [
        { label: 'Response SLA', val: 'Within 4 hours for critical node outages' },
        { label: 'Uptime guarantee', val: '99.9% street grid illumination target' },
        { label: 'Fault reporting', val: 'Automated remote telemetry alerts' },
        { label: 'Diagnostics', val: 'Bimonthly preventative thermal audits' }
      ]
    },
    'auditing': {
      title: 'Energy Auditing & Analytics',
      category: 'Feasibility Studies',
      desc: 'Pre-upgrade lux surveys and post-retrofit power logs validating municipal carbon footprints, ROI cycles, and localized grid harmonics.',
      specs: [
        { label: 'Audit standard', val: 'ASHRAE Level I & II grade surveys' },
        { label: 'Lux logging', val: 'High-precision mobile goniometer grids' },
        { label: 'Reporting', val: 'Hourly power tracking and carbon offset validations' },
        { label: 'ROI verification', val: 'Third-party validated utility billing analysis' }
      ]
    }
  };

  const openDrawer = (productId) => {
    const data = productsData[productId] || productsData['street-lighting']; // fallback to default
    
    drawerContent.innerHTML = `
      <h3>${data.title}</h3>
      <span class="drawer-badge">${data.category}</span>
      
      <div class="drawer-section">
        <h4>Overview</h4>
        <p>${data.desc}</p>
      </div>
      
      <div class="drawer-section">
        <h4>Technical Specifications</h4>
        <div class="drawer-tech-specs">
          ${data.specs.map(spec => `
            <div class="spec-row">
              <span class="spec-label">${spec.label}</span>
              <span class="spec-value">${spec.val}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="drawer-section mt-sm">
        <button class="btn btn-primary w-full btn-quote-trigger" id="drawer-action-quote-btn">Inquire About This Solution</button>
      </div>
    `;

    productDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Add event listener to the newly rendered button in drawer
    const drawerQuoteBtn = document.getElementById('drawer-action-quote-btn');
    if (drawerQuoteBtn) {
      drawerQuoteBtn.addEventListener('click', () => {
        closeDrawer();
        quoteModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        
        // Auto select product in dropdown if match
        const selectEl = document.getElementById('quote-requirement');
        if (selectEl) {
          if (productId === 'street-lighting' || productId === 'manufacturing' || productId === 'retrofitting') {
            selectEl.value = 'street-lighting';
          } else if (productId === 'smart-solutions' || productId === 'smart-city' || productId === 'maintenance') {
            selectEl.value = 'iot-mesh';
          } else if (productId === 'consultation' || productId === 'auditing') {
            selectEl.value = 'consultation';
          }
        }
      });
    }
  };

  const closeDrawer = () => {
    productDrawer.classList.remove('open');
    document.body.style.overflow = '';
  };

  exploreTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const product = trigger.getAttribute('data-product') || 'street-lighting';
      openDrawer(product);
    });
  });

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  productDrawer.addEventListener('click', (e) => {
    if (e.target === productDrawer) closeDrawer();
  });

  /* ----------------------------------------------------
     INTERACTIVE ROI SAVINGS CALCULATOR
     ---------------------------------------------------- */
  const polesSlider = document.getElementById('roi-poles-slider');
  const polesDisplay = document.getElementById('poles-display');
  const lightSelect = document.getElementById('roi-current-light');
  const hoursSlider = document.getElementById('roi-hours-slider');
  const hoursDisplay = document.getElementById('hours-display');
  const energyCostInput = document.getElementById('roi-energy-cost');

  const valCostSavings = document.getElementById('val-cost-savings');
  const valEnergySavings = document.getElementById('val-energy-savings');
  const valCo2Savings = document.getElementById('val-co2-savings');
  const valPayback = document.getElementById('val-payback');

  if (polesSlider && lightSelect && hoursSlider && energyCostInput) {
    const calculateROI = () => {
      const poles = parseInt(polesSlider.value, 10);
      const lightType = lightSelect.value;
      const hours = parseInt(hoursSlider.value, 10);
      const energyCost = parseFloat(energyCostInput.value) || 8.5;

      // Update displays
      polesDisplay.textContent = poles.toLocaleString();
      hoursDisplay.textContent = `${hours} hours`;

      // Base loads (Watts)
      let currentWattage = 250;
      if (lightType === 'hps-250') {
        currentWattage = 285;
      } else if (lightType === 'halogen-400') {
        currentWattage = 400;
      } else if (lightType === 'mv-125') {
        currentWattage = 140;
      }

      // Smart LED wattage + photocell dimming profiles
      const ledWattage = 80;
      const dimmingFactor = 0.6; // 40% smart dimming savings

      const currentDailyKWh = (poles * currentWattage * hours) / 1000;
      const ledDailyKWh = (poles * ledWattage * hours * dimmingFactor) / 1000;
      const dailySavedKWh = currentDailyKWh - ledDailyKWh;

      const annualSavedKWh = dailySavedKWh * 365;
      const annualSavedCost = annualSavedKWh * energyCost;
      const annualSavedCo2 = annualSavedKWh * 0.0008; // Tons (0.8 kg per kWh)

      // Total upgrade capital: ₹9,500 per pole
      const totalUpgradeCost = poles * 9500;
      const paybackPeriod = annualSavedCost > 0 ? (totalUpgradeCost / annualSavedCost) : 0;

      // Update text values
      valCostSavings.textContent = `₹ ${Math.round(annualSavedCost).toLocaleString('en-IN')}`;
      valEnergySavings.textContent = `${Math.round(annualSavedKWh).toLocaleString()} kWh`;
      valCo2Savings.textContent = `${Math.round(annualSavedCo2).toLocaleString()} Tons`;
      valPayback.textContent = `${paybackPeriod.toFixed(1)} Years`;
    };

    polesSlider.addEventListener('input', calculateROI);
    lightSelect.addEventListener('change', calculateROI);
    hoursSlider.addEventListener('input', calculateROI);
    energyCostInput.addEventListener('input', calculateROI);

    calculateROI();
  }

  /* ----------------------------------------------------
     FAQ ACCORDION TOGGLES
     ---------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    
    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all active items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-panel').style.maxHeight = null;
      });
      
      if (!isActive) {
        item.classList.add('active');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
});
