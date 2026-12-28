// Pointer and scroll driven depth. Skipped for reduced motion.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const off = () => reduce.matches || root.classList.contains('motion-off');

const toggle = document.getElementById('motionToggle');
toggle?.addEventListener('click', () => {
  const paused = root.classList.toggle('motion-off');
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.textContent = paused ? 'Play motion' : 'Pause motion';
});

const hero = document.getElementById('hero');
const stack = document.getElementById('stack');
hero?.addEventListener('pointermove', (e) => {
  if (!stack || off() || e.pointerType !== 'mouse') return;
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;
  stack.style.setProperty('--ry', `${x * 34 - 8}deg`);
  stack.style.setProperty('--rx', `${-y * 18}deg`);
});

// Scrolling presses the layers together into one finished page.
addEventListener('scroll', () => {
  if (stack && !off()) stack.style.setProperty('--open', String(Math.max(0, 1 - scrollY / 420)));
}, { passive: true });

document.querySelectorAll<HTMLElement>('.project-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    if (off() || e.pointerType !== 'mouse') return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
    card.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
    card.style.setProperty('--mx', `${x * 100}%`);
    card.style.setProperty('--my', `${y * 100}%`);
    card.classList.add('tilting');
  });
  card.addEventListener('pointerleave', () => card.classList.remove('tilting'));
});
