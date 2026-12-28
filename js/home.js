// Home page. Loads after data/jobs.js, data/talks.js, and glide.js.

const BAR_HEIGHT = 66; // Sticky top bar. Matches scroll-padding-top in home.css.
const TALKS_SHOWN = 2; // Talks visible before "Show more talks". Matches .few in home.css.

// Text of an element without the line breaks and indentation in the HTML file.
const textOf = (element) => element.textContent.trim().replace(/\s+/g, ' ');

const newButton = (className) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  return button;
};

/* ---------- Build the Experience and Speaking sections ---------- */

const roleHtml = (role) => `
  <div class="job">
    <div class="rh"><h4>${role.title}</h4><time>${role.dates}</time></div>
    <div>
      <p class="team">${role.team}</p>
      <p class="big">${role.summary}</p>
      <ul>${role.highlights.map((item) => `<li>${item}</li>`).join('')}</ul>
    </div>
    <img class="shot ${role.imageShape ?? ''}" src="images/web/${role.image}" alt="${role.alt}" loading="lazy">
  </div>`;

const companyHtml = (company, index) => `
  <article class="co ${index === 0 ? 'now' : ''}">
    <div class="ct">
      <a class="logo" href="${company.links[0].url}" tabindex="-1" aria-hidden="true"><img src="images/logos/${company.logo}" alt=""></a>
      <h3>${company.links.map((link) => `<a href="${link.url}">${link.name}</a>`).join(', ')}</h3>
      <span>${company.location}</span>
    </div>
    ${company.roles.map(roleHtml).join('')}
  </article>`;

const talkHtml = (talk) => `
  <article>
    <div class="pic"><img src="images/web/${talk.image}" alt="${talk.alt}" loading="lazy"></div>
    <div>
      <p class="at">${talk.tag ? `<b class="tag">${talk.tag}</b> ` : ''}<a href="${talk.eventUrl}">${talk.event}</a>, ${talk.location}, ${talk.date}</p>
      <h4>${talk.url ? `<a href="${talk.url}">${talk.title}</a>` : talk.title}</h4>
      <p>${talk.description}</p>
      ${talk.url ? `<a href="${talk.url}" aria-label="${talk.linkText}: ${talk.title}">${talk.linkText}</a>` : ''}
    </div>
  </article>`;

document.getElementById('jobs').innerHTML = COMPANIES.map(companyHtml).join('');
document.getElementById('talks').innerHTML = TALKS.map(talkHtml).join('');

/* ---------- Sections that open and close ---------- */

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

// Adds a "Show more" button after `anchor` that opens and closes `box`.
const addShowMore = (box, anchor, name) => {
  const button = newButton('tog');
  let isOpen = false;

  const updateLabel = () => {
    button.textContent = isOpen ? 'Show less' : 'Show more';
    button.setAttribute('aria-expanded', isOpen);
    button.setAttribute('aria-label', `${button.textContent}: ${name}`);
  };

  button.addEventListener('click', () => {
    isOpen = !isOpen;
    updateLabel();
    const startsAboveScreen = box.getBoundingClientRect().top < BAR_HEIGHT;
    if (!isOpen && startsAboveScreen) glide(box, () => box.classList.remove('open'));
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
  const button = newButton('all');
  button.setAttribute('aria-controls', 'talks');

  const setExpanded = (isExpanded) => {
    list.classList.toggle('few', !isExpanded);
    button.textContent = isExpanded
      ? 'Show fewer talks'
      : `Show ${TALKS.length - TALKS_SHOWN} more talks`;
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

/* ---------- Highlight the current section in the top bar ---------- */

{
  const navItems = [...document.querySelectorAll('.bar a[href^="#"]')].map((link) => ({
    link,
    section: document.querySelector(link.hash),
  }));

  const updateCurrent = () => {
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

  for (const photo of document.querySelectorAll(
    '.hero > img, .games img, .jam img, .feat > img, .pic img, img.shot',
  )) {
    // Every photo in images/web has a full-size file with the same name in images/full.
    const fullSizeUrl = photo.getAttribute('src').replace('/web/', '/full/');

    const openViewer = () => {
      viewerImage.src = fullSizeUrl;
      viewerImage.alt = photo.alt;
      newTabLink.href = fullSizeUrl;
      viewer.showModal();
    };

    photo.classList.add('zoom');
    photo.tabIndex = 0;
    photo.setAttribute('role', 'button');
    photo.setAttribute('aria-label', `View full size: ${photo.alt}`);
    photo.addEventListener('click', openViewer);
    photo.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openViewer();
    });
  }

  viewer.addEventListener('click', (event) => {
    if (event.target !== newTabLink) viewer.close();
  });
  viewer.addEventListener('close', () => viewerImage.removeAttribute('src'));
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
