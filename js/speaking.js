// All Talks page: copy-bio buttons and the topic cards that collapse on phones.

// Copy buttons. `data-from` names the element whose text is copied. The button itself never
// changes. A short message fades in beside it, and screen readers announce it.
for (const button of document.querySelectorAll('[data-from]')) {
  const message = document.createElement('span');
  message.className = 'copy-message';
  message.setAttribute('role', 'status');
  button.after(message);
  let hideTimer;

  const showMessage = (text) => {
    message.textContent = text;
    message.classList.add('on');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      message.classList.remove('on');
      // Empty it once it has faded out, so the next copy is announced again.
      hideTimer = setTimeout(() => (message.textContent = ''), 300);
    }, 2000);
  };

  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.from);
    try {
      await navigator.clipboard.writeText(source.innerText.trim());
      showMessage('✓ Copied');
    } catch {
      // No clipboard access: select the text so it can be copied by hand.
      getSelection().selectAllChildren(source);
      showMessage('Selected, now copy');
    }
  });
}

// Topic cards collapse on phones only. The CSS keeps them open on wider screens.
// Loads after glide.js and unfold.js.
const phone = matchMedia('(max-width: 640px)');
for (const card of document.querySelectorAll('.tp > div')) {
  card.addEventListener('click', () => {
    if (!phone.matches) return;
    const button = card.querySelector('button');
    const isOpening = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', isOpening);
    unfold(card, isOpening, 'li');
  });
}
