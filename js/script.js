/* ==========================================================================
   DEVELOPER: Venkata Manikanta Portfolio Logic
   ENGINE: Unified Client-Side Multi-Language (i18n) & UI Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- STATE VARIABLES ---
  let currentLanguage = localStorage.getItem('portfolio-lang') || 'en';
  let currentTheme = localStorage.getItem('portfolio-theme') || 'dark';

  // --- ELEMENT SELECTORS ---
  const loader = document.getElementById('loader');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const menuToggleBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const langEnBtn = document.getElementById('lang-en');
  const langJaBtn = document.getElementById('lang-ja');
  const langHintBanner = document.getElementById('lang-hint');
  const btnSwitchJa = document.getElementById('btn-switch-ja');
  const btnCloseHint = document.getElementById('btn-close-hint');
  const contactForm = document.getElementById('portfolio-contact-form');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');

  // ==========================================================================
  // 1. PAGE LOADER INITIALIZATION
  // ==========================================================================
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }, 400); // Elegant micro-delay
  });

  // Fallback for loader if load event fires slowly
  setTimeout(() => {
    if (loader.style.visibility !== 'hidden') {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }
  }, 1500);

  // ==========================================================================
  // 2. THEME CONTROLLER (DARK / LIGHT MODE)
  // ==========================================================================
  const applyTheme = (theme) => {
    if (theme === 'light') {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
    }
    localStorage.setItem('portfolio-theme', theme);
  };

  // Detect System Preference if no localStorage set
  if (!localStorage.getItem('portfolio-theme')) {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    currentTheme = prefersLight ? 'light' : 'dark';
  }
  applyTheme(currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
  });

  // ==========================================================================
  // 3. INTERNATIONALIZATION (i18n) TRANSLATION ENGINE
  // ==========================================================================
  
  // Safe deep object resolver: e.g. "hero.headline" -> portfolioLocales['en']['hero']['headline']
  const resolveTranslation = (lang, path) => {
    try {
      const keys = path.split('.');
      let result = portfolioLocales[lang];
      for (const key of keys) {
        result = result[key];
      }
      return result !== undefined ? result : null;
    } catch (e) {
      return null;
    }
  };

  const applyTranslations = (lang) => {
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    
    elementsToTranslate.forEach(elem => {
      const key = elem.getAttribute('data-i18n');
      const translatedText = resolveTranslation(lang, key);
      
      if (translatedText !== null) {
        // Handle input and textarea placeholders specifically
        if (elem.tagName === 'INPUT' || elem.tagName === 'TEXTAREA') {
          elem.placeholder = translatedText;
        } else if (elem.tagName === 'TITLE') {
          document.title = translatedText;
        } else {
          // Standard text elements
          elem.innerHTML = translatedText;
        }
      }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update active button classes in navbar
    if (lang === 'en') {
      langEnBtn.classList.add('active');
      langJaBtn.classList.remove('active');
    } else {
      langJaBtn.classList.add('active');
      langEnBtn.classList.remove('active');
    }

    // Set custom font class on body for Japanese Noto Sans font optimization
    if (lang === 'ja') {
      document.body.style.fontFamily = 'var(--font-jp)';
    } else {
      document.body.style.fontFamily = 'var(--font-body)';
    }
  };

  // Main switch logic
  const setLanguage = (lang) => {
    currentLanguage = lang;
    localStorage.setItem('portfolio-lang', lang);
    applyTranslations(lang);
  };

  // Bind Buttons
  langEnBtn.addEventListener('click', () => setLanguage('en'));
  langJaBtn.addEventListener('click', () => setLanguage('ja'));

  // Initialize Language
  applyTranslations(currentLanguage);

  // ==========================================================================
  // 4. BROWSER LANGUAGE DETECTION & BANNER HINT
  // ==========================================================================
  const detectAndSuggestJapanese = () => {
    const userPreference = localStorage.getItem('portfolio-lang');
    const dismissedHint = localStorage.getItem('portfolio-lang-hint-dismissed');

    // Only suggest if they haven't explicitly set a language preference AND haven't dismissed the hint
    if (!userPreference && !dismissedHint) {
      // Check browser languages
      const languages = navigator.languages || [navigator.language || navigator.userLanguage];
      const isJapaneseUser = languages.some(l => l.toLowerCase().startsWith('ja'));

      if (isJapaneseUser) {
        // Display polite suggestion banner after a short delay
        setTimeout(() => {
          langHintBanner.style.display = 'flex';
        }, 1800);
      }
    }
  };

  btnSwitchJa.addEventListener('click', () => {
    setLanguage('ja');
    langHintBanner.style.opacity = '0';
    setTimeout(() => {
      langHintBanner.style.display = 'none';
    }, 400);
    localStorage.setItem('portfolio-lang-hint-dismissed', 'true');
  });

  btnCloseHint.addEventListener('click', () => {
    langHintBanner.style.opacity = '0';
    setTimeout(() => {
      langHintBanner.style.display = 'none';
    }, 400);
    localStorage.setItem('portfolio-lang-hint-dismissed', 'true');
  });

  detectAndSuggestJapanese();

  // ==========================================================================
  // 5. RESPONSIVE MOBILE NAVIGATION MENU
  // ==========================================================================
  const toggleMobileMenu = () => {
    const isExpanded = menuToggleBtn.getAttribute('aria-expanded') === 'true';
    menuToggleBtn.setAttribute('aria-expanded', !isExpanded);
    menuToggleBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    
    // Toggle visual sliding drawer
    if (mobileNav.classList.contains('active')) {
      mobileNav.style.display = 'block';
      setTimeout(() => {
        mobileNav.style.opacity = '1';
        mobileNav.style.transform = 'translateY(0)';
      }, 50);
    } else {
      mobileNav.style.opacity = '0';
      mobileNav.style.transform = 'translateY(-10px)';
      setTimeout(() => {
        mobileNav.style.display = 'none';
      }, 300);
    }
  };

  menuToggleBtn.addEventListener('click', toggleMobileMenu);

  // Close Mobile Menu on clicking any nav item
  const mobileNavLinks = mobileNav.querySelectorAll('a');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // ==========================================================================
  // 6. CLIENT-SIDE PROJECT GRID FILTER
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all filters and set on clicked
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Dynamic Fade out / Fade in animation transitions
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================================================
  // 7. ACTIVE NAVIGATION LINK HIGH-LIGHTING & SCROLL REVEAL (Intersection Observer)
  // ==========================================================================
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-menu a');

  const navObserverOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Standard recruiter reading zone focus
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute('id');
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => {
    navObserver.observe(section);
  });

  // Reveal Elements on Scroll
  const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Reveal slightly before standard viewport entry
    threshold: 0.08
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Trigger once only for premium performance
      }
    });
  }, revealObserverOptions);

  scrollRevealElements.forEach(elem => {
    revealObserver.observe(elem);
  });

  // Add initial reveal trigger for elements above fold
  setTimeout(() => {
    scrollRevealElements.forEach(elem => {
      const rect = elem.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        elem.classList.add('active');
      }
    });
  }, 600);

  // ==========================================================================
  // 8. CONTACT FORM HANDLING WITH TOAST NOTIFICATION FEEDBACK
  // ==========================================================================
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameVal = document.getElementById('contact-name').value.trim();
    const emailVal = document.getElementById('contact-email').value.trim();
    const companyVal = document.getElementById('contact-company').value.trim();
    const messageVal = document.getElementById('contact-message').value.trim();

    // Check basic inputs
    if (!nameVal || !emailVal || !messageVal) {
      formError.style.display = 'block';
      formSuccess.style.display = 'none';
      return;
    }

    // Since this is a client-only static server build, we simulate successful submit
    // In production, this binds to Formspree, EmailJS, or API Gateway.
    // We display premium corporate feedback animations.
    
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    // Simulate loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = currentLanguage === 'ja' ? '送信中... <i class="fa-solid fa-spinner fa-spin"></i>' : 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

    setTimeout(() => {
      // Success response state
      formSuccess.style.display = 'block';
      formError.style.display = 'none';
      
      // Reset form fields
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      // Hide success toast after 5s
      setTimeout(() => {
        formSuccess.style.opacity = '0';
        setTimeout(() => {
          formSuccess.style.display = 'none';
          formSuccess.style.opacity = '1';
        }, 300);
      }, 5000);
      
    }, 1200); // Professional latency simulation
  });

});
