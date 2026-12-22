function readCustomerData(key, fallback) {
  try { return JSON.parse(localStorage.getItem('madshop-' + key)) ?? fallback; }
  catch { return fallback; }
}

function saveCustomerData(key, value) {
  try { localStorage.setItem('madshop-' + key, JSON.stringify(value)); }
  catch { return false; }
  return true;
}

const favoriteIds = new Set(readCustomerData('favorites', []));
const comparedIds = new Set(readCustomerData('compare', []));
const customerOrders = readCustomerData('orders', []);
const customerProfile = readCustomerData('profile', {});

function addProductActions(container, product) {
  const actions = document.createElement('div');
  actions.className = 'catalog-controls product-actions';
  for (const [label, selected, key] of [
    ['Избранное', favoriteIds, 'favorites'],
    ['Сравнить', comparedIds, 'compare'],
  ]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button--secondary';
    button.textContent = label;
    button.setAttribute('aria-label', label + ' — ' + product.name);
    button.setAttribute('aria-pressed', selected.has(product.id));
    button.onclick = () => {
      if (selected.has(product.id)) selected.delete(product.id);
      else selected.add(product.id);
      saveCustomerData(key, [...selected]);
      button.setAttribute('aria-pressed', selected.has(product.id));
      document.dispatchEvent(new Event('madshop-' + key));
    };
    actions.append(button);
  }
  container.append(actions);
}

const compareDialog = document.createElement('dialog');
compareDialog.className = 'order-dialog compare-dialog';
compareDialog.setAttribute('aria-labelledby', 'compare-title');
compareDialog.innerHTML = '<form method="dialog"><button class="button button--secondary" type="submit">Закрыть</button></form><h2 id="compare-title">Сравнение товаров</h2><div class="table-wrapper" role="region" aria-label="Таблица сравнения" tabindex="0"></div>';
document.body.append(compareDialog);
document.getElementById('compare-open').onclick = () => {
  const box = compareDialog.querySelector('.table-wrapper');
  const models = shopProducts.filter(product => comparedIds.has(product.id));
  if (!models.length) {
    box.textContent = 'Нажмите «Сравнить» на карточках товаров.';
  } else {
    const features = new Set(models.flatMap(product => Object.keys(product.specs)));
    const table = document.createElement('table');
    table.className = 'product-table';
    const headings = table.createTHead().insertRow();
    const rows = [
      ['Модель', product => product.name],
      ['Цена', product => shopCart.money(product.price)],
      ['Тип', product => product.kind],
      ...[...features].map(feature => [feature, product => product.specs[feature] || '—']),
    ];
    rows.forEach(([label, value], index) => {
      const row = index === 0 ? headings : table.insertRow();
      const heading = document.createElement('th');
      heading.scope = index === 0 ? 'col' : 'row';
      heading.textContent = label;
      row.append(heading);
      for (const product of models) {
        const cell = document.createElement(index === 0 ? 'th' : 'td');
        if (index === 0) cell.scope = 'col';
        cell.textContent = value(product);
        row.append(cell);
      }
    });
    box.replaceChildren(table);
  }
  compareDialog.showModal();
};

const profileForm = document.getElementById('profile-form');
const contactFields = ['name', 'phone', 'email'];
const savedFieldsForm = profileForm || document.getElementById('checkout-form');
if (savedFieldsForm) {
  for (const field of contactFields) savedFieldsForm.elements[field].value = customerProfile[field] || '';
}
if (profileForm) {
  const status = document.getElementById('profile-status');
  profileForm.onsubmit = event => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(profileForm));
    status.textContent = saveCustomerData('profile', fields) ? 'Профиль сохранён.' : 'Браузер запретил сохранение.';
  };
  document.getElementById('profile-clear').onclick = () => {
    if (saveCustomerData('profile', {})) {
      profileForm.reset();
      status.textContent = 'Профиль очищен.';
    } else status.textContent = 'Браузер запретил изменение профиля.';
  };
  function renderList(id, entries, empty) {
    const list = document.getElementById(id);
    for (const entry of entries.length ? entries : [empty]) {
      const item = document.createElement('li');
      item.append(entry);
      list.append(item);
    }
  }
  const favoriteLinks = shopProducts.filter(product => favoriteIds.has(product.id)).map(product => {
    const link = document.createElement('a');
    link.href = 'product.html?id=' + encodeURIComponent(product.id);
    link.textContent = product.name;
    return link;
  });
  renderList('account-favorites', favoriteLinks, 'Список пока пуст.');
  renderList('account-orders', customerOrders, 'Учебных заказов пока нет.');
}
