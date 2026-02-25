// Dynamic Greeting
function setDynamicGreeting() {
    const greetingElement = document.querySelector("#dynamic-greeting");
    const currentHour = new Date().getHours();

    let greeting = "Welcome";
    if (currentHour < 12) {
        greeting = "Good Morning";
    } else if (currentHour < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    greetingElement.textContent = `${greeting}, I'm Amrit Kharel!`;
}

// Toggle Navigation Menu for Mobile
function toggleNavMenu() {
    const hamburgerMenu = document.querySelector(".hamburger-menu");
    const navLinks = document.querySelector(".nav-links");

    hamburgerMenu.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// Smooth Scroll to Contact Section
function smoothScrollToContact() {
    const ctaButton = document.querySelector(".cta-btn");
    const contactSection = document.querySelector("#contact");

    ctaButton.addEventListener("click", (event) => {
        event.preventDefault();
        contactSection.scrollIntoView({ behavior: "smooth" });
    });
}

// Initialize All Functionalities
document.addEventListener("DOMContentLoaded", () => {
    setDynamicGreeting();
    toggleNavMenu();
    smoothScrollToContact();
});
