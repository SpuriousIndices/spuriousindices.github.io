// List / grid toggle. The choice is remembered across pages and visits.
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.view-toggle button');

  function setView(view) {
    root.dataset.view = view;
    localStorage.setItem('view', view);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.view === view ? 'true' : 'false');
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setView(b.dataset.view); });
  });
  setView(root.dataset.view || 'grid');
})();
