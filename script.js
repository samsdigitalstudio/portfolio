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
  'professional.css'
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

// Keep all prices in the main pricing cards in the same Czech display format.
document.querySelectorAll('.pricing .price-grid > .price-card .price strong').forEach((amount) => {
  const value = amount.textContent.trim();
  if (!value.startsWith('od ')) amount.textContent = `od ${value}`;
});
