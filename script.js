const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Zavřít navigaci' : 'Otevřít navigaci');
    menuButton.textContent = isOpen ? '×' : '☰';
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Otevřít navigaci');
      menuButton.textContent = '☰';
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Normalize the service markup before observers or enhancements use it. If an
// unclosed article nests later cards, moving each article into the grid makes
// every service a separate sibling while retaining its existing content.
const serviceGrid = document.querySelector('.service-grid');
if (serviceGrid) {
  [...serviceGrid.querySelectorAll('.service-card')].forEach((card) => {
    serviceGrid.append(card);
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// Layer the refinements onto the existing site without replacing its branding or content.
[
  'enhancements.css',
  'contact-enhancements.css',
  'professional.css',
  'service-layout.css'
].forEach((href) => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.append(link);
});

const enhancementScript = document.createElement('script');
enhancementScript.src = 'enhancements.js';
enhancementScript.defer = true;
document.head.append(enhancementScript);

const contactScript = document.createElement('script');
contactScript.src = 'contact-enhancements.js';
contactScript.defer = true;
document.head.append(contactScript);
