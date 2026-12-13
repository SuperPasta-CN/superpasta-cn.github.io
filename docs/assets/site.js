(() => {
  const root = document.documentElement;
  const key = 'yj-homepage-color';
  const valid = value => value === 'blue' || value === 'green';
  const query = new URLSearchParams(location.search);
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  if (valid(query.get('color'))) root.dataset.theme = query.get('color');
  else if (valid(saved) && !root.hasAttribute('data-preview')) root.dataset.theme = saved;

  function select(color) {
    root.dataset.theme = color;
    document.querySelectorAll('[data-color]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.color === color));
    });
    // A file URL may have its own storage area, so carry the choice between pages.
    document.querySelectorAll('a[href*=".html"]').forEach(link => {
      const url = link.getAttribute('href');
      if (/^[\w-]+\.html(?:\?|#|$)/.test(url)) {
        const [file, hash] = url.split('#');
        link.setAttribute('href', file.split('?')[0] + '?color=' + color + (hash ? '#' + hash : ''));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    select(root.dataset.theme);
    document.querySelectorAll('[data-color]').forEach(button => {
      button.addEventListener('click', () => {
        const color = button.dataset.color;
        select(color);
        try { localStorage.setItem(key, color); } catch {}
        try {
          const url = new URL(location.href);
          url.searchParams.set('color', color);
          history.replaceState(null, '', url);
        } catch {}
      });
    });
    const steps = document.querySelector('.steps');
    if (!steps) return;
    const buttons = steps.querySelectorAll('button');
    function show(id) {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.frame === id)));
      document.querySelectorAll('.still').forEach(still => still.hidden = still.id !== 'frame-' + id);
    }
    buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.frame)));
    show(buttons[0].dataset.frame);
    steps.hidden = false;
  });
})();
