const contactPanel = document.querySelector('.contact-panel');

if (contactPanel) {
  contactPanel.innerHTML = `
    <div class="contact-layout">
      <div class="contact-main">
        <p class="eyebrow">05 — KONTAKT</p>
        <h2>Máte nápad?<br><span class="muted">Pojďme ho dostat na web.</span></h2>
        <p class="contact-intro">Rádi se dozvíme více o vašem nápadu. Napište nám e-mail a společně probereme, jaký web se hodí právě pro vaše podnikání.</p>

        <p class="contact-preferred">E-mail je náš preferovaný způsob kontaktu</p>
        <p class="contact-preferred-copy">E-mail nám umožní v klidu si projít vaše požadavky a připravit vhodný další postup. Nemusíte mít vše dopředu přesně vymyšlené — ozveme se vám a vše společně doladíme.</p>

        <div class="contact-details">
          <span class="contact-label">E-MAIL · PREFEROVANÝ KONTAKT</span>
          <a class="contact-email" href="mailto:samsdigital.studio@seznam.cz">samsdigital.studio@seznam.cz</a>
          <span class="contact-label">TELEFON</span>
          <a class="contact-value" href="tel:+420723173493">+420 723 173 493 <span>↗</span></a>
          <a class="button button-primary contact-button" id="send-inquiry-email" href="mailto:samsdigital.studio@seznam.cz?subject=Popt%C3%A1vka%20tvorby%20webov%C3%BDch%20str%C3%A1nek">Napsat e-mail <span>↗</span></a>
          <button class="contact-copy-email" id="copy-contact-email" type="button">Zkopírovat e-mail</button>
          <span class="contact-copy-status" id="copy-contact-email-status" aria-live="polite"></span>
        </div>
      </div>

      <div class="contact-content">
        <section class="contact-guide" aria-labelledby="contact-guide-title">
          <h3 id="contact-guide-title">Co napsat do e-mailu</h3>
          <ol class="contact-checklist">
            <li>
              <strong>O jaký web máte zájem?</strong>
              <p>Jednoduchý prezentační web, nebo web pro restauraci či jiný podnik?</p>
            </li>
            <li>
              <strong>Název firmy nebo projektu</strong>
              <p>Jak se vaše firma, podnik nebo projekt jmenuje?</p>
            </li>
            <li>
              <strong>Čím se zabýváte?</strong>
              <p>Stručně popište své služby, produkty nebo činnost.</p>
            </li>
            <li>
              <strong>Jaké informace chcete na webu zobrazit?</strong>
              <p>Například kontakty, otevírací dobu, ceník, nabídku služeb nebo jídelní lístek.</p>
            </li>
            <li>
              <strong>Máte vlastní podklady?</strong>
              <p>Fotografie, logo, texty nebo jiné materiály, které chcete na webu použít?</p>
            </li>
            <li>
              <strong>Jaký máte rozpočet? (nepovinné)</strong>
            </li>
            <li>
              <strong>Jak chcete vyřešit doménu?</strong>
              <ul>
                <li>Chci bezplatnou variantu domény.</li>
                <li>Už mám vlastní doménu (napište jakou).</li>
                <li>Chci, abyste mi doménu zajistili.</li>
              </ul>
            </li>
          </ol>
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
  const copyEmailButton = contactPanel.querySelector('#copy-contact-email');
  const copyEmailStatus = contactPanel.querySelector('#copy-contact-email-status');
  const emailAddress = 'samsdigital.studio@seznam.cz';
  const subject = 'Poptávka tvorby webových stránek';
  const body = template.textContent;
  emailLink.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  copyEmailButton.addEventListener('click', async () => {
    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(emailAddress);
        copied = true;
      } catch {
        // Use the legacy copy method when clipboard permissions are unavailable.
      }
    }

    if (!copied && document.execCommand) {
      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = emailAddress;
      temporaryInput.setAttribute('readonly', '');
      temporaryInput.style.position = 'fixed';
      temporaryInput.style.opacity = '0';
      try {
        document.body.appendChild(temporaryInput);
        temporaryInput.focus();
        temporaryInput.select();
        temporaryInput.setSelectionRange(0, emailAddress.length);
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        temporaryInput.remove();
      }
    }

    copyEmailStatus.textContent = copied
      ? 'E-mailová adresa byla zkopírována.'
      : 'E-mail se nepodařilo zkopírovat. Zkopírujte adresu výše.';
  });
}
