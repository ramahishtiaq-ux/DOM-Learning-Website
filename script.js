
"use strict";
const courseCards = document.querySelectorAll(".course-card");
courseCards.forEach((card) => {
    const expandButton = card.querySelector(".expand-btn");
    expandButton.addEventListener("click", () => {
        const isOpen = card.classList.toggle("open");
        expandButton.setAttribute("aria-expanded", isOpen);
    });
});
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => {
            item.classList.remove("active");
        });
        link.classList.add("active");
    });
});
const continueButton = document.querySelector(".btn-primary");
continueButton.addEventListener("click", () => {
    document.querySelector("#courses").scrollIntoView({
        behavior: "smooth"
    });
});
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM Learning Dashboard Loaded Successfully!");

});
