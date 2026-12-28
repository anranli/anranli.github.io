// All Talks page: copy-bio buttons and the topic cards that collapse on phones.

// Copy buttons. `data-from` names the element whose text is copied.
for (const button of document.querySelectorAll('[data-from]')) {
  const label = button.textContent;
  let resetTimer;

  // Swap the words softly: the button keeps its size, and the new words fade in.
  const setLabel = (text) => {
    button.style.minWidth = `${button.offsetWidth}px`;
    button.textContent = text;
    if (prefersReducedMotion()) return;
    button.animate([{ color: 'transparent' }, {}], { duration: 300, easing: 'ease-out' });
  };

  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.from);
    try {
      await navigator.clipboard.writeText(source.innerText.trim());
      setLabel('Copied');
    } catch {
      // No clipboard access: select the text so it can be copied by hand.
      getSelection().selectAllChildren(source);
      setLabel('Selected, now copy');
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      setLabel(label);
      button.style.minWidth = '';
    }, 1800);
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
