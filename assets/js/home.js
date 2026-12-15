// Keep the shorter About Me introduction on small screens.
(() => {
  const bio = document.querySelector('#about-me .bio');
  const smallScreen = matchMedia('(max-width: 780px)');
  function setBioVisibility() {
    bio.open = !smallScreen.matches;
  }
  setBioVisibility();
  smallScreen.addEventListener('change', setBioVisibility);

  // In a local preview, open the matching local admissions page.
  if (location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    const link = document.querySelector('#about-me a[href="https://nju-agent.github.io/join.html"]');
    if (link) link.href = 'group-site/join.html';
  }
})();
