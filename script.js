"use strict";

const DOM = { ... };

let isMenuOpen = false;

function toggleMenu() { ... }
function handleResize() { ... }
function buttonFeedback() { ... }
function handleFormSubmit(e) { ... }
function highlightActiveSection() { ... }

// Events
DOM.menuBtn.addEventListener("click", toggleMenu);
window.addEventListener("resize", handleResize);
window.addEventListener("scroll", highlightActiveSection);
buttonFeedback();
DOM.form?.addEventListener("submit", handleFormSubmit);
