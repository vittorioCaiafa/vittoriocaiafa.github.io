import { i18n, jobs, projects, skills, marquee, files, techIcons, langFlags, CV_URL, EMAIL } from './content.js';
import { sceneFor } from './art.js';

const root = document.documentElement;
const $ = (sel) => document.querySelector(sel);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } },
};

let lang = root.lang === 'en' ? 'en' : 'es';
const t = () => i18n[lang];
const pick = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), t());

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) if (c) node.append(c);
  return node;
}

function monthsSince([y, m]) {
  const now = new Date();
  return (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m) + 1;
}

function tenure(start) {
  const total = monthsSince(start);
  const y = Math.floor(total / 12);
  const m = total % 12;
  const [yr, yrs, mo, mos] = lang === 'es' ? ['año', 'años', 'mes', 'meses'] : ['yr', 'yrs', 'mo', 'mos'];
  const parts = [];
  if (y) parts.push(`${y} ${y === 1 ? yr : yrs}`);
  if (m || !y) parts.push(`${m} ${m === 1 ? mo : mos}`);
  return parts.join(' ');
}

function formatStart([y, m]) {
  const name = new Date(y, m - 1, 1).toLocaleDateString(lang === 'es' ? 'es-UY' : 'en-US', { month: 'short' });
  return `${name.replace('.', '')} ${y}`;
}

function renderJobs() {
  const ex = t().experience;
  $('#jobs').replaceChildren(...jobs.map((job, i) => {
    const item = ex.items[i];
    return el('li', { class: 'job reveal' }, [
      el('div', { class: 'job-head' }, [
        el('img', { src: job.logo, alt: '', width: '40', height: '40', loading: 'lazy' }),
        el('div', {}, [
          el('h3', { text: item.role }),
          el('a', { class: 'company', href: job.url, target: '_blank', rel: 'noopener', text: `${job.company} ↗` }),
        ]),
        el('div', { class: 'job-meta' }, [
          el('div', {}, [`${formatStart(job.start)} – ${ex.present}`, el('span', { class: 'now', text: tenure(job.start) })]),
          el('div', { text: ex[job.place] }),
        ]),
      ]),
      el('ul', {}, item.bullets.map((b) => el('li', { text: b }))),
    ]);
  }));
  $('#edu').replaceChildren(...ex.edu.map((e) => el('div', { class: 'edu-item reveal' }, [
    el('strong', { text: e.name }), el('span', { text: `${e.what} · ${e.when}` }),
  ])));
}

// Material Icons "lock", inlined so no icon font has to load.
function lockIcon() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '18');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('fill', 'currentColor');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z');
  svg.append(path);
  return svg;
}

function renderProjects() {
  const p = t().projects;
  $('#project-cards').replaceChildren(...projects.map((proj) => el('article', { class: 'card reveal' }, [
    sceneFor(proj.name, p.mobileSoon),
    el('div', { class: 'card-body' }, [
      el('h3', { text: proj.name }),
      el('p', { text: p.items[proj.name] }),
      el('div', { class: 'tags' }, proj.tags.map((tag) => el('span', { class: 'tech', 'data-tip': tag, tabindex: '0', 'aria-label': tag }, [
        el('img', { src: techIcons[tag].src, alt: '', width: '22', height: '22', class: techIcons[tag].mono ? 'mono' : '' }),
      ]))),
    ]),
    el('div', { class: 'card-foot' }, [
      proj.repo.public
        ? el('a', { class: 'pill pill-ghost', href: proj.repo.url, target: '_blank', rel: 'noopener', text: `${p.repo} ↗` })
        : el('button', { class: 'pill pill-ghost pill-locked', type: 'button', 'aria-disabled': 'true', 'data-tip': p.private, 'aria-label': p.private }, [lockIcon(), p.repo]),
      proj.demo && el('a', { class: 'pill pill-grad', href: proj.demo, target: '_blank', rel: 'noopener', text: `${p.demo} ↗` }),
    ]),
  ])));
}

function renderSkills() {
  const s = t().skills;
  const boxes = skills.map((g) => el('div', { class: 'skill-box reveal' }, [
    el('h3', { text: s.groups[g.key] }),
    el('div', { class: 'chips' }, g.items.map((x) => el('span', { class: 'chip' }, [
      techIcons[x] && el('img', { src: techIcons[x].src, alt: '', width: '18', height: '18', class: techIcons[x].mono ? 'mono' : '' }),
      x,
    ]))),
  ]));
  $('#skill-grid').replaceChildren(...boxes);
  $('#langs').replaceChildren(...s.langItems.map((item, i) => {
    const [name, level] = item.split(' · ');
    return el('div', { class: 'lang-card reveal' }, [
      el('img', { src: `assets/flags/${langFlags[i]}.svg`, alt: '', width: '40', height: '40' }),
      el('div', {}, [el('strong', { text: name }), el('span', { text: level })]),
    ]);
  }));
}

function renderFacts() {
  $('#facts').replaceChildren(...t().about.facts.map(([num, label]) => el('div', { class: 'fact' }, [
    el('b', { text: num }), el('span', { text: label }),
  ])));
}

function renderMarquee() {
  const items = marquee.map((m) => el('span', { class: 'm-item' }, [
    el('img', { src: m.img, alt: '', width: '26', height: '26' }), m.label,
  ]));
  // Two copies so the -50% translate loops without a seam.
  const clones = items.map((n) => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; });
  $('#marquee').replaceChildren(...items, ...clones);
}

