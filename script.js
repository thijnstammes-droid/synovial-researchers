const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const menuButton = $('.menu-toggle'), navigation = $('.main-nav'), desc = $('meta[name=description]'), header = $('.site-header');
const T = {
  en: { open: 'Open navigation', close: 'Close navigation', title: document.title, desc: desc.content },
  nl: { open: 'Navigatie openen', close: 'Navigatie sluiten', title: 'Synovial Researchers | Knie-biomechanica',
        desc: 'Synovial Researchers onderzoeken de dynamische kniestand vóór en na een moeheidsprotocol met videoanalyse en markerloze houdingsschatting.' }
};
let lang = 'en';

/* Mobile navigation */
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', T[lang][open ? 'close' : 'open']);
}
menuButton.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
$$('a', navigation).forEach(a => a.addEventListener('click', () => setMenu(false)));

/* Language: English text lives in the HTML; Dutch lives in data-nl attributes next to it */
const fmt = (c, v) => v.toFixed(+c.dataset.d || 0).replace('.', lang === 'nl' ? ',' : '.');
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  $$('[data-nl]').forEach(e => { e.dataset.en ??= e.innerHTML; e.innerHTML = l === 'nl' ? e.dataset.nl : e.dataset.en; });
  $$('[data-nl-aria]').forEach(e => { e.dataset.enAria ??= e.getAttribute('aria-label'); e.setAttribute('aria-label', l === 'nl' ? e.dataset.nlAria : e.dataset.enAria); });
  $$('.count').forEach(c => c.textContent = fmt(c, +c.dataset.v));
  $$('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  document.title = T[l].title;
  desc.content = T[l].desc;
  setMenu(navigation.classList.contains('open'));
  try { localStorage.setItem('lang', l); } catch (e) {}
}
$$('.lang-switch button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
let saved; try { saved = localStorage.getItem('lang'); } catch (e) {}
setLang(T[saved] ? saved : ((navigator.language || '').startsWith('nl') ? 'nl' : 'en'));

/* Count-up numbers and scroll reveals */
function run(c) {
  const t0 = performance.now(), to = +c.dataset.v;
  (function f(t) {
    const p = Math.min((t - t0) / 1400, 1);
    c.textContent = fmt(c, to * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (e.target.matches('.count')) run(e.target);
  io.unobserve(e.target);
}), { threshold: .15 });
if (!calm) {
  $$('.section-heading,.two-col>*,.study-card,.method-step,.method-aside,.analysis-strip,.team-card,.affiliation,.results-panel,.results-notes>div,.participant-layout>div').forEach(e => {
    e.classList.add('reveal');
    e.style.setProperty('--d', Math.min([...e.parentNode.children].indexOf(e), 4) * .1 + 's');
    io.observe(e);
  });
  $$('.count').forEach(c => io.observe(c));
}

/* Header shadow, method timeline progress */
const steps = $('.method-steps'), stepEls = $$('.method-step');
function onScroll() {
  header.classList.toggle('scrolled', scrollY > 8);
  const r = steps.getBoundingClientRect(), line = innerHeight * .6;
  steps.style.setProperty('--p', Math.max(0, Math.min(1, (line - r.top) / r.height)));
  stepEls.forEach(s => s.classList.toggle('active', s.getBoundingClientRect().top < line));
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

$('#year').textContent = new Date().getFullYear();
