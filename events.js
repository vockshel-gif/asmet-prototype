// Events page: filter cards by type
(() => {
  const btns = [...document.querySelectorAll('.ev-filter button')];
  const cards = [...document.querySelectorAll('.ev-year .card')];
  const years = [...document.querySelectorAll('.ev-year')];
  const empty = document.getElementById('ev-empty');
  btns.forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.type;
    btns.forEach(x => x.setAttribute('aria-pressed', x === b));
    cards.forEach(c => { c.hidden = t !== 'all' && c.dataset.type !== t; });
    let any = false;
    years.forEach(y => { const show = [...y.querySelectorAll('.card')].some(c => !c.hidden); y.hidden = !show; any ||= show; });
    empty.hidden = any;
  }));
})();
