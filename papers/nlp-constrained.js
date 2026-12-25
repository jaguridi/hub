/* La montaña y el imán. El programa junta papeles parecidos; el sentido lo pone quien los lee.
   Cantidades del estudio: 419 documentos, 37 montones (10 + 27), 3 papeles por montón, 26 temas de la política. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 560]), C = K.color, azar = K.azar(419), N = 419;
  document.head.append(K.el("style", { texto: `
    canvas { cursor: grab; } #escena svg { pointer-events: none; } #escena svg .arrastra, #escena svg .toca { pointer-events: auto; }
    .lectura { position: absolute; inset: 0; display: grid; align-content: center; justify-items: center; gap: .6rem; padding: 1rem; background: rgba(4,26,33,.93); animation: globo .3s; z-index: 4; }
    .lectura h3 { font-size: 1.125rem; font-weight: 600; } .lectura .sueltas { color: var(--tenue); }
    .hoja { width: min(26rem, 100%); padding: .7rem .9rem; background: #f3efe2; color: #06222b; border-radius: 3px; font-size: 1rem; line-height: 1.35; animation: globo .35s backwards; } .hoja:nth-child(odd) { rotate: -1deg; } .hoja:nth-child(even) { rotate: .8deg; }
    .cuenta { position: absolute; left: ${alto ? ".9rem" : "1.6rem"}; top: ${alto ? ".6rem" : "1.1rem"}; font-size: 1rem; line-height: 1.25; } .cuenta b { display: block; font: 900 ${alto ? "2.4rem" : "3.4rem"}/1 "Doto"; font-variation-settings: "ROND" 100; letter-spacing: -.04em; }` }));
  const TONOS = ["#f3efe2", "#e6e0cd", "#fff8e6", "#dfe9e6"];
  const suelo = H - (alto ? 40 : 34), cm = alto ? W * .5 : W * .4;
  const papeles = Array.from({ length: N }, (_, i) => {
    const h = 1 - Math.sqrt(azar()), a = (azar() + azar() + azar()) / 1.5 - 1;
    return { x: cm + a * (alto ? 175 : 300) * (1 - h * .85), y: suelo - h * (alto ? 230 : 270) - azar() * 8, r: (azar() - .5) * 2.2, w: alto ? 15 : 19, h: alto ? 20 : 25, c: TONOS[Math.floor(azar() * 4)], m: -1, orden: h + azar() * .05 };
  }).sort((a, b) => a.y - b.y);
  papeles.forEach(p => { p.x0 = p.x; p.y0 = p.y; p.tx = p.x; p.ty = p.y; p.tr = p.r; });
  let tomado = null, visible = 1;
  const lz = K.lienzo((g, t, dt) => {
    for (const p of papeles) {
      const k = Math.min(1, dt * 7);
      if (p !== tomado) { p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k; p.r += (p.tr - p.r) * k; }
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = visible;
      g.fillStyle = "rgba(2,13,17,.35)"; g.fillRect(-p.w / 2 + 1.5, -p.h / 2 + 2, p.w, p.h);
      g.fillStyle = p.tinta || p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      g.fillStyle = "rgba(6,34,43,.35)"; for (let k = 0; k < 3; k++) g.fillRect(-p.w / 2 + 3, -p.h / 2 + 5 + k * 5, p.w - (k === 2 ? 10 : 6), 1.5);
      g.restore();
    }
  }, "Una montaña de 419 papeles");
  const cuenta = K.el("div", { class: "cuenta" }, K.el("b", { texto: "419" }), K.el("span", { texto: "papeles con ideas de la gente" })); K.escena.append(cuenta);
  const contar = (n, t) => { cuenta.firstChild.textContent = n; cuenta.lastChild.textContent = t; };
  const svg = K.dibujo("");

  /* 1. A mano */
  const bx = alto ? W - 78 : W - 150, by = alto ? 130 : 210, bandeja = K.s("rect", { x: bx - (alto ? 62 : 108), y: by - (alto ? 62 : 96), width: alto ? 124 : 216, height: alto ? 124 : 192, rx: 10, fill: "none", stroke: C.tenue, "stroke-width": 2, "stroke-dasharray": "4 8" });
  svg.append(bandeja);
  K.decir("Son ideas de la gente sobre la IA. Hay que ordenarlas por tema: arrastra un papel a la bandeja.");
  let puestos = 0, llamar = null;
  const pista = K.pista(cm, suelo - (alto ? 150 : 170));
  const guardar = p => { p.m = -2; const n = puestos++; p.tx = bx + (n % 3 - 1) * (alto ? 32 : 56); p.ty = by + (Math.floor(n / 3) - .5) * (alto ? 40 : 60); p.tr = (azar() - .5) * .2; pista.remove(); contar(419, `Llevas ${puestos} de 419`); if (llamar) llamar(); };
  K.arrastre(lz.nodo, {
    toma(p) { tomado = papeles.slice().reverse().find(q => q.m === -1 && Math.hypot(q.x - p.x, q.y - p.y) < 26) || null; if (!tomado || !llamar) { tomado = null; return false; } const i = papeles.indexOf(tomado); papeles.push(papeles.splice(i, 1)[0]); },
    mueve(p) { if (tomado) { tomado.x = p.x; tomado.y = p.y; } },
    suelta(p) { const q = tomado; tomado = null; if (!q) return; if (Math.abs(q.x - bx) < (alto ? 75 : 125) && Math.abs(q.y - by) < (alto ? 80 : 115)) guardar(q); else { q.tx = q.x; q.ty = q.y; } }
  });
  await new Promise(r => { llamar = () => { if (puestos === 2) K.decir("Uno más. Y otro. Sin apuro: hacerlo a mano tomó cerca de cuatro meses."); if (puestos >= 5) r(); }; K.botones([{ t: "Ordenar uno", al() { const q = papeles.filter(p => p.m === -1).pop(); papeles.push(papeles.splice(papeles.indexOf(q), 1)[0]); guardar(q); } }]); });
  llamar = null; await K.espera(700);

  /* 2. El imán */
  bandeja.remove();
  K.decir("Quedan 414. Aquí tienes un imán: junta los papeles que usan palabras parecidas. Pásalo por la montaña.");
  const cols = alto ? 6 : 10, filas = Math.ceil(37 / cols), px = (W - (alto ? 30 : 90)) / cols, ty0 = alto ? 128 : 150, py = (H - ty0 - 24) / (filas - (alto ? 0 : 0));
  const montones = Array.from({ length: 37 }, (_, i) => ({ i, x: (alto ? 15 : 45) + px * (i % cols + .5), y: ty0 + py * (Math.floor(i / cols) + .45), libre: i < 10, n: 0 }));
  const asigna = (p, i) => { const m = montones[i % 37]; p.m = m.i; p.tx = m.x + (azar() - .5) * 7; p.ty = m.y - Math.min(m.n, 14) * 1.1 + (azar() - .5) * 5; p.tr = (azar() - .5) * .5; p.tinta = m.libre ? "#a9d6ff" : "#f8dc8f"; m.n++; };
  const iman = K.s("g"); iman.innerHTML = '<circle r="70" fill="rgba(100,187,255,.12)"/><path d="M-30-34v30a30 30 0 0 0 60 0v-30h-19v30a11 11 0 0 1-22 0v-30Z" fill="#fb7aa0"/><path d="M-30-34h19v14h-19ZM11-34h19v14H11Z" fill="#e2f5f4"/>'; svg.append(iman);
  let ix = alto ? W * .5 : W - 150, iy = alto ? 220 : 180, k = 0; const pon = () => iman.setAttribute("transform", `translate(${ix} ${iy}) rotate(180) scale(${alto ? .8 : 1.1})`); pon();
  const faltan = () => papeles.filter(p => p.m < 0);
  const p2 = K.pista(ix, iy);
  await new Promise(r => {
    const jala = () => { p2.remove(); for (const p of papeles) if (p.m < 0 && Math.hypot(p.x - ix, p.y - iy) < (alto ? 62 : 82)) asigna(p, k++ * 7); if (faltan().length < 90) r(); };
    const mv = K.movible(iman, { etiqueta: "Imán. Usa las flechas para pasarlo por los papeles.", x: ix, y: iy, paso: 45, mueve(x, y) { ix = x; iy = y; pon(); jala(); } });
    K.botones([{ t: "Pasar el imán", async al() { for (let n = 0; n <= 14; n++) { mv.poner(K.mezcla(W * .08, W * .85, n / 14), suelo - 40 - Math.sin(n / 14 * 3.14) * 130, true); await K.espera(60); } faltan().slice(60).forEach(p => asigna(p, k++ * 7)); r(); } }]);
  });
  K.botones([]); for (const p of faltan()) asigna(p, k++ * 7);
  K.animar(400, t => iman.setAttribute("opacity", 1 - t)).then(() => iman.remove());
  contar(37, "montones, después de varias pruebas");
  await K.espera(1500);
  svg.append(...montones.map(m => { m.nodo = K.s("rect", { x: m.x - px * .42, y: m.y - py * .46, width: px * .84, height: py * .86, rx: 8, fill: "transparent", stroke: "transparent", "stroke-width": 2 }); return m.nodo; }));

  /* 3. Los montones no hablan: hay que leer */
  const LEER = [
    { s: "agua · cuenta · enfriar · luz", h: ["«Dicen que estos computadores gastan mucha agua para enfriarse.»", "«¿Quién paga la cuenta de luz de tanta máquina?»", "«Que la IA ayude a cuidar el río, en vez de secarlo.»"], op: ["Cuentas del hogar", "Medioambiente", "Computadores"], ok: 1 },
    { s: "abuela · letra · fila · señal", h: ["«Mi abuela no puede leer la letra chica de la aplicación.»", "«En el campo no hay señal. Seguimos haciendo la fila.»", "«Que no quede fuera quien no sabe usar un teléfono.»"], op: ["Que nadie quede fuera", "Telefonía", "Familia"], ok: 0 }
  ];
  K.decir("El imán junta, pero no explica. Toca un montón que brilla y descubre de qué habla.");
  const dos = [montones[alto ? 14 : 13], montones[alto ? 9 : 6]];
  let globo = null;
  for (let n = 0; n < 2; n++) {
    const m = dos[n], L = LEER[n]; m.nodo.setAttribute("stroke", C.hielo);
    const p3 = K.pista(m.x, m.y); await K.toque(m.nodo, "Montón sin nombre"); p3.remove(); m.nodo.setAttribute("stroke", "transparent"); m.nodo.classList.remove("toca"); m.nodo.removeAttribute("tabindex");
    const caja = K.el("div", { class: "lectura" }, K.el("p", { class: "sueltas", texto: "Palabras que más se repiten" }), K.el("h3", { texto: L.s })); K.escena.append(caja);
    K.decir(n ? "Otro montón. ¿Qué une estas palabras?" : "Estas son las palabras del montón. ¿Adivinas el tema? Mejor lee tres papeles.");
    await K.elegir(["Leer tres papeles"]);
    L.h.forEach((t, i) => caja.append(K.el("div", { class: "hoja", texto: t, estilo: { animationDelay: i * .18 + "s" } })));
    K.decir("¿Qué nombre le pones al montón?");
    let r = await K.elegir(L.op);
    while (r !== L.ok) { K.decir("Ese nombre deja fuera a alguno de los tres. Léelos otra vez."); r = await K.elegir(L.op); }
    K.decir("Eso es. El nombre lo pusiste tú, después de leer."); await K.espera(1100); caja.remove();
    const r2 = K.globo(m.x, m.y + py * .3, L.op[L.ok], "centro"); r2.nodo.style.fontSize = ".8125rem"; m.g = r2;
  }
  K.decir("Así, con tres papeles por montón, se nombraron los 37.");
  await K.animar(1500, t => contar(Math.round(6 + 105 * t), "papeles leídos, de 419"));
  await K.elegir(["¿Sirvió?"]);

  /* 4. El edificio: 26 temas de la política */
  dos.forEach(m => m.g && m.g.quitar()); montones.forEach(m => m.nodo.remove());
  await K.animar(500, t => { visible = 1 - t; }); lz.parar(); lz.nodo.remove();
  contar(26, alto ? "objetivos del borrador" : "objetivos en el borrador de la política. Cada ventana es uno.");
  const ed = K.s("g"), nc = alto ? 6 : 9, nf = alto ? 5 : 3, vw = alto ? 42 : 58, vh = alto ? 48 : 74, ax = alto ? 13 : 20, ay = alto ? 16 : 22, ew = nc * (vw + ax) + ax, ex = (W - ew) / 2, ey = alto ? 128 : 134;
  ed.append(K.s("rect", { x: ex, y: ey, width: ew, height: H - ey, fill: "#164551" })); svg.append(ed);
  const huecos = []; for (let f = 0; f < nf; f++) for (let c = 0; c < nc; c++) huecos.push({ x: ex + ax + c * (vw + ax), y: ey + ay + f * (vh + ay) });
  // Puertas en la última fila: quedan 26 ventanas.
  const sobra = huecos.length - 26, ini = huecos.length - nc + Math.floor((nc - sobra) / 2); const ventanas = huecos.filter((_, i) => i < ini || i >= ini + sobra);
  const pu = huecos[ini]; ed.append(K.s("rect", { x: pu.x + (sobra > 1 ? 4 : 0), y: pu.y, width: sobra * (vw + ax) - ax - (sobra > 1 ? 8 : 0), height: H - pu.y, rx: 4, fill: "#0a2a33" }));
  const CERR = [4, 11, 21], OSC = [8, 15, 18];
  ventanas.forEach((v, i) => { v.n = K.s("rect", { x: v.x, y: v.y, width: vw, height: vh, rx: 3, fill: "#0a2a33" }); ed.append(v.n); v.tipo = CERR.includes(i) ? 1 : OSC.includes(i) ? 2 : 0; });
  K.decir("Este edificio es el borrador que se escribió leyendo todo a mano. Se enciende lo que el imán también encontró.");
  for (const v of ventanas) if (!v.tipo) { v.n.setAttribute("fill", C.oro); await K.espera(70); }
  await K.espera(500);
  ventanas.filter(v => v.tipo === 1).forEach(v => ed.append(K.s("path", { d: `M${v.x} ${v.y}h${vw}v${vh}h-${vw}ZM${v.x + vw / 4} ${v.y}v${vh}M${v.x + vw / 2} ${v.y}v${vh}M${v.x + vw * .75} ${v.y}v${vh}`, fill: "#5f8188", stroke: "#3f6068", "stroke-width": 2.5 })));
  K.decir("20 encendidas. 3 tienen cortina: de eso nadie habló. Y hay 3 a oscuras con un papel asomado. Tira de ellos.");
  let q = 3; if (globo) globo.quitar();
  await new Promise(r => ventanas.filter(v => v.tipo === 2).forEach((v, i) => {
    const g = K.s("g"); g.innerHTML = `<rect x="${v.x}" y="${v.y}" width="${vw}" height="${vh}" fill="transparent"/><g class="pp"><rect x="${v.x + vw * .22}" y="${v.y + vh * .62}" width="${vw * .56}" height="${vh * .6}" fill="#f3efe2" transform="rotate(${i * 6 - 6} ${v.x + vw / 2} ${v.y + vh})"/></g>`; ed.append(g);
    if (!i) { const p4 = K.pista(v.x + vw / 2, v.y + vh * .8); g.addEventListener("click", () => p4.remove(), { once: true }); v.pista = p4; }
    let hecho = false;
    K.tocable(g, "Papel que el imán no vio", () => { if (hecho) return; hecho = true; ventanas.forEach(z => z.pista && z.pista.remove()); v.n.setAttribute("fill", C.rosa); K.animar(500, t => g.lastChild.setAttribute("transform", `translate(0 ${t * 40})`) || g.lastChild.setAttribute("opacity", 1 - t)); q--; if (q) K.decir(q === 2 ? "Estaba en los papeles y el imán no lo vio." : "Falta uno."); else r(); });
  }));
  K.decir("Leer 111 papeles alcanzó para ver 20 de 26 objetivos. Para los tres rosados hizo falta que alguien leyera.");
  K.listo();
});
