/* Destinations page — filter + search */
(function () {
  var grid = document.getElementById('places');
  if (!grid) return;

  var items = Array.prototype.slice.call(grid.querySelectorAll('.place-item'));
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var searchInput = document.getElementById('placeSearch');
  var emptyState = document.getElementById('emptyState');
  var resultsNote = document.getElementById('resultsNote');

  var activeCategory = 'all';
  var query = '';

  function applyFilters() {
    var visible = 0;

    items.forEach(function (item) {
      var category = item.getAttribute('data-category') || '';
      var name = (item.getAttribute('data-name') || '').toLowerCase();

      var matchCategory = activeCategory === 'all' || category === activeCategory;
      var matchSearch = !query || name.indexOf(query) !== -1;
      var show = matchCategory && matchSearch;

      item.classList.toggle('d-none', !show);
      if (show) visible++;
    });

    if (emptyState) emptyState.classList.toggle('show', visible === 0);

    if (resultsNote) {
      if (activeCategory === 'all' && !query) {
        resultsNote.textContent = 'Showing all ' + items.length + ' destinations';
      } else {
        resultsNote.textContent = 'Showing ' + visible + ' destination' + (visible === 1 ? '' : 's');
      }
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      activeCategory = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      query = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }

  /* fallback: agar script.js year set na kare */
  document.querySelectorAll('.current-year').forEach(function (el) {
    if (!el.textContent.trim()) el.textContent = new Date().getFullYear();
  });

  applyFilters();
})();