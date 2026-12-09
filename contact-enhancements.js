const contactPanel = document.querySelector('.contact-panel');

if (contactPanel) {
  contactPanel.innerHTML = `
    <div class="contact-layout">
      <div class="contact-main">
        <p class="eyebrow">05 — KONTAKT</p>
        <h2>Máte nápad?<br><span class="muted">Pojďme ho dostat na web.</span></h2>
        <p class="contact-intro">Rádi se dozvíme více o vašem nápadu. Napište nám e-mail a společně probereme, jaký web se hodí právě pro vaše podnikání.</p>

        <p class="contact-preferred">E-mail je náš preferovaný způsob kontaktu</p>
        <p class="contact-preferred-copy">E-mail nám umožní v klidu si projít vaše požadavky a připravit vhodný další postup. Nemusíte mít vše dopředu přesně vymyšlené — ozvěte se i s prvním nápadem.</p>

        <div class="contact-details">
          <span class="contact-label">E-MAIL · PREFEROVANÝ KONTAKT</span>
          <a class="contact-email" href="mailto:samsdigital.studio@seznam.cz">samsdigital.studio@seznam.cz</a>
          <span class="contact-label">TELEFON</span>
          <a class="contact-value" href="tel:+420723173493">+420 723 173 493 <span>↗</span></a>
          <a class="button button-primary contact-button" href="mailto:samsdigital.studio@seznam.cz?subject=Popt%C3%A1vka%20tvorby%20webov%C3%BDch%20str%C3%A1nek">Napsat e-mail <span>↗</span></a>
        </div>
      </div>

      <div class="contact-content">
        <section class="contact-guide" aria-labelledby="contact-guide-title">
          <h3 id="contact-guide-title">Co nám napsat do e-mailu?</h3>
          <p>Pro lepší představu nám můžete napsat například:</p>
          <ul class="contact-list">
            <li>Vaše jméno nebo název firmy.</li>
            <li>Jaký typ webových stránek potřebujete.</li>
            <li>Krátké představení vašeho podnikání.</li>
            <li>Jaké funkce nebo prvky by měl web obsahovat.</li>
            <li>Zda už máte doménu a hosting.</li>
            <li>Přibližný rozpočet (nepovinné).</li>
            <li>Příklady nebo odkazy na weby, které se vám líbí.</li>
          </ul>
          <p class="contact-note">Nemusíte mít připravené všechny informace. Napište nám to, co už víte — zbytek můžeme společně doladit.</p>
        </section>

        <section class="contact-template" aria-labelledby="contact-template-title">
          <span class="contact-template-label">Volitelná inspirace</span>
          <h3 id="contact-template-title">Vzorový e-mail</h3>
          <pre>Subject: Poptávka tvorby webových stránek

Dobrý den,

měl/a bych zájem o vytvoření webových stránek.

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
