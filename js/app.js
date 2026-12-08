/* ================= Afrizoon site ================= */

/* ---- Settings: fill these in before launch ---- */
const CONFIG = {
  email: 'hello@afrizoon.com',   // where sourcing requests go
  whatsapp: '',                  // international format, digits only, e.g. '2348012345678'
  formEndpoint: ''               // optional: a Formspree / Getform URL to receive requests directly
};

/* ---- Content ---- */
const PRODUCTS = [
  { id:'ginger', short:'Ginger', name:'Dried split ginger', local:'Chitta', cat:'spice', img:'ginger.jpg', glyph:'p-ginger',
    origin:'Southern Kaduna', hs:'0910.11', specs:['Moisture ≤ 10%','Split or whole','Admixture ≤ 1%'], load:13, lead:[4,6],
    alt:'Pile of fresh ginger rhizomes' },
  { id:'charcoal', short:'Charcoal', name:'Hardwood charcoal', local:'Restaurant grade', cat:'energy', img:'charcoal.jpg', glyph:'p-charcoal',
    origin:'Oyo, Kwara, Niger', hs:'4402.90', specs:['Fixed carbon 75%+','Moisture ≤ 8%','4 to 20 cm'], load:10, lead:[3,5],
    alt:'Close up of lump hardwood charcoal' },
  { id:'moringa', short:'Moringa', name:'Moringa leaves & powder', local:'Zogale', cat:'botanical', img:'moringa.jpg', glyph:'p-moringa',
    origin:'Kano, Kaduna, Oyo', hs:'1211.90', specs:['Shade dried','Moisture ≤ 7%','Leaf or 80 mesh'], load:8, lead:[4,6],
    alt:'Hand holding a bowl of dried moringa leaves' },
  { id:'hibiscus', short:'Hibiscus (Zobo)', name:'Dried hibiscus flower', local:'Zobo', cat:'botanical', img:'hibiscus.jpg', glyph:'p-hibiscus',
    origin:'Kano, Jigawa, Katsina', hs:'1211.90', specs:['Whole calyx','Moisture ≤ 12%','Sorted, sieved'], load:9, lead:[3,5],
    alt:'Heap of deep red dried hibiscus calyces' },
  { id:'cassava', short:'Cassava chips', name:'Dried cassava chips', local:'Kpokpo', cat:'tuber', img:'cassava.jpg', glyph:'p-cassava',
    origin:'Benue, Ogun, Kogi', hs:'0714.10', specs:['Moisture ≤ 13%','Starch 65%+','Sun or oven dried'], load:14, lead:[3,5],
    alt:'White dried cassava chips' },
  { id:'cashew', short:'Cashew nuts', name:'Raw cashew nuts', local:'RCN & kernels', cat:'nut', img:'cashew.jpg', glyph:'p-cashew',
    origin:'Kogi, Oyo, Enugu', hs:'0801.31', specs:['KOR 46 to 50 lbs','Nut count ≤ 200/kg','Moisture ≤ 10%'], load:17, lead:[4,7],
    alt:'Raw cashew nuts in their shells' },
  { id:'tigernut', short:'Tiger nuts', name:'Tiger nuts', local:'Aya', cat:'nut', img:'tigernut.jpg', glyph:'p-tigernut',
    origin:'Kano, Katsina, Niger', hs:'0714.90', specs:['Yellow or brown','Moisture ≤ 10%','Machine cleaned'], load:18, lead:[3,5],
    alt:'Dried tiger nuts close up' }
];
const ON_REQUEST = ['Sesame seeds','Shea butter','Gum arabic','Dried chilli','Soybeans','Cocoa beans','Palm kernel','Black soap','Garri','Crafts'];
const HUBS = [['Kaduna','ginger'],['Kano','hibiscus'],['Oyo','cashew'],['Benue','cassava'],['Kogi','cashew'],['Katsina','tiger nuts'],['Jigawa','hibiscus'],['Kwara','charcoal'],['Ogun','cassava'],['Niger','tiger nuts'],['Enugu','cashew'],['Plateau','moringa'],['Ghana','shea'],['Côte d\'Ivoire','cashew']];

