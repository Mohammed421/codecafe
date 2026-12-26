// Code Café - confirmation page: read the saved booking from the cookie and show it

const confirmation = document.getElementById("confirmation");
const noBooking = document.getElementById("no-booking");

function readBooking() {
  const saved = getCookie("reservation");
  if (saved === null) {
    return null;
  }
  try {
    const booking = JSON.parse(saved);
    if (booking.date && booking.time && booking.guests && booking.seating) {
      return booking;
    }
  } catch (error) {
    // damaged cookie: treat it as no booking
  }
  return null;
}

const booking = readBooking();

if (booking === null) {
  noBooking.hidden = false;
} else {
  document.getElementById("res-date").textContent = new Date(booking.date + "T00:00:00").toDateString();
  document.getElementById("res-time").textContent = booking.time;
  document.getElementById("res-guests").textContent = booking.guests;
  document.getElementById("res-seating").textContent = booking.seating;
  confirmation.hidden = false;
}
