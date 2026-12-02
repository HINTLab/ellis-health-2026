/* Touch screens have no hover: the Bio button under each card opens its bio. */
document.querySelectorAll('.bio-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const person = button.closest('.person');
    const open = person.classList.toggle('is-open');
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});
