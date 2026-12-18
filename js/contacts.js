document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('reveal-contacts');
  if (!btn) return;

  btn.addEventListener('click', () => {
    // Собираем номер телефона по частям (в коде нет готовой строки)
    const p = ['+380', ' (95) ', '849', ' 37 ', '79'];
    const phoneText = p.join('');
    const phoneHref = 'tel:' + p.join('').replace(/[^+\d]/g, '');

    // Декодируем email из Base64 (b3Nrcmlwbmlrb3ZAZ21haWwuY29t = oskripnikov@gmail.com)
    const emailText = atob('b3Nrcmlwbmlrb3ZAZ21haWwuY29t');

    const phoneLink = document.createElement('a');
    phoneLink.href = phoneHref;
    phoneLink.textContent = phoneText;

    const emailLink = document.createElement('a');
    emailLink.href = 'mailto:' + emailText;
    emailLink.textContent = emailText;

    document.getElementById('phone-slot').replaceChildren(phoneLink);
    document.getElementById('email-slot').replaceChildren(emailLink);
  });
});
