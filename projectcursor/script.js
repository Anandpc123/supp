(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !open);
      nav.style.display = open ? '' : 'flex';
      nav.style.position = open ? '' : 'absolute';
      nav.style.top = open ? '' : '100%';
      nav.style.left = open ? '' : '0';
      nav.style.right = open ? '' : '0';
      nav.style.flexDirection = 'column';
      nav.style.background = 'var(--bg-elevated)';
      nav.style.padding = '1rem';
      nav.style.borderBottom = '1px solid var(--border)';
    });
  }

  // Scroll-triggered reveal for sections
  var sections = document.querySelectorAll('.section[data-animate]');
  if (!sections.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { rootMargin: '0px 0px -80px 0px', threshold: 0.1 }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
