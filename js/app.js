/* ================= Afrizoon site ================= */

/* ---- Settings: fill these in before launch ---- */
const CONFIG = {
  email: 'hello@afrizoon.com',   // where sourcing requests go
  whatsapp: '',                  // international format, digits only, e.g. '2348012345678'
  formEndpoint: ''               // optional: a Formspree / Getform URL to receive requests directly
};

/* ---- Content ---- */
const PRODUCTS = [
  { id:'ginger', short:'Ginger', name:'Dried split ginger', local:'Chitta', cat:'spice', catName:'Spice', img:'ginger.jpg',
    origin:'Southern Kaduna', hs:'0910.11', specs:['Moisture ≤ 10%','Split or whole','Admixture ≤ 1%'], load:13, lead:[4,6], alt:'Pile of fresh ginger rhizomes' },
  { id:'charcoal', short:'Charcoal', name:'Hardwood charcoal', local:'Restaurant grade', cat:'energy', catName:'Energy', img:'charcoal.jpg',
    origin:'Oyo, Kwara, Niger', hs:'4402.90', specs:['Fixed carbon 75%+','Moisture ≤ 8%','4 to 20 cm'], load:10, lead:[3,5], alt:'Close up of lump hardwood charcoal' },
  { id:'moringa', short:'Moringa', name:'Moringa leaves & powder', local:'Zogale', cat:'botanical', catName:'Botanical', img:'moringa.jpg',
    origin:'Kano, Kaduna, Oyo', hs:'1211.90', specs:['Shade dried','Moisture ≤ 7%','Leaf or 80 mesh'], load:8, lead:[4,6], alt:'Hand holding a bowl of dried moringa leaves' },
  { id:'hibiscus', short:'Hibiscus (Zobo)', name:'Dried hibiscus flower', local:'Zobo', cat:'botanical', catName:'Botanical', img:'hibiscus.jpg',
    origin:'Kano, Jigawa, Katsina', hs:'1211.90', specs:['Whole calyx','Moisture ≤ 12%','Sorted, sieved'], load:9, lead:[3,5], alt:'Heap of deep red dried hibiscus calyces' },
  { id:'cassava', short:'Cassava chips', name:'Dried cassava chips', local:'Kpokpo', cat:'tuber', catName:'Tuber', img:'cassava.jpg',
    origin:'Benue, Ogun, Kogi', hs:'0714.10', specs:['Moisture ≤ 13%','Starch 65%+','Sun or oven dried'], load:14, lead:[3,5], alt:'White dried cassava chips' },
  { id:'cashew', short:'Cashew nuts', name:'Raw cashew nuts', local:'RCN & kernels', cat:'nut', catName:'Nut', img:'cashew.jpg',
    origin:'Kogi, Oyo, Enugu', hs:'0801.31', specs:['KOR 46 to 50 lbs','Nut count ≤ 200/kg','Moisture ≤ 10%'], load:17, lead:[4,7], alt:'Raw cashew nuts in their shells' },
  { id:'tigernut', short:'Tiger nuts', name:'Tiger nuts', local:'Aya', cat:'nut', catName:'Nut', img:'tigernut.jpg',
    origin:'Kano, Katsina, Niger', hs:'0714.90', specs:['Yellow or brown','Moisture ≤ 10%','Machine cleaned'], load:18, lead:[3,5], alt:'Dried tiger nuts close up' }
];
const ON_REQUEST = ['Sesame seeds','Shea butter','Gum arabic','Dried chilli','Soybeans','Cocoa beans','Palm kernel','Black soap','Garri','Crafts'];
const HUBS = [['Kaduna','ginger'],['Kano','hibiscus'],['Oyo','cashew'],['Benue','cassava'],['Kogi','cashew'],['Katsina','tiger nuts'],['Jigawa','hibiscus'],['Kwara','charcoal'],['Ogun','cassava'],['Niger','tiger nuts'],['Enugu','cashew'],['Plateau','moringa'],['Ghana','shea'],["Côte d'Ivoire",'cashew']];
const PARTNERS = [
  ['Maersk','Shipping line','wide'],['MSC','Shipping line','wide'],['CMA CGM','Shipping line','wide'],['Hapag-Lloyd','Shipping line',''],
  ['COSCO Shipping','Shipping line',''],['ONE','Shipping line','wide'],['Grimaldi','Shipping line','serif'],['DHL','Courier, samples','wide'],
  ['FedEx','Courier, samples',''],['UPS','Courier, samples','wide'],['SGS','Inspection','wide'],['Intertek','Inspection',''],
  ['Bureau Veritas','Inspection','serif'],['Cotecna','Inspection',''],['Lekki Deep Sea Port','Port of loading',''],['Apapa','Port of loading','serif'],
  ['Tin Can Island','Port of loading',''],['Onne','Port of loading','serif']
];
const GALLERY = [
  ['drying.jpg','Farm gate','Aggregating at the source','We buy from vetted farmer clusters and dry produce on clean, raised surfaces.','Farmer spreading beans to dry'],
  ['hand-beans.jpg','Sorting','Sorted by hand','Lots are picked over for stones, husks and damaged pieces before bagging.','Hand lifting dried beans to inspect them'],
  ['moisture-meter.jpg','Quality','Tested lot by lot','Moisture is metered against your spec, and samples go to the lab.','Moisture meter and scale'],
  ['warehouse-bag.jpg','Packing','Bagged to your spec','Jute, PP or kraft, weighed, sewn and marked with your lot codes.','Workers opening and filling jute sacks'],
  ['warehouse-load.jpg','Storage','Stored dry and counted','Stock sits in ventilated warehouses near the source, counted and logged.','Team carrying sacks in a warehouse'],
  ['charcoal-bags.jpg','Aggregation','Bulked in our hubs','Small lots from many producers become one consistent export volume.','Rows of filled charcoal bags in a yard'],
  ['port-lekki.jpg','Export','Loaded at Lagos ports','Containers are stuffed, sealed and moved to Lekki, Apapa or Tin Can.','Aerial view of Lekki Deep Sea Port']
];
const COMPARE = {
  afrizoon: [
    ['One sourcing lead, start to finish','A named person who answers for your order'],
    ['Suppliers visited and contracted','We aggregate from vetted farmer clusters and SMEs'],
    ['Checked before you pay more','Moisture, grade and lab results per lot'],
    ['Pay against milestones','Funds released as each check is passed'],
    ['Paperwork and freight included','FOB or CIF, documents filed for you']
  ],
  market: [
    ['You manage many sellers','Dozens of chats, no single owner'],
    ['Unverified listings','Profiles you cannot visit or check'],
    ['Quality is your problem','You learn what arrived when it arrives'],
    ['Money upfront to strangers','Little recourse if it goes wrong'],
    ['Find your own forwarder','Documents and freight left to you']
  ]
};
const STEPS = [
  ['Share your brief','Product, spec, volume, destination. Use the form or WhatsApp.','Day 1'],
  ['Source & sample','We match vetted farmers and SMEs and courier samples to you.','7 to 10 days'],
  ['Quality check','Lots are metered, sorted and lab tested against your spec.','Every lot'],
  ['Aggregate & store','Goods are bulked, bagged and kept dry near the source.','1 to 3 weeks'],
  ['Pay safely','Milestone payments released only when checks are passed.','Per milestone'],
  ['Document & ship','Permits, inspection, container stuffing and freight to your port.','FOB or CIF']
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
const ARW = '<svg viewBox="0 0 24 24"><use href="#i-arrow"/></svg><svg viewBox="0 0 24 24"><use href="#i-arrow"/></svg>';
const arrows = (root = document) => $$('i.arw:empty', root).forEach(i => (i.innerHTML = ARW));
const marks = () => {}; // point markers are plain CSS dots
const G = window.gsap, ST = window.ScrollTrigger;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const anim = !!(G && ST) && !REDUCE;
if (G && ST) G.registerPlugin(ST);

/* ================= Render ================= */
const pt = PARTNERS.map(([n, k, c]) => `<span class="pt ${c}"><b>${n}</b><small>${k}</small></span>`).join('');
$('#partnerTrack').innerHTML = pt + pt;
const hb = HUBS.map(([s, p]) => `<span class="hub"><i class="gm"></i><b>${s}</b> ${p}</span>`).join('');
$('#hubTrack').innerHTML = hb + hb;
$('#groundTrack').innerHTML = GALLERY.map(([img, tag, t, d, alt]) => `<article class="gcard"><img src="assets/img/${img}" alt="${alt}" loading="lazy"><span class="tag">${tag}</span><i class="gm"></i><h3>${t}</h3><p>${d}</p></article>`).join('');

$('#products').innerHTML = PRODUCTS.map(p => `
  <article class="pcard" data-cat="${p.cat}" data-tilt>
    <div class="pimg">
      <img src="assets/img/${p.img}" alt="${p.alt}" loading="lazy">
      <span class="pcat">${p.catName}</span>
      <span class="porigin">${p.origin}</span>
    </div>
    <div class="pbody">
      <h3 class="pname">${p.name}</h3>
      <span class="plocal">${p.local}</span>
      <ul class="pspecs">${p.specs.map(s => `<li>${s}</li>`).join('')}</ul>
      <div class="pfoot"><small>HS ${p.hs}</small><a href="#request" class="preq" data-product="${p.id}">Request <i class="arw"></i></a></div>
    </div>
  </article>`).join('') + `
  <article class="pcard pcard-other" data-cat="all">
    <svg class="flake"><use href="#flake"/></svg>
    <div><h3>Not on the list?<br><b>We source it.</b></h3><ul>${ON_REQUEST.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <a href="#request" class="btn btn-lime" data-product="other">Tell us what you need <i class="arw"></i></a>
  </article>`;

$('#steps').insertAdjacentHTML('beforeend', STEPS.map(([t, p, time], i) => `
  <div class="step" data-reveal>
    <span class="step-dot"></span>
    <div class="step-card"><i class="gm"></i><h3>${t}</h3><p>${p}</p><span class="step-time">${time}</span></div>
  </div>`).join(''));

$('#faqList').innerHTML = FAQS.map(([q, a], i) => `
  <div class="faq-item${i === 0 ? ' open' : ''}" data-reveal>
    <button class="faq-q" aria-expanded="${i === 0}">${q}<span class="pm"></span></button>
    <div class="faq-a"><div><p>${a}</p></div></div>
  </div>`).join('');
$$('.faq-q').forEach(b => b.addEventListener('click', () => {
  const item = b.parentElement, open = !item.classList.contains('open');
  $$('.faq-item').forEach(x => { x.classList.remove('open'); $('.faq-q', x).setAttribute('aria-expanded', 'false'); });
  if (open) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  setTimeout(() => ST && ST.refresh(), 600);
}));

/* compare switch */
const compareCard = $('.compare'), sw = $('.switch');
function setMode(mode, first) {
  sw.dataset.mode = mode; compareCard.dataset.mode = mode;
  $$('.switch button').forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  $('#compareList').innerHTML = COMPARE[mode].map(([b, s], i) => `<li><i class="gm"></i><div><b>${b}</b><small>${s}</small></div></li>`).join('');
  marks($('#compareList'));
  if (anim && !first) G.from('#compareList li', { x: mode === 'afrizoon' ? 40 : -40, opacity: 0, duration: .7, ease: 'expo.out', stagger: .06 });
}
$$('.switch button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
setMode('afrizoon', true);

/* product filters */
$$('#filters .chip').forEach(c => c.addEventListener('click', () => {
  $$('#filters .chip').forEach(x => x.classList.toggle('on', x === c));
  const f = c.dataset.f, shown = [];
  $$('.pcard').forEach(card => {
    const show = f === 'all' || card.dataset.cat === f || card.dataset.cat === 'all';
    card.classList.toggle('hide', !show); if (show) shown.push(card);
  });
  if (anim) G.fromTo(shown, { y: 30, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .8, ease: 'expo.out', stagger: .06, clearProps: 'transform' });
  ST && ST.refresh();
}));

/* estimator */
const estSel = $('#estCommodity'), estQty = $('#estQty');
estSel.innerHTML = PRODUCTS.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
let estTerm = 'FOB';
function estimate() {
  const p = PRODUCTS.find(x => x.id === estSel.value), q = +estQty.value;
  const n = Math.max(1, Math.ceil(q / p.load));
  estQty.style.setProperty('--p', (q - estQty.min) / (estQty.max - estQty.min) * 100 + '%');
  $('#estQtyOut').textContent = q + ' MT';
  $('#estCont').textContent = `${n} × 20ft`;
  const extra = (estTerm === 'CIF' ? 3 : 0) + (q > 150 ? 2 : 0);
  $('#estLead').textContent = `${p.lead[0] + extra} to ${p.lead[1] + extra} weeks`;
  $('#estFoot').textContent = `About ${p.load} MT fits a 20ft container when bagged. ${estTerm === 'CIF' ? 'Includes typical sea transit.' : 'Ready for loading at Lagos.'} Approximate only.`;
}
estSel.addEventListener('change', estimate);
estQty.addEventListener('input', estimate);
$$('#estTerms button').forEach(b => b.addEventListener('click', () => { $$('#estTerms button').forEach(x => x.classList.toggle('on', x === b)); estTerm = b.dataset.t; estimate(); }));
estimate();
$('#estCta').addEventListener('click', () => {
  selectProduct(estSel.value);
  $('#fQty').value = estQty.value; $('#fUnit').value = 'Metric tonnes';
  $('#fTerms').value = estTerm === 'FOB' ? 'FOB Lagos' : 'CIF';
});

/* ================= Request form ================= */
const pick = $('#pick');
pick.innerHTML = PRODUCTS.map(p => `<button type="button" data-id="${p.id}"><img src="assets/img/${p.img}" alt="" loading="lazy">${p.short}</button>`).join('')
  + `<button type="button" data-id="other"><span class="pk-other">+</span>Something else</button>`;
const chosen = new Set();
function renderPick() { $$('#pick button').forEach(b => b.classList.toggle('on', chosen.has(b.dataset.id))); $('#otherWrap').hidden = !chosen.has('other'); }
function selectProduct(id) { chosen.clear(); chosen.add(id); renderPick(); go(0); }
pick.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; chosen.has(b.dataset.id) ? chosen.delete(b.dataset.id) : chosen.add(b.dataset.id); renderPick(); });
document.addEventListener('click', e => { const a = e.target.closest('[data-product]'); if (a) selectProduct(a.dataset.product); });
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
  $('#fError').textContent = msg;
  if (msg && anim) G.fromTo('#fError', { x: -6 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' });
  return !msg;
}
$('#fNext').addEventListener('click', () => { if (validate(cur)) go(cur + 1); });
$('#fBack').addEventListener('click', () => go(cur - 1));
$$('.fp').forEach(f => f.addEventListener('click', () => { const t = +f.dataset.go; if (t < cur || [...Array(t).keys()].every(k => validate(k))) go(t); }));

function collect() {
  const v = id => $(id).value.trim();
  return {
    products: [...chosen].map(id => id === 'other' ? v('#fOther') : PRODUCTS.find(p => p.id === id).name).join(', '),
    specification: v('#fSpec'), packaging: v('#fPack'), samples: v('#fSample'),
    quantity: `${v('#fQty')} ${v('#fUnit')}`, frequency: $('.seg-light .on').textContent,
    destination: v('#fPort'), incoterm: v('#fTerms'), target_date: v('#fDate'), target_price: v('#fBudget'),
    documents: $$('[name=docs]:checked').map(x => x.value).join(', '),
    name: v('#fName'), company: v('#fCompany'), email: v('#fEmail'), phone: v('#fPhone'), country: v('#fCountry'), notes: v('#fNotes')
  };
}
const summary = (ref, d) => `Sourcing request ${ref}\n\nProducts: ${d.products}\nSpecification: ${d.specification || '-'}\nPackaging: ${d.packaging || '-'}\nSamples: ${d.samples}\nQuantity: ${d.quantity} (${d.frequency})\nDestination: ${d.destination}\nIncoterm: ${d.incoterm}\nTarget delivery: ${d.target_date || '-'}\nTarget price: ${d.target_price || '-'}\nDocuments: ${d.documents || '-'}\n\nName: ${d.name}\nCompany: ${d.company}\nEmail: ${d.email}\nPhone: ${d.phone || '-'}\nCountry: ${d.country}\nNotes: ${d.notes || '-'}`;
$('#reqForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!validate(2)) return;
  const d = collect();
  const ref = 'AFZ-' + new Date().toISOString().slice(2, 7).replace('-', '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const btn = $('#fSubmit'), lbl = $('.lbl', btn); btn.disabled = true; lbl.textContent = 'Sending…';
  let sent = false;
  if (CONFIG.formEndpoint) {
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ reference: ref, ...d, _subject: `Sourcing request ${ref}` }) });
      sent = r.ok;
    } catch (_) {}
  }
  btn.disabled = false; lbl.textContent = 'Send request';
  const text = summary(ref, d), acts = [];
  if (!sent) acts.push(`<a class="btn btn-dark" href="mailto:${CONFIG.email}?subject=${encodeURIComponent('Sourcing request ' + ref)}&body=${encodeURIComponent(text)}"><svg class="ic"><use href="#i-mail"/></svg>Send by email</a>`);
  if (CONFIG.whatsapp) acts.push(`<a class="btn btn-lime" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}"><svg class="ic"><use href="#i-chat"/></svg>Send on WhatsApp</a>`);
  $('#doneActions').innerHTML = acts.join('');
  $('#doneMsg').innerHTML = sent
    ? `Your reference is <b>${ref}</b>. A sourcing lead will reply within 48 hours.`
    : `Your reference is <b>${ref}</b>. Tap below to send it to our sourcing team, and a lead will reply within 48 hours.`;
  $('#formDone').hidden = false;
});
$('#newReq').addEventListener('click', () => { $('#reqForm').reset(); chosen.clear(); renderPick(); $('#formDone').hidden = true; go(0); });

