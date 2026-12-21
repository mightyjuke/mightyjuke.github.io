// All previews are ordinary links until the in-page viewer is available.
const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
const zoom = dialog.querySelector('#zoom');
const title = dialog.querySelector('#media-title');
const previous = dialog.querySelector('.previous');
const next = dialog.querySelector('.next');
const shots = [...document.querySelectorAll('.screens a')];
const standardClick = event => !(event.metaKey || event.ctrlKey || event.altKey || event.shiftKey);
let position = 0;

function showShot(index) {
  position = (index + shots.length) % shots.length;
  const link = shots[position];
  zoom.src = link.href;
  zoom.alt = link.querySelector('img').alt;
  title.textContent = link.textContent.trim();
}

function openViewer(isVideo) {
  video.hidden = !isVideo;
  zoom.hidden = previous.hidden = next.hidden = isVideo;
  dialog.showModal();
}

if (typeof dialog.showModal === 'function') {
  shots.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (!standardClick(event)) return;
      event.preventDefault();
      showShot(index);
      openViewer(false);
    });
  });
  document.querySelectorAll('.watch').forEach(link => {
    link.addEventListener('click', event => {
      if (!standardClick(event)) return;
      event.preventDefault();
      video.src = link.href;
      title.textContent = 'Lunch service';
      openViewer(true);
      video.play().catch(() => { /* Native controls remain available. */ });
    });
  });
  video.addEventListener('error', () => {
    title.textContent = 'Video unavailable. Try reloading the page.';
  });
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => video.pause());
  previous.addEventListener('click', () => showShot(position - 1));
  next.addEventListener('click', () => showShot(position + 1));
  dialog.addEventListener('keydown', event => {
    if (zoom.hidden) return;
    if (event.key === 'ArrowRight') showShot(position + 1);
    if (event.key === 'ArrowLeft') showShot(position - 1);
  });
}

const districts = document.querySelectorAll('.places a');
const scene = document.querySelector('#street');
const caption = document.querySelector('figcaption');
districts[0].setAttribute('aria-current', 'true');
let requested = districts[0];

for (const link of districts) {
  link.addEventListener('click', async event => {
    if (!standardClick(event)) return;
    event.preventDefault();
    requested = link;
    if (link.hasAttribute('aria-current')) {
      caption.textContent = link.dataset.name;
      return;
    }
    const image = new Image();
    image.src = link.href;
    try {
      await image.decode();
    } catch {
      if (link === requested) caption.textContent = 'Couldn’t load the view. Try again.';
      return;
    }
    if (link !== requested) return;
    districts.forEach(item => item.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'true');
    scene.src = image.src;
    scene.alt = link.dataset.alt;
    caption.textContent = link.dataset.name;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scene.animate([{ opacity: .7, transform: 'scale(1.035)' }, { opacity: 1, transform: 'scale(1)' }],
                    { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
  });
}
