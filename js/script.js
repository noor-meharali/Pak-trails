
/* Shared site behaviour */
document.addEventListener('DOMContentLoaded', function () {
document.querySelectorAll('.current-year').forEach(function (el) {
el.textContent = new Date().getFullYear();
});

var tripForm = document.getElementById('tripForm');
if (tripForm) {
var rates = { budget: 4500, standard: 7500, comfort: 11500 };
tripForm.addEventListener('submit', function (event) {
event.preventDefault();
var destination = document.getElementById('destination').value;
var people = Number(document.getElementById('travelers').value);
var days = Number(document.getElementById('duration').value);
var style = document.getElementById('travelStyle').value;
var feedback = document.getElementById('tripFeedback');
if (!destination || !Number.isInteger(people) || people < 1 || people > 20) {
feedback.textContent = 'Please choose a destination and enter 1–20 travellers.';
return;
}
var total = rates[style] * people * days;
document.getElementById('estimateTotal').textContent = 'Rs. ' + total.toLocaleString('en-PK');
document.getElementById('estimateDetails').textContent =
destination + ' · ' + people + ' traveller(s) · ' + days + ' day(s). This is an illustrative estimate, not a booking quote.';
feedback.textContent = 'Your estimated budget has been calculated.';
});
}
});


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

var matchCat = activeCategory === 'all' || category === activeCategory;
var matchQ = !query || name.indexOf(query) !== -1;
var show = matchCat && matchQ;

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

applyFilters();
})();


