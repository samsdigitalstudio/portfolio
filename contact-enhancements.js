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
          <span class="contact-label">E-MAIL · PREFEROVANý KONTAKT</span>
          <a class="contact-email" href="mailto:samsdigital.studio@seznam.cz">samsdigital.studio@seznam.cz</a>
          <span class="contact-label">TELEFON</span>
          <a class="contact-value" href="tel:+420723173493">+420 723 173 493 <span>↗</span></a>
          <a class="button button-primary contact-button" id="send-inquiry-email" href="mailto:samsdigital.studio@seznam.cz?subject=Popt%C3%A1vka%20tvorby%20webov%C3%BDch%20str%C3%A1nek">Napsat e-mail <span>↗</span></a>
        </div>
      </div>

      <div class="contact-content">
        <section class="contact-guide" aria-labelledby="contact-guide-title">
          <label id="contact-guide-title" for="domain-details">Co nám chcete sdělit? (například požadavky na doménu)</label>
          <textarea id="domain-details" class="domain-details" rows="7" placeholder="Napište nám svou představu o webu, jakou doménu byste chtěli, jakou doménu už vlastníte, nebo zda potřebujete s výběrem a zajištěním domény poradit..."></textarea>
          <p class="contact-note">Můžete napsat požadovaný název domény, vlastní doménu, preferovanou variantu nebo jakékoli další informace. Pokud si doménou nejste jistí, poradíme vám s výběrem i zajištěním.</p>
        </section>

        <section class="contact-template" aria-labelledby="contact-template-title">
          <span class="contact-template-label">Volitelná inspirace</span>
          <h3 id="contact-template-title">Vzorový e-mail</h3>
          <pre id="inquiry-template">Subject: Poptávka tvorby webových stránek

Dobrý den,

měl/a bych zájem o vytvoření webových stránek.

Název firmy:
Typ webu:
Co by měl web obsahovat:
Doména a další informace:
Další požadavky:
Přibližný rozpočet:

Děkuji a budu se těšit na odpověď.</pre>
        </section>
      </div>
    </div>
  `;

  const emailLink = contactPanel.querySelector('#send-inquiry-email');
  const template = contactPanel.querySelector('#inquiry-template');
  const domainDetails = contactPanel.querySelector('#domain-details');

  const updateInquiry = () => {
    const answer = domainDetails.value.trim() || '';

    template.textContent = `Subject: Poptávka tvorby webových stránek

Dobrý den,

měl/a bych zájem o vytvoření webových stránek.

Název firmy:
Typ webu:
Co by měl web obsahovat:
Doména a další informace: ${answer}
Další požadavky:
Přibližný rozpočet:

Děkuji a budu se těšit na odpověď.`;

    const subject = 'Poptávka tvorby webových stránek';
    const body = template.textContent;
    emailLink.href = `mailto:samsdigital.studio@seznam.cz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  domainDetails.addEventListener('input', updateInquiry);
  updateInquiry();
}
