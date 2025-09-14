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
const cartBadge = cartButton.querySelector(".cart-badge");
const cartDropdownContent = cartDropdown.querySelector(
  ".cart-dropdown__content"
);

const addToCartForm = document.getElementById("add-to-cart-form");
const quantitySelector = addToCartForm.querySelector(".quantity-selector");
const quantityInput = addToCartForm.querySelector("#quantity");
const addToCartButton = addToCartForm.querySelector(".add-to-cart-button");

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

const updateQuantity = (action) => {
  let currentQuantity = parseInt(quantityInput.value, 10);

  if (action === "increase") {
    currentQuantity += 1;
  } else if (action === "decrease" && currentQuantity > 0) {
    currentQuantity -= 1;
  }

  quantityInput.value = currentQuantity;
};

const updateCartBadge = (newCount) => {
  cartBadge.textContent = newCount;
  cartBadge.setAttribute("data-items-count", newCount);
};

quantitySelector.addEventListener("click", (event) => {
  if (event.target.classList.contains("quantity-selector__button")) {
    const action = event.target.dataset.action;
    updateQuantity(action);
  }
});

const createCartItemElement = (thumbnailSrc, productName, price, quantity) => {
  const cartItem = document.createElement("div");
  cartItem.className = "cart-item";

  cartItem.innerHTML = `
    <img 
      src="${thumbnailSrc}" 
      alt="${productName}" 
      class="cart-item__image" 
    />  
    <div class="cart-item__details">
      <p class="cart-item__name">${productName}</p>
      <div class="cart-item__price">
        <p class="cart-item__unit-price">
          $${price} x
          <span class="cart-item__quantity" data-quantity="${quantity}">${quantity}</span>
        </p>
        <p class="cart-item__total-price">$${price * quantity}.00</p>
      </div>
    </div>
    <button
      type="button"
      class="cart-item__remove-button"
      aria-label="Remove item"
    >
      <img src="./images/icon-delete.svg" alt="Delete" />
    </button>
  `;

  cartItem
    .querySelector(".cart-item__remove-button")
    .addEventListener("click", () => {
      const qty = parseInt(
        cartItem.querySelector(".cart-item__quantity").dataset.quantity,
        10
      );

      // Update badge
      const currentCartCount = parseInt(cartBadge.textContent, 10);
      updateCartBadge(currentCartCount - qty);

      // Remove item
      cartItem.remove();

      // Show "empty" message if cart is now empty
      if (!cartDropdownContent.querySelector(".cart-item")) {
        cartDropdownContent.innerHTML = `<p class="cart-dropdown__empty-message">Your cart is empty.</p>`;
      }
    });

  return cartItem;
};

const productName = "Fall Limited Edition Sneakers";
const productPrice = 125;
const productThumbnailSrc = "./images/image-product-1-thumbnail.jpg";

// Handle form submit (add to cart)
addToCartForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const quantity = parseInt(quantityInput.value, 10);
  if (quantity === 0) return;

  let currentCartCount = parseInt(cartBadge.textContent, 10) || 0;
  updateCartBadge(currentCartCount + quantity);

  // Check if item already exists
  let existingItem = null;
  cartDropdownContent.querySelectorAll(".cart-item").forEach((node) => {
    if (node.querySelector(".cart-item__name").textContent === productName) {
      existingItem = node;
    }
  });

  if (existingItem) {
    const quantitySpan = existingItem.querySelector(".cart-item__quantity");
    const existingQuantity = parseInt(quantitySpan.dataset.quantity, 10);
    const newQuantity = existingQuantity + quantity;

    quantitySpan.dataset.quantity = newQuantity;
    quantitySpan.textContent = newQuantity;

    // Update total price
    const totalPriceEl = existingItem.querySelector(".cart-item__total-price");
    totalPriceEl.textContent = `$${productPrice * newQuantity}.00`;
  } else {
    cartDropdownContent.childNodes.forEach((node) => node.remove());
    cartDropdownContent.innerHTML = ""; // Clear "empty" message

    const cartItemEl = createCartItemElement(
      productThumbnailSrc,
      productName,
      productPrice,
      quantity
    );
    cartDropdownContent.appendChild(cartItemEl);

    // Add checkout button
    const checkoutButton = document.createElement("button");
    checkoutButton.type = "button";
    checkoutButton.className = "checkout-button";
    checkoutButton.textContent = "Checkout";
    cartDropdownContent.appendChild(checkoutButton);
  }

  // Reset quantity
  quantityInput.value = 0;
});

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
