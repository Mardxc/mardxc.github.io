// Mardxc 3D & Personalizados - Swiper & UI scripts
document.addEventListener('DOMContentLoaded', () => {
  const swiperContainers = document.querySelectorAll('.swiper-container');

  swiperContainers.forEach((container) => {
    const speed = parseInt(container.getAttribute('data-speed') || '600', 10);
    const spaceBetween = parseInt(container.getAttribute('data-space-between') || '24', 10);
    const paginationEnabled = container.getAttribute('data-pagination') === 'true';
    const navigationEnabled = container.getAttribute('data-navigation') === 'true';
    const autoplayEnabled = container.getAttribute('data-autoplay') === 'true';
    const autoplayDelay = parseInt(container.getAttribute('data-autoplay-delay') || '3500', 10);
    const paginationType = container.getAttribute('data-pagination-type') || 'bullets';
    const effect = container.getAttribute('data-effect') || 'slide';

    let breakpoints = {};
    const breakpointsAttr = container.getAttribute('data-breakpoints');
    if (breakpointsAttr) {
      try {
        breakpoints = JSON.parse(breakpointsAttr);
      } catch (err) {
        console.error('Error parsing breakpoints:', err);
      }
    }

    const options = {
      speed,
      spaceBetween,
      effect,
      slidesPerView: 1,
      breakpoints,
    };

    if (paginationEnabled) {
      const paginationEl = container.querySelector('.swiper-pagination');
      if (paginationEl) {
        options.pagination = {
          el: paginationEl,
          clickable: true,
          type: paginationType,
        };
      }
    }

    if (navigationEnabled) {
      const nextEl = container.querySelector('.swiper-button-next');
      const prevEl = container.querySelector('.swiper-button-prev');
      if (nextEl && prevEl) {
        options.navigation = { nextEl, prevEl };
      }
    }

    if (autoplayEnabled) {
      options.autoplay = { delay: autoplayDelay, disableOnInteraction: false };
    }

    if (typeof Swiper !== 'undefined') {
      new Swiper(container, options);
    }
  });

  // Category filter buttons for catalog showcase
  const filterButtons = document.querySelectorAll('[data-filter]');
  const productItems = document.querySelectorAll('[data-category]');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => b.classList.remove('btn-primary', 'active'));
      filterButtons.forEach((b) => b.classList.add('btn-outline-dark'));
      btn.classList.remove('btn-outline-dark');
      btn.classList.add('btn-primary', 'active');

      productItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.remove('d-none');
        } else {
          item.classList.add('d-none');
        }
      });
    });
  });

  // Custom quote prefill helper
  const quoteButtons = document.querySelectorAll('[data-quote-item]');
  const quoteInput = document.getElementById('quoteItemInput');
  const quoteTechSelect = document.getElementById('quoteTechSelect');
  quoteButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (quoteInput) {
        quoteInput.value = btn.getAttribute('data-quote-item') || '';
      }
      const tech = btn.getAttribute('data-quote-tech');
      if (quoteTechSelect && tech) {
        quoteTechSelect.value = tech;
      }
    });
  });
});
