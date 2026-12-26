/* ================= Afrizoon site ================= */

/* ---- Settings: fill these in before launch ---- */
const CONFIG = {
  email: 'hello@afrizoon.com',   // where sourcing requests go
  whatsapp: '',                  // international format, digits only, e.g. '2348012345678'
  formEndpoint: ''               // optional: a Formspree / Getform URL to receive requests directly
};

/* ---- Content ---- */
const PRODUCTS = [
  { id:'ginger', short:'Ginger', name:'Dried split ginger', local:'Chitta', img:'ginger.jpg',
    origin:'Southern Kaduna', hs:'0910.11', specs:['Moisture ≤ 10%','Split or whole','Admixture ≤ 1%'], load:13, lead:'4 to 6 weeks', alt:'Pile of fresh ginger rhizomes' },
  { id:'charcoal', short:'Charcoal', name:'Hardwood charcoal', local:'Restaurant grade', img:'charcoal.jpg',
    origin:'Oyo, Kwara, Niger', hs:'4402.90', specs:['Fixed carbon 75%+','Moisture ≤ 8%','4 to 20 cm'], load:10, lead:'3 to 5 weeks', alt:'Close up of lump hardwood charcoal' },
  { id:'moringa', short:'Moringa', name:'Moringa leaves & powder', local:'Zogale', img:'moringa.jpg',
    origin:'Kano, Kaduna, Oyo', hs:'1211.90', specs:['Shade dried','Moisture ≤ 7%','Leaf or 80 mesh'], load:8, lead:'4 to 6 weeks', alt:'Hand holding a bowl of dried moringa leaves' },
  { id:'hibiscus', short:'Hibiscus (Zobo)', name:'Dried hibiscus flower', local:'Zobo', img:'hibiscus.jpg',
    origin:'Kano, Jigawa, Katsina', hs:'1211.90', specs:['Whole calyx','Moisture ≤ 12%','Sorted, sieved'], load:9, lead:'3 to 5 weeks', alt:'Heap of deep red dried hibiscus calyces' },
  { id:'cassava', short:'Cassava chips', name:'Dried cassava chips', local:'Kpokpo', img:'cassava.jpg',
    origin:'Benue, Ogun, Kogi', hs:'0714.10', specs:['Moisture ≤ 13%','Starch 65%+','Sun or oven dried'], load:14, lead:'3 to 5 weeks', alt:'White dried cassava chips' },
  { id:'cashew', short:'Cashew nuts', name:'Raw cashew nuts', local:'RCN & kernels', img:'cashew.jpg',
    origin:'Kogi, Oyo, Enugu', hs:'0801.31', specs:['KOR 46 to 50 lbs','Nut count ≤ 200/kg','Moisture ≤ 10%'], load:17, lead:'4 to 7 weeks', alt:'Raw cashew nuts in their shells' },
  { id:'tigernut', short:'Tiger nuts', name:'Tiger nuts', local:'Aya', img:'tigernut.jpg',
    origin:'Kano, Katsina, Niger', hs:'0714.90', specs:['Yellow or brown','Moisture ≤ 10%','Machine cleaned'], load:18, lead:'3 to 5 weeks', alt:'Dried tiger nuts close up' }
];
const FAQS = [
  ['What is the minimum order?', 'Usually one 20ft container. Smaller trial lots and samples are possible, so ask.'],
  ['Can you source something not shown here?', 'Yes. Name the product, grade and volume, and we will tell you within 48 hours whether we can source it and how long it takes.'],
  ['Which export documents do you handle?', 'Phytosanitary, origin and fumigation certificates, NXP and NEPC registration, packing list, invoice and bill of lading. Organic and other certificates where the supply allows.'],
  ['Can I use my own inspection agency?', 'Yes. Any independent inspector can sample the goods and witness loading.'],
  ['Where do you ship?', 'Anywhere a commercial shipping line reaches. We quote FOB Lagos, or CIF and CFR to your port.']
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ARROW = '<svg class="arw"><use href="#i-arrow"/></svg>';
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Render ---- */
$('#grid').innerHTML = PRODUCTS.map(p => `
  <button type="button" class="item" data-id="${p.id}" aria-haspopup="dialog">
    <span class="item-img"><img src="assets/img/${p.img}" alt="${p.alt}" loading="lazy"></span>
    <b>${p.name}</b><small>${p.origin}</small>
  </button>`).join('') + `
  <a href="#request" class="item" data-request="other">
    <span class="item-img"><img src="assets/img/shea.jpg" alt="Shea nuts in a jute sack" loading="lazy"></span>
    <b>Something else</b><small>Sourced on request</small>
  </a>`;

$('#faqList').innerHTML = FAQS.map(([q, a]) => `<details name="faq" class="rise"><summary>${q}</summary><p>${a}</p></details>`).join('');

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
  const b = e.target.closest('button[data-id]'); if (!b) return;
  const p = PRODUCTS.find(x => x.id === b.dataset.id);
  const rows = [['Origin', p.origin], ['Grade', p.specs.join('<br>')], ['20ft container', `About ${p.load} tonnes`], ['Lead time', p.lead], ['HS code', p.hs]];
  $('#sheetBody').innerHTML = `
    <div class="sheet-photo"><img src="assets/img/${p.img}" alt="${p.alt}"></div>
    <div class="sheet-text">
      <h3 id="sheetName">${p.name}</h3>
      <dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <a href="#request" class="btn" data-request="${p.id}">Request a quote ${ARROW}</a>
    </div>`;
  sheet.showModal(); sheet.scrollTop = 0;
});

/* ---- Request form ---- */
const form = $('#form'), done = $('#done'), error = $('#error');
const picks = $$('#pick input');
const syncOther = () => { $('#otherWrap').hidden = !picks.find(x => x.value === 'other').checked; };
$('#pick').addEventListener('change', syncOther);
document.addEventListener('click', e => {
  const a = e.target.closest('[data-request]'); if (!a) return;
  picks.forEach(x => (x.checked = x.value === a.dataset.request)); syncOther();
  form.hidden = false; done.hidden = true;
});
form.addEventListener('input', e => { e.target.classList.remove('bad'); error.textContent = ''; });

function problem() {
  $$('.bad', form).forEach(x => x.classList.remove('bad'));
  if (!picks.some(x => x.checked)) return [picks[0], 'Choose at least one product.'];
  const other = $('#fOther');
  if (!$('#otherWrap').hidden && !other.value.trim()) { other.classList.add('bad'); return [other, 'Tell us which product you need.']; }
  const empty = $$('[required]', form).filter(f => !f.value.trim());
  empty.forEach(f => f.classList.add('bad'));
  if (empty.length) return [empty[0], 'Please fill in the marked fields.'];
  const mail = $('#fEmail');
  if (!/^\S+@\S+\.\S+$/.test(mail.value.trim())) { mail.classList.add('bad'); return [mail, 'Check your email address.']; }
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const bad = problem();
  if (bad) { error.textContent = bad[1]; bad[0].focus(); return; }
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

/* ---- Header: clear over the photo, out of the way while reading ---- */
const nav = $('#nav'); let last = scrollY;
const onScroll = () => {
  const y = scrollY;
  nav.classList.toggle('solid', y > innerHeight - 80);
  if (Math.abs(y - last) > 6) { nav.classList.toggle('away', y > last && y > innerHeight - 80); last = y; }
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
  G.from('.hero-img', { scale: 1.08, duration: 2.6, ease: 'power3.out' });
  G.from('.hero-copy > *', { y: 28, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: .12, delay: .15 });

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
