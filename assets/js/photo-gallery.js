for (const gallery of document.querySelectorAll('[data-photos]')) {
  const photo = gallery.querySelector('img');
  const counter = gallery.querySelector('output');
  const photos = gallery.dataset.photos.split(' ');
  const photoDirectory = new URL('.', photo.src);
  const label = gallery.dataset.photoLabel;
  let currentPhoto = 0;

  function stepPhoto(step) {
    currentPhoto = (currentPhoto + step + photos.length) % photos.length;
    photo.src = new URL(`${photos[currentPhoto]}.jpg`, photoDirectory);
    photo.alt = `${label} ${currentPhoto + 1} of ${photos.length}`;
    counter.value = `${currentPhoto + 1} / ${photos.length}`;
  }

  for (const button of gallery.querySelectorAll('button[data-step]')) {
    button.addEventListener('click', () => stepPhoto(Number(button.dataset.step)));
  }

  gallery.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    stepPhoto(event.key === 'ArrowLeft' ? -1 : 1);
  });
}
