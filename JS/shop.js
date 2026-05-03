let productsData = {
  manualEspressoMachine: {
    img: "/IMAGES/ManualEspressoMachine.png",
    name: "Manual Espresso Machine",
    description:
      "A bold and intense espresso experience — full control, rich crema, and authentic flavor for true coffee lovers.",
    price: "MAD 3499",
    freeShipping: "Free shipping",
    buyNow: "Buy now",
    type: "machine",
  },

  semiAutomaticEspressoMachine: {
    img: "/IMAGES/Semi-AutomaticEspressoMachine.png",
    name: "Semi-Automatic Espresso Machine",
    description:
      "A semi-automatic espresso machine built for smooth, consistent espresso shots with reliable performance and intuitive control.",
    price: "MAD 2599",
    freeShipping: "Free shipping",
    buyNow: "Buy now",
    type: "machine",
  },

  brewCoffeeDarkRoast: {
    img: "/IMAGES/coffeeProduct.png",
    name: "Brew Coffee – Dark Roast",
    description:
      "Deep, velvety flavors with a smooth finish — crafted from carefully selected beans for a cozy daily brew.",
    price: "MAD 199",
    freeShipping: "Free shipping",
    buyNow: "Buy now",
    type: "coffee",
  },

  automaticEspressoMachine: {
    img: "/IMAGES/AutomaticEspressoMachine.png",
    name: "Automatic Espresso Machine",
    description:
      "Powerful, consistent espresso at the touch of a button — elegant design meets everyday performance.",
    price: "MAD 1899",
    freeShipping: "Free shipping",
    buyNow: "Buy now",
    type: "machine",
  },

  porcelainCup: {
    img: "/IMAGES/coffeeCup.png",
    name: "Porcelain Cup",
    description:
      "Minimalist design with a comfortable grip — perfect for espresso, cappuccino, or your daily latte.",
    price: "MAD 189",
    freeShipping: "Free shipping",
    buyNow: "Buy now",
    type: "cup",
  },

  brewCoffeeSignatureBlend: {
    img: "/IMAGES/BrewCoffee.png",
    name: "Brew Coffee – Signature Blend",
    description:
      "Smooth, balanced, and refreshing — a signature blend crafted for any time of day.",
    price: "MAD 149",
    freeShipping: "Free shipping",
    buyNow: "Buy now",
    type: "coffee",
  },

  superAutomaticEspressoMachine: {
    img: "/IMAGES/Super-AutomaticEspressoMachine.png",
    name: "Super-Automatic Espresso Machine",
    description:
      "From bean to cup in seconds — rich aroma, perfect temperature, and effortless brewing.",
    price: "MAD 2199",
    freeShipping: "Free shipping",
    buyNow: "Buy now",
    type: "machine",
  },

  glassCup: {
    img: "/IMAGES/BrewCup.png",
    name: "Brew glass cup",
    description:
      "Elegant glass design that enhances every sip — ideal for latte, cappuccino, or iced coffee.",
    price: "MAD 69",
    freeShipping: "Free shipping",
    buyNow: "Buy now",
    type: "cup",
  },
};

const storeUI = {
  categoryTabs: {
    buttons: document.querySelectorAll("[data-category]"),
    sections: document.querySelectorAll(".products"),
    all: document.getElementById("all"),
    machines: document.getElementById("coffeeMachines"),
    coffee: document.getElementById("brewCoffee"),
    cups: document.getElementById("brewCups"),
  },
  input: document.getElementById("searchInput"),
  TAB_DEFAULT_CLASS:
    "px-6 py-3 rounded-full font-medium hover:bg-[#fbf8f5] duration-200 cursor-pointer whitespace-nowrap shrink-0",
  TAB_ACTIVE_CLASS:
    "px-6 py-3 bg-[#443523] rounded-full text-white font-medium cursor-pointer whitespace-nowrap shrink-0",
};

