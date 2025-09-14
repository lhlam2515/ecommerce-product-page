const navbarMenu = document.getElementById("navbar-menu");
const menuButton = document.getElementById("menu-button");
const closeMenuButton = document.getElementById("close-menu-button");
const menuOverlay = document.getElementById("menu-overlay");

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

const cartButton = document.getElementById("cart-button");
const cartDropdown = document.getElementById("cart-dropdown");

const toggleMenu = () => {
  navbarMenu.classList.toggle("hidden");
  menuOverlay.classList.toggle("hidden");
  document.body.classList.toggle("no-scroll");
};

menuButton.addEventListener("click", toggleMenu);
closeMenuButton.addEventListener("click", toggleMenu);
menuOverlay.addEventListener("click", toggleMenu);

const toggleCartDropdown = () => {
  cartDropdown.classList.toggle("hidden");
};

cartButton.addEventListener("click", toggleCartDropdown);

const getCurrentImage = (imageElement) => {
  const src = imageElement.getAttribute("src");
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

const navigateImage = (event, imageElement, thumbnailElements) => {
  const currentImage = getCurrentImage(imageElement);
  const numberOfImages = thumbnailElements.length;
  const direction = event.currentTarget.dataset.direction;

  const newImageNumber = getNextImage(currentImage, numberOfImages, direction);

  const newImageSrc = currentImage.replace(/\d+$/, newImageNumber);
  imageElement.setAttribute("src", `./images/${newImageSrc}.jpg`);

  updateActiveThumbnail(imageElement, thumbnailElements);
};

const chooseThumbnail = (event, imageElement, thumbnailElements) => {
  const selectedThumbnail = event.currentTarget;
  let newImageSrc = selectedThumbnail.getAttribute("src");

  newImageSrc = newImageSrc.replace("-thumbnail", "");
  imageElement.setAttribute("src", newImageSrc);

  updateActiveThumbnail(imageElement, thumbnailElements);
};

const updateActiveThumbnail = (imageElement, thumbnailElements) => {
  const currentImage = getCurrentImage(imageElement);

  thumbnailElements.forEach((thumbnail) => {
    const thumbImage = thumbnail.getAttribute("src");

    if (thumbImage.includes(currentImage)) {
      thumbnail.classList.add("active");
    } else {
      thumbnail.classList.remove("active");
    }
  });
};

navButtons.forEach((button) => {
  button.addEventListener("click", (event) =>
    navigateImage(event, mainImage, thumbnails)
  );
});

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", (event) =>
    chooseThumbnail(event, mainImage, thumbnails)
  );
});

let lightboxOverlay = document.getElementById("lightbox-overlay");

const createLightboxElement = (productGallery) => {
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox-overlay";
  lightbox.className = "lightbox overlay";

  const lightboxContent = document.createElement("div");
  lightboxContent.className = "product-gallery";

  const closeButton = document.createElement("button");
  closeButton.id = "close-lightbox-button";
  closeButton.type = "button";
  closeButton.className = "lightbox__close-button";
  closeButton.setAttribute("aria-label", "Close lightbox");
  closeButton.innerHTML = `<img src="./images/icon-close.svg" alt="" width="20" height="20" />`;

  const preview = productGallery.querySelector(".product-gallery__preview");
  const thumbnails = productGallery.querySelector(
    ".product-gallery__thumbnails"
  );

  lightboxContent.appendChild(closeButton);
  lightboxContent.appendChild(preview.cloneNode(true));
  lightboxContent.appendChild(thumbnails.cloneNode(true));
  lightbox.appendChild(lightboxContent);

  document.body.appendChild(lightbox);
  return lightbox;
};

const bindLightboxEvents = (lightboxOverlay) => {
  const closeLightboxButton = document.getElementById("close-lightbox-button");
  const lightboxMainImage = lightboxOverlay.querySelector(
    ".product-gallery__preview > img"
  );
  const lightboxNavButtons = lightboxOverlay.querySelectorAll(
    ".product-gallery__nav-button"
  );
  const lightboxThumbnails = lightboxOverlay.querySelectorAll(
    ".product-gallery__thumbnail"
  );

  closeLightboxButton.addEventListener("click", toggleLightbox);
  lightboxOverlay.addEventListener("click", (event) => {
    if (event.target === lightboxOverlay) {
      toggleLightbox();
    }
  });

  lightboxNavButtons.forEach((button) => {
    button.addEventListener("click", (event) =>
      navigateImage(event, lightboxMainImage, lightboxThumbnails)
    );
  });

  lightboxThumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", (event) =>
      chooseThumbnail(event, lightboxMainImage, lightboxThumbnails)
    );
  });
};

const toggleLightbox = () => {
  if (window.innerWidth < 768) return;

  if (lightboxOverlay) {
    document.body.removeChild(lightboxOverlay);
    lightboxOverlay = null;
    closeLightboxButton = null;
    document.body.classList.remove("no-scroll");
    return;
  }

  document.body.classList.add("no-scroll");
  if (!lightboxOverlay) {
    lightboxOverlay = createLightboxElement(productGallery);
  }

  bindLightboxEvents(lightboxOverlay);
};

mainImage.addEventListener("click", toggleLightbox);
