// Small looping scenes that show what each project does; markup is static, so innerHTML is safe here.
const scenes = {
  HomeDesign: `
    <div class="hd-floor"></div>
    <div class="hd-photo"><span class="hd-sofa"></span><span class="hd-scan"></span></div>
    <div class="hd-stage">
      <div class="hd-cube">
        <span class="f front"></span><span class="f back"></span><span class="f left"></span>
        <span class="f right"></span><span class="f top"></span><span class="f bottom"></span>
      </div>
      <span class="hd-shadow"></span>
    </div>
    <span class="ar c1"></span><span class="ar c2"></span><span class="ar c3"></span><span class="ar c4"></span>
    <span class="hd-steps"><b>📷</b><i>→</i><b>3D</b><i>→</i><b>AR</b></span>`,
  MoneyTrack: `
    <div class="mt-phone">
      <span class="mt-label"></span>
      <span class="mt-amount">$ 2.480</span>
      <div class="mt-bars"><span></span><span></span><span></span><span></span><span></span><span></span></div>
    </div>
    <div class="mt-receipt"><span></span><span></span><span></span><span class="mt-scan"></span></div>
    <div class="mt-toast"><b>🔔</b><span></span><span></span></div>`,
  Entreverde: `
    <div class="ev-row">
      <div class="ev-pot p1"><span class="stem"></span><span class="leaf l"></span><span class="leaf r"></span></div>
      <div class="ev-pot p2"><span class="stem"></span><span class="leaf l"></span><span class="leaf r"></span></div>
      <div class="ev-pot p3"><span class="stem"></span><span class="leaf l"></span><span class="leaf r"></span></div>
    </div>
    <div class="ev-tag">stock <b>+12</b></div>
    <div class="ev-order">✓</div>`,
};

// Real screens of each app, replayed like a recorded session: the cursor clicks the spot that leads to the next frame.
// Click points are in screenshot pixels (frames are 1158×949 captures).
const W = 1158;
const H = 949;
const demos = {
};

const CURSOR = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2l16 9.5-7 1.6 4.2 7.4-3 1.6-4.2-7.4L4 19z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function demoFor(steps) {
  const node = document.createElement('div');
  node.className = 'card-art demo';
  node.setAttribute('aria-hidden', 'true');
  const stage = document.createElement('div');
  stage.className = 'demo-stage';
  node.append(stage);
  const frames = steps.map((step, i) => {
    const img = document.createElement('img');
    img.src = step.src; img.alt = ''; img.loading = 'lazy'; img.className = i === 0 ? 'on' : '';
    stage.append(img);
    return img;
  });
  const cursor = document.createElement('span');
  cursor.className = 'demo-cursor';
  cursor.innerHTML = CURSOR;
  const ripple = document.createElement('span');
  ripple.className = 'demo-ripple';
  stage.append(cursor, ripple);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return node;

  let visible = false;
  let running = false;
  const place = (el, [x, y]) => { el.style.left = `${(x / W) * 100}%`; el.style.top = `${(y / H) * 100}%`; };
  const show = (i) => frames.forEach((f, j) => f.classList.toggle('on', i === j));
  // Zooms toward the click so the real screen is readable at card size.
  const zoom = (target) => {
    if (target) stage.style.transformOrigin = `${(target[0] / W) * 100}% ${(target[1] / H) * 100}%`;
    stage.style.transform = target ? 'scale(1.9)' : 'none';
  };

  async function loop() {
    running = true;
    while (visible) {
      place(cursor, [W * 0.55, H * 0.7]);
      for (let i = 0; i < steps.length && visible; i++) {
        zoom(null);
        show(i);
        await sleep(1000);
        const target = steps[i].click;
        if (!target) { await sleep(2400); continue; }
        place(cursor, target);
        zoom(target);
        await sleep(1100);
        place(ripple, target);
        ripple.classList.remove('go'); void ripple.offsetWidth; ripple.classList.add('go');
        await sleep(450);
        if (i === steps.length - 1) await sleep(2200);
      }
    }
    running = false;
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !running) loop();
  }, { threshold: 0.3 }).observe(node);
  return node;
}

// Real screen recordings per project; a project lists only the platforms it has a recording for.
const videos = {
  HomeDesign: { web: 'assets/demos/homedesign-web', mobile: 'assets/demos/homedesign-mobile' },
  MoneyTrack: { web: 'assets/demos/moneytrack-web', mobile: 'assets/demos/moneytrack-mobile' },
  Entreverde: { web: 'assets/demos/entreverde-web', mobile: 'assets/demos/entreverde-mobile' },
  'Entreverde Gestión': { web: 'assets/demos/entreverde-gestion-web', mobile: 'assets/demos/entreverde-gestion-mobile' },
};

function videoFor(base, platform) {
  const wrap = document.createElement('div');
  wrap.className = `card-art video video-${platform}`;
  wrap.setAttribute('aria-hidden', 'true');
  if (platform === 'mobile') {
    const backdrop = document.createElement('img');
    backdrop.className = 'video-backdrop'; backdrop.src = `${base}.jpg`; backdrop.alt = '';
    wrap.append(backdrop);
  }
  const video = document.createElement('video');
  Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'none', poster: `${base}.jpg` });
  video.setAttribute('muted', '');
  video.src = `${base}.mp4`;
  const screen = document.createElement('div');
  screen.className = 'video-screen';
  screen.append(video);
  wrap.append(screen);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.3 }).observe(wrap);
  }
  return wrap;
}

function webMedia(name) {
  if (videos[name]?.web) return videoFor(videos[name].web, 'web');
  if (demos[name]) return demoFor(demos[name]);
  const node = document.createElement('div');
  node.className = `card-art art-${name.toLowerCase().replace(/\W+/g, '-')}`;
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = scenes[name] || '';
  return node;
}

// Every card gets the Web / Mobile switch; Mobile stays disabled until that recording exists.
export function sceneFor(name, missingLabel) {
  const mobile = videos[name]?.mobile;
  const holder = document.createElement('div');
  holder.className = 'media';
  let current = webMedia(name);
  holder.append(current);
  const bar = document.createElement('div');
  bar.className = 'platform-switch';
  bar.setAttribute('role', 'tablist');
  ['web', 'mobile'].forEach((platform) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(platform === 'web'));
    b.textContent = platform === 'web' ? 'Web' : 'Mobile';
    if (platform === 'mobile' && !mobile) {
      b.setAttribute('aria-disabled', 'true');
      b.dataset.tip = missingLabel;
    } else {
      b.addEventListener('click', () => {
        if (b.getAttribute('aria-selected') === 'true') return;
        bar.querySelectorAll('button').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
        const next = platform === 'web' ? webMedia(name) : videoFor(mobile, 'mobile');
        current.replaceWith(next);
        current = next;
      });
    }
    bar.append(b);
  });
  holder.append(bar);
  return holder;
}
