const productsData = {
  manualEspressoMachine: {
    id: 1,
    quantity: 5,
    img: "/IMAGES/ManualEspressoMachineProduct.png",
    gallery: [
      "/IMAGES/ManualEspressoMachineProduct.png",
      "/IMAGES/SecondManualEspressoMachine.png",
      "/IMAGES/thirdManualEspressoMachine.png",
      "/IMAGES/fourthManualEspressoMachine.png",
    ],
    name: "Manual Espresso Machine",
    description:
      "A bold and intense espresso experience — full control, rich crema, and authentic flavor for true coffee lovers.",
    material: "Premium heat-resistant glass",
    price: "MAD 3499",
    defaultPrice: 3499,
    availability: "In stock !",
    careInstructions:
      "• Hand wash recommended • Not dishwasher safe • Avoid sudden temperature changes",
    quality: "Premium craftsmanship",
  },

  semiAutomaticEspressoMachine: {
    id: 2,
    quantity: 5,
    img: "/IMAGES/Semi-AutomaticEspressoMachineProduct.png",
    gallery: [
      "/IMAGES/Semi-AutomaticEspressoMachineProduct.png",
      "/IMAGES/SecondSemi-AutomaticEspressoMachine.png",
      "/IMAGES/thirdSemi-AutomaticEspressoMachine.png",
      "/IMAGES/fourthSemi-AutomaticEspressoMachine.png",
    ],
    name: "Semi-Automatic Espresso Machine",
    description:
      "A semi-automatic espresso machine built for smooth, consistent espresso shots with reliable performance and intuitive control.",
    material: "Stainless steel & high-grade ABS",
    price: "MAD 2599",
    defaultPrice: 2599,
    availability: "In stock !",
    careInstructions:
      "• Wipe exterior with a soft, damp cloth • Do not immerse in water • Descale regularly for optimal performance • Use filtered water to extend machine life",
    quality: "Professional-grade performance",
  },

  brewCoffeeDarkRoast: {
    id: 3,
    quantity: 231,
    img: "/IMAGES/BrewCoffeeDarkRoastProduct.png",
    gallery: [
      "/IMAGES/BrewCoffeeDarkRoastProduct.png",
      "/IMAGES/SecondBrewCoffeeDarkRoast.png",
    ],
    name: "Brew Coffee – Dark Roast",
    description:
      "Deep, velvety flavors with a smooth finish — crafted from carefully selected beans for a cozy daily brew.",
    material: "100% Arabica coffee beans",
    weight: "1Kg",
    price: "MAD 199",
    defaultPrice: 199,
    availability: "In stock !",
    careInstructions:
      "• Store in a cool, dry place, away from direct sunlight and strong odors • Keep sealed for maximum freshness",
    quality:
      "Premium dark roast with deep, velvety flavors and a smooth finish",
  },

  automaticEspressoMachine: {
    id: 4,
    quantity: 7,
    img: "/IMAGES/AutomaticEspressoMachineProduct.png",
    gallery: [
      "/IMAGES/AutomaticEspressoMachineProduct.png",
      "/IMAGES/SecondAutomaticEspressoMachine.png",
      "/IMAGES/thirdAutomaticEspressoMachineProduct.png",
      "/IMAGES/fourthAutomaticEspressoMachineProduct.png",
    ],
    name: "Automatic Espresso Machine",
    description:
      "Powerful, consistent espresso at the touch of a button — elegant design meets everyday performance.",
    material: "Stainless steel & high-grade ABS",
    price: "MAD 1899",
    defaultPrice: 1899,
    availability: "In stock !",
    careInstructions:
      "• Clean the drip tray and water tank regularly • Wipe exterior with a soft, damp cloth • Do not immerse the machine in water • Descale periodically for optimal performance • Use filtered water to extend machine lifespan",
    quality: "Professional-grade espresso performance",
  },

  porcelainCup: {
    id: 5,
    quantity: 20,
    img: "/IMAGES/cupProduct.png",
    gallery: [
      "/IMAGES/cupProduct.png",
      "/IMAGES/SecondPorcelain.png",
      "/IMAGES/thirdPorcelain.png",
    ],
    name: "Porcelain Cup",
    description:
      "Minimalist design with a comfortable grip — perfect for espresso, cappuccino, or your daily latte.",
    material: "Porcelain",
    size: `250 ml`,
    finish: "Matte with gold accent",
    weight: "Lightweight & well-balanced",
    price: "MAD 189",
    defaultPrice: 189,
    availability: "In stock !",
    careInstructions: "• Not dishwasher safe (hand wash recommended)",
    quality: "Premium porcelain",
  },

  brewCoffeeSignatureBlend: {
    id: 6,
    quantity: 106,
    img: "/IMAGES/BrewCoffee_SignatureBlendProduct.png",
    gallery: [
      "/IMAGES/BrewCoffee_SignatureBlendProduct.png",
      "/IMAGES/SecondBrewCoffee_SignatureBlend.png",
    ],
    name: "Brew Coffee – Signature Blend",
    description:
      "Smooth, balanced, and refreshing — a signature blend crafted for any time of day.",
    material: "100% Arabica coffee beans",
    weight: "1Kg",
    price: "MAD 149",
    defaultPrice: 149,
    availability: "Out of stock !",
    careInstructions:
      "• Store in a cool, dry place, away from direct sunlight and strong odors • Keep sealed for maximum freshness",
    quality:
      "Premium signature blend with deep, velvety flavors and a smooth finish",
  },

  superAutomaticEspressoMachine: {
    id: 7,
    quantity: 14,
    img: "/IMAGES/Super-AutomaticEspressoMachineProduct.png",
    gallery: [
      "/IMAGES/Super-AutomaticEspressoMachineProduct.png",
      "/IMAGES/SecondSuper-AutomaticEspressoMachine.png",
      "/IMAGES/thirdSuper-AutomaticEspressoMachine.png",
    ],
    name: "Super-Automatic Espresso Machine",
    description:
      "From bean to cup in seconds — rich aroma, perfect temperature, and effortless brewing.",
    material: "Stainless steel & high-grade ABS",
    price: "MAD 2199",
    defaultPrice: 2199,
    availability: "In stock !",
    careInstructions:
      "• Clean the drip tray and water tank regularly • Wipe exterior with a soft, damp cloth • Do not immerse the machine in water • Descale periodically for optimal performance • Use filtered water to extend machine lifespan",
    quality: "Professional-grade espresso performance",
  },

  glassCup: {
    id: 8,
    quantity: 309,
    img: "/IMAGES/glassCup.png",
    gallery: ["/IMAGES/glassCup.png"],
    name: "Brew glass cup",
    description:
      "Elegant glass design that enhances every sip — ideal for latte, cappuccino, or iced coffee.",
    material: "Premium heat-resistant glass",
    size: "110 ml",
    finish: "Transparent glass with subtle gold accent",
    weight: "Lightweight & well-balanced",
    price: "MAD 69",
    defaultPrice: 69,
    availability: "In stock !",
    careInstructions:
      "• Hand wash recommended • Not dishwasher safe • Avoid sudden temperature changes",
    quality: "Premium craftsmanship",
  },
};

