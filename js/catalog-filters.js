(() => {
  const form = document.getElementById('catalog-filters');
  const result = document.getElementById('catalog-result');
  const priceFrom = form.elements.namedItem('price-from');
  const priceTo = form.elements.namedItem('price-to');
  const products = Array.from(document.querySelectorAll('.product-card[data-category]'), (card) => ({
    card,
    id: card.querySelector("[data-cart-add]").dataset.cartAdd,
    name: card.querySelector('.product-card__title').textContent.trim().toLowerCase(),
    category: card.dataset.category,
    kind: card.dataset.kind,
    price: Number(card.querySelector('.product-card__price data').value),
  }));

  const kinds = document.getElementById('catalog-kinds');
  const kindGroup = document.getElementById('catalog-kind-group');
  const kindLabel = document.getElementById('catalog-kind-label');
  const allKinds = kinds.firstElementChild;
  const categoryField = form.elements.namedItem('category');
  const kindLabels = {
    all: 'Подкатегория',
    guitars: 'Тип гитары',
    gear: 'Тип оборудования',
    accessories: 'Тип аксессуара',
  };

  function updateKinds() {
    const category = categoryField.value;
    kindLabel.textContent = kindLabels[category];
    kinds.replaceChildren(allKinds);
    allKinds.querySelector('input').checked = true;
    kindGroup.hidden = category === 'all';
    if (kindGroup.hidden) return;

    const options = new Set(products.filter((product) => product.category === category)
      .map((product) => product.kind));

    for (const kind of options) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      const text = document.createElement('span');
      label.className = 'filters-form__check';
      input.type = 'radio';
      input.name = 'kind';
      input.value = kind;
      text.textContent = kind;
      label.append(input, text);
      kinds.append(label);
    }
  }

  updateKinds();

  form.addEventListener('input', (event) => {
    if (event.target.name === 'category') updateKinds();
    priceTo.setCustomValidity('');
  });

  const sort = document.getElementById('catalog-sort');
  const favorites = document.getElementById('favorites-only');
  const pages = document.getElementById('catalog-pages');
  const grid = document.querySelector('[data-product-grid]');
  const pageSize = 6;
  let page = 1;
  let filtered = products;

  function render() {
    const matches = filtered.filter(product => !favorites.checked || favoriteIds.has(product.id));
    if (sort.value) matches.sort((a, b) => sort.value === 'asc' ? a.price - b.price : b.price - a.price);
    const total = Math.ceil(matches.length / pageSize);
    page = Math.min(page, total || 1);
    const visible = matches.slice((page - 1) * pageSize, page * pageSize);
    products.forEach(({ card }) => { card.hidden = true; });
    for (const { card } of visible) {
      card.hidden = false;
      if (card !== document.activeElement?.closest('.product-card')) grid.append(card);
    }
    result.textContent = total ? `Найдено: ${matches.length} · страница ${page} из ${total}` : 'Ничего не найдено';
    pages.replaceChildren();
    for (let number = 1; total > 1 && number <= total; number++) {
      const button = document.createElement('button');
      button.className = 'button button--secondary';
      button.textContent = number;
      button.setAttribute('aria-label', 'Страница ' + number);
      if (number === page) button.setAttribute('aria-current', 'page');
      button.onclick = () => {
        page = number;
        render();
        pages.querySelector('[aria-current]').focus();
        grid.scrollIntoView();
      };
      pages.append(button);
    }
  }

  for (const control of [sort, favorites]) control.onchange = () => {
    page = 1;
    render();
  };
  document.addEventListener('madshop-favorites', () => {
    if (favorites.checked) render();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const minPrice = priceFrom.value === '' ? 0 : priceFrom.valueAsNumber;
    const maxPrice = priceTo.value === '' ? Infinity : priceTo.valueAsNumber;
    if (minPrice > maxPrice) {
      priceTo.setCustomValidity('Укажите верхнюю цену не ниже нижней.');
      priceTo.reportValidity();
      return;
    }

    const query = form.elements.namedItem('search').value.trim().toLowerCase();
    const category = form.elements.namedItem('category').value;
    const kind = form.elements.namedItem('kind').value;
    filtered = products.filter(product => product.name.includes(query)
      && (category === 'all' || product.category === category)
      && (!kind || product.kind === kind)
      && product.price >= minPrice
      && product.price <= maxPrice);
    page = 1;
    render();
  });

  render();
})();
