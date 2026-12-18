document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const p = ['+380', ' (95) ', '849', ' 37 ', '79'];
    const phoneText = p.join('');
    const phoneHref = 'tel:' + phoneText.replace(/[^+\d]/g, '');

    const emailText = atob('b3Nrcmlwbmlrb3ZAZ21haWwuY29t');

    const phoneLink = document.createElement('a');
    phoneLink.href = phoneHref;
    phoneLink.textContent = phoneText;

    const emailLink = document.createElement('a');
    emailLink.href = 'mailto:' + emailText;
    emailLink.textContent = emailText;

    const phoneSlot = document.getElementById('phone-slot');
    const emailSlot = document.getElementById('email-slot');

    if (phoneSlot) phoneSlot.replaceChildren(phoneLink);
    if (emailSlot) emailSlot.replaceChildren(emailLink);
  }, 800);
});
