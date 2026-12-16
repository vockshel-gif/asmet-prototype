// Member directory — logo wall and A–Z list (data: members-data.js)
(() => {
  const M = window.MEMBERS || [];
  const SECT = ['Tour operator', 'Accommodation', 'Restaurant', 'Service provider'];
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const area = m => (m.d === 'Colombo' || m.d === 'Gampaha') ? m.d : 'Outstation';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const wall = $('#wall'), list = $('#list'), q = $('#q'), count = $('#count'), empty = $('#empty');
  const state = { s: 'all', a: 'all', q: '', view: 'wall' };
  M.forEach(m => m.hay = [m.n, m.p, m.c, m.a, SECT[m.s]].join(' ').toLowerCase());

  const logoHtml = (m, cls) => m.logo
    ? `<span class="${cls}${m.dark ? ' dark' : ''}"><img src="${m.logo}" alt="" loading="lazy" decoding="async"></span>`
    : `<span class="${cls} mono t${m.s}" aria-hidden="true">${esc(m.mono)}</span>`;

  // Wall tiles
  wall.innerHTML = M.map((m, i) => m.logo
    ? `<button class="tile t${m.s}${m.dark ? ' dark' : ''}" data-i="${i}" aria-label="${esc(m.n)}, ${SECT[m.s]}"><img src="${m.logo}" alt="" loading="lazy" decoding="async"><span class="sd"></span><span class="nm" aria-hidden="true">${esc(m.n)}</span></button>`
    : `<button class="tile mono t${m.s}" data-i="${i}" aria-label="${esc(m.n)}, ${SECT[m.s]}"><span class="ini" aria-hidden="true">${esc(m.mono)}</span><span class="nm" aria-hidden="true">${esc(m.n)}</span></button>`
  ).join('');
  const tiles = [...wall.children];

  // A–Z list
  const groups = {};
  M.forEach((m, i) => { const L = /[a-z]/i.test(m.n[0]) ? m.n[0].toUpperCase() : '#'; (groups[L] ||= []).push(i); });
  list.innerHTML = Object.keys(groups).sort().map(L => `<section class="letter" data-l="${L}"><h2>${L}</h2><ul>${groups[L].map(i => {
    const m = M[i];
    return `<li data-i="${i}"><button class="lrow t${m.s}" data-i="${i}">${logoHtml(m, 'mini')}<span class="ln">${esc(m.n)}</span><span class="lt">${SECT[m.s]}</span><span class="lp">${esc(m.p)}</span><svg aria-hidden="true"><use href="#arr"/></svg></button></li>`;
  }).join('')}</ul></section>`).join('');

  const matches = m => (state.s === 'all' || m.s == state.s) && (state.a === 'all' || area(m) === state.a) && (!state.q || state.q.split(/\s+/).every(w => m.hay.includes(w)));

  function apply(animate = true) {
    const vis = M.map(matches);
    const n = vis.filter(Boolean).length;
    count.innerHTML = n === M.length ? `Showing all <strong>${n}</strong> members` : `Showing <strong>${n}</strong> of ${M.length} members <button class="clear" type="button" id="clear">Clear filters</button>`;
    empty.hidden = n > 0;

    if (state.view === 'wall') {
      // FLIP: matching tiles glide into their new places
      const before = new Map();
      if (animate && !reduce) tiles.forEach(t => { if (!t.hidden) before.set(t, t.getBoundingClientRect()); });
      tiles.forEach((t, i) => t.hidden = !vis[i]);
      if (animate && !reduce) tiles.forEach(t => {
        if (t.hidden) return;
        const a = before.get(t), b = t.getBoundingClientRect();
        if (a) {
          const dx = a.left - b.left, dy = a.top - b.top;
          if (dx || dy) t.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.75,.2,1)' });
        } else t.animate([{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 80, easing: 'ease-out', fill: 'backwards' });
      });
    } else {
      list.querySelectorAll('li').forEach(li => li.hidden = !vis[li.dataset.i]);
      list.querySelectorAll('.letter').forEach(s => s.hidden = !s.querySelector('li:not([hidden])'));
    }
  }

  // Controls
  document.querySelectorAll('[data-filter]').forEach(group => group.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    group.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    state[group.dataset.filter] = b.dataset.v; apply();
  }));
  let qt; q.addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(() => { state.q = q.value.trim().toLowerCase(); apply(); }, 90); });
  count.addEventListener('click', e => {
    if (e.target.id !== 'clear') return;
    q.value = ''; Object.assign(state, { s: 'all', a: 'all', q: '' });
    document.querySelectorAll('[data-filter] button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === 'all'));
    apply();
  });
  $('#view').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.dataset.v === state.view) return;
    state.view = b.dataset.v;
    $('#view').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    wall.hidden = state.view !== 'wall'; list.hidden = state.view !== 'list';
    apply(false);
  });

  // Drawer
  const dlg = $('#drawer'), dc = $('#dcontent');
  let cur = -1;
  const shown = () => M.map((m, i) => i).filter(i => matches(M[i]));
  function fill(i) {
    const m = M[i]; cur = i;
    const row = (icon, label, body) => `<li><svg aria-hidden="true"><use href="#${icon}"/></svg><div><small>${label}</small>${body}</div></li>`;
    dc.innerHTML = `${logoHtml(m, 'dlogo')}
      <div class="dbody t${m.s}">
        <span class="dtag">${SECT[m.s]}</span>
        <h2 id="dtitle">${esc(m.n)}</h2>
        <p class="dplace"><svg aria-hidden="true"><use href="#pin"/></svg>${esc(m.p)}</p>
        <ul class="dlist">
          ${m.c ? row('user', 'Contact person', esc(m.c)) : ''}
          ${m.ph.length ? row('phone', 'Phone', m.ph.map(([h, t]) => `<a href="${esc(h)}">${esc(t)}</a>`).join('<br>')) : ''}
          ${m.em.length ? row('mail', 'Email', m.em.map(x => `<a href="mailto:${esc(x)}">${esc(x)}</a>`).join('<br>')) : ''}
          ${m.a ? row('pin', 'Address', esc(m.a)) : ''}
        </ul>
        <div class="dacts">
          ${m.w ? `<a class="pill forest" href="${esc(m.w)}" target="_blank" rel="noopener">Visit website <svg aria-hidden="true"><use href="#out"/></svg></a>` : ''}
          ${m.m ? `<a class="pill ghost" href="${esc(m.m)}" target="_blank" rel="noopener">Directions <svg aria-hidden="true"><use href="#out"/></svg></a>` : ''}
        </div>
      </div>`;
    const s = shown(), k = s.indexOf(i);
    $('#dpos').textContent = k >= 0 ? `${k + 1} of ${s.length}` : '';
    history.replaceState(null, '', '#' + m.id);
  }
  function open(i) { fill(i); if (!dlg.open) dlg.showModal(); $('.dclose').focus(); }
  function close() {
    if (!dlg.open) return;
    const back = document.querySelector(`[data-i="${cur}"]:not(li)${state.view === 'wall' ? '.tile' : '.lrow'}`);
    history.replaceState(null, '', location.pathname);
    if (reduce) { dlg.close(); back?.focus(); return; }
    dlg.classList.add('closing');
    setTimeout(() => { dlg.classList.remove('closing'); dlg.close(); back?.focus(); }, 210);
  }
  function step(d) { const s = shown(); if (!s.length) return; const k = s.indexOf(cur); fill(s[(k + d + s.length) % s.length]); }

  document.addEventListener('click', e => { const t = e.target.closest('.tile,.lrow'); if (t) open(+t.dataset.i); });
  $('.dclose').addEventListener('click', close);
  $('.prev').addEventListener('click', () => step(-1));
  $('.next').addEventListener('click', () => step(1));
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

  // Counts come from the data, so they stay right when members change
  const counts = { all: M.length };
  M.forEach(m => { counts['s' + m.s] = (counts['s' + m.s] || 0) + 1; counts[area(m)] = (counts[area(m)] || 0) + 1; });
  document.querySelectorAll('[data-count]').forEach(el => el.textContent = counts[el.dataset.count] || 0);

  // Links such as members.html?sector=1 (Home and About pages) open pre-filtered
  const pre = new URLSearchParams(location.search).get('sector');
  if (/^[0-3]$/.test(pre || '')) {
    state.s = pre;
    document.querySelectorAll('[data-filter=s] button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === pre));
  }

  apply(false);
  const deep = M.findIndex(m => '#' + m.id === location.hash);
  if (deep >= 0) open(deep);
})();
