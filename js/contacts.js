document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const p = ['+380', ' (95) ', '849', ' 37 ', '79'];
    const phoneText = p.join('');

    const emailText = atob('b3Nrcmlwbmlrb3ZAZ21haWwuY29t');

    const emailLink = document.createElement('a');
    emailLink.href = 'mailto:' + emailText;
    emailLink.textContent = emailText;

    const phoneSlot = document.getElementById('phone-slot');
    const emailSlot = document.getElementById('email-slot');

    if (phoneSlot) phoneSlot.textContent = phoneText;
    if (emailSlot) emailSlot.replaceChildren(emailLink);
  }, 800);
});
