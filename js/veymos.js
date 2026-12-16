(() => {
  const viewer = document.querySelector("#v-viewer");
  const buttons = viewer.querySelectorAll("[data-device]");
  function showDevice(device) {
    viewer.querySelector("img").src = document.querySelector('.v-preview img[src$="-' + device + '.webp"]').src;
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.device === device)));
  }
  buttons.forEach(button => button.onclick = () => showDevice(button.dataset.device));
  document.querySelector(".v-preview").onclick = () => {
    showDevice(matchMedia("(max-width: 680px)").matches ? "390" : "1440");
    viewer.showModal();
  };
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close();
  };
})();
