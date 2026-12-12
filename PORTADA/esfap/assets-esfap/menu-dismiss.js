(() => {
  document.addEventListener("click", (event) => {
    const overlay = document.querySelector('[data-js-hook="header-overlay"]');
    const toggle = document.querySelector('[data-js-hook="toggle-header-overlay"]');
    const menu = document.querySelector("#block-numiko-mainnavigation");

    if (!overlay || overlay.classList.contains("hidden")) return;
    if (toggle && toggle.contains(event.target)) return;
    if (menu && menu.contains(event.target)) return;

    if (toggle) toggle.click();
  });
})();
