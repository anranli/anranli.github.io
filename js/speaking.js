// All Talks page: copy-bio buttons and the topic cards that collapse on phones.

// Copy buttons. `data-from` names the element whose text is copied.
for (const button of document.querySelectorAll('[data-from]')) {
  const label = button.textContent;
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.from);
    try {
      await navigator.clipboard.writeText(source.innerText.trim());
      button.textContent = 'Copied';
    } catch {
      // No clipboard access: select the text so it can be copied by hand.
      getSelection().selectAllChildren(source);
      button.textContent = 'Selected, now copy';
    }
    setTimeout(() => (button.textContent = label), 1800);
  });
}

// Topic cards collapse on phones only. The CSS keeps them open on wider screens.
const phone = matchMedia('(max-width: 640px)');
for (const card of document.querySelectorAll('.tp > div')) {
  card.addEventListener('click', () => {
    if (!phone.matches) return;
    const isOpen = card.classList.toggle('open');
    card.querySelector('button').setAttribute('aria-expanded', isOpen);
  });
}
