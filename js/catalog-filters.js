(() => {
  const form = document.getElementById('catalog-filters');
  const result = document.getElementById('catalog-result');
  const priceFrom = form.elements.namedItem('price-from');
  const priceTo = form.elements.namedItem('price-to');
  const products = Array.from(document.querySelectorAll('.product-card[data-category]'), (card) => ({
    card,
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
    let count = 0;

    for (const product of products) {
      const matches = product.name.includes(query)
        && (category === 'all' || product.category === category)
        && (!kind || product.kind === kind)
        && product.price >= minPrice
        && product.price <= maxPrice;
      product.card.hidden = !matches;
      count += Number(matches);
    }

    result.textContent = count === 0
      ? 'Ничего не найдено'
      : `Найдено: ${count} из ${products.length}`;
  });
})();
