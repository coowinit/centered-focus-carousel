(() => {
  const root = document.querySelector('#centered-focus-carousel');

  if (!root || typeof Swiper === 'undefined') {
    return;
  }

  const swiperEl = root.querySelector('.focus-swiper');
  const prevEl = root.querySelector('.focus-nav__prev');
  const nextEl = root.querySelector('.focus-nav__next');
  const scrollbarEl = root.querySelector('.focus-scrollbar');

  new Swiper(swiperEl, {
    slidesPerView: 'auto',
    centeredSlides: true,
    loop: true,
    speed: 650,
    grabCursor: true,
    watchSlidesProgress: true,
    keyboard: {
      enabled: true,
      onlyInViewport: true
    },
    navigation: {
      prevEl,
      nextEl
    },
    scrollbar: {
      el: scrollbarEl,
      draggable: true,
      hide: false
    }
  });
})();
