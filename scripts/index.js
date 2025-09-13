const navbarMenu = document.getElementById("navbar-menu");
const menuButton = document.getElementById("menu-button");
const closeMenuButton = document.getElementById("close-menu-button");
const lightboxOverlay = document.getElementById("lightbox-overlay");

const toggleMenu = () => {
  navbarMenu.classList.toggle("hidden");
  lightboxOverlay.classList.toggle("hidden");
  document.body.classList.toggle("no-scroll");
};

menuButton.addEventListener("click", toggleMenu);
closeMenuButton.addEventListener("click", toggleMenu);
lightboxOverlay.addEventListener("click", toggleMenu);
