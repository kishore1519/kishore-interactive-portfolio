<script>
  // Smooth scroll (just in case)
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Highlight active section in nav
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 60;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // Contact form submission handling
  const form = document.querySelector('form');
  const successMessage = document.createElement('div');
  successMessage.className = 'success-message';
  successMessage.textContent = 'Thank you for reaching out! I will get back to you soon.';

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Reset form fields
    form.reset();

    // Show success message
    if (!document.querySelector('.success-message')) {
      form.appendChild(successMessage);
    }
    successMessage.style.display = 'block';
  });
</script>