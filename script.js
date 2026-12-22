// when!when! — projects, cards, signals and sign-up

// ---- Projects: edit texts here. Add `image: 'images/xyz.jpg'` to show a picture in the card.
const PROJECTS = [
  { num: '01', name: 'COMMONS!COMMONS!', tag: 'Tool', year: '2026', place: 'Global', partners: '—',
    desc: 'A strategic planning tool and software for risk management.',
    long: 'A digital tool for companies, organisations and institutions to examine their systems, strategies and goals against global risks.',
    web: 'https://commonscommons.com',
    image: 'images/commons-futures-cone.jpg', imageAlt: 'The futures cone: from now, through possible, plausible and probable futures, to a preferable future over 20 years' },
  { num: '02', name: 'PEACE Infrastructure', tag: 'Infrastructure', year: '2026', place: 'Global', partners: '—',
    desc: 'Peace treated as structural infrastructure.',
    long: 'A research and design project that treats peace as structural infrastructure, like roads or public health. It maps where the conditions for peace exist, and where they are missing, at the scale of the body, the institution and the city.',
    image: 'images/peace-city.jpg', imageAlt: 'A city square with 1960s buildings, cars and people walking, a minaret in the distance (photo: Brett Jordan, Unsplash)' },
  { num: '03', name: 'Refshaleøen', tag: 'Place', year: '2026', place: 'Copenhagen', partners: 'Cobe Architects',
    desc: 'Systems transformation for a former shipyard district.',
    long: 'Cobe leads a multidisciplinary team developing the structure plan for Refshaleøen, a former shipyard district in Copenhagen. when!when! supports the team with systems transformation.',
    image: 'images/refshaleoen.jpg', imageAlt: 'Refshaleøen then and now: the shipyard with cranes and workshops on the left, the planned district with a harbour bath, trees and housing on the right' },
  { num: '04', name: 'Heterotopias', tag: 'Food', year: '2024–2025', place: 'Sweden', partners: '—',
    desc: 'Prototyping food systems.',
    long: 'A speculative design project that built an interactive prototype of the food systems of 2035, engaging both the public and city administrators.',
    image: 'images/heterotopias.jpg', imageAlt: 'Heterotopias: pockets of possibilities for urban food resilience' },
  { num: '05', name: 'A new school', tag: 'Education', year: '2023–2024', place: 'Tomelilla', partners: 'Tomelilla Municipality, DEAL',
    desc: 'A school built on Doughnut Economics.',
    long: 'A strategy for a 21st-century school built on holistic learning environments and Doughnut Economics, developed with Tomelilla Municipality and DEAL, the Doughnut Economics Action Lab. Winner of Tänk Om-priset 2025.',
    pdf: 'https://heyzine.com/flip-book/fa2af21668.html', web: 'https://doughnuteconomics.org/',
    image: 'images/new-school.jpg', imageAlt: 'Isometric drawing of the school as a system: greenhouse, rainwater, energy, waste, building materials, community and nature, each with a short explanation' },
  { num: '06', name: 'Metacrisis course', tag: 'Learning', year: '2024', place: 'Malmö', partners: '—',
    desc: 'A course for teenagers on the metacrisis.',
    long: 'A course for teenagers on economic systems and how to apply them in everyday life, taught together with global experts.',
    image: 'images/metacrisis.jpg', imageAlt: 'Teenagers gathered around a science experiment in a classroom, taking notes (photo: Nationaal Archief, Unsplash)' },
  { num: '07', name: 'Anon', tag: 'Culture', year: '2023', place: 'Malmö', partners: '—',
    desc: 'A public cultural space about futures & life.',
    long: 'An award-winning public cultural space about future cities, economy and what it means to be human, hosting dialogues on regenerative futures.',
    pdf: 'https://heyzine.com/flip-book/bc65773e42.html#page/1',
    image: 'images/anon.jpg', imageAlt: 'The Anon space in Malmö seen from the street in falling snow, with a cyclist and a pedestrian passing' }
];

// ---- Newsletter: paste the Brevo form's "action" URL here once it exists.
const BREVO_FORM_URL = '';

// ---- Full Signals map (opens in a new tab)
const SIGNALS_MAP_URL = '/signals/';

const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, attrs = {}, text) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text != null) n.textContent = text;
  return n;
};

// ---- Logo: size WHEN!WHEN! so it runs exactly edge to edge
function fitLogo() {
  const a = $('.logo'), span = a.firstElementChild;
  if (!span) return;
  a.style.fontSize = '100px';
  const w = span.getBoundingClientRect().width;
  if (w) a.style.fontSize = (100 * a.clientWidth / w) + 'px';
}
fitLogo();
if (document.fonts) document.fonts.ready.then(fitLogo);
window.addEventListener('resize', fitLogo);

