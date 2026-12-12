(() => {
  const serviceGrid = document.querySelector('.service-grid');
  const projectCards = [...document.querySelectorAll('.project-card')];
  if (!serviceGrid || !projectCards.length) return;

  const additionalServices = [
    {
      icon: '↻',
      title: 'Redesign webu',
      description: 'Nový, přehlednější vzhled stávajícího webu, který lépe odpovídá vašemu podnikání a potřebám zákazníků.'
    },
    {
      icon: '✎',
      title: 'Úpravy stávajících webů',
      description: 'Úpravy textů, informací i jednotlivých částí webu. Pomůžeme vám udržet obsah aktuální.'
    },
    {
      icon: '⌕',
      title: 'Základní SEO',
      description: 'Základní úpravy obsahu a struktury stránek pro lepší srozumitelnost webu i jeho obsahu pro vyhledávače.'
    },
    {
      icon: '◷',
      title: 'Údržba webu',
      description: 'Pravidelná péče, drobné úpravy a aktualizace podle domluvených potřeb vašeho webu.'
    }
  ];

  const existingServiceNumbers = [...serviceGrid.querySelectorAll('.service-number')]
    .map((number) => Number.parseInt(number.textContent, 10))
    .filter(Number.isFinite);
  let nextServiceNumber = Math.max(0, ...existingServiceNumbers) + 1;

  additionalServices.forEach((service) => {
    const card = document.createElement('article');
    card.className = 'service-card enhancement-card';
    card.innerHTML = `<span class="service-number">${String(nextServiceNumber).padStart(2, '0')}</span><div class="service-icon" aria-hidden="true">${service.icon}</div><h3></h3><p></p>`;
    nextServiceNumber += 1;
    card.querySelector('h3').textContent = service.title;
    card.querySelector('p').textContent = service.description;
    serviceGrid.append(card);
  });

  const projectDetails = [
    {
      description: 'Sam’s Arcade Hub je vlastní herní webový projekt s arkádovým rozcestníkem a samostatnými hrami. Ukazuje práci s výrazným vizuálním stylem, herním rozhraním a interaktivními prvky.',
      features: [
        'Rozcestník s hrami Pong, Snake, šachy a simulací vypnutí.',
        'Interaktivní herní rozhraní a ovládání přizpůsobené také dotykovým obrazovkám.',
        'Nastavení zvuku, vizuálních efektů a animací.'
      ],
      technologies: ['HTML', 'CSS', 'JavaScript']
    },
    {
      description: 'Ukázková prezentace restaurace U Starého Mlýna. Web představuje podnik, jeho kuchyni a výběr jídel v tradičně laděném vizuálním stylu. Jde o fiktivní projekt vytvořený pro prezentaci.',
      features: [
        'Úvodní prezentace restaurace s výzvou k prohlédnutí menu.',
        'Sekce s příběhem podniku a nabídkou jídel včetně cen.',
        'Kontaktní informace a navigace mezi částmi stránky.'
      ],
      technologies: ['HTML', 'CSS', 'JavaScript']
    }
  ];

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
          <h3 id="dialog-features-heading">Hlavní prvky projektu</h3>
          <ul class="dialog-feature-list"></ul>
        </section>
        <section class="dialog-technologies" aria-labelledby="dialog-technologies-heading">
          <h3 id="dialog-technologies-heading">Použité technologie</h3>
          <ul class="dialog-technology-list"></ul>
        </section>
        <a class="button button-primary dialog-live-link" target="_blank" rel="noopener">Navštívit živý projekt <span>↗</span></a>
      </div>
    </div>`;
  document.body.append(detailDialog);

  detailDialog.querySelector('.dialog-close').addEventListener('click', () => detailDialog.close());
  detailDialog.addEventListener('click', (event) => {
    if (event.target === detailDialog) detailDialog.close();
  });

  projectCards.forEach((card, index) => {
    const info = card.querySelector('.project-info');
    const liveLink = info?.querySelector('a[href]');
    if (!info || !liveLink) return;

    const title = info.querySelector('h3')?.textContent.trim() || `Projekt ${index + 1}`;
    const category = info.querySelector('.eyebrow')?.textContent.trim() || 'Projekt';
    const preview = card.querySelector('.project-visual');
    const button = document.createElement('button');
    button.className = 'text-link project-details-button';
    button.type = 'button';
    button.textContent = 'Zobrazit detail projektu';
    button.setAttribute('aria-haspopup', 'dialog');
    liveLink.insertAdjacentElement('afterend', button);

    button.addEventListener('click', () => {
      const details = projectDetails[index];
      detailDialog.querySelector('.dialog-category').textContent = category;
      detailDialog.querySelector('#project-dialog-title').textContent = title;
      detailDialog.querySelector('.dialog-description').textContent = details?.description || '';
      const dialogLink = detailDialog.querySelector('.dialog-live-link');
      dialogLink.href = liveLink.href;
      dialogLink.setAttribute('aria-label', `Otevřít živý projekt: ${title}`);

      const previewSlot = detailDialog.querySelector('.dialog-preview');
      previewSlot.replaceChildren();
      if (preview) {
        const previewCopy = preview.cloneNode(true);
        previewCopy.setAttribute('aria-hidden', 'true');
        previewSlot.append(previewCopy);
      }

      const featureList = detailDialog.querySelector('.dialog-feature-list');
      featureList.replaceChildren();
      (details?.features || []).forEach((feature) => {
        const item = document.createElement('li');
        item.textContent = feature;
        featureList.append(item);
      });

      const technologyList = detailDialog.querySelector('.dialog-technology-list');
      technologyList.replaceChildren();
      (details?.technologies || []).forEach((technology) => {
        const item = document.createElement('li');
        item.textContent = technology;
        technologyList.append(item);
      });
      detailDialog.showModal();
    });
  });
})();
