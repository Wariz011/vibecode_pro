// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});

// Fade-in animation on load
window.addEventListener("DOMContentLoaded", function() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("show");
    }, index * 300);
  });
});