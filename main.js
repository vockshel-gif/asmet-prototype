const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

const toggle = $('.toggle');
const wide = matchMedia('(min-width:1051px)');
function closeDrops() {
  all('.drop button[aria-expanded]').forEach(button => {
    button.setAttribute('aria-expanded','false');
    document.getElementById(button.getAttribute('aria-controls')).hidden = true;
  });
  document.body.classList.remove('menu-open');
}
function openDrop(button) {
  closeDrops();
  button.setAttribute('aria-expanded','true');
  document.getElementById(button.getAttribute('aria-controls')).hidden = false;
  if (wide.matches) document.body.classList.add('menu-open');
}
function closeMenu() {
  closeDrops();
  $('#nav').classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.onclick = event => {
  closeDrops();
  toggle.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
  if (!event.detail && document.querySelector('#nav.open')) document.querySelector('.navitem').focus();
};
all('.drop > button').forEach(button => {
  button.onclick = event => {
    if (button.getAttribute('aria-expanded') === 'false') openDrop(button);
    // A mouse click on a menu that hovering already opened keeps it open.
    else if (!(event.detail && wide.matches && hover.matches)) closeDrops();
  };
});
// On desktop with a mouse, menus also open on hover, with a short grace period on leaving.
const hover = matchMedia('(hover:hover) and (pointer:fine)');
let leaveTimer;
all('.drop').forEach(drop => {
  const button = drop.querySelector(':scope > button');
  drop.addEventListener('pointerenter', () => {
    if (!wide.matches || !hover.matches) return;
    clearTimeout(leaveTimer);
    if (button.getAttribute('aria-expanded') === 'false') openDrop(button);
  });
  drop.addEventListener('pointerleave', () => {
    if (!wide.matches || !hover.matches) return;
    leaveTimer = setTimeout(closeDrops, 180);
  });
});
document.addEventListener('click', e => {
  if (!e.target.closest('.drop > button,.toggle,.options')) closeMenu();
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) closeMenu();
  else if (!e.target.closest('.drop')) closeDrops();
  else all('.drop button[aria-expanded="true"]').forEach(b => { if (!b.parentElement.contains(e.target)) closeDrops() });
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = $('.drop button[aria-expanded="true"]');
  if (open) {closeDrops(); open.focus()}
  else if ($('#nav.open')) {closeMenu(); toggle.focus()}
});
matchMedia('(max-width:1050px)').addEventListener('change',closeMenu);
// Who we represent: each sector's logos take turns, set by set, a beat apart per row.
const rotating = all('.sector-logos[data-rotate]');
if (rotating.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const onScreen = new Set();
  const seen = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
  rotating.forEach((box, row) => {
    seen.observe(box);
    const sets = [...box.querySelectorAll('.logo-set')];
    const holder = box.closest('.sector-row');
    let held = false, current = 0;
    sets[1].querySelectorAll('img').forEach(img => img.loading = 'eager');
    holder.addEventListener('pointerenter', () => held = true);
    holder.addEventListener('pointerleave', () => held = false);
    holder.addEventListener('focusin', () => held = true);
    holder.addEventListener('focusout', () => held = false);
    const turn = () => {
      if (held || document.hidden || !onScreen.has(box)) return;
      const old = sets[current];
      current = (current + 1) % sets.length;
      const next = sets[current];
      next.querySelectorAll('img').forEach(img => img.loading = 'eager');
      old.classList.replace('active', 'leaving');
      old.setAttribute('aria-hidden', 'true');
      setTimeout(() => old.classList.remove('leaving'), 700);
      next.classList.add('active');
      next.removeAttribute('aria-hidden');
      // Warm the set after this one so it never arrives half loaded.
      sets[(current + 1) % sets.length].querySelectorAll('img').forEach(img => img.loading = 'eager');
    };
    setTimeout(() => setInterval(turn, 3600), 1200 * row);
  });
}

