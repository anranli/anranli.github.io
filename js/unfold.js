// Smoothly opens and closes a section, shared by the home and All Talks pages.
// Loads after glide.js.

// Opens or closes `box` by toggling its "open" class. The box grows to its new height
// while the elements matching `itemSelector` fade in. Closing plays it backwards.
const growAnimations = new WeakMap();

const unfold = (box, isOpening, itemSelector) => {
  const items = () => [...box.querySelectorAll(itemSelector)];
  const stopItemAnimations = () => {
    for (const item of items()) item.getAnimations().forEach((animation) => animation.cancel());
  };

  if (prefersReducedMotion()) {
    box.classList.toggle('open', isOpening);
    return;
  }

  const startHeight = box.offsetHeight;
  growAnimations.get(box)?.cancel();
  box.classList.toggle('open', isOpening);
  const endHeight = box.offsetHeight;
  // Keep the content visible while closing. "open" comes off when the animation ends.
  if (!isOpening) box.classList.add('open');
  box.style.overflow = 'clip';

  const duration = Math.min(900, 480 + Math.abs(endHeight - startHeight) * 0.7);
  const grow = box.animate([{ height: `${startHeight}px` }, { height: `${endHeight}px` }], {
    duration: isOpening ? duration : duration * 0.75,
    easing: 'cubic-bezier(.35, .05, .2, 1)',
  });
  growAnimations.set(box, grow);

  items().forEach((item, index) => {
    if (isOpening) {
      item.animate(
        [
          { opacity: 0, transform: 'translateY(-8px)' },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration: 520,
          delay: 120 + Math.min(index, 8) * 70,
          easing: 'ease-out',
          fill: 'backwards',
        },
      );
    } else {
      item.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 240,
        easing: 'ease-out',
        fill: 'both',
      });
    }
  });

  grow.onfinish = () => {
    if (!isOpening) {
      box.classList.remove('open');
      stopItemAnimations();
    }
    box.style.overflow = '';
    growAnimations.delete(box);
  };
  grow.oncancel = () => {
    if (!isOpening) stopItemAnimations();
    box.style.overflow = '';
  };
};
