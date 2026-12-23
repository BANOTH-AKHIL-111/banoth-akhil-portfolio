const copyButton = document.querySelector('.copy-email');
const emailAddress = document.querySelector('.email-address');
const copyStatus = document.querySelector('.contact-status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    copyStatus.textContent = '';

    try {
      await navigator.clipboard.writeText(emailAddress.textContent.trim());
      copyStatus.textContent = 'Email address copied.';
    } catch {
      copyStatus.textContent = 'Copy unavailable. Select the email address to copy it.';
    }
  });
}