function applyTexts() {
  root.lang = lang;
  document.title = t().meta.title;
  document.querySelector('meta[name="description"]').setAttribute('content', t().meta.description);
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = pick(n.dataset.t); });
  document.querySelectorAll('[data-t-aria]').forEach((n) => { n.setAttribute('aria-label', pick(n.dataset.tAria)); });
  renderFacts();
  renderJobs();
  renderProjects();
  renderSkills();
  observeReveals();
}

/* Hero editor: prompt types itself, then the code, then the terminal. */
let runId = 0;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function typeInto(node, text, speed, id) {
  for (const ch of text) {
    if (id !== runId) return false;
    node.textContent += ch;
    if (!reduced) await wait(speed);
  }
  return true;
}

async function typeCode(tokens, id) {
  const pre = $('#code');
  pre.replaceChildren();
  let line = el('span', { class: 'ln cur' });
  pre.append(line);
  for (const [type, text] of tokens) {
    const parts = text.split('\n');
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) {
        line.classList.remove('cur');
        line = el('span', { class: 'ln cur' });
        pre.append(line);
      }
      if (!parts[i]) continue;
      const span = el('span', type === 'p' ? {} : { class: `tok-${type}` });
      line.append(span);
      if (!(await typeInto(span, parts[i], 14, id))) return false;
    }
  }
  if (!line.textContent) line.remove();
  return true;
}

async function runTerminal(id) {
  const term = $('#terminal');
  term.replaceChildren();
  const cmd = el('div', { class: 'go' });
  term.append(cmd);
  if (!(await typeInto(cmd, t().editor.run, 40, id))) return;
  for (const line of t().editor.out) {
    if (!reduced) await wait(380);
    if (id !== runId) return;
    term.append(el('div', { class: line.startsWith('✓') ? 'ok' : 'go', text: line }));
  }
}

function bubble(who, children) {
  const chat = $('#chat');
  const msg = el('div', { class: `msg msg-${who}` }, children);
  chat.append(msg);
  chat.scrollTop = chat.scrollHeight;
  return msg;
}

async function play(fileName) {
  const id = ++runId;
  selectTab(fileName);
  const prompt = $('#prompt-text');
  const ed = t().editor;
  prompt.textContent = '';
  $('#code').replaceChildren();
  $('#terminal').replaceChildren();
  if (!(await typeInto(prompt, ed.prompts[fileName], 40, id))) return;
  if (!reduced) await wait(350);
  // The send button presses itself and the question moves into the chat history.
  const send = $('#send');
  send.classList.add('pressed');
  if (!reduced) await wait(220);
  send.classList.remove('pressed');
  if (id !== runId) return;
  prompt.textContent = '';
  bubble('you', ed.prompts[fileName]);
  // The thinking status sits above the reply, which only appears once the file is written.
  const status = el('span', { text: ed.thinking });
  const dots = el('span', { class: 'ellipsis' });
  bubble('status', [el('img', { class: 'agent-avatar', src: 'assets/images/me-480.jpg', alt: '', width: '22', height: '22' }), status, dots]);
  const started = Date.now();
  if (!reduced) await wait(700);
  const done = id === runId && await typeCode(files[fileName], id);
  dots.remove();
  status.textContent = `${ed.thought} ${Math.max(1, Math.round((Date.now() - started) / 1000))}s`;
  bubble('me', done ? `${ed.done} ${fileName} ✓` : ed.stopped);
  if (done) await runTerminal(id);
}

function selectTab(name) {
  document.querySelectorAll('.win-tab').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.file === name)));
}

function renderTabs() {
  $('#file-tabs').replaceChildren(...Object.keys(files).map((name) => {
    const b = el('button', { class: 'win-tab', role: 'tab', type: 'button', 'data-file': name }, [name, el('span', { class: 'x', text: '×' })]);
    b.addEventListener('click', () => play(name));
    return b;
  }));
}

/* Scroll reveal */
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
  : null;

function observeReveals() {
  document.querySelectorAll('.reveal:not(.in)').forEach((n) => (io ? io.observe(n) : n.classList.add('in')));
}

/* Active nav link */
function watchSections() {
  if (!('IntersectionObserver' in window)) return;
  const links = [...document.querySelectorAll('.nav-links a')];
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['about', 'experience', 'projects', 'skills', 'contact'].forEach((id) => spy.observe(document.getElementById(id)));
}

function wire() {
  $('#cv-link').href = CV_URL;
  $('#cv-link-2').href = CV_URL;
  $('#mail-link').href = `mailto:${EMAIL}`;
  $('#email-text').textContent = EMAIL;
  $('#year').textContent = new Date().getFullYear();

  $('#lang-btn').addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    store.set('lang', lang);
    applyTexts();
    $('#chat').replaceChildren();
    play(document.querySelector('.win-tab[aria-selected="true"]')?.dataset.file || 'me.ts');
  });

  $('#theme-btn').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('theme', next);
  });

  $('#copy-btn').addEventListener('click', async () => {
    const label = $('#copy-label');
    try {
      await navigator.clipboard.writeText(EMAIL);
      label.textContent = t().contact.copied;
      setTimeout(() => { label.textContent = t().contact.copy; }, 1500);
    } catch (e) { window.location.href = `mailto:${EMAIL}`; }
  });
}

wire();
renderMarquee();
renderTabs();
applyTexts();
watchSections();
play('me.ts');
