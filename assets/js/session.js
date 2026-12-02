/* Bios: the Bio button (or a click on the card) opens a bio and keeps it open;
   one bio at a time. On hover screens a click elsewhere closes it again. */
const closeOthers = (keep) => {
  document.querySelectorAll('.person.is-open').forEach((person) => {
    if (person === keep) return;
    person.classList.remove('is-open');
    person.querySelector('.bio-toggle')?.setAttribute('aria-expanded', 'false');
  });
};

document.querySelectorAll('.person').forEach((person) => {
  const button = person.querySelector('.bio-toggle');
  if (!button) return;
  const toggle = (event) => {
    if (event.target.closest('a')) return;
    event.stopPropagation();
    const open = !person.classList.contains('is-open');
    closeOthers(person);
    person.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  button.addEventListener('click', toggle);
  person.querySelector('.member, .organiser')?.addEventListener('click', toggle);
});

document.addEventListener('click', (event) => {
  if (!window.matchMedia('(hover: hover)').matches) return;
  if (event.target.closest('.person')) return;
  closeOthers(null);
});
