
// Get all portfolio filter buttons
const filterButtons = document.querySelectorAll(".filter-button");

// Get all portfolio project cards
const portfolioCards = document.querySelectorAll(".portfolio-card");

// Loop through each filter button
filterButtons.forEach(button => {

    // Listen for a click
    button.addEventListener("click", () => {

        // Get the selected category
        const selectedFilter = button.dataset.filter;

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Check every portfolio card
        portfolioCards.forEach(card => {

            // Get the project's category
            const category = card.dataset.category;

            // Decide whether to show the card
            if (
                selectedFilter === "all" ||
                selectedFilter === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});

// ==========================
// VEXORA CONTACT FORM
// ==========================

// Get the contact form
const contactForm = document.getElementById("contactForm");

// Get the status message element
const formStatus = document.getElementById("formStatus");

// Listen for form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get information from the form
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check if any field is empty
    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please fill in all fields.";

        return;

    }


    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";

        return;

    }


    // Check message length
    if (message.length < 10) {

        formStatus.textContent = "Your message must contain at least 10 characters.";

        return;

    }


    // Display successful validation
    formStatus.textContent =
        "Your information is valid! Message delivery will be connected soon.";

    // Clear the form
    contactForm.reset();

});

/* ============================= */
/* LESSON 8: MOBILE MENU */
/* ============================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Check that the menu elements exist
if (menuToggle && navLinks) {

    // Open and close the mobile menu
    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        // Check whether the menu is open
        const isOpen = navLinks.classList.contains("active");

        // Update accessibility information
        menuToggle.setAttribute("aria-expanded", isOpen);

        // Update the button description
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close the menu after clicking a navigation link
    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}
