// Home page. Loads after glide.js and unfold.js.

const BAR_HEIGHT = 66; // Sticky top bar. Matches scroll-padding-top in home.css.
const DOUBLE_TAP_MS = 500; // A second tap on "Show more" or "Show less" this soon is ignored.
const SCROLL_UP_PX = 8; // Smaller scrolls don't show or hide the "Back to top" button.
const TALKS_SHOWN = 2; // Talks visible before "Show more talks". Matches .few in home.css.

// Text of an element without the line breaks and indentation in the HTML file.
const textOf = (element) => element.textContent.trim().replace(/\s+/g, ' ');

const newButton = (className) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  return button;
};

/* ---------- Sections that open and close ---------- */

// Adds a "Show more" button after `anchor` that opens and closes `box`.
const addShowMore = (box, anchor, name) => {
  const button = newButton('tog');
  let isOpen = false;
  let lastToggle = -Infinity;

  const updateLabel = () => {
    button.textContent = isOpen ? 'Show less' : 'Show more';
    button.setAttribute('aria-expanded', isOpen);
    button.setAttribute('aria-label', `${button.textContent}: ${name}`);
  };

  button.addEventListener('click', (event) => {
    // Count a double tap as one tap. Otherwise the second tap undoes the first.
    if (event.timeStamp - lastToggle < DOUBLE_TAP_MS) return;
    lastToggle = event.timeStamp;

    isOpen = !isOpen;
    updateLabel();
    const startsAboveScreen = box.getBoundingClientRect().top < BAR_HEIGHT;
    // The glide changes the box after a short delay. On a slow phone another tap can come first,
    // so use the latest state then, or the button and the box could disagree.
    if (!isOpen && startsAboveScreen) glide(box, () => box.classList.toggle('open', isOpen));
    else unfold(box, isOpen, 'ul > li, .shot, .desc ~ p');
  });

  updateLabel();
  anchor.after(button);
};

// Jobs
for (const job of document.querySelectorAll('.job')) {
  addShowMore(job, job.lastElementChild, textOf(job.querySelector('h4')));
}

// Talk descriptions
for (const talk of document.querySelectorAll(
  '.main article > div:last-child, .feat > div:not(.act)',
)) {
  const description = [...talk.children].find((child) => child.matches('p:not([class])'));
  if (!description) continue;
  description.className = 'desc';
  talk.classList.add('fold');
  addShowMore(talk, description, textOf(talk.querySelector('h3, h4')));
}

// Long About Me cards
for (const card of document.querySelectorAll('.me > div')) {
  if (textOf(card).length <= 260) continue;
  card.classList.add('fold');
  card.querySelector('p').className = 'desc';
  addShowMore(card, card.lastElementChild, card.querySelector('h3').lastChild.textContent.trim());
}

// Speaking topic cards. A click anywhere on the card counts, except on links.
for (const card of document.querySelectorAll('.box')) {
  card.addEventListener('click', (event) => {
    if (event.target.closest('a')) return;
    const button = card.querySelector('button');
    const isOpening = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', isOpening);
    unfold(card, isOpening, '.dots li');
  });
}

// "Show more talks"
{
  const list = document.getElementById('talks');
  const button = newButton('tog all');
  button.setAttribute('aria-controls', 'talks');

  const setExpanded = (isExpanded) => {
    list.classList.toggle('few', !isExpanded);
    button.textContent = isExpanded
      ? 'Show fewer talks'
      : `Show ${list.children.length - TALKS_SHOWN} more talks`;
    button.setAttribute('aria-expanded', isExpanded);
  };

  button.addEventListener('click', () => {
    const isExpanding = list.classList.contains('few');
    const target = isExpanding ? list : document.getElementById('featured');
    glide(target, () => setExpanded(isExpanding));
  });

  setExpanded(false);
  list.after(button);
}

/* ---------- Fade content in as it scrolls into view ---------- */