const COMPARE = {
  afrizoon: [
    ['i-agent','One sourcing lead, start to finish','A named person who answers for your order'],
    ['i-sourcing','Suppliers visited and contracted','We aggregate from vetted farmer clusters and SMEs'],
    ['i-quality','Checked before you pay more','Moisture, grade and lab results per lot'],
    ['i-escrow','Pay against milestones','Funds released as each check is passed'],
    ['i-ship','Paperwork and freight included','FOB or CIF, documents filed for you']
  ],
  market: [
    ['i-agent','You manage many sellers','Dozens of chats, no single owner'],
    ['i-sourcing','Unverified listings','Profiles you cannot visit or check'],
    ['i-quality','Quality is your problem','You learn what arrived when it arrives'],
    ['i-escrow','Money upfront to strangers','Little recourse if it goes wrong'],
    ['i-ship','Find your own forwarder','Documents and freight left to you']
  ]
};

const STEPS = [
  ['i-brief','Share your brief','Product, spec, volume, destination. Use the form or WhatsApp.','Day 1'],
  ['i-sourcing','Source & sample','We match vetted farmers and SMEs and courier samples to you.','7 to 10 days'],
  ['i-quality','Quality check','Lots are metered, sorted and lab tested against your spec.','Every lot'],
  ['i-warehouse','Aggregate & store','Goods are bulked, bagged and kept dry near the source.','1 to 3 weeks'],
  ['i-escrow','Pay safely','Milestone payments released only when checks are passed.','Per milestone'],
  ['i-ship','Document & ship','Permits, inspection, container stuffing and freight to your port.','FOB or CIF']
];

const FAQS = [
  ['How is Afrizoon different from a marketplace?','We do not list suppliers for you to contact. We take your order, find and vet the producers, aggregate, check, store, pay and ship. You sign one contract with us and have one sourcing lead accountable for the result.'],
  ['What is your minimum order?','For most commodities we work from one 20ft container. Smaller trial lots and samples are possible, so tell us what you need in the request form.'],
  ['How do payments work?','Orders are paid in milestones, typically a deposit on contract, a second payment after quality checks with photos and lab results, and the balance against shipping documents. We pay farmers and SMEs locally.'],
  ['Can I use my own inspection agency?','Yes. You can appoint any independent inspection company to sample and witness loading. We also share our own moisture readings, grading results and lab reports for every lot.'],
  ['Which export documents do you handle?','Phytosanitary certificate, certificate of origin, fumigation certificate, NXP and NEPC registration, packing list, commercial invoice and bill of lading. Organic or other certificates can be arranged where the supply allows.'],
  ['Can you source products that are not on your list?','Yes. That is a core part of the service. Describe the product, grade and volume in the form and we will tell you within 48 hours whether we can source it and on what timeline.'],
  ['Which countries do you ship to?','Anywhere a commercial shipping line reaches. We quote FOB Lagos by default and CIF or CFR to your port on request.']
];

