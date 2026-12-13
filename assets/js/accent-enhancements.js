document.addEventListener('DOMContentLoaded', function () {
  document.body.classList.add('accent-border-top');

  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  var navLinks = document.querySelectorAll('.masthead__menu-item a[href]');
  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href) {
      return;
    }

    var normalized = href.split('#')[0].split('/').pop() || 'index.html';
    if (normalized === currentPath) {
      link.classList.add('is-active');
    }
  });

  var contentLinks = document.querySelectorAll(
    '#main a[href], .outercontainer a[href], .content a[href], footer a[href]'
  );

  contentLinks.forEach(function (link) {
    if (link.closest('.masthead')) {
      return;
    }

    if (link.classList.contains('btn') || link.classList.contains('btn-accent')) {
      return;
    }

    if (link.classList.contains('publication-action-link')) {
      return;
    }

    if (link.querySelector('img')) {
      return;
    }

    link.classList.add('link-accent');
  });

  var revealSelectors = [
    '.profile_box',
    '.publication',
    '.team-member',
    '.gallery-card',
    '.white-box',
    '.white-box2',
    '.card',
    '.main.thick',
    '.main.thin',
    '.teaching-courses .publication'
  ];

  var revealTargets = document.querySelectorAll(revealSelectors.join(','));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    revealTargets.forEach(function (target) {
      target.classList.add('animate');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  revealTargets.forEach(function (target, index) {
    target.classList.add('fade-in-up');
    target.style.transitionDelay = String((index % 6) * 60) + 'ms';
    observer.observe(target);
  });
});
