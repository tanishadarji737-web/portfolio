/* View Event */
function viewEvent(title, desc, price) {
  localStorage.setItem("event", JSON.stringify({title, desc, price}));
  window.location.href = "event.html";
}

/* Load Event Details */
if (window.location.pathname.includes("event.html")) {
  let event = JSON.parse(localStorage.getItem("event"));

  document.getElementById("title").innerText = event.title;
  document.getElementById("desc").innerText = event.desc;
  document.getElementById("price").innerText = event.price;
}

/* Book Ticket */
function bookTicket() {
  window.location.href = "booking.html";
}

/* Confirm Booking */
function confirmBooking() {
  let tickets = document.getElementById("tickets").value;

  if (tickets === "" || tickets <= 0) {
    alert("Enter valid tickets");
    return;
  }

  alert("Booking Confirmed 🎉");
}