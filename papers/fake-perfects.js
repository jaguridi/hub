/* El error que abrió la conversación. Primero un dibujo correcto, que se acepta y ya.
   Después uno equivocado: cada arreglo escribe solo una frase del recuerdo de quien juega. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 520], [400, 500]), P = window.PARQUE, suelo = H * 0.36, G = alto ? 1.05 : 1.7;
  document.head.append(K.el("style", { texto: `
    .elegida .aro { opacity: 1; }
    .aro { opacity: 0; fill: none; stroke: #e2f5f4; stroke-width: 2; stroke-dasharray: 5 5; }
    .nota { position: absolute; left: 0; right: 0; top: 0; z-index: 4; padding: .55rem .9rem; background: rgba(4,26,33,.88); font-size: 1rem; line-height: 1.35; text-align: center; animation: globo .25s; pointer-events: none; }
    .relatos { display: grid; gap: 1.5rem; padding: 1.25rem .25rem .5rem; }
    .relatos h3 { color: var(--tenue); font-weight: 500; font-size: .9375rem; }
    .relatos p { margin-top: .35rem; font-size: 1.125rem; line-height: 1.5; max-width: 34em; }
    .relatos .cita { color: var(--tenue); font-size: 1rem; }
    .relatos .cita b { color: var(--hielo); font-weight: 500; }
    @media (min-width: 48rem) { .relatos { grid-template-columns: 1fr 1.7fr; gap: 1.75rem 3rem; } }` }));

  // clave: [dibujo, "un columpio", plural, género, "del/de la", tamaño]
  const COSAS = {
    columpios: { hay: "columpios", el: "Los columpios", de: "de los columpios", iba: "iban", era: "eran", o: "os", e: 1 },
    cancha: { hay: "una cancha", el: "La cancha", de: "de la cancha", iba: "iba", era: "era", o: "a", e: 1 },
    arbol: { hay: "árboles", el: "Los árboles", de: "de los árboles", iba: "iban", era: "eran", o: "os", e: 1.05 },
    arenero: { hay: "un arenero", el: "El arenero", de: "del arenero", iba: "iba", era: "era", o: "o", e: 1 },
    laguna: { hay: "agua", el: "El agua", de: "del agua", iba: "iba", era: "era", o: "a", e: .9 },
    puesto: { hay: "un puesto de comida", el: "El puesto", de: "del puesto de comida", iba: "iba", era: "era", o: "o", e: 1 },
    resbalin: { hay: "un tobogán", el: "El tobogán", de: "del tobogán", iba: "iba", era: "era", o: "o", e: 1 },
    banca: { hay: "bancas", el: "Las bancas", de: "de las bancas", iba: "iban", era: "eran", o: "as", e: 1.05 },
    perro: { hay: "perros", el: "Los perros", de: "de los perros", iba: "andaban", era: "eran", o: "os", e: 1.2 },
    piscina: { hay: "una piscina", el: "La piscina", de: "de la piscina", iba: "iba", era: "era", o: "a", e: 1 }
  };
  const unir = v => v.length < 2 ? v.join("") : v.slice(0, -1).join(", ") + " y " + v[v.length - 1];
  const escalaEn = y => K.mezcla(.62, 1.12, K.limita((y - suelo) / (H - suelo), 0, 1)) * G;

  let svg, cosas = [], nota = null;
  function anotar(t) {
    if (nota) nota.remove();
    if (!t) { nota = null; return; }
    nota = K.el("p", { class: "nota", texto: t }); K.escena.append(nota);
  }
  // Volver a poner un dibujo en la página le quita el foco: se lo devolvemos para quien juega con teclado.
  function ordenar() {
    const foco = document.activeElement;
    cosas.slice().sort((a, b) => a.y - b.y).forEach(c => { if (c.nodo.parentNode === svg) svg.append(c.nodo); });
    if (foco && foco !== document.activeElement && svg.contains(foco)) foco.focus({ preventScroll: true });
  }
  const poner = c => c.nodo.setAttribute("transform", `translate(${c.x} ${c.y}) rotate(${c.giro || 0}) scale(${escalaEn(c.y) * c.t * COSA(c).e})`);
  const COSA = c => COSAS[c.cual] || { e: 1 };
  function escenario(tarde) {
    if (svg) svg.remove();
    cosas = [];
    svg = K.dibujo("Un parque dibujado");
    return P.fondo(K, svg, suelo, tarde);
  }
  function agregar(cual, x, y, t, giro) {
    const c = { cual, x: x * W, y: y * H, t: t || 1, giro: giro || 0 };
    c.nodo = P.poner(K, cual, 0, 0, 1); poner(c); svg.append(c.nodo); cosas.push(c);
    const b = c.nodo.getBBox(), z = { x: b.x - 7, y: b.y - 7, width: b.width + 14, height: b.height + 14, rx: 8 };
    c.nodo.prepend(K.s("rect", Object.assign({ fill: "transparent" }, z)));
    c.nodo.append(K.s("rect", Object.assign({ class: "aro" }, z)));
    return c;
  }

  /* 1. Un recuerdo en una frase */
  escenario(false);
  const lema = K.globo(W / 2, H * .68, "Había…", "centro calla");
  lema.nodo.style.fontSize = "1.25rem"; lema.nodo.style.maxWidth = "80%";
  K.decir("Piensa en un parque de tu infancia. ¿Qué había? Elige entre tres y cinco cosas.");
  const elegidas = [];
  await new Promise(r => {
    const claves = ["columpios", "cancha", "arbol", "arenero", "laguna", "puesto", "resbalin", "banca", "perro"];
    const nombres = { columpios: "Columpios", cancha: "Cancha", arbol: "Árboles", arenero: "Arenero", laguna: "Agua", puesto: "Puesto de comida", resbalin: "Tobogán", banca: "Bancas", perro: "Perros" };
    let b;
    const pinta = () => {
      claves.forEach((c, n) => { b[n].setAttribute("aria-pressed", String(elegidas.includes(c))); b[n].disabled = elegidas.length >= 5 && !elegidas.includes(c); });
      b[claves.length].disabled = elegidas.length < 3;
      b[claves.length].classList.toggle("fuerte", elegidas.length >= 3);
      lema.decir(elegidas.length ? "Había " + unir(elegidas.map(c => COSAS[c].hay)) + "." : "Había…");
    };
    b = K.botones(claves.map(c => ({ t: nombres[c], pulsado: false, al() { const n = elegidas.indexOf(c); if (n < 0) elegidas.push(c); else elegidas.splice(n, 1); pinta(); } })).concat([{ t: "Dibujarlo", inactivo: true, al: r }]));
  });
  const primera = "Había " + unir(elegidas.map(c => COSAS[c].hay)) + ".";
  lema.quitar();

  /* 2. El dibujo correcto */
  escenario(false);
  K.botones([]);
  const sitios = [[.5, .86], [.2, .66], [.8, .66], [.34, .52], [.66, .52]];
  const lugar = { arbol: [.12, .55], perro: [.62, .9] };
  let libre = 0;
  for (const c of elegidas) {
    if (c === "arbol") [[.09, .5], [.91, .5], [.3, .44], [.7, .44]].forEach(a => agregar("arbol", a[0], a[1]));
    else { const a = lugar[c] || sitios[libre++]; agregar(c, a[0], a[1]); }
  }
  ordenar();
  svg.style.opacity = 0; await K.animar(600, t => { svg.style.opacity = t; });
  K.decir("Aquí está tu parque. Tiene justo lo que pediste. ¿Qué dices?");
  const r1 = await K.elegir(["Está bien así", "Cambiaría algo"]);
  const dicho = ["Está bien así.", "Cambiaría algo."][r1];

  /* 3. El dibujo equivocado */
  K.decir(r1 ? "Guarda esa idea. Mira ahora este otro dibujo del mismo parque." : "Listo, entonces. Mira ahora este otro dibujo del mismo parque.");
  await K.animar(500, t => { svg.style.opacity = 1 - t; });
  escenario(true);
  const manchas = K.s("g", { opacity: .85 });
  [[.16, .1, "#fb7aa0", 58], [.36, .2, "#f4c64a", 46], [.58, .08, "#8b7dff", 62], [.8, .2, "#4fd6a8", 50]].forEach(m => {
    const x = m[0] * W, y = m[1] * H, r = m[3] * (alto ? .62 : 1);
    [[0, 0, 1, .55], [-.7, .22, .62, .36], [.72, .18, .7, .34], [.2, -.3, .6, .4]].forEach(z => manchas.append(K.s("ellipse", { cx: x + z[0] * r, cy: y + z[1] * r, rx: z[2] * r, ry: z[3] * r, fill: m[2] })));
  });
  svg.append(manchas);
  const mal = [[.52, .5, 1.6, 0], [.86, .92, .5, 0], [.14, .6, 1.25, 12], [.42, .95, .55, 0], [.74, .5, 1.35, -10]];
  elegidas.forEach((c, n) => agregar(c, mal[n][0], mal[n][1], mal[n][2], mal[n][3]));
  agregar("piscina", .5, .74, 1.25);
  ordenar();
  svg.style.opacity = 0; await K.animar(600, t => { svg.style.opacity = t; });
  K.decir("Este salió mal. Arréglalo como lo recuerdas: arrastra las cosas, o tócalas y usa los botones.");

  const frases = new Map();
  let elegida = null, seguir = null;
  function describir(c) {
    const n = COSAS[c.cual], v = [];
    if (c.fuera) return c.cual === "piscina" ? "No había ninguna piscina." : `Pensándolo bien, no había ${n.hay.replace(/^una? /, "")}.`;
    const dx = (c.x - c.x0) / W, dy = (c.y - c.y0) / H;
    if (Math.abs(dx) > .06) v.push(dx < 0 ? "más a la izquierda" : "más a la derecha");
    if (Math.abs(dy) > .06) v.push(dy < 0 ? "más al fondo" : "más cerca");
    let t = v.length ? `${n.el} ${n.iba} ${unir(v)}` : "";
    if (Math.abs(c.t - c.t0) > .1) { const g = `más ${c.t > c.t0 ? "grande" : "chic" + n.o}${c.t > c.t0 && n.era === "eran" ? "s" : ""}`; t = t ? `${t} y ${n.era} ${g}` : `${n.el} ${n.era} ${g}`; }
    return t ? t + "." : "";
  }
  function cambio(c) {
    const t = describir(c);
    if (t) { frases.set(c, t); anotar(t); } else frases.delete(c);
    mandos();
  }
  function elegirCosa(c) { if (elegida) elegida.nodo.classList.remove("elegida"); elegida = c; if (c) c.nodo.classList.add("elegida"); mandos(); }
  function mandos() {
    const c = elegida, tam = f => () => { c.t = K.limita(c.t * f, .35, 2.4); poner(c); cambio(c); };
    K.botones([
      { t: "Más grande", inactivo: !c, al: tam(1.25) }, { t: "Más chico", inactivo: !c, al: tam(.8) },
      { t: "Borrar", inactivo: !c, al() { c.fuera = true; c.nodo.remove(); elegida = null; cambio(c); } },
      { t: "Ya se parece", fuerte: frases.size >= 3, inactivo: frases.size < 3, al: () => seguir() }
    ]);
  }
  cosas.forEach(c => {
    Object.assign(c, { x0: c.x, y0: c.y, t0: c.t });
    c.mando = K.movible(c.nodo, {
      etiqueta: `${COSAS[c.cual].el}. Usa las flechas para mover.`, x: c.x, y: c.y, limites: [W * .06, suelo + 6, W * .94, H - 8], paso: 24, libre: () => !!seguir,
      toma() { elegirCosa(c); svg.append(c.nodo); }, mueve(x, y) { c.x = x; c.y = y; if (c.giro) c.giro *= .9; poner(c); }, suelta() { c.giro = 0; poner(c); ordenar(); cambio(c); }
    });
    c.nodo.addEventListener("focus", () => { if (seguir && elegida !== c) elegirCosa(c); });
  });
  const guia = K.pista(.5 * W, .7 * H);
  await new Promise(r => { seguir = r; mandos(); K.escena.addEventListener("pointerdown", () => guia.remove(), { once: true }); K.escena.addEventListener("keydown", () => guia.remove(), { once: true }); });
  seguir = null; guia.remove(); if (elegida) elegida.nodo.classList.remove("elegida"); anotar("");

  /* 4. Alguien pregunta: dónde estabas tú, y con quién */
  const vivas = cosas.filter(c => !c.fuera && c.cual !== "piscina");
  const yo = agregar("yo", .5, .93, 1.15);
  K.decir("Esta figura eres tú. ¿Dónde te ponías? Arrástrala hasta ahí.");
  let donde = "";
  const p2 = K.pista(yo.x, yo.y - 36 * G);
  await new Promise(r => {
    const mira = () => {
      const o = vivas.map(c => ({ c, d: Math.hypot((c.x - yo.x), (c.y - yo.y) * 1.6) })).sort((a, b) => a.d - b.d);
      donde = o.length ? `Yo me quedaba cerca ${COSAS[o[0].c.cual].de}.` : "Yo andaba por ahí.";
      const lejos = o[o.length - 1];
      if (o.length > 1 && lejos.c.y < yo.y) donde = donde.slice(0, -1) + ` y desde ahí veía ${COSAS[lejos.c.cual].el.toLowerCase()} al fondo.`;
      anotar(donde);
    };
    K.movible(yo.nodo, { etiqueta: "Tú. Usa las flechas para moverte.", x: yo.x, y: yo.y, limites: [W * .05, suelo + 20, W * .95, H - 6], paso: 24, toma() { p2.remove(); svg.append(yo.nodo); }, mueve(x, y) { yo.x = x; yo.y = y; poner(yo); }, suelta() { ordenar(); mira(); boton[0].disabled = false; } });
    const boton = K.botones([{ t: "Ahí me ponía", fuerte: true, inactivo: true, al: r }]);
  });
  p2.remove();
  K.decir("¿Quién estaba contigo?");
  const con = await K.elegir(["Mi familia", "Mis amigos", "Iba a solas"]);
  const quien = ["Iba con mi familia.", "Iba con mis amigos.", "Iba a solas."][con];
  if (con < 2) { const o = agregar("otra", K.limita(yo.x / W + .07, .05, .93), yo.y / H - .01, 1.15); o.nodo.style.pointerEvents = "none"; ordenar(); }
  anotar(quien);

  /* 5. La pregunta por lo raro */
  K.decir("El cielo salió lleno de manchas. ¿Lo dejas o lo quitas?");
  let cielo = "";
  if (await K.elegir(["Lo dejo", "Lo quito"])) { cielo = "El cielo era un cielo normal."; K.animar(500, t => manchas.setAttribute("opacity", .85 * (1 - t))); }
  else {
    K.decir("¿Qué te gusta de esos colores?");
    cielo = ["Los colores del cielo se parecen a cómo me sentía.", "Los colores del cielo me recuerdan una tarde en particular.", "Era un lugar alegre, y eso faltaba en el otro dibujo."][await K.elegir(["Así me sentía", "Me recuerdan una tarde", "Era un lugar alegre"])];
  }
  anotar(cielo);
  await K.espera(1700);

  /* 6. Los dos relatos, lado a lado */
  const relato = [...frases.values(), donde, quien, cielo].filter(Boolean).join(" ");
  anotar(""); K.escena.textContent = ""; K.escena.classList.add("libre");
  K.escena.append(K.el("div", { class: "relatos" },
    K.el("div", {}, K.el("h3", { texto: "Lo que dijiste frente al dibujo correcto" }), K.el("p", { texto: primera + " " + dicho })),
    K.el("div", {}, K.el("h3", { texto: "Lo que contaste al arreglar el equivocado" }), K.el("p", { texto: relato })),
    K.el("div", { class: "cita" }, K.el("h3", { texto: "Una persona del estudio, ante una imagen casi exacta" }), K.el("p", { class: "cita" }, K.el("b", { texto: "«Era exactamente así.»" }), " Solo corrigió el color de la arena.")),
    K.el("div", { class: "cita" }, K.el("h3", { texto: "Otra, ante una imagen con las canchas revueltas" }), K.el("p", { class: "cita" }, K.el("b", { texto: "«Este es mi punto de vista si estuviera en los juegos, y este sería el de mi tía.»" }), " Lo contó mientras corregía."))));
  K.decir("El error ayudó porque alguien preguntó. Es una demostración: la segunda vez tuviste más herramientas.");
  K.listo();
});
