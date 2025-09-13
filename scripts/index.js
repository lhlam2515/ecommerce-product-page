const navbarMenu = document.getElementById("navbar-menu");
const menuButton = document.getElementById("menu-button");
const closeMenuButton = document.getElementById("close-menu-button");
const lightboxOverlay = document.getElementById("lightbox-overlay");

const productGallery = document.getElementById("product-gallery");
const navButtons = productGallery.querySelectorAll(
  ".product-gallery__nav-button"
);
const mainImage = productGallery.querySelector(
  ".product-gallery__preview > img"
);
const thumbnails = productGallery.querySelectorAll(
  ".product-gallery__thumbnail"
);

const toggleMenu = () => {
  navbarMenu.classList.toggle("hidden");
  lightboxOverlay.classList.toggle("hidden");
  document.body.classList.toggle("no-scroll");
};

menuButton.addEventListener("click", toggleMenu);
closeMenuButton.addEventListener("click", toggleMenu);
lightboxOverlay.addEventListener("click", toggleMenu);

const getCurrentImage = () => {
  const src = mainImage.getAttribute("src");
  return src.split("/").pop().split(".")[0];
};

const getNextImage = (currentImage, numberOfImages, direction) => {
  let newImageNumber = parseInt(currentImage.split("-").pop());
  if (direction === "next") {
    newImageNumber = (newImageNumber % numberOfImages) + 1;
  } else if (direction === "previous") {
    newImageNumber =
      ((newImageNumber - 2 + numberOfImages) % numberOfImages) + 1;
  }
  return newImageNumber;
};

const navigateImage = (event) => {
  const currentImage = getCurrentImage();
  const numberOfImages = thumbnails.length;
  const direction = event.currentTarget.dataset.direction;

  const newImageNumber = getNextImage(currentImage, numberOfImages, direction);

  const newImageSrc = currentImage.replace(/\d+$/, newImageNumber);
  mainImage.setAttribute("src", `./images/${newImageSrc}.jpg`);

  updateActiveThumbnail();
};

const chooseThumbnail = (event) => {
  const selectedThumbnail = event.currentTarget;
  let newImageSrc = selectedThumbnail.getAttribute("src");

  newImageSrc = newImageSrc.replace("-thumbnail", "");
  mainImage.setAttribute("src", newImageSrc);

  updateActiveThumbnail();
};

const updateActiveThumbnail = () => {
  const currentImage = getCurrentImage();

  thumbnails.forEach((thumbnail) => {
    const thumbImage = thumbnail.getAttribute("src");

    if (thumbImage.includes(currentImage)) {
      thumbnail.classList.add("active");
    } else {
      thumbnail.classList.remove("active");
    }
  });
};

navButtons.forEach((button) => {
  button.addEventListener("click", navigateImage);
});

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", chooseThumbnail);
});
