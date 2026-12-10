// Plain JavaScript for CafeConnect interactive features:
// 1. Home page search redirect
// 2. Explore page URL search filtering (across the 6 listed cafes)
// 3. Cafe Details page data display
// 4. Booking form validation and request submission message
document.addEventListener("DOMContentLoaded", function () {
  setupHomeSearch();
  setupExploreFilter();
  setupCafeDetails();
  setupBookingForm();
});

//1.Home Page Search Bar
function setupHomeSearch(){
  var homeForm = document.getElementById("home-search-form");
  var homeInput = document.getElementById("home-search-input");

  if(!homeForm || !homeInput){
    return;
  }

  homeForm.addEventListener("submit", function (event){
    event.preventDefault();
    var text = homeInput.value.trim();

    if(text !== ""){
      window.location.href = "explore.html?search=" + encodeURIComponent(text);
    }else{
      window.location.href = "explore.html";
    }
  });
}

// 2. Explore Page: Filter by URL Search Query (?search=...)
function setupExploreFilter(){
  var cafeCards = document.querySelectorAll(".cafe-item");
  var noResultsBox = document.getElementById("no-results");

  if(cafeCards.length === 0){
    return;
  }

  var params = new URLSearchParams(window.location.search);
  var initialSearch = params.get("search");
  var query = initialSearch ? initialSearch.trim().toLowerCase() : "";

  if(query === ""){
    return;
  }

  var visibleCount = 0;

  for(var i = 0; i < cafeCards.length; i++){
    var card = cafeCards[i];
    var cafeName = card.getAttribute("data-name").toLowerCase();

    if(cafeName.indexOf(query) !== -1){
      card.classList.remove("d-none");
      visibleCount = visibleCount + 1;
    }else{
      card.classList.add("d-none");
    }
  }

  if(noResultsBox){
    if(visibleCount === 0){
      noResultsBox.classList.remove("d-none");
    }else{
      noResultsBox.classList.add("d-none");
    }
  }
}

