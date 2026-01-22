// NOT USED
import "@tailwindplus/elements";

console.log("App is running");

// Toggle hamburger menu
window.toggleMenu = function (x) {
  x.classList.toggle("change"); // Animate hamburger icon
  const sidebar = document.getElementById("sidebar");
  const sidebar_bg = document.getElementById("sidebar-bg");
  const custom_sidebar = document.querySelector("custom-sidebar");

  custom_sidebar.classList.toggle("fixed");
  sidebar_bg.classList.toggle("fixed");
  sidebar_bg.classList.toggle("opacity-0");
  sidebar_bg.classList.toggle("opacity-50");
  sidebar.classList.toggle("-translate-x-full");
  sidebar.classList.toggle("translate-x-0");
  sidebar.classList.toggle("shadow-[5px_0px_10px_0px_rgba(0,0,0,0.3)]");
};
