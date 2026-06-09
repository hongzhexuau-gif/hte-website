document.addEventListener('DOMContentLoaded', () => {

  const navHTML = `
  <nav class="nav">
    <div class="nav__inner">
      <a href="index.html" class="nav__brand">
        <div class="nav__logo"><img src="images/logo.png" alt="HTE Logo"></div>
        <span class="nav__brand-name">HI-TECH ENGINEERING TECHNOLOGY AUST PTY LTD</span>
      </a>
      <ul class="nav__links">
        <li><a href="index.html">Home</a></li>
        <li><a href="services.html">Our Services</a></li>
        <li><a href="case-studies.html">Case Studies</a></li>
        <li><a href="about.html">About Us</a></li>
        <li><a href="technology.html">Technology &amp; Innovation</a></li>
        <li><a href="compliance.html">Environmental Compliance</a></li>
      </ul>
      <button class="nav__toggle" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>`;

  const footerHTML = `
  <div style="border-top:1px solid #e0eaee; margin-top: 48px;">
    <div class="footer">
      <span>© 2026 HI-TECH ENGINEERING TECHNOLOGY AUST PTY LTD</span>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  // Mobile toggle
  const toggle = document.querySelector('.nav__toggle');
  const links  = document.querySelector('.nav__links');
  if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));

  // Active link
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});
