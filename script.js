
// AQUA ESTATES - PROPERTY SEARCH

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function () {

    const location = document
        .getElementById("locationSearch")
        .value.toLowerCase().trim();

    const type = document.getElementById("typeFilter").value;

    const price = document.getElementById("priceFilter").value;

    const properties = document.querySelectorAll(".property-card");

    let visibleCount = 0;

    properties.forEach(function (property) {

        const propertyLocation = property.dataset.location;
        const propertyType = property.dataset.type;
        const propertyPrice = Number(property.dataset.price);

        const locationMatch =
            location === "" || propertyLocation.includes(location);

        const typeMatch =
            type === "all" || propertyType === type;

        const priceMatch =
            price === "all" || propertyPrice <= Number(price);

        if (locationMatch && typeMatch && priceMatch) {
            property.style.display = "block";
            visibleCount++;
        } else {
            property.style.display = "none";
        }

    });

    document.getElementById("noResults").hidden = visibleCount !== 0;

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });

});


// PROPERTY DETAILS

function showDetails(button) {

    const card = button.closest(".property-card");

    const image = card.querySelector(".property-image img").src;
    const title = card.querySelector("h3").textContent;
    const location = card.querySelector(".property-location").textContent;
    const price = card.querySelector(".property-bottom strong").textContent;
    const features = card.querySelector(".property-features").textContent;

    document.getElementById("modalImage").src = image;
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalLocation").textContent = location;
    document.getElementById("modalPrice").textContent = price;
    document.getElementById("modalFeatures").textContent = features;

    document.getElementById("propertyModal").classList.add("active");

}


// CLOSE PROPERTY DETAILS

function closeDetails() {

    document.getElementById("propertyModal").classList.remove("active");

}


// CLOSE MODAL BY CLICKING OUTSIDE

document.getElementById("propertyModal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeDetails();
    }

});


// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your message has been received.";

    document.getElementById("formMessage").style.color = "#28594b";

    this.reset();

});


// NAVIGATION ACTIVE FEEDBACK

document.querySelectorAll("nav a").forEach(function(link) {

    link.addEventListener("click", function() {

        document.querySelectorAll("nav a").forEach(function(item) {
            item.style.color = "";
        });

        this.style.color = "#65a891";

    });

});


// WELCOME MESSAGE

console.log("Welcome to AQUA ESTATES!");
console.log("Your dream property is waiting for you.");