$$('[data-email]').forEach(a => { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });
$('#year').textContent = new Date().getFullYear();
arrows(); marks();

/* ================= Nav ================= */
const nav = $('#nav'), burger = $('#burger'), menu = $('#mobileMenu');
let lenis = null;
function toggleMenu(o) {
  menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o);
  document.body.style.overflow = o ? 'hidden' : ''; if (lenis) o ? lenis.stop() : lenis.start();
  if (o && anim) G.from('.mobile-menu > a', { yPercent: 60, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out', delay: .15 });
}
burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
$$('#mobileMenu a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), { passive: true });

/* typewriter on the light hero line */
function typewriter() {
  const el = $('.tw'); if (!el) return;
  const words = JSON.parse(el.dataset.words); let wi = 0, ci = words[0].length, del = true;
  const size = () => {
    const m = document.createElement('span'); m.className = 'tw'; m.style.cssText = 'position:absolute;visibility:hidden;width:auto';
    el.parentElement.append(m);
    const w = Math.max(...words.map(x => { m.textContent = x; return m.getBoundingClientRect().width; }));
    m.remove(); el.style.width = Math.ceil(w + 8) + 'px';
  };
  size(); addEventListener('resize', size); document.fonts && document.fonts.ready.then(size);
  const step = () => {
    const w = words[wi];
    if (del) { ci--; el.textContent = w.slice(0, ci); if (ci <= 0) { del = false; wi = (wi + 1) % words.length; return setTimeout(step, 350); } setTimeout(step, 40); }
    else { ci++; el.textContent = words[wi].slice(0, ci); if (ci >= words[wi].length) { del = true; return setTimeout(step, 2300); } setTimeout(step, 80 + Math.random() * 50); }
  };
  setTimeout(step, 2600);
}

/* ================= Motion ================= */
function splitWords(el) {
  if (el.dataset.splitDone) return; el.dataset.splitDone = 1;
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.append(' '); return; }
        const line = document.createElement('span'); line.className = 'split-line';
        const w = document.createElement('span'); w.className = 'split-word'; w.textContent = t;
        line.append(w); frag.append(line);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && !n.classList.contains('tw')) walk(n);
  });
  walk(el);
}
const counters = root => $$('[data-count]', root).forEach(n => {
  const o = { v: 0 }; G.to(o, { v: +n.dataset.count, duration: 1.6, ease: 'power3.out', onUpdate: () => (n.textContent = Math.round(o.v)) });
});

