const locationUI = {
  location: {
    modal: document.getElementById("location-modal"),
    overlay: document.getElementById("location-modal-overlay"),
    openBtn: document.getElementById("open-location-modal"),
    closeBtn: document.getElementById("close-location-modal"),
  },
};

function bindOpenLocationModal() {
  const { location } = locationUI;
  if (!location.openBtn) return;

  location.openBtn.addEventListener("click", () => {
    location.modal.classList.remove("hidden");
  });
}

function bindCloseLocationModal(triggers) {
  const { location } = locationUI;
  if (!triggers?.length) return;

  triggers.forEach((el) => {
    el.addEventListener("click", () => {
      location.modal.classList.add("hidden");
    });
  });
}

bindOpenLocationModal();
bindCloseLocationModal([locationUI.location.closeBtn, locationUI.location.overlay]);

// Done