const productUI = {
  productElements: {
    img: document.getElementById("productImg"),
    otherImagesContainer: document.getElementById("otherImages"),
    name: document.getElementById("productName"),
    description: document.getElementById("productDescription"),
    material: document.getElementById("manufacturingMaterials"),
    size: document.getElementById("cupSize"),
    finish: document.getElementById("finish"),
    weight: document.getElementById("weight"),
    price: document.getElementById("price"),
    stockStatus: document.getElementById("isInStock"),
    careInstructions: document.getElementById("careInstructions"),
    quality: document.getElementById("quality"),
    buyBtn: document.getElementById("buyNowBtn"),
  },
  quantityElements: {
    quantityInput: document.getElementById("quantityInput"),
    finalPrice: document.getElementById("finalPrice"),
    maxQuantityMessage: document.getElementById("moreThanFifteenItemsMessage"),
    minQuantityMessage: document.getElementById("lessThanOneItemMessage"),
    quantityContainer: document.getElementById("quantityBox"),
    decreaseQuantity: document.getElementById("reduceTheQuantity"),
    increaseQuantity: document.getElementById("increaseTheQuantity"),
  },
  cart: {
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    addProductBtn: document.getElementById("addProductBtn"),
    cartSidebarEl: document.getElementById("cartSidebarEl"),
    cartOverlayEl: document.getElementById("cartOverlayEl"),
    openCartSidebarBtn: document.getElementById("openCartSidebarBtn"),
    closeCartSidebarBtn: document.getElementById("closeCartSidebarBtn"),
  },
};

