/* =====================================================
   PAK TRAIL - JavaScript
   Part 1: footer year
   Part 2: plan-trip budget estimate
   Part 3: destinations filter + search
   Part 4: booking form + confirmation popup
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  setFooterYear();
  setupTripEstimate();
  setupDestinationFilter();
  setupBookingForm();
});


/* ---------- Part 1: show current year in the footer ---------- */
function setFooterYear() {
  var yearSpans = document.querySelectorAll(".current-year");

  yearSpans.forEach(function (span) {
    span.textContent = new Date().getFullYear();
  });
}


/* ---------- Part 2: plan-trip budget estimate ---------- */
function setupTripEstimate() {
  var tripForm = document.getElementById("tripForm");
  if (!tripForm) return; // this page has no trip form

  // price per person per day (in Rs.)
  var rates = { budget: 4500, standard: 7500, comfort: 11500 };

  tripForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var destination = document.getElementById("destination").value;
    var people = Number(document.getElementById("travelers").value);
    var days = Number(document.getElementById("duration").value);
    var style = document.getElementById("travelStyle").value;
    var feedback = document.getElementById("tripFeedback");

    if (destination === "" || people < 1 || people > 20) {
      feedback.textContent = "Please choose a destination and enter 1-20 travellers.";
      return;
    }

    var total = rates[style] * people * days;

    document.getElementById("estimateTotal").textContent = "Rs. " + total.toLocaleString("en-PK");
    document.getElementById("estimateDetails").textContent =
      destination + " · " + people + " traveller(s) · " + days + " day(s). This is only an estimate, not a booking quote.";
    feedback.textContent = "Your estimated budget has been calculated.";
  });
}


/* ---------- Part 3: destinations filter + search ---------- */
function setupDestinationFilter() {
  var grid = document.getElementById("places");
  if (!grid) return; // this page has no destination grid

  var cards = grid.querySelectorAll(".place-item");
  var filterButtons = document.querySelectorAll(".filter-btn");
  var searchInput = document.getElementById("placeSearch");
  var emptyState = document.getElementById("emptyState");
  var resultsNote = document.getElementById("resultsNote");

  var selectedCategory = "all";
  var searchText = "";

  // show or hide every card depending on the filter and the search
  function updateCards() {
    var visibleCount = 0;

    cards.forEach(function (card) {
      var category = card.getAttribute("data-category");
      var name = card.getAttribute("data-name");

      var categoryMatches = selectedCategory === "all" || category === selectedCategory;
      var searchMatches = name.indexOf(searchText) !== -1;

      if (categoryMatches && searchMatches) {
        card.classList.remove("d-none");
        visibleCount++;
      } else {
        card.classList.add("d-none");
      }
    });

    emptyState.classList.toggle("show", visibleCount === 0);
    resultsNote.textContent = "Showing " + visibleCount + " of " + cards.length + " destinations";
  }

  // when a filter button is clicked
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      selectedCategory = button.getAttribute("data-filter");
      updateCards();
    });
  });

  // when the user types in the search box
  searchInput.addEventListener("input", function () {
    searchText = searchInput.value.trim().toLowerCase();
    updateCards();
  });

  updateCards();
}


/* ---------- Part 4: booking form + confirmation popup ---------- */
function setupBookingForm() {
  var form = document.getElementById("bookingForm");
  if (!form) return; // this page has no booking form

  var destinationSelect = document.getElementById("bookDestination");
  var dateInput = document.getElementById("bookDate");

  // 1) If the user clicked "Book Now" on a card, select that destination
  var params = new URLSearchParams(window.location.search);
  var chosenPlace = params.get("destination");
  if (chosenPlace) {
    destinationSelect.value = chosenPlace;
  }

  // 2) Do not allow dates from the past
  var today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);

  // 3) When the form is submitted
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Bootstrap shows red/green messages when this class is added
    form.classList.add("was-validated");

    // stop here if any field is empty or wrong
    if (!form.checkValidity()) {
      return;
    }

    // read the values typed by the user
    var fullName = document.getElementById("bookName").value.trim();
    var firstName = fullName.split(" ")[0];
    var destination = destinationSelect.value;
    var travellers = document.getElementById("bookTravellers").value;
    var transport = document.getElementById("bookTransport").value;
    var city = document.getElementById("bookCity").value.trim();
    var days = document.getElementById("bookDays").value;
    var travelDate = formatDate(dateInput.value);

    // make a simple booking number, example: PT-48213
    var bookingId = "PT-" + Math.floor(10000 + Math.random() * 90000);

    // write the message inside the popup
    document.getElementById("modalHeading").textContent = firstName + ", your tickets are booked!";
    document.getElementById("modalMessage").textContent =
      "Pack your bags, " + firstName + "! Your trip to " + destination + " is confirmed for " + travelDate +
      ". The mountains, the fresh air and a lot of good memories are waiting for you. Have a safe and wonderful journey!";

    document.getElementById("modalSummary").innerHTML =
      "<strong>Booking No:</strong> " + bookingId + "<br>" +
      "<strong>Destination:</strong> " + destination + "<br>" +
      "<strong>Travel date:</strong> " + travelDate + " (" + days + " days)<br>" +
      "<strong>Travellers:</strong> " + travellers + "<br>" +
      "<strong>Transport:</strong> " + transport + " from " + escapeText(city);

    // open the popup (Bootstrap modal)
    var popup = new bootstrap.Modal(document.getElementById("confirmModal"));
    popup.show();

    // clear the form for the next booking
    form.reset();
    form.classList.remove("was-validated");
  });
}

// turns 2026-12-15 into "15 December 2026"
function formatDate(dateText) {
  var date = new Date(dateText + "T00:00:00");
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

// stops user text from being treated as HTML
function escapeText(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
