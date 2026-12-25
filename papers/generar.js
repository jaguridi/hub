/* Arma la página de cada pieza con los datos de ../investigacion.js y ./textos.js.
   Uso, desde la raíz: node papers/generar.js */
const fs = require("fs"), path = require("path");
global.window = {};
require("../investigacion.js");
const I = global.window.INVESTIGACION, T = require("./textos.js"), BASE = "https://hub.jaguridi.cl/";
const TIPO = { R: "Revista o congreso", P: "Preprint", I: "Informe o capítulo" };
const e = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const con = I.fichas.filter(f => f.pieza);
const corto = t => t.length <= 158 ? t : t.slice(0, 157).replace(/\s+\S*$/, "") + "…";

function tabla(t) {
  if (!t) return "";
  const celda = c => c[0] === "*" ? `<b>${e(c.slice(1))}</b>` : e(c);
  return `
    <div class="tabla" tabindex="0" role="region" aria-label="${e(t.titulo)}">
      <table>
        <caption><span>${e(t.titulo)}</span></caption>
        <thead><tr>${t.cabeza.map(c => c ? `<th scope="col">${e(c)}</th>` : "<td></td>").join("")}</tr></thead>
        <tbody>
${t.filas.map(f => `          <tr><th scope="row">${e(f[0])}</th>${f.slice(1).map(c => `<td>${celda(c)}</td>`).join("")}</tr>`).join("\n")}
        </tbody>
      </table>
    </div>`;
}

con.forEach((f, n) => {
  const t = T[f.id], sigue = con[(n + 1) % con.length];
  if (!t) throw new Error("Faltan los textos de " + f.id);
  const anio = Object.keys(f.anios).sort().pop(), letra = f.anios[anio][0], lengua = f.lengua || "en";
  const guion = [f.id === "image-genai-parks" || f.id === "fake-perfects" ? "parque.js" : null, f.id + ".js"].filter(Boolean);
  fs.writeFileSync(path.join(__dirname, f.id + ".html"), `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${e(t.gancho)} | José Guridi</title>
  <meta name="description" content="${e(corto(f.hallazgo))}">
  <meta name="theme-color" content="#06222b">
  <link rel="canonical" href="${BASE}papers/${f.id}.html">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="es_CL">
  <meta property="og:title" content="${e(t.gancho)}">
  <meta property="og:description" content="${e(corto(f.hallazgo))}">
  <meta property="og:url" content="${BASE}papers/${f.id}.html">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Doto:ROND,wght@100,900&family=Saira:wght@400..700&display=swap">
  <link rel="stylesheet" href="kit.css">
</head>
<body class="${letra}">
  <header id="barra">
    <a href="../#${f.id}"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4 6 9l5 5"/></svg>Investigación</a>
    <span><i></i>${e(f.tipo)}, ${anio}</span>
  </header>
  <main>
    <section id="pieza">
      <h1 style="--letras: ${[...t.gancho].length}">${e(t.gancho)}</h1>
      <p id="guia" aria-live="polite"><noscript>Esta pieza necesita JavaScript. Abajo puedes leer lo que encontramos.</noscript></p>
      <div id="escena"></div>
      <div id="controles"></div>
      <div id="aviso">
        <p>${e(t.real)}</p>
        <button type="button" id="sin-jugar">Leer el hallazgo sin jugar</button>
      </div>
    </section>
    <section id="hallazgo" tabindex="-1" aria-labelledby="t-hallazgo">
      <h2 id="t-hallazgo">${f.id === "friction" ? "Qué propone" : f.id === "piloteando-datos" ? "Qué propusimos" : "Qué encontramos"}</h2>
      <p class="frase">${e(f.hallazgo)}</p>
      <div class="cuerpo">
        <div>
${t.parrafos.map(p => `          <p>${e(p)}</p>`).join("\n")}
          <h3>Por qué te importa</h3>
          <p>${e(t.importa)}</p>
          <h3>Lo que el estudio no dice</h3>
          <ul class="lista">
${t.nodice.map(p => `            <li>${e(p)}</li>`).join("\n")}
          </ul>
        </div>
        <div class="lado">
          <h3>Cómo lo sabemos</h3>
          <p>${e(t.como)}</p>
          <h3>El ${f.tipo === "Informe" ? "informe" : f.tipo === "Capítulo de libro" ? "capítulo" : f.tipo === "Reseña de libro" ? "texto" : "paper"}</h3>
          <p class="titulo" lang="${lengua}">${e(f.titulo)}</p>
          <p>${e(f.autores)}</p>
          <p>${e(f.donde)}</p>${f.url ? `
          <a class="boton" href="${e(f.url)}">${f.id === "crises-participacion" ? "Ver el libro" : "Leer el original"}</a>` : ""}
        </div>
      </div>${tabla(t.tabla)}
    </section>
  </main>
  <nav id="sigue" aria-label="Más piezas">
    <a class="otra" href="${sigue.id}.html"><span><small>Siguiente</small>${e(T[sigue.id].gancho)}</span></a>
    <a href="../#investigacion">Ver toda la investigación</a>
  </nav>
  <script src="kit.js"></script>
${guion.map(g => `  <script src="${g}"></script>`).join("\n")}
</body>
</html>
`);
});
console.log(con.length + " páginas");
