(() => {
  const buttons = document.querySelectorAll(
    '.hero-actions .button, .site-header .nav-cta'
  );

  buttons.forEach((button) => {
    button.classList.add('liquid-glass');

    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      button.style.setProperty('--light-x', `${x}%`);
      button.style.setProperty('--light-y', `${y}%`);
    });

    button.addEventListener('pointerleave', () => {
      button.style.setProperty('--light-x', '50%');
      button.style.setProperty('--light-y', '0%');
    });
  });
})();
