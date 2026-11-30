(() => {
  const kitForm = document.getElementById('kit-form');
  if (kitForm) {
    const prices = new Map();
    document.querySelectorAll('.product-card[data-category]').forEach((card) => {
      const name = card.querySelector('.product-card__title').textContent.trim();
      prices.set(name, Number(card.querySelector('.product-card__price data').value));
    });

    const currency = new Intl.NumberFormat('ru-RU', {
      style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
    });
    const result = document.getElementById('kit-result');

    kitForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(kitForm);
      const names = ['keyboard', 'mouse', 'accessory'].map((field) => data.get(field)).filter(Boolean);

      if (names.length === 0) {
        result.textContent = 'Выберите хотя бы один товар.';
        return;
      }

      const total = names.reduce((sum, name) => sum + prices.get(name), 0);
      let message = `Итого: ${currency.format(total)}.`;
      if (data.get('budget') !== '') {
        const difference = Number(data.get('budget')) - total;
        message += difference >= 0
          ? ` Остаток бюджета: ${currency.format(difference)}.`
          : ` Превышение бюджета: ${currency.format(-difference)}.`;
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
