// Feature 1: Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

// Feature 2: Content Filtering (Filter by Apartment or House)
const typeFilter = document.getElementById("type-filter");
const propertyCards = document.querySelectorAll(".card");

if (typeFilter) {
  typeFilter.addEventListener("change", () => {
    const selectedType = typeFilter.value;

    propertyCards.forEach((card) => {
      const cardType = card.getAttribute("data-type");
      if (selectedType === "all" || cardType === selectedType) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
}

// Feature 3: Form Validation
const viewingForm = document.getElementById("viewing-form");
const feedback = document.getElementById("form-feedback");

if (viewingForm) {
  viewingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const property = document.getElementById("property").value.trim()
    const date = document.getElementById("date").value.trim();

    if (name === "" || phone === "" || date === "") {
      feedback.textContent = "Please fill in all required fields.";
      feedback.style.color = "#b91c1c";
      return;
    }

    if (phone.length < 10) {
      feedback.textContent = "Please enter a valid 10-digit phone number.";
      feedback.style.color = "#b91c1c";
      return;
    }

    feedback.textContent = `Thank you, ${name}! Your viewing request has been submitted.`;
    feedback.style.color = "#15803d";
    viewingForm.reset();
  });
}
