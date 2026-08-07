'use strict';

/* ==========================================================================
   FORWOOD Multi Board – Main JavaScript
   ========================================================================== */

// --- i18n Translations ---
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.about': 'About',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'features.heading': 'Why Choose FORWOOD Multi Board?',
    'features.screw': 'High Screw Holding',
    'features.leadfree': 'Lead Free',
    'features.termite': '100% Termite Proof',
    'features.noshrink': 'No Shrinking or Swelling',
    'features.recycle': '100% Recyclable',
    'features.waterproof': '100% Waterproof',
    'features.fire': 'Fire Retardant',
    'about.heading': 'About FORWOOD Multi Board',
    'about.p1': '<strong>FORWOOD Multi Board</strong> is your next-generation solution for all your construction and furniture requirements. Our Premium PVC & WPC boards aren\'t just substitutes for wood — they\'re an upgrade: combining ultimate durability, excellent workability, and a commitment to environmental sustainability.',
    'about.li1': '● Superior strength & longevity',
    'about.li2': '● Environmentally friendly and fully recyclable',
    'about.li3': '● Resistant to water, termites, and fire',
    'about.li4': '● No shrinkage, swelling, or powdering',
    'about.li5': '● Perfect for interiors, exteriors, and custom applications',
    'gallery.heading': 'Our Boards in Action',
    'contact.heading': 'Contact Us',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'form.name': 'Your Name',
    'form.email': 'Your Email',
    'form.message': 'Your Message',
    'form.submit': 'Send Inquiry',
    'footer.copy': '© 2025 FORWOOD MULTI BOARD. All rights reserved.',
    'whatsapp.tooltip': 'Chat with us',
    'form.success': "Thank you for your inquiry! We'll get back to you soon."
  },
  ml: {
    'nav.home': 'ഹോം',
    'nav.features': 'സവിശേഷതകൾ',
    'nav.about': 'ഞങ്ങളെക്കുറിച്ച്',
    'nav.gallery': 'ഗാലറി',
    'nav.contact': 'ബന്ധപ്പെടുക',
    'features.heading': 'എന്തുകൊണ്ട് FORWOOD മൾട്ടി ബോർഡ്?',
    'features.screw': 'ഉയർന്ന സ്ക്രൂ ഹോൾഡിംഗ്',
    'features.leadfree': 'ലീഡ് ഫ്രീ',
    'features.termite': '100% കരിയൻ തടയൽ',
    'features.noshrink': 'ചുരുക്കമോ വീർപ്പമോ ഇല്ല',
    'features.recycle': '100% റീസൈക്കിൾ ചെയ്യാവുന്നത്',
    'features.waterproof': '100% വാട്ടർപ്രൂഫ്',
    'features.fire': 'തീ പ്രതിരോധം',
    'about.heading': 'FORWOOD മൾട്ടി ബോർഡിനെക്കുറിച്ച്',
    'about.p1': '<strong>FORWOOD Multi Board</strong> നിങ്ങളുടെ എല്ലാ നിർമ്മാണ, ഫർണിച്ചർ ആവശ്യങ്ങൾക്കുമുള്ള അടുത്ത തലമുറ പരിഹാരമാണ്. ഞങ്ങളുടെ പ്രീമിയം PVC & WPC ബോർഡുകൾ വെറും മരത്തിന് പകരമല്ല — അത് ഒരു അപ്‌ഗ്രേഡാണ്: അത്യുത്തമ durability, മികച്ച workability, പരിസ്ഥിതി sustainability എന്നിവയുടെ സമ്മിശ്രണം.',
    'about.li1': '● മികച്ച strength & longevity',
    'about.li2': '● പരിസ്ഥിതി സൗഹൃദവും പൂർണ്ണമായും റീസൈക്കിൾ ചെയ്യാവുന്നതും',
    'about.li3': '● വെള്ളം, കരിയൻ, തീ എന്നിവയോട് പ്രതിരോധം',
    'about.li4': '● ചുരുക്കം, വീർപ്പ്, പൊടി മാറ്റം ഇല്ല',
    'about.li5': '● ഇന്റീരിയർ, എക്സ്റ്റീരിയർ, custom applications എന്നിവയ്ക്ക് അനുയോജ്യം',
    'gallery.heading': 'ഞങ്ങളുടെ ബോർഡുകൾ പ്രവർത്തനത്തിൽ',
    'contact.heading': 'ഞങ്ങളെ ബന്ധപ്പെടുക',
    'contact.phone': 'ഫോൺ',
    'contact.email': 'ഇമെയിൽ',
    'form.name': 'നിങ്ങളുടെ പേര്',
    'form.email': 'നിങ്ങളുടെ ഇമെയിൽ',
    'form.message': 'നിങ്ങളുടെ സന്ദേശം',
    'form.submit': 'അന്വേഷണം അയയ്ക്കുക',
    'footer.copy': '© 2025 FORWOOD MULTI BOARD. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
    'whatsapp.tooltip': 'ഞങ്ങളുമായി ചാറ്റ് ചെയ്യുക',
    'form.success': 'നിങ്ങളുടെ അന്വേഷണത്തിന് നന്ദി! ഞങ്ങൾ ഉടൻ ബന്ധപ്പെടും.'
  }
};

