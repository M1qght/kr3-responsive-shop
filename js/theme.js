try {
  document.documentElement.dataset.theme = localStorage.getItem('madshop-theme') === 'light' ? 'light' : 'dark';
} catch {
  document.documentElement.dataset.theme = 'dark';
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('theme');
  const root = document.documentElement;
  function refreshButton() {
    const light = root.dataset.theme === 'light';
    button.setAttribute('aria-pressed', light);
    button.textContent = light ? '☾' : '☀';
  }
  function syncTheme() {
    try {
      root.dataset.theme = localStorage.getItem('madshop-theme') === 'light' ? 'light' : 'dark';
    } catch {}
    refreshButton();
  }
  window.addEventListener('pageshow', syncTheme);
  window.addEventListener('storage', event => {
    if (event.key === 'madshop-theme' || event.key === null) syncTheme();
  });
  refreshButton();
  button.onclick = () => {
    const change = () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      refreshButton();
      try { localStorage.setItem('madshop-theme', root.dataset.theme); } catch {}
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(change);
    } else change();
  };
});
