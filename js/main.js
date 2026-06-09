const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.submit-btn');
    btn.textContent = 'Message sent ✓';
    btn.style.borderColor = '#2a9cb8';
    btn.style.color = '#2a9cb8';
    setTimeout(() => {
      form.reset();
      btn.textContent = 'Submit form';
      btn.style.borderColor = '';
      btn.style.color = '';
    }, 3500);
  });
}
