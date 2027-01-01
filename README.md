# wavyn-software.github.io

La web de Wavyn: la presentación, la ayuda de cada aplicación, la política de privacidad y las condiciones, en inglés y en
español. Se publica sola en <https://wavyn-software.github.io> con cada push a `main`.

-   Los textos están en `content/en` y `content/es`. Un cambio en uno se hace también en el otro.
-   `site.config.mjs` tiene el correo de contacto y la fecha de la política y las condiciones.
-   En los textos, `{icono}` pone un icono de `icons.mjs` (`{@logo}`, si es un logo) al principio de un título, de una lista o de un
    aviso (`>`), y `[Texto](enlace "button icono")` es un botón (`button-primary`, el principal).
-   `downloads`, en `site.config.mjs`, es de dónde se descargan los instaladores. La dirección del servidor no se publica.
-   `pnpm install` y `pnpm dev` la muestran en `http://localhost:4173`.
