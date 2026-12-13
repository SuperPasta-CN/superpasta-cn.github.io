(() => {
  const art = document.querySelector('.art-view');
  document.querySelector('.mascot-button').addEventListener('click', () => art.showModal());
  art.addEventListener('click', () => art.close());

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
})();
