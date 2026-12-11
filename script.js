const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.work-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const brandCarousel = document.querySelector('.brand-carousel');
if (brandCarousel) {
  const track = brandCarousel.querySelector('.brand-track');
  const previousButton = brandCarousel.querySelector('.brand-previous');
  const nextButton = brandCarousel.querySelector('.brand-next');
  const originalSlides = Array.from(track.children);
  const slideCount = originalSlides.length;
  let index = 0;
  let timer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let interactionPaused = false;

  originalSlides.forEach(slide => {
    const clone = slide.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.removeAttribute('role');
    clone.removeAttribute('aria-label');
    track.appendChild(clone);
  });

  function positionTrack(animate) {
    const firstSlide = track.firstElementChild;
    const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
    const distance = (firstSlide.getBoundingClientRect().width + gap) * index;
    track.style.transition = animate ? '' : 'none';
    track.style.transform = 'translate3d(-' + distance + 'px, 0, 0)';
    if (!animate) {
      track.offsetHeight;
      track.style.transition = '';
    }
  }

  function syncTimer() {
    window.clearInterval(timer);
    timer = null;
    if (!reducedMotion && !interactionPaused && !document.hidden) {
      timer = window.setInterval(() => move(1), 4000);
    }
  }

  function move(direction) {
    if (direction < 0 && index === 0) {
      index = slideCount;
      positionTrack(false);
    } else if (direction > 0 && index >= slideCount) {
      index = 0;
      positionTrack(false);
    }
    index += direction;
    positionTrack(true);
  }

  track.addEventListener('transitionend', event => {
    if (event.target === track && event.propertyName === 'transform' && index >= slideCount) {
      index = 0;
      positionTrack(false);
    }
  });

  previousButton.addEventListener('click', () => move(-1));
  nextButton.addEventListener('click', () => move(1));
  brandCarousel.addEventListener('mouseenter', () => {
    interactionPaused = true;
    syncTimer();
  });
  brandCarousel.addEventListener('mouseleave', () => {
    interactionPaused = brandCarousel.contains(document.activeElement);
    syncTimer();
  });
  brandCarousel.addEventListener('focusin', () => {
    interactionPaused = true;
    syncTimer();
  });
  brandCarousel.addEventListener('focusout', event => {
    if (!brandCarousel.contains(event.relatedTarget)) {
      interactionPaused = brandCarousel.matches(':hover');
      syncTimer();
    }
  });
  document.addEventListener('visibilitychange', syncTimer);
  window.addEventListener('resize', () => positionTrack(false));
  syncTimer();
}

document.getElementById('year').textContent = new Date().getFullYear();