document.addEventListener("DOMContentLoaded", () => {
  renderCartItems();
});

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const product = productsData[id];

productUI.productElements.name.innerText = product.name;
productUI.productElements.description.innerText = product.description;
productUI.productElements.price.innerText = product.price;
productUI.productElements.stockStatus.innerText = product.availability;
productUI.productElements.careInstructions.innerText = product.careInstructions;
productUI.productElements.quality.innerText = `: ${product.quality}`;

function renderProductSpecs(product) {
  if (product.material) {
    const { material } = productUI.productElements;
    material.innerHTML = `Manufacturing Material <strong>: ${product.material}</strong>`;
    material.classList.remove("hidden");
  }

  if (product.size) {
    const { size } = productUI.productElements;
    size.innerHTML = `Size <strong>: ${product.size}</strong>`;
    size.classList.remove("hidden");
  }

  if (product.finish) {
    const { finish } = productUI.productElements;
    finish.innerHTML = `Finish <strong>: ${product.finish}</strong>`;
    finish.classList.remove("hidden");
  }

  if (product.weight) {
    const { weight } = productUI.productElements;
    weight.innerHTML = `Weight <strong>: ${product.weight}</strong>`;
    weight.classList.remove("hidden");
  }
}

renderProductSpecs(product);

productUI.quantityElements.finalPrice.textContent = product.defaultPrice;

function totalPrice() {
  const { finalPrice } = productUI.quantityElements;
  let quantity = parseInt(productUI.quantityElements.quantityInput.value, 10);

  if (quantity <= 0) {
    finalPrice.textContent = product.defaultPrice;
    return;
  }

  let subTotal = product.defaultPrice * quantity;
  finalPrice.textContent = subTotal;

  return subTotal; // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! ??
}

function initQuantityInput(input) {
  const {
    quantityInput,
    maxQuantityMessage,
    minQuantityMessage,
    quantityContainer,
    finalPrice,
  } = productUI.quantityElements;
  const { quantity } = product;

  input.addEventListener("input", () => {
    maxQuantityMessage.classList.add("hidden");
    minQuantityMessage.classList.add("hidden");
    quantityContainer.className =
      "w-fit border border-[#F0E5DA] rounded-lg overflow-hidden";

    let quantityInputValue = input.value;

    if (!/^\d+$/.test(quantityInputValue)) {
      finalPrice.textContent = product.defaultPrice;
      input.value = "";
      return;
    }

    if (quantityInput.value < 1) {
      quantityInput.value = 1;
    }

    if (parseInt(input.value, 10) > quantity) {
      input.value = quantity;
      minQuantityMessage.classList.add("hidden");

      quantityContainer.className =
        "w-fit border border-red-500 rounded-lg overflow-hidden";
      maxQuantityMessage.textContent = `You can’t select more than ${quantity} items!`;
      maxQuantityMessage.classList.remove("hidden");
    }

    totalPrice();
  });
}

initQuantityInput(productUI.quantityElements.quantityInput);

function renderProductImage(imgElement, imgUrl) {
  imgElement.style.backgroundImage = `url(${imgUrl})`;
}

renderProductImage(productUI.productElements.img, product.img);

product.gallery.forEach((imgUrl, index) => {
  renderGalleryImage(imgUrl, index);
});

function renderGalleryImage(imgUrl, index) {
  const thumbnailContainer = document.createElement("div");

  if (index === 0) {
    thumbnailContainer.className = "border-2 border-[#6B4E32] rounded-xl p-1";
  }

  const thumbnailImage = document.createElement("img");
  thumbnailImage.src = imgUrl;
  thumbnailImage.dataset.index = index;
  thumbnailImage.className = "w-auto rounded-lg cursor-pointer";

  thumbnailContainer.appendChild(thumbnailImage);
  productUI.productElements.otherImagesContainer.appendChild(
    thumbnailContainer,
  );

  if (!productUI.productElements.imagesBorder) {
    productUI.productElements.imagesBorder = [];
  }

  if (!productUI.productElements.otherProductImages) {
    productUI.productElements.otherProductImages = [];
  }

  productUI.productElements.imagesBorder.push(thumbnailContainer);
  productUI.productElements.otherProductImages.push(thumbnailImage);
}

