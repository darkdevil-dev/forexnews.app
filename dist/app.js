const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const triggers = [...navigation.querySelectorAll('.nav-trigger')];

function setDropdown(active) {
  for (const trigger of triggers) {
    const open = trigger === active;
    trigger.setAttribute('aria-expanded', String(open));
    document.getElementById(trigger.getAttribute('aria-controls')).hidden = !open;
  }
}

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  if (!open) setDropdown(null);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
for (const trigger of triggers) {
  const group = trigger.closest('.nav-group');
  group.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && matchMedia('(min-width: 821px)').matches) setDropdown(trigger);
  });
  group.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !group.contains(document.activeElement)) setDropdown(null);
  });
  group.addEventListener('focusout', event => {
    if (!group.contains(event.relatedTarget) && trigger.getAttribute('aria-expanded') === 'true') setDropdown(null);
  });
  trigger.addEventListener('click', event => {
    if (event.detail && matchMedia('(hover: hover) and (min-width: 821px)').matches) { setDropdown(trigger); return; }
    setDropdown(trigger.getAttribute('aria-expanded') === 'true' ? null : trigger);
  });
}
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', event => {
  if (!navigation.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const active = triggers.find(trigger => trigger.getAttribute('aria-expanded') === 'true');
  if (active) {
    setDropdown(null);
    active.focus();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, {rootMargin: '0px 0px -25px'});
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

const slides = document.querySelector('.slides');
document.querySelectorAll('[data-slide]').forEach(button => {
  button.addEventListener('click', () => {
    const screenshot = slides.querySelector('img');
    const gap = parseFloat(getComputedStyle(slides).columnGap) || 0;
    slides.scrollBy({
      left: Number(button.dataset.slide) * (screenshot.offsetWidth + gap),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  });
});


const featured = document.querySelector('.featured-strip');
if (featured) {
  const row = featured.querySelector('.featured-row');
  const toggle = featured.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let lastTouch = 0;
  featured.querySelectorAll('img').forEach(image => {
    image.addEventListener('error', () => image.remove());
    if (image.complete && !image.naturalWidth) image.remove();
  });
  toggle.hidden = motion.matches;
  motion.addEventListener('change', () => { toggle.hidden = motion.matches; });
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.textContent = paused ? 'Play' : 'Pause';
  });
  row.addEventListener('touchstart', () => { lastTouch = Date.now(); }, {passive:true});
  setInterval(() => {
    if (paused || motion.matches || document.hidden || featured.matches(':hover, :focus-within') || Date.now() - lastTouch < 4000) return;
    if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 1) row.scrollLeft = 0;
    else row.scrollLeft += 1;
  }, 35);
}