const params = new URLSearchParams(location.search);
if ($('#topic')) {
  const topic=$('#topic');
  function applyTopic(){
    all('.story-row').forEach(item=>item.hidden=!!topic.value && item.dataset.topic!==topic.value);
  }
  topic.onchange=applyTopic;
  if(location.hash)topic.value='';
  applyTopic();
}

if ($('#enquiry')) {
  const form=$('#enquiry'), f=form.elements, btn=form.querySelector('.send'), err=form.querySelector('.form-error'), sent=form.querySelector('.sent');
  const MAIL='info@asmetsrilanka.com';
  // Links like contact.html?subject=Directory%20correction fill the subject and pick a topic
  const pre=(params.get('subject')||'').slice(0,140);
  if(pre){
    f.subject.value=pre;
    const t=/director|listing/i.test(pre)?'Directory update':/academy/i.test(pre)?'ASMET Academy':/concern|issue/i.test(pre)?'Industry concern':/member/i.test(pre)?'Membership':'Other';
    form.querySelector(`[name=topic][value="${t}"]`).checked=true;
  }
  const msgs={name:'Please enter your name.',email:'Please enter a valid email address.',subject:'Please add a subject.',message:'Please write your message.'};
  const check=el=>{
    const box=el.closest('.field'), out=box&&box.querySelector('.err'); if(!out) return true;
    const ok=el.checkValidity()&&el.value.trim()!=='';
    box.classList.toggle('invalid',!ok); el.setAttribute('aria-invalid',!ok); out.textContent=ok?'':msgs[el.name];
    return ok;
  };
  const count=form.querySelector('.count');
  f.message.addEventListener('input',()=>count.textContent=f.message.value.length+' / 2000');
  ['name','email','subject','message'].forEach(n=>{
    f[n].addEventListener('blur',()=>{ if(f[n].value) check(f[n]); });
    f[n].addEventListener('input',()=>{ if(f[n].closest('.field').classList.contains('invalid')) check(f[n]); });
  });
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    err.hidden=true;
    const bad=['name','email','subject','message'].filter(n=>!check(f[n]));
    if(bad.length){ f[bad[0]].focus(); return; }
    if(f._honey.value) return; // spam bot
    const topic=form.querySelector('[name=topic]:checked').value;
    const data={
      name:f.name.value.trim(), email:f.email.value.trim(), phone:f.phone.value.trim(), business:f.business.value.trim(),
      topic, subject:f.subject.value.trim(), message:f.message.value.trim(),
      _subject:`[Website] ${topic}: ${f.subject.value.trim()}`, _replyto:f.email.value.trim(), _template:'table', _captcha:'false'
    };
    btn.disabled=true; form.classList.add('sending'); btn.querySelector('.label').textContent='Sending…';
    try{
      const r=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
      const j=await r.json().catch(()=>({}));
      if(!r.ok||String(j.success)!=='true') throw new Error(j.message||'Send failed');
      form.querySelector('.who').textContent=', '+data.name.split(' ')[0];
      form.querySelector('.to').textContent=data.email;
      form.classList.add('done'); sent.hidden=false; sent.focus();
    }catch(x){
      const body=`${data.message}\n\n${data.name}\n${data.email}${data.phone?'\n'+data.phone:''}${data.business?'\n'+data.business:''}`;
      err.innerHTML=`Sorry, your message could not be sent just now. Please try again, or <a href="mailto:${MAIL}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(body)}">email it to ${MAIL}</a> instead.`;
      err.hidden=false;
    }finally{
      btn.disabled=false; form.classList.remove('sending'); btn.querySelector('.label').textContent='Send message';
    }
  });
  form.querySelector('.again').addEventListener('click',()=>{
    ['subject','message'].forEach(n=>f[n].value=''); count.textContent='0 / 2000';
    form.classList.remove('done'); sent.hidden=true; f.subject.focus();
  });
}
