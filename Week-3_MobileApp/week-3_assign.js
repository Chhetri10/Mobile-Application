// HAMBURGER MENU
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// APPOINTMENT CONFIRMATION USING JQUERY
$(document).ready(function () {
  $("#bookBtn").click(function () {
    let name = $("#name").val();
    let service = $("#service").val();
    let date = $("#date").val();

    if (name === "" || date === "") {
      $("#output").text("Please fill all fields.");
    } else {
      $("#output").text("Appointment booked for " + name + " on " + date + " for " + service + ".");
    }
  });
});
