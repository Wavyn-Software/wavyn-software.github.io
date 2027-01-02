// Pasa content/<idioma>/*.md a dist/<idioma>/. Las direcciones sin idioma llevan al del navegador. Con --serve, además, lo
// sirve en http://localhost:4173; con --publish (GitHub Actions), no deja publicarlo sin el correo de contacto.

import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

import { marked } from "marked";

import { LINES, LOGOS } from "./icons.mjs";
import { contactEmail, downloads, googleVerification, legalDate, pages, url } from "./site.config.mjs";

const TEXTS = {
    en: {
        nav: { app: "APP", moderation: "Moderation", droid: "Droid", privacy: "Privacy" },
        skip: "Skip to the content",
        source: "Source code",
        terms: "Terms",
        privacy: "Privacy policy",
        language: "Language",
        copy: "Copy",
        copied: "Copied",
        footer: "Free, open-source apps for streamers and their moderators. Not affiliated with Twitch, Kick, YouTube, StreamElements or OBS."
    },
    es: {
        nav: { app: "APP", moderation: "Moderation", droid: "Droid", privacy: "Privacidad" },
        skip: "Ir al contenido",
        source: "Código",
        terms: "Condiciones",
        privacy: "Política de privacidad",
        language: "Idioma",
        copy: "Copiar",
        copied: "Copiado",
        footer: "Aplicaciones gratuitas y de código abierto para streamers y sus moderadores. Sin relación con Twitch, Kick, YouTube, StreamElements ni OBS."
    }
};

/** El icono de cada aplicación en el menú; lo demás lleva uno de icons.mjs. */
const APP_ICONS = { app: "Wavyn-APP", moderation: "Wavyn-Moderation", droid: "Wavyn-Droid" };

/** El nombre de cada idioma y su bandera, las mismas que en las aplicaciones: Windows no tiene los emojis de las banderas. */
const LANGUAGES = {
    en: {
        name: "English",
        flag: '<path fill="#012169" d="M0 0h28v20H0z"/><path stroke="#fff" stroke-width="4" d="m0 0 28 20M28 0 0 20"/><path stroke="#c8102e" stroke-width="1.6" d="m0 0 28 20M28 0 0 20"/><path stroke="#fff" stroke-width="6.6" d="M14 0v20M0 10h28"/><path stroke="#c8102e" stroke-width="4" d="M14 0v20M0 10h28"/>'
    },
    es: {
        name: "Español",
        flag: '<path fill="#c60b1e" d="M0 0h28v20H0z"/><path fill="#ffc400" d="M0 5h28v10H0z"/><path fill="#c60b1e" d="M6.5 7.5h4.5v3.5a2.25 2.25 0 0 1-4.5 0z"/>'
    }
};

if (process.argv.includes("--publish") && !contactEmail) {
    console.error("Falta contactEmail en site.config.mjs.");
    process.exit(1);
}

/** El de quien no tenga ninguno de los otros. */
const DEFAULT_LANGUAGE = "en";

/** Sin idioma, la dirección que lleva al del navegador. */
const address = (language, page) => `/${language ? `${language}/` : ""}${page === "index" ? "" : `${page}/`}`;

/**
 * En las direcciones sin idioma: pasa a la misma página en el primero del navegador que tengamos. Debajo sigue estando la
 * página entera, en inglés, para quien la lea sin JavaScript (Google, al verificar la web y la política de privacidad).
 */
function redirect(page) {
    const target = address(DEFAULT_LANGUAGE, page);

    return `<script>
(() => {
    const ours = ${JSON.stringify(Object.keys(LANGUAGES))};
    const wanted = (navigator.languages || [navigator.language]).map(language => String(language).slice(0, 2).toLowerCase());
    const language = wanted.find(language => ours.includes(language)) || "${DEFAULT_LANGUAGE}";
    location.replace("/" + language + "${address("", page)}" + location.search + location.hash);
})();
</script>
<noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
`;
}

const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

/** Con la huella del archivo: al cambiarlo, el navegador no sigue usando el que tenía guardado con la página nueva. */
const versioned = file =>
    `/${file}?v=${crypto
        .createHash("sha256")
        .update(fs.readFileSync(`public/${file}`))
        .digest("hex")
        .slice(0, 10)}`;