function buildProductCard(
  img,
  name,
  description,
  price,
  freeShipping,
  buyNow,
  type,
  productId,
) {
  const productCardEl = document.createElement("div");
  productCardEl.className =
    "product w-full flex flex-col justify-between gap-4 bg-[#FBF8F5] border border-[#F0E5DA] rounded-lg p-4";

  const productImageWrapper = document.createElement("div");
  productImageWrapper.className =
    "relative w-full h-[480px] flex items-center overflow-hidden rounded-lg";

  const productImg = document.createElement("img");
  productImg.className = "hover:scale-110 duration-500";
  productImg.src = img;

  const productDetails = document.createElement("div");
  productDetails.className = "w-full flex flex-col justify-between gap-4";

  const productTitle = document.createElement("h1");
  productTitle.className =
    "font-bold text-2xl lg:text-3xl text-[#443523] truncate";
  productTitle.textContent = name;

  const productDesc = document.createElement("p");
  productDesc.className = "text-[#5E5246] text-sm sm:text-base truncate";
  productDesc.textContent = description;

  const productFooter = document.createElement("div");
  productFooter.className = "w-full flex justify-between";

  const priceWrapper = document.createElement("div");

  const priceEl = document.createElement("h1");
  priceEl.className = "font-bold";
  priceEl.textContent = price;

  const shippingInfoEl = document.createElement("h1");
  shippingInfoEl.className = "text-sm text-[#5E5246]";
  shippingInfoEl.textContent = freeShipping;

  const buyBtn = document.createElement("a");
  buyBtn.href = `product.html?id=${productId}`;
  buyBtn.className =
    "px-10 py-3 text-sm font-medium text-[#FBF8F5] bg-[#6B4E32] border border-[#6B4E32] hover:bg-transparent hover:text-[#6B4E32] rounded-md duration-500 cursor-pointer";
  buyBtn.textContent = buyNow;

  productImageWrapper.appendChild(productImg);
  productDetails.append(productTitle, productDesc);
  priceWrapper.append(priceEl, shippingInfoEl);
  productFooter.append(priceWrapper, buyBtn);
  productCardEl.append(productImageWrapper, productDetails, productFooter);

  return {
    productCardEl,
    type,
  };
}

function cloneProduct(product) {
  let productClone = product.cloneNode(true);
  return productClone;
}

function renderProductByType(type, product, clone) {
  if (type === "machine") {
    storeUI.categoryTabs.machines.appendChild(product);
    storeUI.categoryTabs.all.appendChild(clone);
  }

  if (type === "coffee") {
    storeUI.categoryTabs.coffee.appendChild(product);
    storeUI.categoryTabs.all.appendChild(clone);
  }

  if (type === "cup") {
    storeUI.categoryTabs.cups.appendChild(product);
    storeUI.categoryTabs.all.appendChild(clone);
  }
}

function initProducts() {
  for (const productId in productsData) {
    const { img, name, description, price, freeShipping, buyNow, type } =
      productsData[productId];

    const elements = buildProductCard(
      img,
      name,
      description,
      price,
      freeShipping,
      buyNow,
      type,
      productId,
    );

    const clonep = cloneProduct(elements.productCardEl);

    renderProductByType(elements.type, elements.productCardEl, clonep);

    productsData[productId].elements = {
      main: elements.productCardEl,
      all: clonep,
    };
  }
}

initProducts();

function initSearchFilter() {
  storeUI.input.addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase();

    for (const productId in productsData) {
      const { name, elements } = productsData[productId];

      const isVisible = name.toLowerCase().includes(value);

      elements.main.style.display = isVisible ? "flex" : "none";
      elements.all.style.display = isVisible ? "flex" : "none";
    }
  });
}

initSearchFilter();

function initCategoryFilter() {
  const { buttons, sections } = storeUI.categoryTabs;
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => (b.className = storeUI.TAB_DEFAULT_CLASS));
      sections.forEach((p) => {
        p.classList.add("hidden");

        if (btn.dataset.category === p.dataset.section) {
          p.classList.remove("hidden");

          btn.className = storeUI.TAB_ACTIVE_CLASS;
        }
      });
    });
  });
}

initCategoryFilter();

// Done