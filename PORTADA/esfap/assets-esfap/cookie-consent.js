(() => {
  const COOKIE = "esfap_cookie_notice";
  const COOKIE_AGE = 60 * 60 * 24 * 180;
  const cookiePath = (window.location.pathname.match(/^(.*\/esfap\/)/) || [null, "/"])[1];
  const hasAcknowledged = () => document.cookie.split(";").some((item) => item.trim().startsWith(`${COOKIE}=`));
  const saveAcknowledgement = () => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE}=acknowledged; Max-Age=${COOKIE_AGE}; Path=${cookiePath}; SameSite=Lax${secure}`;
  };

  const banner = document.createElement("section");
  banner.className = "esfap-cookie-banner";
  banner.setAttribute("aria-label", "Aviso de cookies");
  banner.hidden = hasAcknowledged();
  banner.innerHTML = `
    <div class="esfap-cookie-banner__text">
      <h2>Uso de cookies en ESFAP</h2>
      <p>Este sitio usa una cookie técnica para recordar que viste este aviso. Actualmente no activamos cookies de analítica ni de publicidad. <a href="${cookiePath}about-us/governance/privacy-and-cookies.html">Lee nuestra política de privacidad.</a></p>
    </div>
    <div class="esfap-cookie-banner__actions">
      <button type="button" class="esfap-cookie-button esfap-cookie-button--secondary" data-cookie-settings>Configurar</button>
      <button type="button" class="esfap-cookie-button" data-cookie-accept>Entendido</button>
    </div>`;

  const dialog = document.createElement("dialog");
  dialog.className = "esfap-cookie-dialog";
  dialog.setAttribute("aria-labelledby", "esfap-cookie-dialog-title");
  dialog.innerHTML = `
    <div class="esfap-cookie-dialog__header">
      <h2 id="esfap-cookie-dialog-title">Preferencias de cookies</h2>
      <button type="button" class="esfap-cookie-dialog__close" aria-label="Cerrar preferencias" data-cookie-close>&times;</button>
    </div>
    <div class="esfap-cookie-dialog__body">
      <section><h3>Cookie técnica</h3><p><strong>esfap_cookie_notice</strong> recuerda que viste este aviso durante 180 días. Se guarda únicamente cuando eliges “Entendido”.</p><p>Es la única cookie añadida por este panel y se usa para guardar tu preferencia.</p></section>
      <section><h3>Analítica y publicidad</h3><p>Actualmente no están activas en este sitio. Si se incorporan, esta página y el panel se actualizarán antes de habilitarlas.</p></section>
    </div>
    <div class="esfap-cookie-dialog__actions"><button type="button" class="esfap-cookie-button esfap-cookie-button--secondary" data-cookie-close>Volver</button><button type="button" class="esfap-cookie-button" data-cookie-accept>Entendido</button></div>`;

  document.body.append(banner, dialog);
  const openDialog = () => { if (!dialog.open) dialog.showModal(); };
  const accept = () => { saveAcknowledgement(); banner.hidden = true; if (dialog.open) dialog.close(); };
  banner.querySelector("[data-cookie-settings]").addEventListener("click", openDialog);
  banner.querySelector("[data-cookie-accept]").addEventListener("click", accept);
  dialog.querySelectorAll("[data-cookie-close]").forEach((button) => button.addEventListener("click", () => dialog.close()));
  dialog.querySelector("[data-cookie-accept]").addEventListener("click", accept);
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });

  document.querySelectorAll("[data-esfap-cookie-settings]").forEach((link) => {
    link.addEventListener("click", (event) => { event.preventDefault(); event.stopImmediatePropagation(); openDialog(); });
  });
})();
