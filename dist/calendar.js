const host = document.querySelector('#live-calendar');
const day = host.querySelector('[name=day]');
const currency = host.querySelector('[name=currency]');
const impact = host.querySelector('[name=impact]');
const statusLine = host.querySelector('[role=status]');
const rows = host.querySelector('tbody');
const formatDay = date => [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
day.value = formatDay(new Date());
const levels = {red:'High',orange:'Medium',yellow:'Low',gray:'Holiday'};
let events = [];
let revision = '';
let loading = false;
function render() {
  rows.replaceChildren();
  const selected = events.filter(event => event.day === day.value && (!currency.value || currency.value === event.currency) && (!impact.value || impact.value === event.impact));
  const labels = ['Time', 'Currency', 'Event', 'Impact', 'Actual', 'Forecast', 'Previous'];
  for (const event of selected) {
    const row = rows.insertRow();
    const values = [event.date.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}), event.currency, event.title, levels[event.impact] || event.impact, event.actual, event.forecast, event.previous];
    values.forEach((value, index) => {
      const cell = row.insertCell();
      cell.dataset.label = labels[index];
      cell.textContent = value === '' || value == null ? '–' : value;
    });
  }
  if (!selected.length) {
    const cell = rows.insertRow().insertCell();
    cell.colSpan = 7;
    cell.textContent = revision ? 'No releases match this date and filters.' : 'Waiting for calendar data.';
  }
}
async function refresh() {
  if (loading) return;
  loading = true;
  try {
    const response = await fetch('https://raw.githubusercontent.com/VenomxTeam/Forex-News/main/scraper/news.json', {cache:'no-cache',signal:AbortSignal.timeout(30000)});
    if (!response.ok) throw new Error();
    const data = await response.json();
    if (!Array.isArray(data.events) || !data.updated_at) throw new Error();
    if (revision !== data.updated_at) {
      events = data.events.map(event => {
        const date = new Date(event.time);
        return {...event,date,day:formatDay(date)};
      }).sort((a,b) => a.date-b.date);
      const previous = currency.value;
      currency.replaceChildren(new Option('All currencies',''));
      for (const code of [...new Set(events.map(event=>event.currency).filter(Boolean))].sort()) currency.add(new Option(code,code));
      currency.value = previous;
      revision = data.updated_at;
      render();
    }
    statusLine.textContent = 'Source updated ' + new Date(revision).toLocaleString() + ' · Times in ' + Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    statusLine.textContent = revision ? 'Refresh unavailable. Showing data from ' + new Date(revision).toLocaleString() : 'Calendar unavailable. Use Refresh to try again.';
  } finally { loading = false; }
}
host.addEventListener('change',render);
host.querySelector('button').addEventListener('click',refresh);
refresh();
setInterval(()=>{ if (!document.hidden) refresh(); },60000);
document.addEventListener('visibilitychange',()=>{ if (!document.hidden) refresh(); });
