const orderFormUi = {
  form: {
    container: document.getElementById("orderForm"),
    openButton: document.getElementById("openOrderForm"),
    closeButton: document.getElementById("hideOrderForm"),
    overlay: document.getElementById("orderFormOverlay"),
    selectedOrderDisplay: document.getElementById("selectedOrder"),
    coffeeButtons: document.querySelectorAll("[data-coffee]"),
    dropdown: {
      container: document.getElementById("dropdownList"),
      items: document.querySelectorAll("#dropdownList h3"),
      text: document.getElementById("dropdownText"),
      selectButton: document.getElementById("selectOrder"),
    },
    inputs: {
      name: document.getElementById("nameInput"),
      phone: document.getElementById("phoneInput"),
      email: document.getElementById("emailInput"),
    },
    coffeeOptions: document.querySelectorAll(
      "#espressoOption, #cappuccinoOption, #latteOption, #macchiatoOption, #mochaOption, #icedCoffeeOption, #caramelLatteOption, #hazelnutCoffeeOption",
    ),
  },
};

function openOrderFormBtn(btn, className = "translate-x-80") {
  if (btn) {
    btn.addEventListener("click", () => {
      setTimeout(() => {
        orderFormUi.form.container.classList.remove(className);
      }, 100);
      orderFormUi.form.overlay.classList.remove("hidden");
    });
  }
}

openOrderFormBtn(orderFormUi.form.openButton);

function openOrderForm() {
  setTimeout(() => {
    orderFormUi.form.container.classList.remove("translate-x-80");
  }, 100);

  orderFormUi.form.overlay.classList.remove("hidden");
}

function closeOrderForm() {
  orderFormUi.form.container.classList.add("translate-x-80");

  setTimeout(() => {
    orderFormUi.form.overlay.classList.add("hidden");
  }, 100);
}

function setupCoffeeSelection([btns, options]) {
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const coffee = btn.getAttribute("data-coffee");
      openOrderForm();
      orderFormUi.form.dropdown.text.textContent = coffee;
      orderFormUi.form.selectedOrderDisplay.value = coffee;

      options.forEach((option) => {
        option.classList.remove("bg-gray-100");
        if (option.textContent.trim() === coffee) {
          option.classList.add("bg-gray-100");
        }
      });
    });
  });
}

setupCoffeeSelection([
  orderFormUi.form.coffeeButtons,
  orderFormUi.form.coffeeOptions,
]);

function toggleClassOnClick(options, className = "bg-gray-100") {
  options.forEach((el) => {
    el.addEventListener("click", () => {
      options.forEach((o) => o.classList.remove(className));
      el.classList.add(className);
      const option = el.dataset.option;
      orderFormUi.form.dropdown.text.textContent = option;
      orderFormUi.form.selectedOrderDisplay.value = option;
    });
  });
}

toggleClassOnClick(orderFormUi.form.coffeeOptions);

function addCloseListeners(elements) {
  elements.forEach((el) => {
    el.addEventListener("click", closeOrderForm);
  });
}

addCloseListeners([orderFormUi.form.closeButton, orderFormUi.form.overlay]);

function resetOrderForm(formContainer, className = "bg-gray-100") {
  formContainer.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = [
      orderFormUi.inputs.name,
      orderFormUi.inputs.phone,
      orderFormUi.inputs.email,
      orderFormUi.form.selectedOrderDisplay,
    ];

    setTimeout(() => {
      inputs.forEach((input) => (input.value = ""));
      orderFormUi.form.dropdown.text.textContent = "Select Order";
      orderFormUi.form.coffeeOptions.forEach((option) =>
        option.classList.remove(className),
      );
    }, 500);
  });
}

resetOrderForm(orderFormUi.form.container);

function toggleDropdown(button, container) {
  button.addEventListener("click", () => {
    container.classList.toggle("hidden");
  });
}

toggleDropdown(
  orderFormUi.form.dropdown.selectButton,
  orderFormUi.form.dropdown.container,
);
