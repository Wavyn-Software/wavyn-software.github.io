// El selector de idioma se cierra al pulsar fuera o con Escape, y las flechas recorren sus opciones.
for (const select of document.querySelectorAll(".select")) {
    const summary = select.querySelector("summary");
    const options = [...select.querySelectorAll("a")];

    document.addEventListener("pointerdown", event => {
        if (!select.contains(event.target)) select.open = false;
    });

    select.addEventListener("focusout", event => {
        if (event.relatedTarget && !select.contains(event.relatedTarget)) select.open = false;
    });

    select.addEventListener("keydown", event => {
        if (event.key === "Escape" && select.open) {
            select.open = false;
            summary.focus();
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            const index = options.indexOf(document.activeElement) + (event.key === "ArrowDown" ? 1 : -1);

            event.preventDefault();
            select.open = true;
            options[Math.max(0, Math.min(index, options.length - 1))].focus();
        }
    });
}

// Los botones para copiar una dirección
for (const button of document.querySelectorAll("[data-copy]")) {
    const label = button.getAttribute("aria-label");
    let timer;

    button.hidden = false;

    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(button.dataset.copy);
        } catch {
            // Sin permiso para copiar, se deja seleccionada para hacerlo a mano
            getSelection().selectAllChildren(button.previousElementSibling);
            return;
        }

        button.classList.add("copied");
        button.setAttribute("aria-label", button.dataset.copied);
        clearTimeout(timer);

        timer = setTimeout(() => {
            button.classList.remove("copied");
            button.setAttribute("aria-label", label);
        }, 1500);
    });
}