function bindGalleryClick(images, mainImgEl, gallery) {
  images.forEach((img) => {
    const index = img.dataset.index;
    img.addEventListener("click", () => {
      mainImgEl.style.backgroundImage = `url(${gallery[index]})`;
    });
  });
}

bindGalleryClick(
  productUI.productElements.otherProductImages,
  productUI.productElements.img,
  product.gallery,
);

function bindThumbnailHighlight(
  imagesBorder,
  activeClass = "border-2 border-[#6B4E32] rounded-xl p-1",
) {
  imagesBorder.forEach((border) => {
    border.addEventListener("click", () => {
      imagesBorder.forEach((b) => (b.className = ""));
      border.className = activeClass;
    });
  });
}

bindThumbnailHighlight(productUI.productElements.imagesBorder);

function showOutOfStock() {
  const { img, stockStatus } = productUI.productElements;

  const overlay = document.createElement("div");
  overlay.className =
    "absolute w-full h-full bg-black/80 flex justify-center items-center rounded-lg";

  const text = document.createElement("h1");
  text.className = "font-bold text-3xl text-white";
  text.textContent = "Out of stock !";

  overlay.appendChild(text);
  img.appendChild(overlay);

  stockStatus.className = "text-sm text-red-500 font-medium";

  const stopPage = document.createElement("div");
  stopPage.className =
    "absolute top-0 left-0 w-full h-full bg-transparent z-50";

  document.body.appendChild(stopPage);
}

function checkAvailability(availability) {
  if (availability === "Out of stock !") {
    showOutOfStock();
  }
}

checkAvailability(product.availability);

let cartProducts = JSON.parse(localStorage.getItem("cartProducts")) || [];

function getProductFromCart() {
  return cartProducts.find((p) => p.id === product.id);
}

function bindDecreaseQuantityButton(button) {
  button.addEventListener("click", () => {
    const productInCart = getProductFromCart();
    decreaseProductQuantity(productInCart);
    updateProductPriceAndQuantity(cartProducts);
    totalPrice();
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
  });
}

function decreaseProductQuantity(productInCart) {
  const { quantityInput } = productUI.quantityElements;

  if (productInCart && productInCart.quantity > 1) {
    productInCart.quantity--;
  }

  if (quantityInput.value > 1) {
    quantityInput.value--;
  }
}

function updateProductPriceAndQuantity(cartProducts) {
  const productPriceEl = document.getElementById("productPrice");
  const selectedQuantityEl = document.getElementById("selectedQuantityEl");

  cartProducts.forEach((item) => {
    if (item.id === product.id) {
      let updatedPrice = item.quantity * item.defaultPrice;
      item.price = updatedPrice;

      productPriceEl.innerHTML = `Price <strong>: MAD ${updatedPrice}<strong>`;
      selectedQuantityEl.innerHTML = `Quantity <strong>${item.quantity}</strong>`;
    }
  });
}

bindDecreaseQuantityButton(productUI.quantityElements.decreaseQuantity);

function bindIncreaseQuantityButton(button) {
  button.addEventListener("click", () => {
    const productInCart = getProductFromCart();
    increaseProductQuantity(productInCart);
    updateProductPriceAndQuantity(cartProducts);
    totalPrice();
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
  });
}

function increaseProductQuantity(productInCart) {
  const { quantityInput } = productUI.quantityElements;

  if (
    productInCart &&
    productInCart.quantity >= 1 &&
    productInCart.quantity < product.quantity
  ) {
    productInCart.quantity++;
  }

  if (quantityInput.value >= 1 && quantityInput.value < product.quantity) {
    quantityInput.value++;
  }
}

bindIncreaseQuantityButton(productUI.quantityElements.increaseQuantity);

function handleBuy(buyBnt, quantityInput) {
  if (!buyBnt || !quantityInput) return;

  buyBnt.addEventListener("click", () => {
    if (quantityInput.value.trim() === "") {
      alert("Please enter quantity");
      return;
    }

    let quantity = parseInt(quantityInput.value, 10);

    cartProducts.push({
      id: product.id,
      name: product.name,
      defaultPrice: product.defaultPrice,
      quantity: quantity,
      material: product.material,
      weight: product.weight,
      size: product.size,
      shipping: "Free shipping",
      delivery: "24h Delivery",
    });

    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));

    window.location.href = "payment.html";
  });
}