// ---- Modals
let lastFocus = null;
function openModal(id) {
  lastFocus = document.activeElement;
  const m = document.getElementById('modal-' + id);
  m.hidden = false;
  document.body.classList.add('modal-open');
  $('.close-btn', m).focus();
}
function closeModals() {
  document.querySelectorAll('.modal').forEach(m => { m.hidden = true; });
  document.body.classList.remove('modal-open');
  if (lastFocus) lastFocus.focus();
}
document.addEventListener('click', e => {
  const opener = e.target.closest('[data-open]');
  if (opener) { openModal(opener.dataset.open); return; }
  if (e.target.closest('[data-close]')) closeModals();
});
// ---- Image zoom: shows a project image large on the page itself
const zoom = el('div', { class: 'zoom', hidden: '', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Image' });
document.body.append(zoom);
function openZoom(src, alt) {
  zoom.textContent = '';
  const big = el('img', { src, alt });
  const x = el('button', { type: 'button', class: 'zoom-close', 'aria-label': 'Close' }, '×');
  zoom.append(big, x);
  zoom.hidden = false;
  x.focus();
}
function closeZoom() { zoom.hidden = true; zoom.textContent = ''; const z = document.querySelector('.img-zoom'); if (z) z.focus(); }
zoom.addEventListener('click', closeZoom);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !zoom.hidden) { closeZoom(); return; }
  if (e.key === 'Escape') closeModals();
  const open = document.querySelector('.modal:not([hidden])');
  if (open && open.id === 'modal-project') {
    if (e.key === 'ArrowRight') showProject(current + 1);
    if (e.key === 'ArrowLeft') showProject(current - 1);
  }
});

// ---- Project list + card
let current = 0;
const list = $('#project-list');
PROJECTS.forEach((p, i) => {
  const b = el('button', { type: 'button', class: 'project-row', 'aria-haspopup': 'dialog' });
  b.append(
    el('span', { class: 'num' }, p.num),
    el('span', { class: 'name' }, p.name),
    el('span', { class: 'desc' }, p.desc),
    el('span', { class: 'tag' }, p.tag),
    el('span', { class: 'plus', 'aria-hidden': 'true' }, '+')
  );
  b.addEventListener('click', () => { showProject(i); openModal('project'); });
  list.append(b);
});

function showProject(i) {
  const n = PROJECTS.length;
  current = (i + n) % n;
  const p = PROJECTS[current];
  $('#project-kicker').textContent = `Project ${p.num} / ${p.tag}`;
  $('#project-title').textContent = p.name;
  $('#project-desc').textContent = p.desc;
  $('#project-long').textContent = p.long;
  $('#project-year').textContent = p.year;
  $('#project-partners').textContent = p.partners;
  $('#project-place').textContent = p.place;
  const img = $('#project-image');
  img.textContent = '';
  img.classList.toggle('has-img', !!p.image);
  if (p.image) {
    const a = el('button', { type: 'button', class: 'img-zoom', title: 'Show larger', 'aria-label': 'Show image larger' });
    a.append(el('img', { src: p.image, alt: p.imageAlt || p.name }));
    a.addEventListener('click', () => openZoom(p.image, p.imageAlt || p.name));
    img.append(a);
  }
  else img.textContent = '[Project image]';
  const links = $('#project-links');
  links.textContent = '';
  if (p.pdf) links.append(linkOut(p.pdf, 'Read the PDF', '↓', ''));
  if (p.web) links.append(linkOut(p.web, 'Visit website', '↗', 'web'));
  links.hidden = !p.pdf && !p.web;
}
function linkOut(href, label, arrow, cls) {
  const a = el('a', { href, target: '_blank', rel: 'noopener', class: cls }, label + ' ');
  a.append(el('span', { 'aria-hidden': 'true' }, arrow));
  return a;
}
$('#project-prev').addEventListener('click', () => showProject(current - 1));
$('#project-next').addEventListener('click', () => showProject(current + 1));

// ---- Signals: read signals/latest.json (written each Monday). The HTML already holds a copy.
fetch('signals/latest.json', { cache: 'no-cache' })
  .then(r => (r.ok ? r.json() : Promise.reject()))
  .then(data => {
    document.querySelectorAll('[data-signals="label"]').forEach(n => {
      n.textContent = n.classList.contains('week-num') ? data.label.toUpperCase() : data.label;
    });
    document.querySelectorAll('[data-signals="top"]').forEach(n => { n.textContent = data.top; });
    const grid = $('#signal-list');
    grid.textContent = '';
    data.signals.forEach(s => {
      const card = el('a', { class: 'signal' + (s.good ? ' good' : ''), href: SIGNALS_MAP_URL, target: '_blank', rel: 'noopener' });
      const meta = el('span', { class: 'meta' });
      meta.append(el('span', {}, (s.good ? 'Good news · ' : '') + s.area), el('span', {}, s.place));
      card.append(meta, el('span', { class: 'title' }, s.title), el('span', { class: 'more' }, 'Read more →'));
      grid.append(card);
    });
  })
  .catch(() => { /* keep the copy that is already in the page */ });

// Open the email card when arriving with #email
if (location.hash === '#email') openModal('email');

// ---- Sign-up forms
document.querySelectorAll('form.signup').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const note = $('.form-note', form);
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { note.textContent = 'Please check the email address.'; return; }
    if (!BREVO_FORM_URL) {
      note.textContent = 'Sign-up opens soon. Until then, write to jenny@whenwhen.agency.';
      return;
    }
    try {
      const body = new FormData();
      body.append('EMAIL', email);
      await fetch(BREVO_FORM_URL, { method: 'POST', body, mode: 'no-cors' });
      note.textContent = 'Thank you. Check your inbox to confirm.';
      form.reset();
    } catch {
      note.textContent = 'Something went wrong. Please try again.';
    }
  });
});

// Respect "reduce motion": keep the heart still for visitors who ask for less movement
(function () {
  var v = document.querySelector('.heart-video');
  var mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (v && mq && mq.matches) { v.removeAttribute('autoplay'); v.pause(); }
})();