/* ---- helpers ---- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const icon = (id, cls = 'ic') => `<svg class="${cls}"><use href="#${id}"/></svg>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- split headings into letters ---- */
$$('[data-split]').forEach(el => {
  let d = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(word => {
          if (!word) return;
          if (/^\s+$/.test(word)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          [...word].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--d', d++); s.textContent = c; w.append(s); });
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
});

/* ---- render sections ---- */
$('#hubTrack').innerHTML = [...HUBS, ...HUBS].map(([s, p]) => `<span>${icon('mark')}<b>${s}</b> ${p}</span>`).join('');

$('#products').innerHTML = PRODUCTS.map(p => `
  <article class="pcard" data-cat="${p.cat}">
    <div class="pimg">
      <img src="assets/img/${p.img}" alt="${p.alt}" loading="lazy">
      <span class="pglyph">${icon(p.glyph)}</span>
      <span class="porigin">${icon('i-pin')}${p.origin}</span>
    </div>
    <div class="pbody">
      <h3 class="pname">${p.name}</h3>
      <span class="plocal">${p.local}</span>
      <ul class="pspecs">${p.specs.map(s => `<li>${s}</li>`).join('')}</ul>
      <div class="pfoot"><small>HS ${p.hs}</small><a href="#request" class="preq" data-product="${p.id}">Request ${icon('i-arrow')}</a></div>
    </div>
  </article>`).join('') + `
  <article class="pcard pcard-other" data-cat="all">
    <svg class="flake"><use href="#mark"/></svg>
    <div>
      <h3>Not on the list?<br><b>We source it.</b></h3>
      <ul>${ON_REQUEST.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>
    <a href="#request" class="btn btn-lime" data-product="other">Tell us what you need ${icon('i-arrow')}</a>
  </article>`;

$('#steps').insertAdjacentHTML('beforeend', STEPS.map(([ic, t, p, time], i) => `
  <div class="step reveal" style="transition-delay:${i * 80}ms">
    <span class="step-dot"></span>
    <div class="step-card">
      <span class="step-num">STEP 0${i + 1}</span>
      ${icon(ic)}
      <h3>${t}</h3><p>${p}</p>
      <span class="step-time">${time}</span>
    </div>
  </div>`).join(''));

$('#faqList').innerHTML = FAQS.map(([q, a], i) => `
  <div class="faq-item${i === 0 ? ' open' : ''}">
    <button class="faq-q" aria-expanded="${i === 0}">${q}${icon('i-plus')}</button>
    <div class="faq-a"><div><p>${a}</p></div></div>
  </div>`).join('');
$$('.faq-q').forEach(b => b.addEventListener('click', () => {
  const item = b.parentElement, open = !item.classList.contains('open');
  $$('.faq-item').forEach(x => { x.classList.remove('open'); $('.faq-q', x).setAttribute('aria-expanded', 'false'); });
  if (open) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
}));

/* ---- compare switch ---- */
const compareCard = $('.compare'), sw = $('.switch');
function setMode(mode) {
  sw.dataset.mode = mode; compareCard.dataset.mode = mode;
  $$('.switch button').forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  $('#compareList').innerHTML = COMPARE[mode].map(([ic, b, s], i) =>
    `<li class="swap" style="--i:${i}"><span class="ci">${icon(ic)}</span><div><b>${b}</b><small>${s}</small></div></li>`).join('');
}
$$('.switch button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
setMode('afrizoon');

/* ---- product filters ---- */
$$('#filters .chip').forEach(c => c.addEventListener('click', () => {
  $$('#filters .chip').forEach(x => x.classList.toggle('on', x === c));
  const f = c.dataset.f; let i = 0;
  $$('.pcard').forEach(card => {
    const show = f === 'all' || card.dataset.cat === f || card.dataset.cat === 'all';
    card.classList.toggle('hide', !show);
    card.classList.remove('pop'); void card.offsetWidth;
    if (show) { card.style.setProperty('--i', i++); card.classList.add('pop'); }
  });
}));

/* ---- estimator ---- */
const estSel = $('#estCommodity'), estQty = $('#estQty');
estSel.innerHTML = PRODUCTS.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
let estTerm = 'FOB';
function estimate() {
  const p = PRODUCTS.find(x => x.id === estSel.value), q = +estQty.value;
  const n = Math.max(1, Math.ceil(q / p.load));
  const pct = (q - estQty.min) / (estQty.max - estQty.min) * 100;
  estQty.style.setProperty('--p', pct + '%');
  $('#estQtyOut').textContent = q + ' MT';
  $('#estCont').textContent = `${n} × 20ft`;
  const extra = estTerm === 'CIF' ? 3 : 0, big = q > 150 ? 2 : 0;
  $('#estLead').textContent = `${p.lead[0] + big + extra} to ${p.lead[1] + big + extra} weeks`;
  $('#estFoot').textContent = `About ${p.load} MT fits a 20ft container when bagged. ${estTerm === 'CIF' ? 'Includes typical sea transit.' : 'Ready for loading at Lagos.'} Approximate only.`;
}
estSel.addEventListener('change', estimate);
estQty.addEventListener('input', estimate);
$$('#estTerms button').forEach(b => b.addEventListener('click', () => {
  $$('#estTerms button').forEach(x => x.classList.toggle('on', x === b)); estTerm = b.dataset.t; estimate();
}));
estimate();
$('#estCta').addEventListener('click', () => {
  selectProduct(estSel.value);
  $('#fQty').value = estQty.value; $('#fUnit').value = 'Metric tonnes';
  $('#fTerms').value = estTerm === 'FOB' ? 'FOB Lagos' : 'CIF';
});

/* ---- request form ---- */
const pick = $('#pick');
pick.innerHTML = PRODUCTS.map(p => `<button type="button" data-id="${p.id}">${icon(p.glyph)}${p.short}</button>`).join('')
  + `<button type="button" data-id="other">${icon('i-plus')}Something else</button>`;
const chosen = new Set();
function renderPick() {
  $$('#pick button').forEach(b => b.classList.toggle('on', chosen.has(b.dataset.id)));
  $('#otherWrap').hidden = !chosen.has('other');
}
function selectProduct(id) { chosen.clear(); chosen.add(id); renderPick(); go(0); }
pick.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  chosen.has(b.dataset.id) ? chosen.delete(b.dataset.id) : chosen.add(b.dataset.id); renderPick();
});
document.addEventListener('click', e => {
  const a = e.target.closest('[data-product]'); if (a) selectProduct(a.dataset.product);
});
$$('.seg-light button').forEach(b => b.addEventListener('click', () => $$('button', b.parentElement).forEach(x => x.classList.toggle('on', x === b))));

const steps = $$('.fstep'); let cur = 0;
function go(i) {
  cur = i;
  steps.forEach((s, k) => s.classList.toggle('on', k === i));
  $$('.fp').forEach((f, k) => { f.classList.toggle('on', k === i); f.classList.toggle('ok', k < i); });
  $('#fpFill').style.width = ((i + 1) / 3 * 100) + '%';
  $('#fBack').hidden = i === 0; $('#fNext').hidden = i === 2; $('#fSubmit').hidden = i !== 2;
  $('#fError').textContent = '';
}
function validate(i) {
  let msg = '';
  $$('.bad', steps[i]).forEach(x => x.classList.remove('bad'));
  if (i === 0) {
    if (!chosen.size) msg = 'Pick at least one product.';
    else if (chosen.has('other') && !$('#fOther').value.trim()) { $('#fOther').classList.add('bad'); msg = 'Tell us the product name.'; }
  } else {
    $$('[required]', steps[i]).forEach(f => {
      const bad = f.type === 'checkbox' ? !f.checked : !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      if (bad) { if (f.type !== 'checkbox') f.classList.add('bad'); msg = msg || (f.type === 'checkbox' ? 'Please tick the consent box.' : 'Please complete the highlighted fields.'); }
    });
  }
  $('#fError').textContent = msg; return !msg;
}
$('#fNext').addEventListener('click', () => { if (validate(cur)) go(cur + 1); });
$('#fBack').addEventListener('click', () => go(cur - 1));
$$('.fp').forEach(f => f.addEventListener('click', () => { const t = +f.dataset.go; if (t < cur || [...Array(t).keys()].every(k => validate(k))) go(t); }));

function collect() {
  const names = [...chosen].map(id => id === 'other' ? $('#fOther').value.trim() : PRODUCTS.find(p => p.id === id).name);
  const v = id => $(id).value.trim();
  return {
    products: names.join(', '), specification: v('#fSpec'), packaging: v('#fPack'), samples: v('#fSample'),
    quantity: `${v('#fQty')} ${v('#fUnit')}`, frequency: $('.seg-light .on').textContent,
    destination: v('#fPort'), incoterm: v('#fTerms'), target_date: v('#fDate'), target_price: v('#fBudget'),
    documents: $$('[name=docs]:checked').map(x => x.value).join(', '),
    name: v('#fName'), company: v('#fCompany'), email: v('#fEmail'), phone: v('#fPhone'), country: v('#fCountry'), notes: v('#fNotes')
  };
}
function summary(ref, d) {
  return `Sourcing request ${ref}\n\nProducts: ${d.products}\nSpecification: ${d.specification || '-'}\nPackaging: ${d.packaging || '-'}\nSamples: ${d.samples}\nQuantity: ${d.quantity} (${d.frequency})\nDestination: ${d.destination}\nIncoterm: ${d.incoterm}\nTarget delivery: ${d.target_date || '-'}\nTarget price: ${d.target_price || '-'}\nDocuments: ${d.documents || '-'}\n\nName: ${d.name}\nCompany: ${d.company}\nEmail: ${d.email}\nPhone: ${d.phone || '-'}\nCountry: ${d.country}\nNotes: ${d.notes || '-'}`;
}
$('#reqForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!validate(2)) return;
  const d = collect();
  const ref = 'AFZ-' + new Date().toISOString().slice(2, 7).replace('-', '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const text = summary(ref, d);
  const btn = $('#fSubmit'); btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
  let sent = false;
  if (CONFIG.formEndpoint) {
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ reference: ref, ...d, _subject: `Sourcing request ${ref}` }) });
      sent = r.ok;
    } catch (_) {}
  }
  btn.disabled = false; btn.firstChild.textContent = 'Send request ';
  $('#refId').textContent = ref;
  const acts = [];
  if (!sent) acts.push(`<a class="btn btn-dark" href="mailto:${CONFIG.email}?subject=${encodeURIComponent('Sourcing request ' + ref)}&body=${encodeURIComponent(text)}">${icon('i-mail')}Send by email</a>`);
  if (CONFIG.whatsapp) acts.push(`<a class="btn btn-lime" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}">${icon('i-whatsapp')}Send on WhatsApp</a>`);
  $('#doneActions').innerHTML = acts.join('');
  $('#formDone .form-done p, #formDone p').innerHTML = sent
    ? `Your reference is <b>${ref}</b>. A sourcing lead will reply within 48 hours.`
    : `Your reference is <b>${ref}</b>. Tap below to send it to our sourcing team, and a lead will reply within 48 hours.`;
  $('#formDone').hidden = false;
});
$('#newReq').addEventListener('click', () => { $('#reqForm').reset(); chosen.clear(); renderPick(); $('#formDone').hidden = true; go(0); });

