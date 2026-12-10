// 3. Cafe Details Page Loader
function setupCafeDetails(){
  var detailsTitle = document.getElementById("details-name");

  if(!detailsTitle){
    return;
  }

  var cafeList = [
    {
      id: "1",
      name: "The Coffee House",
      locality: "Hazratganj",
      address: "Sample Listing · Hazratganj, Lucknow",
      category: "Italian & Coffee",
      price: "₹300 for two (Sample)",
      rating: "★ 4.5 / 5 (Sample)",
      description: "A cosy place for coffee and conversations (original CafeConnect sample listing).",
      image: "public/images/cafe1.jpg"
    },
    {
      id: "2",
      name: "Brew & Bloom",
      locality: "Gomti Nagar",
      address: "Sample Listing · Gomti Nagar, Lucknow",
      category: "Continental & Cafe",
      price: "₹450 for two (Sample)",
      rating: "★ 4.7 / 5 (Sample)",
      description: "Enjoy delicious food in a beautiful ambience (original CafeConnect sample listing).",
      image: "public/images/cafe2.jpg"
    },
    {
      id: "3",
      name: "The Urban Cafe",
      locality: "Indira Nagar",
      address: "Sample Listing · Indira Nagar, Lucknow",
      category: "Fast Food & Snacks",
      price: "₹250 for two (Sample)",
      rating: "★ 4.3 / 5 (Sample)",
      description: "Your favourite spot for snacks and chill time (original CafeConnect sample listing).",
      image: "public/images/cafe3.jpg"
    },
    {
      id: "4",
      name: "Roastery Coffee House",
      locality: "Hazratganj",
      address: "Jahangirabad Palace, Hazratganj, Lucknow",
      category: "Specialty Coffee & Continental",
      price: "Information not available (demo)",
      rating: "Not verified (demo listing)",
      description: "Popular for Indian specialty coffee brews and cafe meals inside a heritage palace.",
      image: "public/images/cafe4.jpg"
    },
    {
      id: "5",
      name: "The Hazelnut Factory",
      locality: "Aliganj",
      address: "Nirala Nagar / Aliganj Main Road, Aliganj, Lucknow",
      category: "Artisanal Bakery & Cafe",
      price: "Information not available (demo)",
      rating: "Not verified (demo listing)",
      description: "Famous Lucknow bakery and cafe known for pastries, sweets, continental snacks, and coffee.",
      image: "public/images/cafe9.jpg"
    },
    {
      id: "6",
      name: "Third Wave Coffee",
      locality: "Gomti Nagar",
      address: "Experio Mall, Vibhuti Khand, Gomti Nagar, Lucknow",
      category: "Specialty Coffee & Bakery",
      price: "Information not available (demo)",
      rating: "Not verified (demo listing)",
      description: "Specialty coffee roastery and cafe ideal for studying or catching up with friends.",
      image: "public/images/cafe12.jpg"
    }
  ];

  var params = new URLSearchParams(window.location.search);
  var cafeId = params.get("id");
  var chosenCafe = cafeList[0];

  for(var i = 0; i < cafeList.length; i++){
    if(cafeList[i].id === cafeId){
      chosenCafe = cafeList[i];
      break;
    }
  }

  document.getElementById("details-banner-name").textContent = chosenCafe.name;
  document.getElementById("details-banner-address").textContent = "📍 " + chosenCafe.address;
  document.getElementById("details-name").textContent = chosenCafe.name;
  document.getElementById("details-address").textContent = chosenCafe.address;
  document.getElementById("details-locality").textContent = chosenCafe.locality;
  document.getElementById("details-category").textContent = chosenCafe.category;
  document.getElementById("details-price").textContent = chosenCafe.price;
  document.getElementById("details-rating").textContent = chosenCafe.rating;
  document.getElementById("details-description").textContent = chosenCafe.description;

  var img = document.getElementById("details-image");
  img.src = chosenCafe.image;
  img.alt = chosenCafe.name;

  document.getElementById("details-book").href =
    "booking.html?cafe=" + encodeURIComponent(chosenCafe.name);
}

