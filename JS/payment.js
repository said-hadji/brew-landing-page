const paymentUI = {
  productElements: {
    productNameEl: document.getElementById("productName"),
    productMaterialEl: document.getElementById("material"),
    productSizeEl: document.getElementById("size"),
    productWeightEl: document.getElementById("weight"),
    productQuantityEl: document.getElementById("quantityInput"),
    reduceTheQuantity: document.getElementById("reduceTheQuantity"),
    increaseTheQuantity: document.getElementById("increaseTheQuantity"),
    productSubtotalEl: document.getElementById("subTotal"),
  },
  inputs: {
    cardNumber: document.getElementById("cardNumber"),
    expirationDate: document.getElementById("expiry"),
    securityCodeInput: document.getElementById("securityCodeInput"),
  },
};

const data = {
  selectedProduct: JSON.parse(localStorage.getItem("productToPurchase")) || {},
};

if (!data.selectedProduct || Object.keys(data.selectedProduct).length === 0) {
  console.warn("No product to display");
}

function renderProductNameAndQuantity(data, elements) {
  if (!data || !elements) return;
  const { name, quantity } = data;
  const { productNameEl, productQuantityEl } = elements;
  productNameEl.textContent = name;
  productQuantityEl.value = quantity;
}

renderProductNameAndQuantity(data.selectedProduct, paymentUI.productElements);

function renderProductSpecs(data, elements) {
  if (!data || !elements) return;
  const { material, weight, size } = data;
  const { productMaterialEl, productWeightEl, productSizeEl } = elements;

  if (material)
    productMaterialEl.innerHTML = `Materials : <span class="font-medium">${material}</span>`;
  if (weight)
    productWeightEl.innerHTML = `Weight : <span class="font-medium">${weight}</span>`;
  if (size)
    productSizeEl.innerHTML = `Size : <span class="font-medium">${size}</span>`;
}

renderProductSpecs(data.selectedProduct, paymentUI.productElements);

function renderProductTotal(data, elements) {
  if (!data || !elements) return;
  elements.productSubtotalEl.innerHTML = `MAD ${data.defaultPrice * data.quantity}`;
}

renderProductTotal(data.selectedProduct, paymentUI.productElements);

function formatCardNumber(value) {
  return (
    value
      .replace(/\D/g, "")
      .slice(0, 16)
      .match(/.{1,4}/g)
      ?.join(" ") || ""
  );
}

function formatExpiration(value) {
  let digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) {
    return digits.slice(0, 2) + " / " + digits.slice(2);
  }
  return digits;
}

function updateTotalPrice(elements, data) {
  if (!elements || !data) return;

  let qty = parseInt(elements.productQuantityEl.value, 10) || 1;

  if (qty < 1) {
    qty = 1;
    elements.productQuantityEl.value = "1";
  }

  if (qty > 99) {
    qty = 99;
    elements.productQuantityEl.value = "99";
  }

  const total = data.defaultPrice * qty;
  elements.productSubtotalEl.textContent = `MAD ${total}`;
}

function setupCardNumber(input) {
  input.addEventListener("input", (e) => {
    const cursorPos = e.target.selectionStart;
    const oldLength = e.target.value.length;

    const formatted = formatCardNumber(e.target.value);
    e.target.value = formatted;

    const newLength = formatted.length;
    const diff = newLength - oldLength;
    e.target.setSelectionRange(cursorPos + diff, cursorPos + diff);
  });

  input.addEventListener("paste", (e) => {
    const pasted = (e.clipboardData || window.clipboardData).getData("text");
    if (!/^\d*$/.test(pasted)) {
      e.preventDefault();
    }
  });
}

function setupSecurityCode(input) {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 4);
  });
}

function setupExpiration(input) {
  input.addEventListener("input", (e) => {
    const cursor = e.target.selectionStart;
    const formatted = formatExpiration(e.target.value);
    e.target.value = formatted;

    if (cursor === 2 && formatted.length === 5) {
      e.target.setSelectionRange(5, 5); // بعد الـ /
    } else {
      e.target.setSelectionRange(cursor, cursor);
    }
  });

  // optional: auto-focus next field after MM/YY complete
  input.addEventListener("input", () => {
    if (input.value.length === 7) {
      // MM / YY
      // document.querySelector('#next-field')?.focus();
    }
  });
}

function setupQuantityControls(elements, data) {
  if (!elements) return;

  const qtyInput = elements.productQuantityEl;

  qtyInput.addEventListener("input", () => {
    qtyInput.value = qtyInput.value.replace(/\D/g, "");
    updateTotalPrice(elements, data);
  });

  qtyInput.addEventListener("blur", () => {
    if (!qtyInput.value.trim()) {
      qtyInput.value = "1";
    }
    updateTotalPrice(elements, data);
  });

  elements.reduceTheQuantity.addEventListener("click", () => {
    let qty = parseInt(qtyInput.value, 10) || 1;
    if (qty > 1) qty--;
    qtyInput.value = qty;
    updateTotalPrice(elements, data);
  });

  elements.increaseTheQuantity.addEventListener("click", () => {
    let qty = parseInt(qtyInput.value, 10) || 1;
    qty++;
    qtyInput.value = qty;
    updateTotalPrice(elements, data);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (paymentUI?.inputs?.cardNumber) {
    setupCardNumber(paymentUI.inputs.cardNumber);
  }
  if (paymentUI?.inputs?.securityCodeInput) {
    setupSecurityCode(paymentUI.inputs.securityCodeInput);
  }
  if (paymentUI?.inputs?.expirationDate) {
    setupExpiration(paymentUI.inputs.expirationDate);
  }

  if (paymentUI?.productElements && data?.selectedProduct) {
    setupQuantityControls(paymentUI.productElements, data.selectedProduct);
    updateTotalPrice(paymentUI.productElements, data.selectedProduct);
  }
});
