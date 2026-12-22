// Mobilni meni
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

// Animacija preseka stuba: pokreće se kad uđe u vidno polje, a dugme je ponavlja
const col = document.querySelector('#column');
if (col) {
  const play = () => col.classList.add('play');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting) { play(); obs.disconnect(); }
    }, { threshold: 0.4 }).observe(col);
  } else { play(); }
  const replay = document.querySelector('#replay');
  if (replay) {
    replay.addEventListener('click', () => {
      col.classList.remove('play');
      setTimeout(play, 40);
    });
  }
}

// Kontakt forma
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    // Za pravo slanje poruka povežite servis (npr. Formspree):
    // fetch(form.action, { method: 'POST', body: new FormData(form) });
    form.hidden = true;
    document.querySelector('#form-done').hidden = false;
  });
}
