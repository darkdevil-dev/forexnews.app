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

const calendar = document.querySelector('#live-calendar');
if (calendar) {
  const theme = matchMedia('(prefers-color-scheme: dark)');
  function loadCalendar() {
    const wrapper = document.createElement('div');
    wrapper.className = 'tradingview-widget-container';
    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-events.js';
    script.async = true;
    script.textContent = JSON.stringify({width:'100%',height:480,locale:'en',colorTheme:theme.matches?'dark':'light',isTransparent:false});
    wrapper.append(widget, script);
    calendar.replaceChildren(wrapper);
  }
  loadCalendar();
  theme.addEventListener('change', loadCalendar);
}
