(() => {
  const track = document.querySelector('.profile-cards-mobile-track');
  if (!track) return;
  const isMobile = () => window.matchMedia('(max-width: 767px)').matches;

  let touchStartX = 0;
  let touchStartY = 0;
  let startScrollLeft = 0;
  let gestureAxis = null;

  track.addEventListener('touchstart', (event) => {
    if (!isMobile()) return;
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
    startScrollLeft = track.scrollLeft;
    gestureAxis = null;
  }, { passive: true });

  track.addEventListener('touchmove', (event) => {
    if (!isMobile()) return;
    if (event.touches.length !== 1) return;
    const deltaX = event.touches[0].clientX - touchStartX;
    const deltaY = event.touches[0].clientY - touchStartY;

    if (!gestureAxis && (Math.abs(deltaX) > 6 || Math.abs(deltaY) > 6)) {
      gestureAxis = Math.abs(deltaX) > Math.abs(deltaY) ? 'x' : 'y';
    }

    if (gestureAxis === 'x') {
      event.preventDefault();
      track.scrollLeft = startScrollLeft - deltaX;
    }
  }, { passive: false });

  const stopTouch = () => { gestureAxis = null; };
  track.addEventListener('touchend', stopTouch, { passive: true });
  track.addEventListener('touchcancel', stopTouch, { passive: true });

  let mouseStartX = 0;
  let mouseStartScrollLeft = 0;
  let mouseDragging = false;

  track.addEventListener('mousedown', (event) => {
    if (!isMobile()) return;
    if (event.button !== 0) return;
    mouseDragging = true;
    mouseStartX = event.clientX;
    mouseStartScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (event) => {
    if (!mouseDragging) return;
    const deltaX = event.clientX - mouseStartX;
    if (Math.abs(deltaX) > 3) event.preventDefault();
    track.scrollLeft = mouseStartScrollLeft - deltaX;
  }, { passive: false });

  window.addEventListener('mouseup', () => {
    mouseDragging = false;
    track.classList.remove('is-dragging');
  });
})();