if (!document.hidden && !prefersReducedMotion()) {
  const fadeInSelector = [
    'section h2',
    'section .lead',
    '.co',
    '.tile',
    '.port h3',
    '.games article',
    '.jam',
    '.box',
    '.feat',
    '.main article',
    '.arch',
    '.me > div',
    '.give h3',
    '.give .vol',
    '.con > div',
    '.soc',
  ].join(', ');

  const showObserver = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { target, isIntersecting, boundingClientRect: box } of entries) {
        if (!isIntersecting || target.classList.contains('on')) continue;
        // Scrolling up reveals content at the top of the screen, so it drops in from above.
        const isNearTop = box.top < innerHeight * 0.35 && box.bottom < innerHeight * 0.75;
        target.style.setProperty('--y', isNearTop ? '-32px' : '32px');
        target.style.setProperty('--d', `${Math.min(order++, 3) * 0.15}s`);
        target.classList.add('on');
      }
    },
    { rootMargin: `-${BAR_HEIGHT}px 0px -8% 0px` },
  );

  // Once something is fully off screen, let it fade in again next time.
  const resetObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) entry.target.classList.remove('on');
    }
  });

  for (const element of document.querySelectorAll(fadeInSelector)) {
    const box = element.getBoundingClientRect();
    const isOnScreen = element.offsetParent && box.top < innerHeight * 0.9 && box.bottom > 0;
    element.classList.add('rise');
    // Content already on screen at load appears without an animation.
    if (isOnScreen) element.classList.add('on', 'still');
    showObserver.observe(element);
    resetObserver.observe(element);
  }

  requestAnimationFrame(() =>
    setTimeout(() => {
      for (const element of document.querySelectorAll('.still')) element.classList.remove('still');
    }, 50),
  );
}

/* ---------- Load photos early, and fade in the ones that arrive late ---------- */

{
  // Browsers can wait until a photo is almost on screen, so ask for it about two phone screens
  // ahead. "root: document" keeps the margin working when the page is inside a frame.
  const loadObserver = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.loading = 'eager';
        loadObserver.unobserve(target);
      }
    },
    { root: document, rootMargin: '1500px 0px' },
  );

  for (const photo of document.querySelectorAll('main img[loading="lazy"]')) {
    if (photo.complete && photo.naturalWidth) continue;
    loadObserver.observe(photo);
    if (prefersReducedMotion()) continue;

    // Stay hidden until the whole photo is here, so it never pops in or draws in strips.
    photo.classList.add('waiting');
    const show = () => {
      photo.classList.remove('waiting');
      photo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: 'ease-out' });
    };
    photo.addEventListener('load', show, { once: true });
    photo.addEventListener('error', show, { once: true });
  }
}

/* ---------- Highlight the current section, and show the "Back to top" button ---------- */

