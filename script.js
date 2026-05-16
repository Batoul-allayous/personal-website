document.addEventListener('DOMContentLoaded', function() {
  const slidesContainer = document.querySelector('.slides');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  const dotsContainer = document.querySelector('.slider-dots');
  let current = 0;
  const total = slides.length;
  let interval = null;

  function createDots() {
    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      btn.addEventListener('click', () => {
        goToSlide(i);
        restartAutoplay();
      });
      dotsContainer.appendChild(btn);
    }
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('button');
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function goToSlide(index) {
    current = (index + total) % total;
    slidesContainer.style.transform = `translateX(-${current * 100}%)`;
    updateDots();
  }

  function nextSlide() {
    goToSlide(current + 1);
  }

  function prevSlide() {
    goToSlide(current - 1);
  }

  function startAutoplay() {
    if (interval) return;
    interval = setInterval(nextSlide, 4000);
  }

  function stopAutoplay() {
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  if (!slidesContainer || slides.length === 0) return;

  createDots();
  updateDots();
  startAutoplay();

  nextBtn.addEventListener('click', () => { nextSlide(); restartAutoplay(); });
  prevBtn.addEventListener('click', () => { prevSlide(); restartAutoplay(); });

  const sliderEl = document.querySelector('.slider-container');
  sliderEl.addEventListener('mouseenter', stopAutoplay);
  sliderEl.addEventListener('mouseleave', startAutoplay);
});
