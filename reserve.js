// Code Café - reservation form: live summary, date check, and saving to a cookie

const form = document.getElementById("reserve-form");
const dateInput = document.getElementById("date");
const timeSelect = document.getElementById("time");
const guestsSelect = document.getElementById("guests");
const dateError = document.getElementById("date-error");

const summaryDate = document.getElementById("sum-date");
const summaryTime = document.getElementById("sum-time");
const summaryGuests = document.getElementById("sum-guests");
const summarySeating = document.getElementById("sum-seating");

const seatingNames = { quiet: "Quiet Zone", group: "Group Table" };

// Text shown for each choice (or the starting text if nothing is chosen)
function getDateText() {
  if (dateInput.value === "") {
    return "Choose a date";
  }
  return new Date(dateInput.value + "T00:00:00").toDateString();
}

function getTimeText() {
  return timeSelect.value === "" ? "Choose a time" : timeSelect.value;
}

function getGuestsText() {
  return guestsSelect.options[guestsSelect.selectedIndex].text;
}

function getSeatingText() {
  const seating = form.elements["seating"].value;
  return seating === "" ? "Choose a seating area" : seatingNames[seating];
}

function updateSummary() {
  summaryDate.textContent = getDateText();
  summaryTime.textContent = getTimeText();
  summaryGuests.textContent = getGuestsText();
  summarySeating.textContent = getSeatingText();
}

// Accept today or a future date only
function isTodayOrFuture(dateValue) {
  const chosen = new Date(dateValue + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return chosen >= today;
}

function showError(message) {
  dateError.textContent = message;
  dateError.hidden = false;
}

function clearError() {
  dateError.textContent = "";
  dateError.hidden = true;
}

// Update the summary whenever any field changes
form.addEventListener("input", updateSummary);
form.addEventListener("change", updateSummary);

dateInput.addEventListener("input", clearError);

// "Clear Form" resets the fields, then the summary goes back to its start
form.addEventListener("reset", function () {
  clearError();
  setTimeout(updateSummary, 0);
});

// The browser checks required fields and the email format before this runs
form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!isTodayOrFuture(dateInput.value)) {
    showError("Please choose today or a future date. Past dates cannot be reserved.");
    dateInput.focus();
    return;
  }

  // Only the four booking details are saved - not the name or email
  const booking = {
    date: dateInput.value,
    time: getTimeText(),
    guests: getGuestsText(),
    seating: getSeatingText()
  };

  setCookie("reservation", JSON.stringify(booking), 1);

  if (getCookie("reservation") === null) {
    showError("Your booking could not be saved. Please enable cookies and open the site with Live Server.");
    return;
  }

  window.location.href = "thanks.html";
});

updateSummary();
