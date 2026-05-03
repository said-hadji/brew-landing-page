const ui = {
  nav: {
    logo: document.getElementById("logo"),
    items: document.querySelectorAll("#menu, #about, #testimonials, #contact"),
  },
  mobileSideBar: {
    panel: document.getElementById("side-bar"),
    overlay: document.getElementById("side-bar-overlay"),
    openBtn: document.getElementById("show-side-bar"),
    closeBtn: document.getElementById("close-side-bar"),
  },
};

const { mobileSideBar } = ui;

function bindActiveNavItem(items, activeClass = "bg-gray-100") {
  if (!items?.length) return;

  items.forEach((item) => {
    item.addEventListener("click", () => {
      items.forEach((i) => i.classList.remove(activeClass));
      item.classList.add(activeClass);
    });
  });
}

bindActiveNavItem(ui.nav.items);

function bindClearNavActive(trigger, items, activeClass = "bg-gray-100") {
  if (!trigger || !items?.length) return;

  trigger.addEventListener("click", () => {
    items.forEach((item) => item.classList.remove(activeClass));
  });
}

bindClearNavActive(ui.nav.logo, ui.nav.items);

function bindClick(element, callback) {
  if (!element) return;
  element.addEventListener("click", callback);
}

bindClick(mobileSideBar.openBtn, () => {
  mobileSideBar.panel.classList.add("translate-x-0");
  mobileSideBar.overlay.classList.remove("hidden");
});

function bindClickGroup(elements, handler) {
  if (!elements?.length) return;
  elements.forEach((el) => el.addEventListener("click", handler));
}

bindClickGroup([mobileSideBar.closeBtn, mobileSideBar.overlay], () => {
  mobileSideBar.panel.classList.remove("translate-x-0");
  mobileSideBar.overlay.classList.add("hidden");
});

// Done