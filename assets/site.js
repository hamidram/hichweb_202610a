const language = document.querySelector('#language');
function display(mode) {
  language.value = mode;
  document.documentElement.lang = mode === 'fa' ? 'fa' : 'en';
  document.documentElement.dir = mode === 'fa' ? 'rtl' : 'ltr';
  document.body.dataset.lang = mode;
}
try { display(localStorage.getItem('hich-lang') || 'both'); } catch { display('both'); }
language.onchange = () => {
  display(language.value);
  try { localStorage.setItem('hich-lang', language.value); } catch {}
};
const menu = document.querySelector('#menu');
menu.onclick = () => menu.setAttribute('aria-expanded', document.querySelector('nav').classList.toggle('open'));
for (const time of document.querySelectorAll('time')) {
  const date = new Date(time.dateTime + 'T12:00:00');
  time.replaceChildren();
  for (const locale of ['en-AU', 'fa-IR-u-ca-persian']) {
    const span = document.createElement('span');
    span.lang = locale.slice(0,2);
    span.textContent = date.toLocaleDateString(locale, {dateStyle:'medium'});
    time.append(span);
  }
}
const feedback = document.querySelector('#feedback');
if (feedback) feedback.onsubmit = event => {
  event.preventDefault();
  const data = new FormData(feedback);
  const body = data.get('message') + '\n\n' + data.get('sender');
  location.href = document.querySelector('#contact a').href + '?subject=' + encodeURIComponent(data.get('topic')) + '&body=' + encodeURIComponent(body);
};
