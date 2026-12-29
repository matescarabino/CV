// Genera los PDF del CV a partir del sitio ya compilado en out/.
import { readFile } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer";

// Se navega la URL pública pero se responde con los archivos de out/, para que
// los links relativos (certificado, proyecto final) queden absolutos en el PDF.
const SITE_URL = "https://matescarabino.github.io/CV/";
const OUT_DIR = path.resolve("out");

const PAGES = [
  { url: SITE_URL, html: "index.html", pdf: "CV-Scarabino.pdf" },
  { url: `${SITE_URL}en`, html: "en.html", pdf: "CV-Scarabino-EN.pdf" },
];

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

async function generatePdf(browser, { url, html, pdf }) {
  const page = await browser.newPage();
  const missing = [];

  await page.setRequestInterception(true);
  page.on("request", async (request) => {
    const requested = request.url().split(/[?#]/)[0];

    if (!requested.startsWith(SITE_URL)) {
      await request.continue();
      return;
    }

    const file = requested === url ? html : decodeURIComponent(requested.slice(SITE_URL.length));

    try {
      const body = await readFile(path.join(OUT_DIR, file));
      const contentType = CONTENT_TYPES[path.extname(file)] ?? "application/octet-stream";
      await request.respond({ status: 200, contentType, body });
    } catch {
      missing.push(file);
      await request.respond({ status: 404 });
    }
  });

  await page.goto(url, { waitUntil: "networkidle0" });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  if (missing.length > 0) {
    throw new Error(`${html}: faltan archivos en out/: ${missing.join(", ")}`);
  }

  // Cada .sheet tiene que entrar en su hoja A4 (794 x 1123 px).
  await page.setViewport({ width: 794, height: 1123 });
  await page.emulateMediaType("print");
  const overflow = await page.$$eval(".sheet", (sheets) =>
    sheets.map((sheet) => sheet.scrollHeight - sheet.clientHeight).filter((extra) => extra > 0),
  );

  if (overflow.length > 0) {
    throw new Error(`${html}: el contenido se pasa de la hoja por ${overflow.join(" y ")} px`);
  }

  await page.pdf({
    path: path.join(OUT_DIR, pdf),
    preferCSSPageSize: true,
    printBackground: true,
  });
  await page.close();
  console.log(`PDF generado: out/${pdf}`);
}

// Los runners de GitHub no permiten el sandbox de Chrome; el contenido es propio.
const browser = await puppeteer.launch({ args: process.env.CI ? ["--no-sandbox"] : [] });

try {
  // De a una: Chrome frena los scripts de las pestañas en segundo plano.
  for (const page of PAGES) {
    await generatePdf(browser, page);
  }
} finally {
  await browser.close();
}
