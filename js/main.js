// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Callback form: GitHub Pages is static, so the form opens the visitor's
// email app with the details filled in. Swap this for a form service
// (e.g. Formspree) if you want submissions without an email client.
const CONTACT_EMAIL = 'hello@stantuition.co.uk';
const form = document.getElementById('callback-form');
const note = document.getElementById('form-note');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const phone = (data.get('phone') || '').toString().trim();

    if (!name || !phone) {
      note.textContent = 'Please add your name and phone number.';
      note.classList.add('error');
      return;
    }
    note.classList.remove('error');

    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${data.get('email') || '-'}`,
      `Year group: ${data.get('year') || '-'}`,
      `Subject: ${data.get('subject') || '-'}`,
      '',
      `${data.get('message') || ''}`,
    ].join('\n');

    const subject = `Callback request: ${name}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Thanks! Your email app should open so you can send your request.';
  });
}