let currentLang = localStorage.getItem('forwood-lang') || 'en';

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('forwood-lang', lang);
  document.documentElement.lang = lang === 'ml' ? 'ml' : 'en';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = translations[lang][key];
    if (text !== undefined) {
      el.innerHTML = text;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const text = translations[lang][key];
    if (text !== undefined) {
      el.placeholder = text;
    }
  });

  const langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.dataset.lang = lang;
    langToggle.querySelector('.lang-en').classList.toggle('active', lang === 'en');
    langToggle.querySelector('.lang-ml').classList.toggle('active', lang === 'ml');
    langToggle.setAttribute('aria-label', lang === 'en' ? 'Switch to Malayalam' : 'Switch to English');
  }
}

// --- Language Toggle ---
const langToggle = document.querySelector('.lang-toggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'ml' : 'en');
  });
  setLanguage(currentLang);
}

// --- Mobile Navigation ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navOverlay = document.querySelector('.nav-overlay');
const body = document.body;

function openMenu() {
  hamburger.setAttribute('aria-expanded', 'true');
  navLinks.classList.add('show');
  navOverlay.classList.add('active');
  navOverlay.setAttribute('aria-hidden', 'false');
  body.classList.add('menu-open');
}

function closeMenu() {
  hamburger.setAttribute('aria-expanded', 'false');
  navLinks.classList.remove('show');
  navOverlay.classList.remove('active');
  navOverlay.setAttribute('aria-hidden', 'true');
  body.classList.remove('menu-open');
}

function toggleMenu() {
  const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
  isOpen ? closeMenu() : openMenu();
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', toggleMenu);

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMenu);
  }

  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.getAttribute('href');
      closeMenu();
      const target = document.querySelector(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      hamburger.focus();
    }
  });
}

// --- Contact Form ---
const inquiryForm = document.querySelector('.inquiry-form');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert(translations[currentLang]['form.success']);
    inquiryForm.reset();
  });
}

// --- Hero Slider ---
const slides = document.querySelectorAll('.hero-slider .slide');
const prevBtn = document.querySelector('.hero-slider .prev');
const nextBtn = document.querySelector('.hero-slider .next');
const dots = document.querySelectorAll('.slider-dots button');
let current = 0;
let autoSlide;

function showSlide(idx) {
  slides.forEach((img, i) => img.classList.toggle('active', i === idx));
  dots.forEach((dot, i) => dot.setAttribute('aria-selected', i === idx ? 'true' : 'false'));
  current = idx;
}

function nextSlide() {
  showSlide((current + 1) % slides.length);
}

function prevSlideFn() {
  showSlide((current - 1 + slides.length) % slides.length);
}

function startSlider() {
  autoSlide = setInterval(nextSlide, 4000);
}

function restartSlider() {
  clearInterval(autoSlide);
  startSlider();
}

if (slides.length && prevBtn && nextBtn) {
  nextBtn.addEventListener('click', () => { nextSlide(); restartSlider(); });
  prevBtn.addEventListener('click', () => { prevSlideFn(); restartSlider(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      showSlide(parseInt(dot.dataset.slide, 10));
      restartSlider();
    });
  });

  showSlide(0);
  startSlider();

  const heroSlider = document.querySelector('.hero-slider');
  if (heroSlider) {
    heroSlider.addEventListener('mouseenter', () => clearInterval(autoSlide));
    heroSlider.addEventListener('mouseleave', startSlider);
  }
}

// --- Header shadow on scroll ---
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}