/* contact links */
$$('[data-email]').forEach(a => { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });
$('#year').textContent = new Date().getFullYear();

/* ---- nav: hide on scroll down, active link, mobile menu ---- */
const nav = $('#nav'); let lastY = 0;
const burger = $('#burger'), menu = $('#mobileMenu');
burger.addEventListener('click', () => { const o = !menu.classList.contains('open'); menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; });
$$('#mobileMenu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = ''; }));

/* ---- reveals & counters ---- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  $$('[data-count]', e.target).forEach(n => {
    const to = +n.dataset.count, t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1400); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}), { threshold: .18, rootMargin: '0px 0px -40px 0px' });
$$('.reveal, [data-split], .q-checks').forEach(el => io.observe(el));

/* ---- scroll-driven effects ---- */
const heroImg = $('[data-parallax] img'), promiseImg = $('[data-parallax-img]');
const stepsEl = $('#steps'), fill = $('#stepsFill');
const sections = $$('main section[id]'), links = $$('.nav-links a');
function onScroll() {
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle('hide', y > lastY && y > 400 && !menu.classList.contains('open')); lastY = y;
  if (!reduce) {
    if (y < vh * 1.2) heroImg.style.translate = `0 ${y * .18}px`;
    const pr = promiseImg.closest('.promise-card').getBoundingClientRect();
    if (pr.bottom > 0 && pr.top < vh) promiseImg.style.translate = `0 ${(pr.top - vh / 2) * -.12}px`;
  }
  const r = stepsEl.getBoundingClientRect();
  const k = Math.min(1, Math.max(0, (vh * .8 - r.top) / (r.height + vh * .2)));
  fill.style.width = k * 100 + '%';
  $$('.step', stepsEl).forEach((s, i) => s.classList.toggle('lit', k >= (i / 5) * .92));
  let cur = '';
  sections.forEach(s => { if (s.getBoundingClientRect().top < vh * .4) cur = s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}
addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
onScroll();
