(() => {
  const serviceGrid = document.querySelector('.service-grid');
  const projectCards = [...document.querySelectorAll('.project-card')];
  if (!serviceGrid || !projectCards.length) return;

  const additionalServices = [
    {
      icon: '↻',
      title: 'Redesign webu',
      description: 'Vylepšení vzhledu a přehlednosti stávajícího webu s ohledem na vaše současné potřeby.'
    },
    {
      icon: '✎',
      title: 'Úpravy a aktualizace webu',
      description: 'Praktické úpravy textů, informací a obsahu, aby váš web zůstal aktuální.'
    },
    {
      icon: '⌕',
      title: 'Základní SEO optimalizace',
      description: 'Základní vyladění obsahu a struktury stránek pro lepší srozumitelnost ve vyhledávání.'
    },
    {
      icon: '◷',
      title: 'Údržba webu',
      description: 'Průběžná péče a aktualizace, které pomáhají udržet web přehledný a funkční.'
    }
  ];

  additionalServices.forEach((service, index) => {
    const card = document.createElement('article');
    card.className = 'service-card enhancement-card';
    card.innerHTML = `<span class="service-number">0${index + 5}</span><div class="service-icon" aria-hidden="true">${service.icon}</div><h3></h3><p></p>`;
    card.querySelector('h3').textContent = service.title;
    card.querySelector('p').textContent = service.description;
    serviceGrid.append(card);
  });

  const detailDialog = document.createElement('dialog');
  detailDialog.className = 'project-dialog';
  detailDialog.setAttribute('aria-labelledby', 'project-dialog-title');
  detailDialog.innerHTML = `
    <div class="project-dialog-inner">
      <button class="dialog-close" type="button" aria-label="Zavřít detail projektu">×</button>
      <div class="dialog-preview"></div>
      <div class="dialog-content">
        <p class="eyebrow dialog-category"></p>
        <h2 id="project-dialog-title"></h2>
        <p class="dialog-description"></p>
        <section class="dialog-features" aria-labelledby="dialog-features-heading">
          <h3 id="dialog-features-heading">Co projekt ukazuje</h3>
          <ul></ul>
        </section>
        <a class="button button-primary dialog-live-link" target="_blank" rel="noopener">Navštívit živý projekt <span>↗</span></a>
      </div>
    </div>`;
  document.body.append(detailDialog);

  const closeButton = detailDialog.querySelector('.dialog-close');
  closeButton.addEventListener('click', () => detailDialog.close());
  detailDialog.addEventListener('click', (event) => {
    if (event.target === detailDialog) detailDialog.close();
  });

  projectCards.forEach((card, index) => {
    const info = card.querySelector('.project-info');
    const liveLink = info?.querySelector('a[href]');
    if (!info || !liveLink) return;

    const title = info.querySelector('h3')?.textContent.trim() || `Projekt ${index + 1}`;
    const description = info.querySelector('p:not(.eyebrow)')?.textContent.trim() || '';
    const category = info.querySelector('.eyebrow')?.textContent.trim() || 'Projekt';
    const preview = card.querySelector('.project-visual');
    const button = document.createElement('button');
    button.className = 'text-link project-details-button';
    button.type = 'button';
    button.textContent = 'Zobrazit detail projektu';
    button.setAttribute('aria-haspopup', 'dialog');
    liveLink.insertAdjacentElement('afterend', button);

    button.addEventListener('click', () => {
      detailDialog.querySelector('.dialog-category').textContent = category;
      detailDialog.querySelector('#project-dialog-title').textContent = title;
      detailDialog.querySelector('.dialog-description').textContent = description;
      detailDialog.querySelector('.dialog-live-link').href = liveLink.href;
      const previewSlot = detailDialog.querySelector('.dialog-preview');
      previewSlot.replaceChildren();
      if (preview) {
        const previewCopy = preview.cloneNode(true);
        previewCopy.setAttribute('aria-hidden', 'true');
        previewSlot.append(previewCopy);
      }

      const featureList = detailDialog.querySelector('.dialog-features ul');
      featureList.replaceChildren();
      const features = index === 0
        ? ['Vlastní herní webový projekt.', 'Ukázka webového designu a interaktivních prvků.']
        : ['Ukázková prezentace restaurace.', 'Nabídka jídel a informace o podniku.', 'Fiktivní projekt vytvořený pro prezentaci.'];
      features.forEach((feature) => {
        const item = document.createElement('li');
        item.textContent = feature;
        featureList.append(item);
      });
      detailDialog.showModal();
    });
  });
})();
