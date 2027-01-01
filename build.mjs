// Pasa content/<idioma>/*.md a dist/: el inglés en la raíz y el español en /es/. Con --serve, además, lo sirve en
// http://localhost:4173; con --publish (GitHub Actions), no deja publicarlo sin el correo de contacto.

import fs from "node:fs";
import http from "node:http";
import path from "node:path";

import { marked } from "marked";

import { contactEmail, legalDate, pages, url } from "./site.config.mjs";

const TEXTS = {
    en: {
        nav: { app: "APP", moderation: "Moderation", droid: "Droid", privacy: "Privacy" },
        skip: "Skip to the content",
        source: "Source code",
        terms: "Terms",
        privacy: "Privacy policy",
        other: "Español",
        footer: "Free, open-source apps for streamers and their moderators. Not affiliated with Twitch, Kick, YouTube or OBS."
    },
    es: {
        nav: { app: "APP", moderation: "Moderation", droid: "Droid", privacy: "Privacidad" },
        skip: "Ir al contenido",
        source: "Código",
        terms: "Condiciones",
        privacy: "Política de privacidad",
        other: "English",
        footer: "Aplicaciones gratuitas y de código abierto para streamers y sus moderadores. Sin relación con Twitch, Kick, YouTube ni OBS."
    }
};

if (process.argv.includes("--publish") && !contactEmail) {
    console.error("Falta contactEmail en site.config.mjs.");
    process.exit(1);
}

const address = (language, page) => `${language === "es" ? "/es" : ""}/${page === "index" ? "" : `${page}/`}`;

const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

/** «Clave: valor» entre dos ---. */
function readPage(language, page) {
    const text = fs.readFileSync(`content/${language}/${page}.md`, "utf8").replaceAll("\r\n", "\n");
    const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
    const fields = Object.fromEntries(head.split("\n").map(line => [line.slice(0, line.indexOf(":")), line.slice(line.indexOf(":") + 1).trim()]));
    const date = new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(legalDate));
    const contact = contactEmail ? `[${contactEmail}](mailto:${contactEmail})` : "**[CORREO DE CONTACTO]**";

    return { ...fields, body: body.replaceAll("{{contact}}", contact).replaceAll("{{date}}", date) };
}

function render(language, page) {
    const t = TEXTS[language];
    const { title, description, body } = readPage(language, page);
    const other = language === "es" ? "en" : "es";
    const html = marked
        .parse(body)
        // Las tablas anchas se desplazan dentro de su hueco, y cada apartado tiene su enlace
        .replaceAll("<table>", '<div class="table"><table>')
        .replaceAll("</table>", "</table></div>")
        .replace(/<h2>(.*?)<\/h2>/g, (_, text) => `<h2 id="${slug(text)}">${text}</h2>`);
    const nav = Object.entries(t.nav)
        .map(([key, label]) => `<a href="${address(language, key)}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`)
        .join("\n");

    return `<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#080d16">
<link rel="canonical" href="${url}${address(language, page)}">
<link rel="alternate" hreflang="en" href="${url}${address("en", page)}">
<link rel="alternate" hreflang="es" href="${url}${address("es", page)}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${url}/social.png">
<link rel="icon" href="/Wavyn-Software.svg">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<a class="skip" href="#content">${t.skip}</a>
<header>
<a class="brand" href="${address(language, "index")}"><img src="/Wavyn-Software.svg" width="28" height="28" alt="">Wavyn Software</a>
<nav>
${nav}
<a class="language" href="${address(other, page)}" hreflang="${other}" lang="${other}">${t.other}</a>
</nav>
</header>
<main id="content" class="page-${page}">
${html}
</main>
<footer>
<p>${t.footer}</p>
<p><a href="${address(language, "privacy")}">${t.privacy}</a> · <a href="${address(language, "terms")}">${t.terms}</a> · <a href="https://github.com/Wavyn-Software">${t.source}</a></p>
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

for (const language of ["en", "es"]) {
    for (const page of pages) {
        const folder = path.join("dist", address(language, page));
        fs.mkdirSync(folder, { recursive: true });
        fs.writeFileSync(path.join(folder, "index.html"), render(language, page));
    }
}

const links = pages.flatMap(page => ["en", "es"].map(language => `<url><loc>${url}${address(language, page)}</loc></url>`));
fs.writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${links.join("")}</urlset>\n`);

// Enlaces internos que no llevan a ninguna parte
for (const file of fs.globSync("dist/**/*.html")) {
    for (const [, target] of fs.readFileSync(file, "utf8").matchAll(/(?:href|src)="(\/[^"#]*)/g)) {
        const found = path.join("dist", target.endsWith("/") ? `${target}index.html` : target);
        if (!fs.existsSync(found)) {
            console.error(`${file}: ${target} no existe.`);
            process.exitCode = 1;
        }
    }
}

console.log(`${pages.length * 2} páginas en dist/`);

if (process.argv.includes("--serve")) {
    const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".xml": "text/xml" };
    const root = path.resolve("dist");

    http.createServer((request, response) => {
        const name = decodeURIComponent(new URL(request.url, url).pathname);
        const file = path.resolve(root, `.${name.endsWith("/") ? `${name}index.html` : name}`);

        if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
            response.writeHead(404).end();
            return;
        }

        response.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" }).end(fs.readFileSync(file));
    }).listen(4173, "127.0.0.1", () => console.log("http://localhost:4173"));
}
