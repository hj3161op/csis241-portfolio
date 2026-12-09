// Get the name and price from the link on the houses page.
const details = new URLSearchParams(window.location.search);
const homeName = document.querySelector("#home-name");
const homePrice = document.querySelector("#home-price");
const form = document.querySelector("#mortgage-form");
const result = document.querySelector("#monthly-payment");

if (homeName && homePrice && details.has("name") && details.has("price")) {
  homeName.value = details.get("name");
  homePrice.value = details.get("price");
}

// Calculate the estimated monthly principal and interest payment.
function calculatePayment(event) {
  event.preventDefault();

  const price = Number(homePrice.value);
  const downPayment = Number(document.querySelector("#down-payment").value);
  const interestRate = Number(document.querySelector("#interest-rate").value);
  const years = Number(document.querySelector("#loan-term").value);
  const loanAmount = price - downPayment;
  const months = years * 12;
  const monthlyRate = interestRate / 100 / 12;
  let payment;

  if (downPayment > price) {
    result.textContent = "The down payment cannot be more than the home price.";
    return;
  }

  if (monthlyRate === 0) {
    payment = loanAmount / months;
  } else {
    const growth = (1 + monthlyRate) ** months;
    payment = loanAmount * monthlyRate * growth / (growth - 1);
  }

  result.textContent = "Estimated monthly payment: $" + payment.toFixed(2);
}

if (form) {
  form.addEventListener("submit", calculatePayment);
}

// Filter the listings as the visitor changes either menu.
const maxPrice = document.querySelector("#max-price");
const minBeds = document.querySelector("#min-beds");
const listings = document.querySelectorAll(".listing");

function filterHomes() {
  const priceLimit = Number(maxPrice.value);
  const bedroomMinimum = Number(minBeds.value);

  listings.forEach(function (listing) {
    const price = Number(listing.dataset.price);
    const bedrooms = Number(listing.dataset.beds);
    const priceMatches = priceLimit === 0 || price <= priceLimit;
    const bedsMatch = bedrooms >= bedroomMinimum;

    if (priceMatches && bedsMatch) {
      listing.hidden = false;
    } else {
      listing.hidden = true;
    }
  });

}

if (maxPrice && minBeds) {
  maxPrice.addEventListener("change", filterHomes);
  minBeds.addEventListener("change", filterHomes);
}
