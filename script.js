const burger = document.querySelector('.nav-burger');
const navLinks = document.getElementById('navLinks');

if (burger && navLinks) {
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

const form = document.getElementById('newsletterForm');
if (form) {
  const note = document.getElementById('newsletterNote');
  const submit = document.getElementById('nlSubmit');
  const nameInput = document.getElementById('nlName');
  const emailInput = document.getElementById('nlEmail');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.style.color = '#00FF85';

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

    if (!name || !emailValid) {
      note.textContent = 'PLEASE ENTER A VALID NAME AND EMAIL.';
      note.style.color = '#ff5a5a';
      return;
    }

    nameInput.disabled = true;
    emailInput.disabled = true;
    submit.disabled = true;
    submit.textContent = 'WELCOME TO THE MOVEMENT';
    note.textContent = `WELCOME, ${name.split(' ')[0].toUpperCase()}. DISCOVER. BUILD. BECOME.`;
  });
}
