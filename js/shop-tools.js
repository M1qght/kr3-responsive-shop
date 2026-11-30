(() => {
  const kitForm = document.getElementById('kit-form');
  if (kitForm) {
    const groups = {
      guitar: shopProducts.filter((product) => product.category === 'guitars'),
      amp: shopProducts.filter((product) => product.kind === 'Комбоусилители'),
      accessory: shopProducts.filter((product) => product.category === 'accessories' && product.compatibility),
    };

    function updateOptions(field, products) {
      const select = kitForm.elements.namedItem(field);
      const value = select.value;
      select.replaceChildren(select.options[0]);
      for (const product of products) {
        select.add(new Option(product.name, product.id));
      }
      if (products.some((product) => product.id === value)) select.value = value;
    }

    function updateCompatibleOptions() {
      const guitar = groups.guitar.find((product) => product.id === kitForm.elements.namedItem('guitar').value);
      updateOptions('amp', guitar && guitar.compatibility !== 'electric' ? [] : groups.amp);
      updateOptions('accessory', groups.accessory.filter((product) =>
        !guitar || product.compatibility.includes(guitar.compatibility)));
    }

    updateOptions('guitar', groups.guitar);
    updateCompatibleOptions();
    kitForm.elements.namedItem('guitar').addEventListener('change', updateCompatibleOptions);
    const result = document.getElementById('kit-result');

    kitForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(kitForm);
      const selected = ['guitar', 'amp', 'accessory'].map((field) => data.get(field)).filter(Boolean);

      if (selected.length === 0) {
        result.textContent = 'Выберите хотя бы один товар.';
        return;
      }

      const total = selected.reduce((sum, id) => sum + shopProducts.find((product) => product.id === id).price, 0);
      let message = `Итого: ${shopCart.money(total)}.`;
      if (data.get('budget') !== '') {
        const difference = Number(data.get('budget')) - total;
        message += difference >= 0
          ? ` Остаток бюджета: ${shopCart.money(difference)}.`
          : ` Превышение бюджета: ${shopCart.money(-difference)}.`;
      }
      result.textContent = message;
    });
  }

  const returnForm = document.getElementById('return-form');
  if (returnForm) {
    const received = returnForm.elements.namedItem('received');
    const result = document.getElementById('return-result');
    const day = 24 * 60 * 60 * 1000;
    const formatter = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' });

    function todayAsUtcDate() {
      const now = new Date();
      return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    }

    received.max = new Date(todayAsUtcDate()).toISOString().slice(0, 10);
    received.addEventListener('input', () => {
      result.textContent = '';
    });
    returnForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const elapsed = (todayAsUtcDate() - received.valueAsNumber) / day;
      const deadline = formatter.format(received.valueAsNumber + 14 * day);
      result.textContent = elapsed <= 14
        ? `Прошло дней: ${elapsed}. Последний день возврата — ${deadline}.`
        : `Прошло дней: ${elapsed}. Срок возврата закончился ${deadline}.`;
    });
  }
})();