handleBuy(
  productUI.productElements.buyBtn,
  productUI.quantityElements.quantityInput,
);

function createCartItemElement(cartItem) {
  const cartItemEl = document.createElement("div");
  cartItemEl.dataset.index = cartItem.id;
  cartItemEl.className =
    "relative grid grid-cols-2 gap-1 bg-white border border-gray-200 rounded-lg p-1 cursor-pointer overflow-hidden";

  const cartItemImageEl = document.createElement("img");
  cartItemImageEl.src = cartItem.img;
  cartItemImageEl.className = "rounded-sm";

  const cartItemInfoEl = document.createElement("div");
  cartItemInfoEl.className = "flex flex-col justify-between";

  const cartItemDetailsEl = document.createElement("div");
  cartItemDetailsEl.className = "space-y-3";

  const cartItemMetaEl = document.createElement("div");
  cartItemMetaEl.className = "flex flex-col gap-1";

  const cartItemNameEl = document.createElement("h1");
  cartItemNameEl.textContent = cartItem.name;
  cartItemNameEl.className = "font-bold text-xl truncate";

  const cartItemPriceEl = document.createElement("span");
  cartItemPriceEl.id = "productPrice";
  cartItemPriceEl.innerHTML = `Price <strong>: MAD ${cartItem.price}<strong>`;

  const cartItemQuantityEl = document.createElement("h2");
  cartItemQuantityEl.id = "selectedQuantityEl";
  cartItemQuantityEl.innerHTML = `Quantity <strong>: ${cartItem.quantity}<strong>`;

  const removeBtn = document.createElement("button");
  removeBtn.className =
    "bg-red-500 hover:bg-transparent border border-red-500 text-white hover:text-red-500 text-sm rounded-sm py-1 duration-500 cursor-pointer";

  const removeIconEl = document.createElement("i");
  removeIconEl.className = "fa-solid fa-trash";

  const removeConfirmOverlayEl = document.createElement("div");
  removeConfirmOverlayEl.className =
    "absolute w-full h-full bg-white flex flex-col justify-between p-4 cursor-default hidden";

  const confirmRemoveTextEl = document.createElement("h1");
  confirmRemoveTextEl.className = "font-medium";
  confirmRemoveTextEl.textContent =
    "Are you sure you want to delete this item from your cart ?";

  const confirmActionsEl = document.createElement("div");
  confirmActionsEl.className = "grid grid-cols-2 gap-2";

  const confirmRemoveBtn = document.createElement("button");
  confirmRemoveBtn.className =
    "bg-red-500 hover:bg-transparent border border-red-500 text-white hover:text-red-500 font-medium rounded-sm px-6 py-2 duration-500 cursor-pointer";
  confirmRemoveBtn.textContent = "Delete";

  const cancelRemoveBtn = document.createElement("button");
  cancelRemoveBtn.className = "bg-gray-100 rounded-sm px-6 py-2 cursor-pointer";
  cancelRemoveBtn.textContent = "Cancel";

  cartItemEl.append(cartItemImageEl, cartItemInfoEl, removeConfirmOverlayEl);
  cartItemMetaEl.append(cartItemQuantityEl, cartItemPriceEl);
  cartItemDetailsEl.append(cartItemNameEl, cartItemMetaEl);
  removeBtn.appendChild(removeIconEl);
  cartItemInfoEl.append(cartItemDetailsEl, removeBtn);
  confirmActionsEl.append(cancelRemoveBtn, confirmRemoveBtn);
  removeConfirmOverlayEl.append(confirmRemoveTextEl, confirmActionsEl);
  productUI.cart.cartItemsContainer.appendChild(cartItemEl);

  return {
    cartItemEl,
    removeBtn,
    removeConfirmOverlayEl,
    cancelRemoveBtn,
    confirmRemoveBtn,
  };
}

