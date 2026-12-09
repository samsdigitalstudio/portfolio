const contactPanel = document.querySelector('.contact-panel');

if (contactPanel) {
  contactPanel.innerHTML = `
    <div class="contact-layout">
      <div class="contact-main">
        <p class="eyebrow">05 — KONTAKT</p>
        <h2>Máte nápad?<br><span class="muted">Pojďme ho dostat na web.</span></h2>
        <p class="contact-intro">Napište nebo zavolejte a společně probereme, jaký web by se hodil právě pro váš podnik.</p>

        <p class="contact-preferred">Preferovaný způsob kontaktu</p>
        <p class="contact-preferred-copy">Nejlépe nás kontaktujte e-mailem. Díky tomu si můžeme v klidu projít vaše požadavky a připravit vhodný návrh projektu.</p>

        <div class="contact-details">
          <span class="contact-label">E-MAIL</span>
          <a class="contact-email" href="mailto:samsdigital.studio@seznam.cz">samsdigital.studio@seznam.cz</a>
          <span class="contact-label">TELEFON</span>
          <a class="contact-value" href="tel:+420723173493">+420 723 173 493 <span>↗</span></a>
          <a class="button button-primary contact-button" href="mailto:samsdigital.studio@seznam.cz">Napsat e-mail <span>↗</span></a>
        </div>
      </div>

      <div class="contact-content">
        <section class="contact-guide" aria-labelledby="contact-guide-title">
          <h3 id="contact-guide-title">Co nám napsat do e-mailu?</h3>
          <p>Pokud můžete, připište nám:</p>
          <ul class="contact-list">
            <li>Jméno nebo název firmy.</li>
            <li>Jaký typ webových stránek potřebujete.</li>
            <li>Stručné představení svého podnikání.</li>
            <li>Jaké funkce by měl web obsahovat.</li>
            <li>Zda už máte vlastní doménu a hosting.</li>
            <li>Přibližnou představu o rozpočtu.</li>
            <li>Případné inspirace nebo odkazy na weby, které se vám líbí.</li>
          </ul>
          <p class="contact-note">Není potřeba mít připravené všechny informace. Klidně nám jednoduše popište svůj nápad a společně vše doladíme.</p>
        </section>

        <section class="contact-template" aria-labelledby="contact-template-title">
          <span class="contact-template-label">Volitelná inspirace</span>
          <h3 id="contact-template-title">Vzorový e-mail</h3>
          <pre>Předmět: Poptávka tvorby webových stránek

Dobrý den,

rád/a bych měl/a zájem o vytvoření webových stránek.

Název firmy:
Typ webu:
Co by měl web obsahovat:
Další požadavky:
Přibližný rozpočet:

Děkuji a budu se těšit na odpověď.</pre>
        </section>
      </div>
    </div>
  `;
}
