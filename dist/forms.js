const form = document.querySelector('.support-form');
const button = form.querySelector('button');
const status = form.querySelector('[role=status]');
button.disabled = false;
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (button.disabled) return;
  button.disabled = true;
  status.textContent = 'Sending…';
  const payload = Object.fromEntries(new FormData(form));
  const deletion = Boolean(payload.deletion_scope);
  payload.subject = deletion ? 'Forex News account and data deletion request' : '[' + payload.category + '] ' + (payload.subject.trim() || 'Forex News support');
  payload.from_name = deletion ? 'Forex News Account Deletion Portal' : 'Forex News Contact Form';
  payload.source_url = location.origin + location.pathname;
  payload.access_key = 'f8701ba5-7576-4c1d-8be7-764b19adda1b';
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: {'Content-Type':'application/json', Accept:'application/json'},
      body: JSON.stringify(payload)
    });
    if (!response.ok || !(await response.json()).success) throw new Error();
    form.reset();
    status.textContent = 'Request sent. Our team will reply by email.';
  } catch {
    status.textContent = 'We could not send your request. Try again or email hello@forexnews.app.';
  } finally {
    button.disabled = false;
  }
});