function bindCartItemEvents(cartItem, cartItemElements) {
  const {
    cartItemEl,
    removeBtn,
    removeConfirmOverlayEl,
    cancelRemoveBtn,
    confirmRemoveBtn,
  } = cartItemElements;
  removeConfirmOverlayEl.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // cartItemEl.addEventListener("click", () => {
  //   window.location.href = "payment.html";
  // });

  removeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    removeConfirmOverlayEl.classList.remove("hidden");
  });

  cancelRemoveBtn.addEventListener("click", () => {
    removeConfirmOverlayEl.classList.add("hidden");
  });

  confirmRemoveBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    const index = cartProducts.findIndex((p) => p.id === cartItem.id);
    if (index !== -1) {
      cartProducts.splice(index, 1);
    }

    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
    renderCartItems();
  });
}

function renderCartItems() {
  productUI.cart.cartItemsContainer.innerHTML = "";

  cartProducts.forEach((cartItem) => {
    const cartItemElements = createCartItemElement(cartItem);
    bindCartItemEvents(cartItem, cartItemElements);
  });
}

function openCartSidebar(overlayEl, sideBarEl, delay = 100) {
  if (!overlayEl || !sideBarEl) return;
  overlayEl.classList.remove("hidden");
  setTimeout(() => sideBarEl.classList.remove("translate-x-full"), delay);
}

function initCartSidebar() {
  const { openCartSidebarBtn } = productUI.cart;
  openCartSidebarBtn.addEventListener("click", () => {
    openCartSidebar(productUI.cart.cartOverlayEl, productUI.cart.cartSidebarEl);
  });
}
initCartSidebar();

function closeCart(overlayEl, sideBarEl, delay = 200) {
  if (sideBarEl) sideBarEl.classList.add("translate-x-full");
  if (overlayEl) {
    setTimeout(() => overlayEl.classList.add("hidden"), delay);
  }
}

function bindSidebarCloseEvents(elements, overlayEl, sideBarEl) {
  if (!elements) return;
  elements.forEach((el) => {
    el.addEventListener("click", () => closeCart(overlayEl, sideBarEl));
  });
}

bindSidebarCloseEvents(
  [productUI.cart.cartOverlayEl, productUI.cart.closeCartSidebarBtn],
  productUI.cart.cartOverlayEl,
  productUI.cart.cartSidebarEl,
);

function bindAddToCartEvent(
  addBtn,
  overlayEl,
  sideBarEl,
  cartItemsContainerEl,
) {
  if (!addBtn) return;

  addBtn.addEventListener("click", () => {
    const { quantityInput } = productUI.quantityElements;
    const calculatedPrice = totalPrice();
    openCartSidebar(overlayEl, sideBarEl);

    const existingProduct = cartProducts.find((p) => p.id === product.id);

    if (existingProduct) {
      existingProduct.price = calculatedPrice;
      existingProduct.quantity = parseInt(quantityInput.value, 10);
    } else {
      cartProducts.push({
        id: product.id,
        name: product.name,
        quantity: parseInt(quantityInput.value, 10),
        price: calculatedPrice,
        defaultPrice: product.defaultPrice,
        img: product.img,
        material: product.material,
        weight: product.weight,
        size: product.size,
      });
    }

    cartItemsContainerEl.innerHTML = "";
    renderCartItems();
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
  });
}

bindAddToCartEvent(
  productUI.cart.addProductBtn,
  productUI.cart.cartOverlayEl,
  productUI.cart.cartSidebarEl,
  productUI.cart.cartItemsContainer,
);

function bindEscapeKeyToCloseCart(overlayEl, sideBarEl, delay = 200) {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlayEl.classList.contains("hidden")) {
      closeCart(overlayEl, sideBarEl, delay);
    }
  });
}

bindEscapeKeyToCloseCart(
  productUI.cart.cartOverlayEl,
  productUI.cart.cartSidebarEl,
);

function bindCartCheckoutNavigation() {
  const { cartItemsContainer } = productUI.cart;

  cartItemsContainer.addEventListener("click", (e) => {
    const cartItemEl = e.target.closest("[data-index]");
    if (!cartItemEl) return;

    const id = Number(cartItemEl.dataset.index);

    const productToBuy = cartProducts.find((p) => p.id === id);
    if (!productToBuy) return;

    localStorage.setItem("productToPurchase", JSON.stringify(productToBuy));
    window.location.href = "payment.html";
  });
}

bindCartCheckoutNavigation();
