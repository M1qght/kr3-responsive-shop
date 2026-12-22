const featuredProduct = shopProducts[0];
const productGrid = document.querySelector('[data-product-grid]');
if (productGrid) {
  const cards = productGrid.dataset.productGrid === 'featured'
    ? shopProducts.filter((product) => product.featured)
    : shopProducts;
  const template = document.getElementById('product-card-template');

  for (const product of cards) {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector('article');
    card.dataset.category = product.category;
    card.dataset.kind = product.kind;
    const link = 'product.html?id=' + encodeURIComponent(product.id);
    const image = card.querySelector('img');
    image.src = 'images/guitars/' + product.id + '.jpg';
    image.alt = product.kind + ' — ' + product.name;
    card.querySelector('.product-card__image-link').href = link;
    const title = card.querySelector('.product-card__title a');
    title.href = link;
    title.textContent = product.name;
    card.querySelector('.product-card__category').textContent = product.kind;
    card.querySelector('.product-card__description').textContent = product.description;
    const price = card.querySelector('data');
    price.value = product.price;
    price.textContent = shopCart.money(product.price);
    card.querySelector('button').dataset.cartAdd = product.id;
    card.querySelector('button').setAttribute('aria-label', 'В корзину — ' + product.name);
    addProductActions(card, product);
    productGrid.append(fragment);
  }

  const count = document.getElementById('catalog-result');
  if (count) count.textContent = 'В каталоге: ' + cards.length;
}

const detail = document.getElementById('product-detail');
if (detail) {
  const id = new URLSearchParams(location.search).get('id');
  const product = shopProducts.find((item) => item.id === id) || featuredProduct;
  document.querySelector('meta[name="description"]').content = product.name + '. ' + product.description;
  document.title = product.name + ' — MadShop';
  detail.querySelector('h1').textContent = product.name;
  detail.querySelector('.product-detail__category').textContent = product.kind;
  detail.querySelector('.product-detail__lead').textContent = product.description;
  detail.querySelector('.product-detail__price').textContent = shopCart.money(product.price);
  const image = detail.querySelector('img');
  image.src = 'images/guitars/' + product.id + '.jpg';
  image.alt = product.kind + ' — ' + product.name;
  detail.querySelector('button').dataset.cartAdd = product.id;
  detail.querySelector('button').setAttribute('aria-label', 'В корзину — ' + product.name);
  addProductActions(detail.querySelector('button').parentElement, product);
  const source = document.getElementById('product-source');
  source.href = product.source;
  document.getElementById('spec-caption').textContent = 'Характеристики ' + product.name;
  const table = document.getElementById('product-specs');
  for (const [label, value] of Object.entries(product.specs)) {
    const row = table.insertRow();
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = label;
    row.append(heading);
    row.insertCell().textContent = value;
  }
}
