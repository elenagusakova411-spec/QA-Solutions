(() => {
  const toggle = document.getElementById('languageToggle');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.desktop-nav');
  let language = 'en';

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-en][data-uk]').forEach((element) => {
      const value = element.dataset[next];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll('[data-placeholder-en][data-placeholder-uk]').forEach((element) => {
      element.placeholder = element.dataset[`placeholder${next.toUpperCase()}`];
    });
    toggle.textContent = next === 'en' ? 'UA' : 'EN';
    toggle.setAttribute('aria-label', next === 'en' ? 'Switch to Ukrainian' : 'Switch to English');
    document.title = next === 'en'
      ? 'QA Solutions | Quality Engineering for Better Software'
      : 'QA Solutions | Забезпечення якості програмного забезпечення';
  }

  toggle.addEventListener('click', () => setLanguage(language === 'en' ? 'uk' : 'en'));

  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`QA Solutions project inquiry — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nProject details:\n${message}`
    );
    const recipient = 'y.miezhetite_fmtp_1_26_b_z@knute.edu.ua';
    const status = document.getElementById('formStatus');
    status.textContent = language === 'en'
      ? 'Your email application should open with the message prepared.'
      : 'Поштова програма має відкритися з підготовленим листом.';
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
})();