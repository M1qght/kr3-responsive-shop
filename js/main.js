// Добавляет aria-invalid полям, которые не прошли HTML-валидацию.
function markInvalidFields(form) {
  const fields = Array.from(form.elements).filter((element) => element.willValidate);

  fields.forEach((field) => {
    if (field.checkValidity()) {
      field.removeAttribute('aria-invalid');
    } else {
      field.setAttribute('aria-invalid', 'true');
    }
  });
}

// Убирает подсветку ошибки после изменения поля.
function clearInvalidState(event) {
  if (event.target.matches('input, select, textarea')) {
    event.target.removeAttribute('aria-invalid');
  }
}

// Отдельная форма на странице order.html.
const checkoutForm = document.getElementById('checkout-form');

if (checkoutForm) {
  const preview = document.getElementById('checkout-preview');
  const successBlock = document.getElementById('checkout-success');
  const cartSection = document.getElementById('cart');
  checkoutForm.addEventListener('input', clearInvalidState);

  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    markInvalidFields(checkoutForm);

    if (!checkoutForm.checkValidity()) {
      checkoutForm.reportValidity();
      return;
    }

    const items = shopCart.items();
    if (items.length === 0) return;
    const data = new FormData(checkoutForm);
    const topic = checkoutForm.elements.namedItem('topic');
    const date = data.get('date');
    const values = {
      product: items.map(({ product, quantity }) => product.name + ' × ' + quantity).join('\n'),
      total: shopCart.money(shopCart.total()),
      name: data.get('name'),
      phone: data.get('phone'),
      email: data.get('email'),
      delivery: data.get('delivery') === 'pickup' ? 'Самовывоз' : 'Курьером',
      date: date ? date.split('-').reverse().join('.') : 'Не указана',
      topic: topic.selectedOptions[0].textContent,
      comment: data.get('comment').trim() || 'Без комментария',
    };
    Object.entries(values).forEach(([field, value]) => {
      document.getElementById(`preview-${field}`).textContent = value;
    });

    checkoutForm.hidden = true;
    cartSection.hidden = true;
    preview.hidden = false;
    document.getElementById('checkout-preview-title').focus();
  });

  document.getElementById('checkout-edit').addEventListener('click', () => {
    preview.hidden = true;
    checkoutForm.hidden = false;
    cartSection.hidden = false;
    checkoutForm.elements.namedItem('name').focus();
  });

  document.getElementById('checkout-confirm').addEventListener('click', () => {
    if (preview.hidden || !shopCart.items().length) return;
    customerOrders.unshift(new Date().toLocaleDateString('ru-RU') + ' · ' +
      document.getElementById('preview-product').textContent.replaceAll('\n', ', ') + ' · ' +
      document.getElementById('preview-total').textContent);
    saveCustomerData('orders', customerOrders);
    shopCart.clear();
    document.getElementById('cart-list').replaceChildren();
    document.getElementById('cart-total').textContent = shopCart.money(0);
    document.getElementById('cart-empty').hidden = false;
    cartSection.hidden = false;
    preview.hidden = true;
    successBlock.hidden = false;
    successBlock.focus();
  });
}
