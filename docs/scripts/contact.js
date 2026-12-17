"use strict";

(() => {
    const button = document.querySelector("#ba-copy-email");
    const status = document.querySelector("#ba-copy-status");

    if (!button || !status) return;

    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(
                "braulioesteban.av@outlook.com"
            );

            status.textContent = "Correo copiado";
        } catch {
            status.textContent = "Selecciona el correo para copiarlo";
        }

        window.setTimeout(() => {
            status.textContent = "";
        }, 3000);
    });
})();