/** Un icono de icons.mjs: `nombre`, o `@nombre` si es un logo. */
function icon(name, size = 18) {
    const logo = name.startsWith("@");
    const drawing = logo ? LOGOS[name.slice(1)] : LINES[name];

    if (!drawing) throw new Error(`No hay ningún icono «${name}» en icons.mjs.`);

    const paint = logo
        ? 'fill="currentColor"'
        : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

    return `<svg class="icon${logo ? ` icon-${name.slice(1)}` : ""}" width="${size}" height="${size}" viewBox="0 0 24 24" ${paint} aria-hidden="true">${drawing}</svg>`;
}

/** Elige el idioma, con el diseño del Select de las aplicaciones. Son enlaces: sin JavaScript también funciona. */
function languageSelect(language, page) {
    const flag = key =>
        `<svg class="flag" width="20" height="14" viewBox="0 0 28 20" aria-hidden="true">${LANGUAGES[key].flag}</svg>`;
    const options = Object.entries(LANGUAGES)
        .map(([key, { name }]) => {
            const selected = key === language;

            return `<a href="${address(key, page)}" hreflang="${key}" lang="${key}"${selected ? ' aria-current="true"' : ""}>${flag(key)}<span>${name}</span>${selected ? icon("check", 14) : ""}</a>`;
        })
        .join("\n");

    return `<details class="select">
<summary aria-label="${TEXTS[language].language}: ${LANGUAGES[language].name}">${flag(language)}<span>${LANGUAGES[language].name}</span>${icon("chevron-down", 15)}</summary>
<div class="select-options">
${options}
</div>
</details>`;
}

/** Un enlace con el título «button icono» o «button-primary icono» es un botón. `download:<app>` lleva a su instalador. */
function button(language, href, style, name, text) {
    const app = /^download:(.+)$/.exec(href)?.[1];
    const target = app ? `${downloads}/${app}/download` : href;

    return `<a class="${style === "button" ? "button" : `button ${style}`}" href="${target}">${icon(name)}${text}</a>`;
}

/** «Clave: valor» entre dos ---. */
function readPage(language, page) {
    const text = fs.readFileSync(`content/${language}/${page}.md`, "utf8").replaceAll("\r\n", "\n");
    const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
    const fields = Object.fromEntries(
        head.split("\n").map(line => [line.slice(0, line.indexOf(":")), line.slice(line.indexOf(":") + 1).trim()])
    );
    const date = new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(legalDate));
    const contact = contactEmail ? `[${contactEmail}](mailto:${contactEmail})` : "**[CORREO DE CONTACTO]**";

    return {
        ...fields,
        body: body
            .replaceAll("{{contact}}", contact)
            .replaceAll("{{mail}}", `mailto:${contactEmail}`)
            .replaceAll("{{date}}", date)
    };
}

