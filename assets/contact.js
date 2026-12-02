const contactForm = document.querySelector('#contactForm');
const projectType = contactForm.elements.ftype;

for (const link of document.querySelectorAll('.hero-project-choice[data-project]')) {
  link.addEventListener('click', () => {
    projectType.value = link.dataset.project;
    projectType.focus({ preventScroll: true });
  });
}

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = new FormData(contactForm);
  const message = fields.get('fmsg').trim();
  const messageField = contactForm.elements.fmsg;

  if (!message) {
    messageField.setCustomValidity('Décrivez votre projet en quelques mots.');
    messageField.reportValidity();
    return;
  }

  const project = fields.get('ftype');
  const name = [fields.get('fname').trim(), fields.get('lname').trim()].filter(Boolean).join(' ');
  const subject = project ? `Projet KreoLabs · ${project}` : 'Nouveau projet KreoLabs';
  const body = [
    message,
    '',
    name,
    fields.get('femail').trim()
  ].join('\r\n');

  window.location.href = `mailto:contact@kreolabs.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

contactForm.elements.fmsg.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
});
