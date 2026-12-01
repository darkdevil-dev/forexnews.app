const schedule = {
  today: [
    ['09:30', 'Manufacturing PMI', 'GBP', 'medium', '49.8', '49.5', '49.2'],
    ['13:30', 'Core CPI (MoM)', 'USD', 'high', '0.3%', '0.2%', '0.3%'],
    ['14:15', 'ECB Rate Decision', 'EUR', 'high', '—', '2.00%', '2.00%'],
    ['15:30', 'Retail Sales (MoM)', 'CAD', 'medium', '—', '0.2%', '0.1%']
  ],
  tomorrow: [
    ['07:00', 'Industrial Production', 'EUR', 'low', '—', '0.1%', '0.0%'],
    ['13:30', 'Nonfarm Payrolls', 'USD', 'high', '—', '175K', '150K'],
    ['15:00', 'Services PMI', 'USD', 'medium', '—', '52.4', '52.1']
  ],
  week: [
    ['Mon 09:30', 'Manufacturing PMI', 'GBP', 'medium', '49.8', '49.5', '49.2'],
    ['Tue 13:30', 'Core CPI (MoM)', 'USD', 'high', '0.3%', '0.2%', '0.3%'],
    ['Wed 19:00', 'Fed Rate Decision', 'USD', 'high', '—', '3.75%', '3.75%'],
    ['Thu 07:00', 'Industrial Production', 'EUR', 'low', '—', '0.1%', '0.0%'],
    ['Fri 13:30', 'Nonfarm Payrolls', 'USD', 'high', '—', '175K', '150K']
  ]
};
const tbody = document.querySelector('#events');
const impact = document.querySelector('#impact');
const periods = [...document.querySelectorAll('[data-period]')];
let period = 'today';

function renderEvents() {
  tbody.replaceChildren();
  const rows = schedule[period].filter(event => impact.value === 'all' || event[3] === impact.value);
  if (!rows.length) {
    const cell = tbody.insertRow().insertCell();
    cell.colSpan = 6;
    cell.textContent = 'No sample releases match this filter.';
    return;
  }
  for (const [time, name, currency, level, actual, forecast, previous] of rows) {
    const row = tbody.insertRow();
    row.insertCell().textContent = time;
    const event = row.insertCell();
    const symbol = document.createElement('span');
    symbol.className = 'event-symbol';
    symbol.textContent = currency;
    event.append(name, symbol);
    const badge = document.createElement('span');
    badge.className = 'impact ' + level;
    badge.textContent = level[0].toUpperCase() + level.slice(1);
    row.insertCell().append(badge);
    for (const value of [actual, forecast, previous]) row.insertCell().textContent = value;
  }
}
periods.forEach(button => button.addEventListener('click', () => {
  period = button.dataset.period;
  periods.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderEvents();
}));
impact.addEventListener('change', renderEvents);
renderEvents();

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
  trigger.addEventListener('click', () => {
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
