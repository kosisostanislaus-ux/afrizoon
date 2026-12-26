/* ================= Afrizoon site ================= */

/* ---- Settings: fill these in before launch ---- */
const CONFIG = {
  email: 'hello@afrizoon.com',   // where sourcing requests go
  whatsapp: '',                  // international format, digits only, e.g. '2348012345678'
  formEndpoint: ''               // optional: a Formspree / Getform URL to receive requests directly
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ARROW = '<svg class="arw"><use href="#i-arrow"/></svg>';
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Products live in index.html; read them once ---- */
const PRODUCTS = $$('#grid [data-id]').map(el => {
  const d = el.dataset, img = $('img', el);
  return { id: d.id, short: d.short, name: $('b', el).textContent, origin: $('small span', el).textContent, specs: d.spec.split('|'),
    load: d.load, lead: d.lead, hs: d.hs, img: img.getAttribute('src').replace('/grid/', '/'), alt: img.alt };
});

$('#pick').innerHTML = [...PRODUCTS.map(p => [p.id, p.short]), ['other', 'Something else']]
  .map(([id, name]) => `<label><input type="checkbox" name="product" value="${id}"><span>${name}</span></label>`).join('');

$$('[data-email]').forEach(a => { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });
$('#year').textContent = new Date().getFullYear();

/* ---- Dialogs ---- */
const menu = $('#menu'), sheet = $('#sheet');
$('#menuBtn').addEventListener('click', () => menu.showModal());
[menu, sheet].forEach(d => d.addEventListener('click', e => {
  if (e.target === d || e.target.closest('[data-close], a')) d.close();
}));

$('#grid').addEventListener('click', e => {
  const b = e.target.closest('[data-id]'); if (!b || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  const p = PRODUCTS.find(x => x.id === b.dataset.id);
  const rows = [['Origin', p.origin], ['Grade', p.specs.join('<br>')], ['20ft container', `About ${p.load} tonnes`], ['Lead time', p.lead], ['HS code', p.hs]];
  $('#sheetBody').innerHTML = `
    <div class="sheet-photo"><img src="${p.img}" alt="${p.alt}"></div>
    <div class="sheet-text">
      <h3 id="sheetName"></h3>
      <dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <a href="#request" class="btn" data-request="${p.id}">Request a quote ${ARROW}</a>
    </div>`;
  $('#sheetName').textContent = p.name;
  sheet.showModal(); sheet.scrollTop = 0;
});

/* ---- Request form ---- */
const form = $('#form'), done = $('#done');
const picks = $$('#pick input');
const syncOther = () => { $('#otherWrap').hidden = !picks.find(x => x.value === 'other').checked; };
$('#pick').addEventListener('change', syncOther);
document.addEventListener('click', e => {
  const a = e.target.closest('[data-request]'); if (!a) return;
  picks.forEach(x => (x.checked = x.value === a.dataset.request)); syncOther();
  form.hidden = false; done.hidden = true;
});
/* each message sits beside the field it is about */
$$('.field', form).forEach(f => {
  const c = $('input,select,textarea', f), m = document.createElement('p');
  m.className = 'msg'; m.id = c.id + 'Msg'; f.append(m);
});
$('#pick').setAttribute('aria-describedby', 'pickMsg');
function mark(el, text) {
  const pick = picks.includes(el), m = $(pick ? '#pickMsg' : '#' + el.id + 'Msg');
  m.textContent = text;
  if (!pick) { el.classList.toggle('bad', !!text); el.toggleAttribute('aria-invalid', !!text); if (text) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', m.id); } }
}
form.addEventListener('input', e => { if (picks.includes(e.target) || $('#' + e.target.id + 'Msg')) mark(e.target, ''); });

function firstProblem() {
  const v = id => $(id).value.trim(), found = [];
  const check = (el, ok, text) => { mark(el, ok ? '' : text); if (!ok) found.push(el); };
  check(picks[0], picks.some(x => x.checked), 'Choose at least one product.');
  if (!$('#otherWrap').hidden) check($('#fOther'), v('#fOther'), 'Tell us which product you need.');
  check($('#fQty'), +v('#fQty') > 0, 'Enter a quantity above zero.');
  check($('#fPort'), v('#fPort'), 'Enter a city or port.');
  check($('#fName'), v('#fName'), 'Enter your name.');
  check($('#fCompany'), v('#fCompany'), 'Enter your company name.');
  check($('#fEmail'), /^\S+@\S+\.\S+$/.test(v('#fEmail')), 'Enter an email address like name@company.com.');
  return found[0];
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const bad = firstProblem();
  if (bad) {
    bad.focus({ preventScroll: true });
    bad.closest('.field, .pick').scrollIntoView({ block: 'center', behavior: REDUCE ? 'auto' : 'smooth' });
    return;
  }
  const v = id => $(id).value.trim();
  const ref = 'AFZ-' + new Date().toISOString().slice(2, 7).replace('-', '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const d = {
    Products: picks.filter(x => x.checked).map(x => x.value === 'other' ? v('#fOther') : PRODUCTS.find(p => p.id === x.value).name).join(', '),
    Quantity: `${v('#fQty')} ${v('#fUnit')}`, Destination: v('#fPort'),
    Requirements: v('#fSpec'), Packaging: v('#fPack'), 'Delivery terms': v('#fTerms'), 'Needed by': v('#fDate'), 'Target price': v('#fPrice'),
    Name: v('#fName'), Company: v('#fCompany'), Email: v('#fEmail'), Phone: v('#fPhone')
  };
  const text = `Sourcing request ${ref}\n\n` + Object.entries(d).filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`).join('\n');
  const btn = $('#send'), label = $('span', btn);
  let sent = false;
  if (CONFIG.formEndpoint) {
    btn.disabled = true; label.textContent = 'Sending';
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ reference: ref, email: d.Email, ...d, _subject: `Sourcing request ${ref}` }) });
      sent = r.ok;
    } catch (_) {}
    btn.disabled = false; label.textContent = 'Send request';
  }
  const acts = [];
  if (!sent) {
    acts.push(`<a class="btn" href="mailto:${CONFIG.email}?subject=${encodeURIComponent('Sourcing request ' + ref)}&body=${encodeURIComponent(text)}">Send by email ${ARROW}</a>`);
    if (CONFIG.whatsapp) acts.push(`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}">Send on WhatsApp ${ARROW}</a>`);
  }
  $('#doneTitle').textContent = sent ? 'Request sent' : 'Your request is ready to send';
  $('#doneMsg').innerHTML = `${sent ? 'A sourcing lead will reply within 48 hours.' : 'Send it from your own email and a sourcing lead will reply within 48 hours.'} Your reference is <b>${ref}</b>.`;
  $('#doneActions').innerHTML = acts.join('');
  form.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
  $('#request').scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
});
$('#again').addEventListener('click', () => { form.reset(); syncOther(); done.hidden = true; form.hidden = false; });