function render(language, page, head = "") {
    const t = TEXTS[language];
    const { title, description, body } = readPage(language, page);
    const html = marked
        .parse(body)
        // El icono de una aplicación, a la izquierda de su nombre
        .replace(/(<img class="app-icon"[^>]*>)\s*(<h1>.*?<\/h1>)/, '<div class="title">$1$2</div>')
        // Las tablas anchas se desplazan dentro de su hueco, y cada apartado tiene su enlace
        .replaceAll("<table>", '<div class="table"><table>')
        .replaceAll("</table>", "</table></div>")
        .replace(
            /<h2>\{(.+?)\} (.*?)<\/h2>/g,
            (_, name, text) => `<h2 id="${slug(text)}"><span class="badge">${icon(name)}</span>${text}</h2>`
        )
        .replace(/<a href="([^"]*)" title="(button\S*) (\S+)">(.*?)<\/a>/g, (_, ...parts) => button(language, ...parts))
        .replace(/<p>(<a class="button.*)<\/p>/g, '<p class="buttons">$1</p>')
        .replace(
            /<blockquote>\s*<p>\{(.+?)\} ([\s\S]*?)<\/p>\s*<\/blockquote>/g,
            (_, name, text) => `<p class="note">${icon(name)}<span>${text}</span></p>`
        )
        .replaceAll("<ul>\n<li>{", '<ul class="features">\n<li>{')
        .replace(/<li>\{(.+?)\} ([\s\S]*?)<\/li>/g, (_, name, text) => `<li>${icon(name)}<span>${text}</span></li>`)
        .replace(/<td>(Sí|Yes)<\/td>/g, (_, text) => `<td><span class="yes">${icon("check", 16)}${text}</span></td>`)
        .replace(/<td>No<\/td>/g, `<td><span class="no">${icon("x", 16)}No</span></td>`)
        // Las direcciones para OBS se copian con un botón, que necesita JavaScript: script.js lo enseña
        .replace(
            /<code>(http:\/\/localhost[^<]*)<\/code>/g,
            (_, text) =>
                `<span class="copyable"><code>${text}</code><button type="button" class="copy" data-copy="${text}" data-copied="${t.copied}" aria-label="${t.copy}: ${text}" title="${t.copy}" hidden>${icon("copy", 15)}${icon("check", 15)}</button></span>`
        );
    const nav = Object.entries(t.nav)
        .map(
            ([key, label]) =>
                `<a class="nav-${key}" href="${address(language, key)}"${key === page ? ' aria-current="page"' : ""}>${APP_ICONS[key] ? `<img src="/${APP_ICONS[key]}.svg" width="22" height="22" alt="">` : icon("lock", 18)}<span>${label}</span></a>`
        )
        .join("\n");

    return `<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="utf-8">
${head}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="google-site-verification" content="${googleVerification}">
<meta name="theme-color" content="#080d16">
<link rel="canonical" href="${url}${address(language, page)}">
<link rel="alternate" hreflang="en" href="${url}${address("en", page)}">
<link rel="alternate" hreflang="es" href="${url}${address("es", page)}">
<link rel="alternate" hreflang="x-default" href="${url}${address("", page)}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${url}/social.png">
<link rel="icon" href="/Wavyn-Software.svg">
<link rel="stylesheet" href="${versioned("style.css")}">
<script src="${versioned("script.js")}" defer></script>
</head>
<body>
<a class="skip" href="#content">${t.skip}</a>
<header>
<div class="bar">
<a class="brand" href="${address(language, "index")}"><img src="/Wavyn-Software.svg" width="32" height="32" alt=""><span>Wavyn <small>Software</small></span></a>
<nav aria-label="Wavyn">
${nav}
</nav>
${languageSelect(language, page)}
</div>
</header>
<main id="content" class="page-${page}">
${html}
</main>
<footer>
<p>${t.footer}</p>
<p class="footer-links">
<a href="${address(language, "privacy")}">${icon("shield-check", 15)}${t.privacy}</a>
<a href="${address(language, "terms")}">${icon("scale", 15)}${t.terms}</a>
<a href="https://github.com/Wavyn-Software">${icon("@github", 15)}${t.source}</a>
<a href="mailto:${contactEmail}">${icon("mail", 15)}${contactEmail}</a>
</p>
</footer>
</body>
</html>
`;
}

const slug = text =>
    text
        .replace(/<[^>]+>/g, "")
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

fs.rmSync("dist", { recursive: true, force: true });
fs.cpSync("public", "dist", { recursive: true });

function write(language, page, html) {
    const folder = path.join("dist", address(language, page));
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, "index.html"), html);
}

for (const page of pages) {
    for (const language of Object.keys(LANGUAGES)) write(language, page, render(language, page));

    write("", page, render(DEFAULT_LANGUAGE, page, redirect(page)));
}

const links = pages.flatMap(page => Object.keys(LANGUAGES).map(language => `<url><loc>${url}${address(language, page)}</loc></url>`));
fs.writeFileSync(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${links.join("")}</urlset>\n`
);

// Enlaces internos que no llevan a ninguna parte o sin su idioma
for (const file of fs.globSync("dist/**/*.html")) {
    for (const [, target] of fs.readFileSync(file, "utf8").matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
        const found = path.join("dist", target.endsWith("/") ? `${target}index.html` : target);
        if (!fs.existsSync(found)) {
            console.error(`${file}: ${target} no existe.`);
            process.exitCode = 1;
        }
        if (pages.some(page => target === address("", page))) {
            console.error(`${file}: ${target} no lleva el idioma.`);
            process.exitCode = 1;
        }
    }
}

console.log(`${pages.length * 2} páginas en dist/`);

if (process.argv.includes("--serve")) {
    const types = {
        ".html": "text/html; charset=utf-8",
        ".css": "text/css",
        ".js": "text/javascript",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".xml": "text/xml"
    };
    const root = path.resolve("dist");

    http.createServer((request, response) => {
        const name = decodeURIComponent(new URL(request.url, url).pathname);
        const file = path.resolve(root, `.${name.endsWith("/") ? `${name}index.html` : name}`);

        if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
            response.writeHead(404).end();
            return;
        }

        response
            .writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" })
            .end(fs.readFileSync(file));
    }).listen(4173, "127.0.0.1", () => console.log("http://localhost:4173"));
}