function finishLoad() {
  document.body.classList.remove('loading');
  const pre = $('#preloader'); if (pre) pre.remove();
}

if (!anim) {
  finishLoad();
  $$('[data-count]').forEach(n => (n.textContent = n.dataset.count));
  $$('.meter').forEach(m => m.style.setProperty('--v', m.dataset.v));
  $('.tracker-bar i').style.width = '82%';
  typewriter();
  const lit = () => { const s = $('#steps').getBoundingClientRect(); $$('.step').forEach((x, i) => x.classList.toggle('lit', s.top < innerHeight * .7 - i * 30)); };
  addEventListener('scroll', lit, { passive: true });
} else {
  /* smooth scroll */
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ST.update);
    G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const id = a.getAttribute('href'); const t = id.length > 1 ? $(id) : null;
      if (t || id === '#top') { e.preventDefault(); lenis.scrollTo(id === '#top' ? 0 : t, { offset: -90, duration: 1.4 }); }
    });
  }

  /* split headings */
  $$('[data-split], [data-hsplit]').forEach(splitWords);
  $$('[data-fill]').forEach(splitWords);
  G.set('.hero h1 .split-word', { yPercent: 115 });
  G.set('.hero h1 .thin', { opacity: 0, y: 30 });
  G.set('[data-hero-fade]', { opacity: 0, y: 30 });
  G.set('.tracker', { opacity: 0, y: 40 });
  G.set('.hero-card', { clipPath: 'inset(7% 5% 7% 5% round 48px)' });
  G.set('#heroImg', { scale: 1.3 });

  /* preloader, then hero intro */
  const tl = G.timeline({ onComplete: typewriter });
  tl.from('.pre-mark', { scale: .3, rotate: -180, opacity: 0, duration: .9, ease: 'back.out(1.6)' })
    .from('.pre-word span', { yPercent: 110, duration: .8, ease: 'expo.out' }, '-=.5')
    .to('.pre-line i', { width: '100%', duration: 1, ease: 'power2.inOut' }, '-=.4')
    .to('.pre-mark', { rotate: 120, duration: .8, ease: 'expo.inOut' }, '-=.6')
    .to('#preloader', { yPercent: -100, duration: 1, ease: 'expo.inOut', onComplete: finishLoad })
    .to('.hero-card', { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.4, ease: 'expo.out' }, '-=.55')
    .to('#heroImg', { scale: 1, duration: 2.2, ease: 'expo.out' }, '<')
    .to('.hero h1 .thin', { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, '<.25')
    .to('.hero h1 .split-word', { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: .06 }, '<.1')
    .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .1 }, '<.2')
    .to('.tracker', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' }, '<.1')
    .fromTo('.tracker-bar i', { width: 0 }, { width: '82%', duration: 1.8, ease: 'expo.inOut' }, '<.3');

  /* hero scroll: photo drifts, copy lifts */
  G.to('#heroImg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero-card', start: 'top top', end: 'bottom top', scrub: true } });
  G.to('.hero-copy', { y: -60, opacity: .3, ease: 'none', scrollTrigger: { trigger: '.hero-card', start: 'center center', end: 'bottom top', scrub: true } });

  /* section headings: words rise out of a mask */
  $$('[data-split]').forEach(h => G.from($$('.split-word', h), { yPercent: 115, rotate: 4, duration: 1, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%', once: true } }));
  /* statement: words light up as you scroll */
  $$('[data-fill]').forEach(el => G.fromTo($$('.split-word', el), { opacity: .16 }, { opacity: 1, stagger: .12, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: .4 } }));

  /* batch reveals */
  const reveals = $$('[data-reveal]');
  G.set(reveals, { y: 46, opacity: 0 });
  ST.batch(reveals, { start: 'top 92%', once: true, onEnter: b => G.to(b, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .08, overwrite: true, clearProps: 'transform' }) });
  ST.create({ trigger: '.hero-cards', start: 'top 95%', once: true, onEnter: () => counters($('.hero-cards')) });

  /* image parallax inside cards */
  $$('[data-parallax]').forEach(img => G.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  /* cards open from an inset as they enter */
  $$('[data-clip]').forEach(el => G.fromTo(el, { clipPath: 'inset(6% 5% 6% 5% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 34px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: .6 } }));

  /* moving rows: drift on their own, speed up and flip with scroll direction */
  $('.network').classList.add('gsap');
  const rows = $$('.network .marquee').map(m => {
    const dir = +m.dataset.dir, track = $('.marquee-track', m);
    const tw = dir > 0 ? G.to(track, { xPercent: -50, duration: 55, ease: 'none', repeat: -1 })
                       : G.fromTo(track, { xPercent: -50 }, { xPercent: 0, duration: 55, ease: 'none', repeat: -1 });
    return tw;
  });
  ST.create({ trigger: '.network', start: 'top bottom', end: 'bottom top', onUpdate: self => {
    const boost = Math.min(Math.abs(self.getVelocity()) / 220, 6);
    rows.forEach(tw => { G.to(tw, { timeScale: self.direction * (1 + boost), duration: .25, overwrite: true }); G.to(tw, { timeScale: self.direction, duration: 1.2, delay: .25, overwrite: false }); });
  } });
  G.from('.pt', { y: 30, opacity: 0, duration: .9, ease: 'expo.out', stagger: .03, scrollTrigger: { trigger: '.network', start: 'top 85%', once: true } });

  /* gallery: pinned horizontal scroll on large screens */
  ST.matchMedia({
    '(min-width: 901px)': () => {
      const track = $('#groundTrack');
      const dist = () => track.scrollWidth - innerWidth;
      const t = G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#ground', start: 'top top', end: () => '+=' + dist(), pin: '.ground-pin', scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
      $$('.gcard img').forEach(img => G.fromTo(img, { xPercent: 8, scale: 1.18 }, { xPercent: -8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: t, start: 'left right', end: 'right left', scrub: true } }));
    }
  });
  G.from('.gcard', { y: 80, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '#ground', start: 'top 70%', once: true } });
  /* rotating stamp */
  G.to('.stamp', { rotate: 360, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top bottom', end: 'bottom top', scrub: 1 } });

  /* clouds drift with scroll and follow the pointer */
  $$('.aurora').forEach(au => {
    const host = au.parentElement;
    if (host.id !== 'preloader' && host.id !== 'mobileMenu')
      G.fromTo(au, { '--sy': '-24%' }, { '--sy': '24%', ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: .8 } });
    if (FINE) host.addEventListener('mousemove', e => {
      const r = host.getBoundingClientRect();
      G.to(au, { '--mx': ((e.clientX - r.left) / r.width - .5) * 90 + 'px', '--my': ((e.clientY - r.top) / r.height - .5) * 70 + 'px', duration: 1.4, ease: 'power3.out' });
    });
  });

  /* process progress line */
  const stepEls = $$('.step');
  ST.create({ trigger: '#steps', start: 'top 75%', end: 'bottom 55%', scrub: .5,
    onUpdate: s => { G.set('#stepsFill', { width: s.progress * 100 + '%' }); stepEls.forEach((x, i) => x.classList.toggle('lit', s.progress >= i / (stepEls.length - 1) * .95)); } });

  /* quality meters */
  $$('.meter').forEach(m => G.fromTo(m, { '--v': 0 }, { '--v': +m.dataset.v, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: m, start: 'top 92%', once: true } }));

  /* active nav link */
  $$('main section[id]').forEach(s => ST.create({ trigger: s, start: 'top 45%', end: 'bottom 45%',
    onToggle: st => st.isActive && $$('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + s.id)) }));

  /* magnetic buttons and tilting cards */
  if (FINE) {
    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); G.to(el, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' }); });
      el.addEventListener('mouseleave', () => G.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' }));
    });
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); G.to(el, { rotateY: ((e.clientX - r.left) / r.width - .5) * 7, rotateX: -((e.clientY - r.top) / r.height - .5) * 7, transformPerspective: 900, duration: .5, ease: 'power3.out' }); });
      el.addEventListener('mouseleave', () => G.to(el, { rotateY: 0, rotateX: 0, duration: .9, ease: 'power3.out' }));
    });
  }
  addEventListener('load', () => ST.refresh());
}