/* ---- Header: clear at the top, gone while reading down, back on the way up ---- */
const nav = $('#nav'); let last = scrollY;
const onScroll = () => {
  const y = scrollY;
  nav.classList.toggle('solid', y > 80);
  if (y <= 80) nav.classList.remove('away');
  else if (Math.abs(y - last) > 6) nav.classList.toggle('away', y > last);
  if (Math.abs(y - last) > 6) last = y;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---- Typed product. The line never wraps, so nothing below it moves. ---- */
if (!REDUCE) {
  const el = $('.typed'), words = JSON.parse(el.dataset.words);
  let w = 0, n = words[0].length, back = true;
  const tick = () => {
    n += back ? -1 : 1; el.textContent = words[w].slice(0, n) || '\u200b';
    if (back && n <= 0) { back = false; w = (w + 1) % words.length; return setTimeout(tick, 380); }
    if (!back && n >= words[w].length) { back = true; return setTimeout(tick, 3400); }
    setTimeout(tick, back ? 45 : 95);
  };
  setTimeout(tick, 3800);
}

/* ---- Motion: text rises once, photos open once ---- */
const G = window.gsap, ST = window.ScrollTrigger;
if (G && ST && !REDUCE) {
  G.registerPlugin(ST);
  const rise = [...$$('.rise'), ...$$('.item')];
  G.set(rise, { y: 24, opacity: 0 });
  ST.batch(rise, { start: 'top 92%', once: true, onEnter: b => G.to(b, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: .07, clearProps: 'transform,opacity' }) });

  $$('.unveil').forEach(f => {
    const t = { trigger: f, start: 'top 85%', once: true };
    G.from(f, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.5, ease: 'power4.inOut', scrollTrigger: t, clearProps: 'clipPath' });
    G.from($('img', f), { scale: 1.14, duration: 2, ease: 'power3.out', scrollTrigger: t });
  });
  G.from('.quality-photo img', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.quality', start: 'top bottom', end: 'bottom top', scrub: true } });
  addEventListener('load', () => ST.refresh());
}
