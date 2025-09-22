// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    const el = document.querySelector(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Fake resume download handler (replace href in HTML later)
document.getElementById('downloadResume')?.addEventListener('click', (e) => {
  const href = e.currentTarget.getAttribute('href');
  if (!href || href === '#') {
    e.preventDefault();
    alert('Attach your resume PDF by replacing the link on the button.');
  }
});

// Contact form basic handler (no backend)
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! This demo form has no backend yet. Connect it to Formspree or your API.');
  e.currentTarget.reset();
});



