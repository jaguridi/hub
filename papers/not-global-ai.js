/* ¿Mundial según quién? Quien juega arma el equipo, busca los datos y titula el informe.
   Después recibe ese mismo informe en una de las zonas que quedaron a oscuras. Las regiones son inventadas. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 560]), C = K.color, azar = K.azar(2021);
  const svg = K.dibujo("Un mapa inventado hecho de puntos, a oscuras");
  document.head.append(K.el("style", { texto: `
    .equipo { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(${alto ? 2 : 4}, 1fr); gap: ${alto ? ".5rem" : ".9rem"}; padding: ${alto ? ".7rem" : "1.6rem"}; align-content: center; }
    .colega { display: grid; justify-items: center; gap: .1rem; padding: ${alto ? ".4rem" : ".8rem"} .4rem; border: 2px solid var(--linea); border-radius: 12px; background: #0a2a33; color: var(--hielo); font: inherit; cursor: pointer; text-align: center; line-height: 1.25; }
    .colega svg { width: ${alto ? "2.6rem" : "4rem"}; height: auto; } .colega b { font-weight: 600; } .colega small { color: var(--tenue); font-size: .875rem; } .colega[aria-pressed=true] { border-color: #f4c64a; background: #17434e; } .colega:focus-visible { outline: 3px solid #e2f5f4; outline-offset: 2px; }
    .punto { transition: fill .35s; }
    .informe { position: absolute; left: 50%; top: 50%; width: min(${alto ? "20rem" : "25rem"}, 90%); padding: 1.1rem 1.3rem; background: #f3efe2; color: #06222b; border-radius: 4px; transform: translate(-50%, -50%) rotate(-1.2deg); animation: globo .4s; line-height: 1.4; z-index: 4; }
    .informe h3 { font-size: 1.25rem; font-weight: 700; } .informe .sello { display: inline-block; margin: .3rem 0 .5rem; padding: .1rem .5rem; border: 2px solid #b3324f; color: #b3324f; border-radius: 4px; font-weight: 700; letter-spacing: .02em; } .informe li { margin-left: 1.1rem; } .informe .vacia { margin-top: .6rem; padding-top: .5rem; border-top: 1px solid #06222b44; }` }));
  const R = alto
    ? [["Costa Alta", 92, 96], ["Los Fiordos", 292, 84], ["Gran Valle", 190, 178], ["Islas Largas", 66, 262], ["El Delta", 318, 236], ["Altiplano", 176, 330], ["La Sabana", 310, 392], ["Puerto Sur", 98, 448]]
    : [["Costa Alta", 130, 120], ["Los Fiordos", 372, 88], ["Gran Valle", 610, 128], ["Islas Largas", 812, 158], ["El Delta", 236, 300], ["Altiplano", 446, 268], ["La Sabana", 654, 340], ["Puerto Sur", 360, 420]];
  const regiones = R.map((r, i) => {
    const g = K.s("g"), pts = [], paso = alto ? 13 : 17, rad = alto ? 50 : 78;
    for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) {
      const dx = (a + (b % 2 ? .5 : 0)) * paso, dy = b * paso * .88; if (Math.hypot(dx * .82, dy * 1.15) + azar() * 22 > rad * .82) continue;
      const c = K.s("circle", { class: "punto", cx: r[1] + dx, cy: r[2] + dy, r: alto ? 4 : 5.4, fill: "#1c4650" }); g.append(c); pts.push({ c, x: r[1] + dx, y: r[2] + dy, on: false });
    }
    svg.append(g); return { i, n: r[0], x: r[1], y: r[2], g, pts, toques: 0, luz: 0, de: null };
  });
  const COLEGAS = [[0, "Tecnología"], [1, "Economía"], [0, "Leyes"], [2, "Tecnología"], [4, "Educación"], [6, "Salud"], [1, "Tecnología"], [5, "Trabajo"]];

  /* 1. El equipo */
  K.decir("Te piden un informe mundial sobre inteligencia artificial, y rápido. Elige a cuatro colegas.");
  const eq = K.el("div", { class: "equipo" }), elegidos = new Set(); K.escena.append(eq); svg.setAttribute("opacity", 0);
  let seguirB;
  COLEGAS.forEach((c, i) => {
    const b = K.el("button", { type: "button", class: "colega", "aria-pressed": "false", html: `<svg viewBox="0 0 60 52" aria-hidden="true"><circle cx="30" cy="16" r="12" fill="${["#7a4b2f", "#c98e62", "#a8744f", "#e0ac7d"][i * 3 % 4]}"/><path d="M8 52v-4q0-18 22-18t22 18v4Z" fill="${["#2f7f92", "#3f6f8f", "#4c8b74", "#8a6fb0"][i % 4]}"/></svg><b>${R[c[0]][0]}</b><small>${c[1]}</small>`,
      onclick() { elegidos.has(i) ? elegidos.delete(i) : elegidos.size < 4 && elegidos.add(i); [...eq.children].forEach((n, k) => n.setAttribute("aria-pressed", String(elegidos.has(k)))); seguirB.disabled = elegidos.size < 4; } });
    eq.append(b);
  });
  await new Promise(r => { [seguirB] = K.botones([{ t: "Este es mi equipo", fuerte: true, inactivo: true, al: r }]); });
  K.botones([]); eq.remove(); svg.setAttribute("opacity", 1); const mias = new Set([...elegidos].map(i => COLEGAS[i][0]));
  mias.forEach(i => { const r = regiones[i]; r.de = true; svg.append(K.s("path", { d: `M${r.x} ${r.y + 5}l-9-17a10 10 0 1 1 18 0Z`, fill: C.oro, stroke: C.fondo, "stroke-width": 2 })); });

  /* 2. Doce búsquedas */
  let quedan = 12, listo = null, globo = null;
  const reloj = K.globo(W / 2, alto ? 536 : 482, "12 búsquedas", "calla centro"); reloj.nodo.style.fontSize = "1.0625rem";
  K.decir("El mapa está a oscuras. Tienes 12 búsquedas de datos: toca donde quieras. Los marcadores son tus colegas.");
  function buscar(r, p) {
    if (!listo || quedan <= 0) return;
    quedan--; r.toques++; if (globo) globo.quitar();
    const rinde = r.de ? 1 : r.toques % 3 === 0 ? .4 : 0, antes = r.luz;
    if (rinde) { const n = Math.ceil(r.pts.length * .45 * rinde); r.pts.filter(q => !q.on).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, n).forEach((q, i) => { q.on = true; r.luz++; setTimeout(() => q.c.setAttribute("fill", C.oro), i * 25); }); }
    else r.pts.forEach(q => { if (!q.on) { q.c.setAttribute("fill", "#3a5c66"); setTimeout(() => { if (!q.on) q.c.setAttribute("fill", "#1c4650"); }, 420); } });
    const t = r.de ? (r.luz === antes ? "De aquí ya lo sabes todo." : ["Tu colega sabe dónde buscar.", "Más datos, sin esfuerzo."][Math.min(1, r.toques - 1)]) : rinde ? "Apareció algo, en otro idioma y sin formato." : ["Sin datos.", "Nadie de tu equipo sabe a quién preguntar."][(r.toques - 1) % 3 ? 1 : 0];
    globo = K.globo(r.x, r.y - (alto ? 34 : 48), t); reloj.decir(quedan === 1 ? "1 búsqueda" : quedan + " búsquedas");
    if (!quedan) setTimeout(listo, 900);
  }
  const pista = K.pista(regiones[[...mias][0]].x, regiones[[...mias][0]].y);
  regiones.forEach(r => { const z = K.s("circle", { cx: r.x, cy: r.y, r: alto ? 56 : 88, fill: "transparent" }); r.g.prepend(z); K.tocable(r.g, `Buscar datos en ${r.n}`, e => { pista.remove(); buscar(r, e.clientX ? K.punto(e) : r); }); });
  await new Promise(r => { listo = r; }); listo = null;
  if (globo) globo.quitar(); reloj.quitar();
  const parte = r => r.luz / r.pts.length, oscuras = regiones.filter(r => parte(r) < .15), vistas = regiones.length - oscuras.length;

  /* 3. El sello */
  K.decir(`Se acabó el tiempo. Tienes datos de ${vistas} de 8 regiones. ¿Qué dice la portada?`);
  const SELLOS = ["MUNDIAL", "MUNDIAL, con aviso de lo que falta", "DE LAS REGIONES QUE VIMOS"];
  const sello = await K.elegir(["Mundial", "Mundial, con aviso", "De las regiones que vimos"]);

  /* 4. Lo recibes tú */
  const mia = (oscuras.length ? oscuras : regiones.slice().sort((a, b) => parte(a) - parte(b)).slice(0, 1))[Math.floor(azar() * Math.max(1, oscuras.length))];
  await K.animar(700, t => regiones.forEach(r => { if (r !== mia) r.g.setAttribute("opacity", 1 - t * .7); }));
  mia.pts.forEach(q => { if (!q.on) q.c.setAttribute("fill", C.rosa); });
  const yo = K.globo(mia.x, mia.y - (alto ? 30 : 50), `Ahora trabajas aquí: ${mia.n}`);
  K.decir(`Pasa un año. Trabajas en el gobierno de ${mia.n} y debes escribir una ley sobre IA. Llega un informe.`);
  await K.elegir(["Abrirlo"]); yo.quitar();
  K.escena.append(K.el("div", { class: "informe" }, K.el("h3", { texto: "Informe sobre inteligencia artificial" }), K.el("p", { class: "sello", texto: SELLOS[sello] }),
    K.el("ul", {}, K.el("li", { texto: "Invierta más en investigación." }), K.el("li", { texto: "Regule ya." })),
    K.el("p", { class: "vacia", texto: `${mia.n}: sin datos.` + (sello === 1 ? " El equipo avisa que no encontró cómo preguntar aquí." : sello === 2 ? " Esta región no forma parte del informe." : "") })));
  K.decir(["Es el tuyo. Dice mundial, y nadie te avisó que falta tu región.", "Es el tuyo. El aviso ayuda: sabes que esos consejos no se pensaron mirando tu región.", "Es el tuyo. Al menos el título te dice que no habla de ti."][sello]);
  await K.elegir(["¿Pasó de verdad?"]);
  K.escena.querySelector(".informe").remove(); svg.setAttribute("opacity", .18);
  const f = K.globo(W / 2, H / 2, [K.el("b", { texto: "0" }), " personas de América Latina", K.el("br"), K.el("b", { texto: "3" }), " personas de todo el Sur Global", K.el("small", { texto: "en el equipo del informe AI100 de 2021, que prometía mirar el mundo entero" })], "calla centro");
  f.nodo.style.cssText += "max-width:92%;font-size:1.25rem;line-height:1.5"; f.nodo.querySelectorAll("b").forEach(b => { b.style.cssText = `font:900 ${alto ? "3.2rem" : "4.6rem"}/1 "Doto";font-variation-settings:"ROND" 100;color:#f4c64a;vertical-align:-.12em`; }); f.nodo.querySelector("small").style.cssText = "font-size:1rem;margin-top:.8rem;opacity:.85";
  K.decir(mias.size > 3 ? "Un equipo más variado vio más, y aun así quedaron zonas oscuras. Por eso importa decir qué falta." : "Tú no quisiste dejar a nadie fuera. El equipo, los datos y el título se fueron encadenando.");
  K.listo();
});
