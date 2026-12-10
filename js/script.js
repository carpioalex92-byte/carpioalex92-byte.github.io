// Alexander Carpio
// CIS 148 - Capstone Milestone 3
// Adds a contact form thank-you message and mobile navigation menu.

// Check that the JavaScript file is connected.
console.log("Maestra Lina JavaScript loaded.");

// =================================
// PART B: CONTACT FORM THANK-YOU MESSAGE
// =================================

// Select the contact form, thank-you message, and name field.
const contactForm = document.querySelector(".contact-section form");
const formMessage = document.querySelector("#form-message");
const nameField = document.querySelector("#name");

// Check that the contact form exists before adding the event.
if (contactForm && formMessage && nameField) {

    // Run this function when the form is submitted.
    contactForm.addEventListener("submit", function(event) {

        // Prevent the page from reloading or leaving.
        event.preventDefault();

        // Get the visitor's name.
        const visitorName = nameField.value.trim();

        // Display a personalized thank-you message.
        formMessage.textContent = `Thank you, ${visitorName || "there"}! This is a class project, so your message was not actually sent.`;

        // Clear all form fields.
        contactForm.reset();

    });

}

// =================================
// PART C: MOBILE NAVIGATION MENU
// =================================

// Select the menu button and navigation.
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#site-navigation");

// Check that the menu button and navigation exist.
if (menuButton && navigation) {

    // Run this function when the menu button is clicked.
    menuButton.addEventListener("click", function() {

        // Open or close the navigation menu.
        navigation.classList.toggle("is-open");

        // Check whether the menu is currently open.
        const menuIsOpen = navigation.classList.contains("is-open");

        // Update the accessibility information.
        menuButton.setAttribute("aria-expanded", menuIsOpen);

        // Update the button text.
        menuButton.textContent = menuIsOpen ? "Close Menu" : "Menu";

    });

}