{
  const navItems = [...document.querySelectorAll('.bar a[href^="#"]:not(.home)')].map((link) => ({
    link,
    section: document.querySelector(link.hash),
  }));

  const upButton = document.querySelector('.up');

  let lastScrollY = scrollY;

  // Show the button only while scrolling up. Any other time it would just cover the text.
  const updateUpButton = () => {
    const pageEnd = document.documentElement.scrollHeight - innerHeight;
    const y = Math.min(scrollY, pageEnd); // iPhones bounce past the end of the page and back.
    if (y < innerHeight * 0.8) upButton.classList.remove('on');
    else if (Math.abs(y - lastScrollY) < SCROLL_UP_PX) return;
    else upButton.classList.toggle('on', y < lastScrollY);
    lastScrollY = y;
  };

  const updateCurrent = () => {
    updateUpButton();

    let current = null;
    for (const { link, section } of navItems) {
      if (section.getBoundingClientRect().top < innerHeight * 0.4) current = link;
    }
    // The last section can be too short to reach the line above, so check for the page end.
    const pageHeight = document.documentElement.scrollHeight;
    if (scrollY > 0 && innerHeight + scrollY >= pageHeight - 4) current = navItems.at(-1).link;

    for (const { link } of navItems) {
      if (link === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };

  addEventListener('scroll', updateCurrent, { passive: true });
  addEventListener('resize', updateCurrent);
  updateCurrent();
}

/* ---------- Click a photo to see it full size ---------- */

{
  const viewer = document.getElementById('view');
  const viewerImage = viewer.querySelector('img');
  const newTabLink = viewer.querySelector('a');

  // An open photo counts as a step in the browser history, so the Back button closes the photo
  // instead of leaving the page.
  let isGoingBack = false;
  let openNext = null; // A photo clicked while going back
  const addHistoryStep = () => {
    if (history.state?.photo) return;
    try {
      history.pushState({ photo: true }, '');
    } catch {
      // Some embedded previews block history changes. The photo still opens and closes.
    }
  };
  addEventListener('popstate', () => {
    isGoingBack = false;
    if (viewer.open && !history.state?.photo) viewer.close();
    openNext?.();
    openNext = null;
  });

  // Hide the photo until all of it is here, so it never draws in strips.
  for (const type of ['load', 'error']) {
    viewerImage.addEventListener(type, () => viewer.classList.remove('loading'));
  }

  for (const photo of document.querySelectorAll(
    '.hero > img, .games img, .jam img, .feat > img, .pic img, img.shot',
  )) {
    // Every photo in images/web has a full-size file with the same name in images/full.
    const fullSizeUrl = photo.getAttribute('src').replace('/web/', '/full/');

    const openViewer = () => {
      // The last photo is still leaving the browser history, so wait for that to finish.
      if (isGoingBack) {
        openNext = openViewer;
        return;
      }
      viewer.classList.add('loading');
      viewerImage.removeAttribute('src'); // The last photo stays until now so it can fade out.
      viewerImage.src = fullSizeUrl;
      viewerImage.alt = photo.alt;
      newTabLink.href = fullSizeUrl;
      viewer.showModal();
      addHistoryStep();
    };

    photo.classList.add('zoom');
    photo.tabIndex = 0;
    photo.setAttribute('role', 'button');
    photo.setAttribute('aria-label', `View full size: ${photo.alt}`);
    photo.addEventListener('click', () => {
      openViewer();
      // The browser focuses the first button, which looks already selected after a click or tap.
      viewer.focus();
    });
    photo.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openViewer();
      newTabLink.focus(); // Safari doesn't move focus into the viewer by itself.
    });
  }

  viewer.addEventListener('click', (event) => {
    if (event.target !== newTabLink) viewer.close();
  });
  // This runs just after closing. Another photo may already be open by then, so leave it alone.
  viewer.addEventListener('close', () => {
    // Going back twice would leave the page.
    if (viewer.open || isGoingBack) return;
    // Closed with a button, a click, or Escape: take the photo's step out of the history too.
    if (history.state?.photo) {
      isGoingBack = true;
      history.back();
    }
  });
}

/* ---------- Small text and link fixes ---------- */

// Keep short hyphenated words such as "co-founded" from breaking across two lines.
const HYPHENATED_WORD = /([\w']+(?:-[\w']+)+)/;
const MAX_UNBROKEN_LENGTH = 17;

for (const element of document.querySelectorAll('main p, main li, main small')) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  for (const textNode of textNodes) {
    if (textNode.parentElement.closest('.nb') || !HYPHENATED_WORD.test(textNode.data)) continue;
    const parts = textNode.data.split(HYPHENATED_WORD).map((part, index) => {
      const isHyphenated = index % 2 === 1;
      if (!isHyphenated || part.length > MAX_UNBROKEN_LENGTH) return part;
      const span = document.createElement('span');
      span.className = 'nb';
      span.textContent = part;
      return span;
    });
    textNode.replaceWith(...parts);
  }
}

// Open links to other sites in a new tab.
for (const link of document.querySelectorAll('a[href^="http"]')) {
  link.target = '_blank';
  link.rel = 'noopener';
}
