const shopCart = (() => {
  const key = 'madshop-guitar-cart';
  const format = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
  let quantities = {};

  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}') || {};
    for (const product of shopProducts) {
      const count = saved[product.id];
      if (Number.isInteger(count) && count > 0 && count <= 99) quantities[product.id] = count;
    }
  } catch {
    quantities = {};
  }

  function items() {
    return shopProducts.filter((product) => quantities[product.id])
      .map((product) => ({ product, quantity: quantities[product.id] }));
  }

  function update() {
    const count = items().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach((badge) => { badge.textContent = count; });
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(quantities));
    } catch {
      // Корзина продолжает работать на текущей странице.
    }
    update();
  }

  function set(id, quantity) {
    if (quantity > 0) quantities[id] = Math.min(99, quantity);
    else delete quantities[id];
    save();
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cart-add]');
    if (!button) return;
    const product = shopProducts.find((item) => item.id === button.dataset.cartAdd);
    if (!product) return;
    const quantity = quantities[product.id] || 0;
    set(product.id, quantity + 1);
    const status = document.getElementById('cart-status');
    if (status) status.textContent = quantity === 99
      ? 'Максимум 99 единиц одного товара.'
      : `${product.name} добавлен в корзину. Количество: ${quantity + 1}.`;
  });

  update();
  return {
    items, set,
    money: (value) => format.format(value),
    total: () => items().reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    clear() { quantities = {}; save(); },
  };
})();

const cartList = document.getElementById('cart-list');
if (cartList) {
  const empty = document.getElementById('cart-empty');
  const totals = document.getElementById('cart-total');
  const checkout = document.getElementById('cart-checkout');
  const template = document.getElementById('cart-item-template');

  function renderCart() {
    const items = shopCart.items();
    cartList.replaceChildren();
    empty.hidden = items.length > 0;
    checkout.hidden = items.length === 0;
    totals.textContent = shopCart.money(shopCart.total());

    for (const { product, quantity } of items) {
      const row = template.content.cloneNode(true);
      const title = row.querySelector('a');
      title.textContent = product.name;
      title.href = 'product.html?id=' + encodeURIComponent(product.id);
      const price = row.querySelector('.cart-item__price');
      price.textContent = shopCart.money(product.price * quantity);
      const field = row.querySelector('input');
      field.value = quantity;
      field.id = 'quantity-' + product.id;
      row.querySelector('label').htmlFor = field.id;
      const remove = row.querySelector('button');
      remove.setAttribute('aria-label', 'Удалить ' + product.name);
      let currentQuantity = quantity;
      field.addEventListener('change', () => {
        if (!field.checkValidity()) {
          field.value = currentQuantity;
          return;
        }
        currentQuantity = field.valueAsNumber;
        shopCart.set(product.id, currentQuantity);
        price.textContent = shopCart.money(product.price * currentQuantity);
        totals.textContent = shopCart.money(shopCart.total());
      });
      remove.addEventListener('click', () => {
        shopCart.set(product.id, 0);
        renderCart();
        (cartList.querySelector('button') || empty.querySelector('a')).focus();
      });
      cartList.append(row);
    }
  }

  renderCart();
}
