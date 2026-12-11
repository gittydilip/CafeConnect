
function getTodayDate(){
  var today = new Date();
  var year = today.getFullYear();
  var month = String(today.getMonth() + 1).padStart(2, "0");
  var day = String(today.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

function setupBookingForm(){
  var form = document.getElementById("booking-form");

  if(!form){
    return;
  }

  var nameInput = document.getElementById("name");
  var cafeSelect = document.getElementById("cafe");
  var dateInput = document.getElementById("date");
  var timeInput = document.getElementById("time");
  var peopleSelect = document.getElementById("people");
  var errorBox = document.getElementById("booking-error");
  var confirmationBox = document.getElementById("booking-confirmation");

  var todayDate = getTodayDate();
  dateInput.setAttribute("min", todayDate);


  var params = new URLSearchParams(window.location.search);
  var cafeParam = params.get("cafe");
  if (cafeParam) {
    cafeSelect.value = cafeParam;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    errorBox.classList.add("d-none");
    confirmationBox.classList.add("d-none");

    var name = nameInput.value.trim();
    var cafe = cafeSelect.value;
    var date = dateInput.value;
    var time = timeInput.value;
    var people = peopleSelect.value;

    if(name === ""){
      showBookingError("Please enter your name.");
      return;
    }

    if(cafe === ""){
      showBookingError("Please select a cafe.");
      return;
    }

    if(date === ""){
      showBookingError("Please select a booking date.");
      return;
    }

    if(date < getTodayDate()){
      showBookingError("Booking date cannot be in the past.");
      return;
    }

    if(time === ""){
      showBookingError("Please select a booking time.");
      return;
    }

    if(people === ""){
      showBookingError("Please select the number of people.");
      return;
    }

   
    confirmationBox.textContent = "";

    var title = document.createElement("strong");
    title.textContent = "Table Request Submitted";
    confirmationBox.appendChild(title);

    var summary = document.createElement("p");
    summary.className = "mb-0 mt-2";
    summary.textContent =
      "Thank you, " + name + "! Your table request for " + people +
      " at " + cafe + " on " + date + " at " + time +
      " has been recorded. Note: availability and reservation confirmation depend on the café.";
    confirmationBox.appendChild(summary);

    confirmationBox.classList.remove("d-none");
  });

  function showBookingError(message){
    errorBox.textContent = message;
    errorBox.classList.remove("d-none");
  }
}
