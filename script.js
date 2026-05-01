document.addEventListener("DOMContentLoaded", () => {

  // Dark mode toggle
  const button = document.getElementById("darkModeToggle");
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });

  // Scroll animation
  const elements = document.querySelectorAll(".hidden");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });

  elements.forEach(el => observer.observe(el));

});