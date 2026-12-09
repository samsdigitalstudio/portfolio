const contactPanel = document.querySelector('.contact-panel');

if (contactPanel) {
  contactPanel.innerHTML = `
    <div class="contact-layout">
      <div class="contact-main">
        <p class="eyebrow">05 — KONTAKT</p>
        <h2>Máte nápad?<br><span class="muted">Pojďme ho dostat na web.</span></h2>
        <p class="contact-intro">Rádi se dozvíme více o vašem nápadu. Napište nám e-mail a společně probereme, jaký web se hodí právě pro vaše podnikání.</p>

        <p class="contact-preferred">E-mail je náš preferovaný způsob kontaktu</p>
        <p class="contact-preferred-copy">E-mail nám umožní v klidu si projít vaše požadavky a připravit vhodný další postup. Nemusíte mít vše dopředu přesně vymyšlené — ozveme se a vše společně doladíme.</p>

        <div class="contact-details">
          <span class="contact-label">E-MAIL · PREFEROVANÝ KONTAKT</span>
          <a class="contact-email" href="mailto:samsdigital.studio@seznam.cz">samsdigital.studio@seznam.cz</a>
          <span class="contact-label">TELEFON</span>
          <a class="contact-value" href="tel:+420723173493">+420 723 173 493 <span>↗</span></a>
          <a class="button button-primary contact-button" id="send-inquiry-email" href="mailto:samsdigital.studio@seznam.cz?subject=Popt%C3%A1vka%20tvorby%20webov%C3%BDch%20str%C3%A1nek">Napsat e-mail <span>↗</span></a>
        </div>
      </div>

      <div class="contact-content">
        <section class="contact-guide" aria-labelledby="contact-guide-title">
          <label id="contact-guide-title" for="inquiry-details">Co napsat do e-mailu</label>
          <p class="contact-note">Napište nám prosím:</p>
          <ul class="contact-note-list">
            <li>název firmy nebo projektu,</li>
            <li>jaký typ webu chcete,</li>
            <li>co by měl web obsahovat,</li>
            <li>další požadavky a přibližný rozpočet.</li>
            <li>Napište nám, jak chcete vyřešit doménu:
              <ul>
                <li>Chci bezplatnou variantu domény.</li>
                <li>Už mám vlastní doménu (napište jakou).</li>
                <li>Chci, abyste mi doménu zajistili.</li>
              </ul>
            </li>
          </ul>
          <textarea id="inquiry-details" class="domain-details" rows="10" placeholder="Napište nám prosím uvedené informace a svou představu o webu..."></textarea>
        </section>

        <section class="contact-template" aria-labelledby="contact-template-title">
          <span class="contact-template-label">Volitelná inspirace</span>
          <h3 id="contact-template-title">Vzorový e-mail</h3>
          <pre id="inquiry-template">Subject: Poptávka tvorby webových stránek

Dobrý den,

měl/a bych zájem o vytvoření webových stránek.

Název firmy nebo projektu:
Typ webu:
Co by měl web obsahovat:
Další požadavky:
Přibližný rozpočet:
Doména:

Děkuji a budu se těšit na odpověď.</pre>
        </section>
      </div>
    </div>
  `;

  const emailLink = contactPanel.querySelector('#send-inquiry-email');
  const template = contactPanel.querySelector('#inquiry-template');
  const inquiryDetails = contactPanel.querySelector('#inquiry-details');

  const updateInquiry = () => {
    const answer = inquiryDetails.value.trim();

    template.textContent = `Subject: Poptávka tvorby webových stránek

Dobrý den,

měl/a bych zájem o vytvoření webových stránek.

Zpráva zákazníka:
${answer || ''}

Děkuji a budu se těšit na odpověď.`;

    const subject = 'Poptávka tvorby webových stránek';
    const body = template.textContent;
    emailLink.href = `mailto:samsdigital.studio@seznam.cz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  inquiryDetails.addEventListener('input', updateInquiry);
  updateInquiry();
}
