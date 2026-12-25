/* Un permiso lleno de límites. Quien juega dibuja la cerca y suelta al robot.
   Cada hueco del permiso se vuelve un signo de pregunta en el mapa. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 540]), C = K.color, azar = K.azar(41);
  const svg = K.dibujo("Un barrio visto desde arriba, con una tienda al centro");
  document.head.append(K.el("style", { texto: `
    .hoja { ${alto ? "position: relative" : "position: absolute; inset: 0"}; display: grid; align-content: center; padding: ${alto ? ".7rem 1rem" : "1.5rem 3rem"}; background: rgba(4,26,33,.94); animation: globo .4s; z-index: 4; }
    .hoja h3 { font-size: 1.25rem; font-weight: 600; } .hoja ol { list-style: none; margin: ${alto ? ".2rem" : ".6rem"} 0 0; padding: 0; }
    .hoja li { display: grid; grid-template-columns: ${alto ? "1fr 7.25rem" : "13rem 1fr 11rem"}; gap: 0 1rem; padding: ${alto ? ".32rem" : ".5rem"} 0; border-bottom: 1px solid var(--linea); line-height: 1.3; font-size: ${alto ? ".875rem" : "1rem"}; }
    ${alto ? ".hoja h3 { font-size: 1.0625rem; } .hoja li i { grid-area: 1 / 2 / span 2 / auto; text-align: right; align-self: center; }" : ""}
    .hoja b { font-weight: 600; } .hoja i { font-style: normal; color: var(--tenue); } .hoja .si { color: var(--oro, #f4c64a); }
    .duda { cursor: pointer; } .duda circle { fill: #fb7aa0; } .duda.ok circle { fill: #4fd6a8; }` }));
  // Calles en cuadrícula
  const nx = alto ? 5 : 9, ny = alto ? 7 : 5, mx = alto ? 34 : 50, my = alto ? 34 : 40, gx = (W - 2 * mx) / (nx - 1), gy = (H - 2 * my) / (ny - 1), ox = Math.floor(nx / 2), oy = Math.floor(ny / 2);
  const P = (i, j) => ({ x: mx + i * gx, y: my + j * gy });
  svg.append(K.s("rect", { width: W, height: H, fill: "#2b5963" }));
  for (let i = -1; i < nx; i++) for (let j = -1; j < ny; j++) {
    const a = P(i, j), r = azar(), parque = r > .86, w = gx - 26, h = gy - 26;
    const g = K.s("g", { transform: `translate(${a.x + 13} ${a.y + 13})` });
    if (parque) { g.append(K.s("rect", { width: w, height: h, rx: 5, fill: "#2f7d63" })); for (let k = 0; k < 4; k++) g.append(K.s("circle", { cx: 12 + azar() * (w - 24), cy: 12 + azar() * (h - 24), r: 8, fill: "#56bd92" })); }
    else { const c = r < .3 ? 2 : 1; for (let k = 0; k < c; k++) g.append(K.s("rect", { x: k * (w / c + 2), width: w / c - (c > 1 ? 4 : 0), height: h, rx: 5, fill: ["#123f4a", "#0f3741", "#174853"][Math.floor(azar() * 3)] })); }
    svg.append(g);
  }
  const T = P(ox, oy), tienda = K.s("g", { transform: `translate(${T.x} ${T.y})` });
  const cerca = K.s("path", { fill: "rgba(244,198,74,.16)", stroke: C.oro, "stroke-width": 4, "stroke-linejoin": "round", "stroke-dasharray": "2 9", "stroke-linecap": "round" });
  tienda.innerHTML = `<rect x="-23" y="-19" width="46" height="36" rx="4" fill="#e2f5f4"/><path d="M-27-20h54l-5 13h-44Z" fill="#f4c64a"/><rect x="-7" y="-2" width="14" height="19" fill="#06222b"/>`;
  const robot = K.s("g"), ruedas = '<rect x="-12" y="5" width="6" height="7" rx="3" fill="#06222b"/><rect x="-3" y="5" width="6" height="7" rx="3" fill="#06222b"/><rect x="6" y="5" width="6" height="7" rx="3" fill="#06222b"/>';
  robot.innerHTML = `<g transform="scale(1.25)">${ruedas}<rect x="-15" y="-9" width="30" height="16" rx="5" fill="#fff"/><rect x="-15" y="-9" width="30" height="6" rx="3" fill="#64bbff"/><path d="M12-9v-14" stroke="#fff" stroke-width="2"/><path d="M12-23l8 3-8 3Z" fill="#fb7aa0"/></g>`;
  svg.append(cerca, tienda, robot);
  let rx = T.x + 34, ry = T.y + 26; const poner = () => robot.setAttribute("transform", `translate(${rx} ${ry})`); poner();

  /* 1. La cerca */
  let trazo = [];
  const area = p => { let a = 0; p.forEach((q, i) => { const z = p[(i + 1) % p.length]; a += q.x * z.y - z.x * q.y; }); return Math.abs(a / 2); };
  const dentro = (p, q) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i].y > q.y) !== (p[j].y > q.y) && q.x < (p[j].x - p[i].x) * (q.y - p[i].y) / (p[j].y - p[i].y) + p[i].x) d = !d; return d; };
  const pinta = cierra => cerca.setAttribute("d", trazo.length ? "M" + trazo.map(p => p.x.toFixed(0) + " " + p.y.toFixed(0)).join("L") + (cierra ? "Z" : "") : "");
  K.decir("La ley no contempla robots repartidores. Tú puedes dar un permiso. Dibuja con el dedo hasta dónde llega.");
  const zona = K.s("rect", { width: W, height: H, fill: "transparent" }); svg.append(zona);
  const pista = K.pista(T.x - gx * 1.2, T.y - gy);
  await new Promise(r => {
    const lista = () => { pinta(true); zona.remove(); pista.remove(); r(); };
    K.arrastre(zona, {
      toma(p) { pista.remove(); trazo = [p]; }, mueve(p) { const u = trazo[trazo.length - 1]; if (Math.hypot(p.x - u.x, p.y - u.y) > 7) { trazo.push(p); pinta(); } },
      suelta() { if (trazo.length > 6 && area(trazo) > gx * gy * 1.4 && dentro(trazo, T)) lista(); else { trazo = []; pinta(); K.decir("La tienda, en el centro, tiene que quedar adentro. Dibuja una vuelta más grande."); } }
    });
    K.botones([{ t: "Usar un círculo", al() { trazo = Array.from({ length: 40 }, (_, i) => ({ x: T.x + Math.cos(i / 40 * 6.283) * gx * (alto ? 1.6 : 2.4), y: T.y + Math.sin(i / 40 * 6.283) * gy * (alto ? 2.3 : 1.7) })); lista(); } }]);
  });
  K.decir("¿A qué hora puede circular?");
  const HORAS = ["De 9 a 17", "De 7 a 23", "Todo el día"], hora = HORAS[await K.elegir(HORAS)];
  K.decir("¿Cuánto dura la prueba?");
  const PLAZOS = ["Un mes", "Siete meses", "Sin fecha de término"], plazo = PLAZOS[await K.elegir(PLAZOS)];

  /* 2. El robot recorre los días */
  const nodos = []; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (dentro(trazo, P(i, j))) nodos.push([i, j]);
  const clave = (i, j) => i + "," + j, hay = new Set(nodos.map(n => clave(n[0], n[1]))); hay.add(clave(ox, oy));
  let pos = [ox, oy], ant = null, dia = 1, parado = false;
  const DIAS = plazo === "Un mes" ? 30 : 210;
  const cal = K.globo(alto ? 70 : 84, alto ? 48 : 52, "Día 1", "vivo centro"); cal.nodo.style.minWidth = "4.6rem"; cal.nodo.style.textAlign = "center";
  const paso = async (ms) => {
    const op = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(d => [pos[0] + d[0], pos[1] + d[1]]).filter(n => hay.has(clave(n[0], n[1])));
    const otra = op.filter(n => !ant || clave(n[0], n[1]) !== clave(ant[0], ant[1])), q = (otra.length ? otra : op)[Math.floor(azar() * (otra.length || op.length))] || pos;
    ant = pos; pos = q; const a = { x: rx, y: ry }, b = P(q[0], q[1]);
    await K.animar(ms, t => { rx = K.mezcla(a.x, b.x, t); ry = K.mezcla(a.y, b.y, t); poner(); }, t => t);
  };
  const niebla = K.s("rect", { width: W, height: H, fill: "#c9dde0", opacity: 0, "pointer-events": "none" });
  const bici = K.s("g", { opacity: 0 }); bici.innerHTML = `<g fill="none" stroke="#e2f5f4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="-14" cy="8" r="9"/><circle cx="14" cy="8" r="9"/><path d="M-14 8l8-15h14l6 15M-6-7l6 15 8-15M8-7l-2-7h6"/></g><circle cx="0" cy="-26" r="6" fill="#fb7aa0"/><path d="M0-20l-5 13" stroke="#fb7aa0" stroke-width="6" stroke-linecap="round"/>`;
  svg.append(niebla, bici);
  const DUDAS = [
    { al: .22, d: "Cayó niebla. ¿Sale igual?", op: ["Se guarda", "Sale igual"], regla: "Clima", que: "clima" },
    { al: .42, d: "Rozó una bicicleta. ¿Quién paga?", op: ["Un seguro obligatorio", "Quien resulte culpable"], que: "bici" },
    { al: .42, d: "¿A quién le reclamo?", op: ["A la empresa", "A la tienda"], que: "bici" },
    { al: .62, d: "Hubo un accidente. ¿La prueba sigue?", op: ["Se detiene", "Sigue"], que: "sigue" },
    { al: .82, d: "¿Quién anota lo que pasa?", op: ["La policía", "La empresa"], que: "anota" }
  ];
  K.botones([{ t: "Soltar al robot", fuerte: true, al: () => largar() }]);
  K.decir("Listo tu permiso: un lugar, un horario y un plazo. Suéltalo.");
  let largar; await new Promise(r => { largar = r; }); K.botones([]);
  let pines = [], k = 0;
  const pasos = 14;
  for (let n = 1; n <= pasos; n++) {
    await paso(K.quieto ? 0 : 420); dia = Math.round(n / pasos * DIAS); cal.decir("Día " + dia);
    while (k < DUDAS.length && n / pasos >= DUDAS[k].al) {
      const d = DUDAS[k];
      if (d.que === "clima") K.animar(500, t => niebla.setAttribute("opacity", .5 * t));
      if (d.que === "bici" && !pines.some(p => p.d.que === "bici")) { bici.setAttribute("transform", `translate(${K.limita(rx + 40, 40, W - 40)} ${ry - 4})`); bici.setAttribute("opacity", 1); }
      const mismos = pines.filter(p => p.d.que === d.que).length, x = K.limita(rx + mismos * 46 + (d.que === "bici" ? 6 : 0), 24, W - 24), y = K.limita(ry - 44, 26, H - 30);
      let q = { x, y }; while (pines.some(p => Math.hypot(p.x - q.x, p.y - q.y) < 42)) q = { x: K.limita(q.x + 44, 24, W - 24), y: q.x > W - 70 ? q.y + 44 : q.y };
      const g = K.s("g", { class: "duda", transform: `translate(${q.x} ${q.y})` }, K.s("circle", { r: 19 }), K.s("text", { y: 9, "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: C.fondo, texto: "?" }));
      svg.append(g); pines.push({ g, d, x: q.x, y: q.y });
      K.decir(d.d); await K.espera(d.que === "bici" && !mismos ? 1100 : 1500);
      if (d.que === "clima") K.animar(500, t => niebla.setAttribute("opacity", .5 * (1 - t)));
      k++;
    }
  }
  K.animar(400, t => bici.setAttribute("opacity", 1 - t));
  K.decir("El robot se detuvo. Tu permiso no decía nada sobre esto. Toca cada pregunta y respóndela.");

  /* 3. Resolver los huecos */
  let globo = null, quedan = pines.length;
  const p2 = K.pista(pines[0].x, pines[0].y);
  await new Promise(r => {
    pines.forEach(p => K.tocable(p.g, p.d.d, () => {
      if (p.res) return; p2.remove(); if (globo) globo.quitar();
      globo = K.globo(p.x, p.y + (p.y < H / 2 ? 24 : -24), p.d.d, p.y < H / 2 ? "debajo" : "");
      K.botones(p.d.op.map(o => ({ t: o, al() {
        p.res = o; p.g.classList.add("ok"); p.g.lastChild.textContent = "✓"; if (globo) { globo.quitar(); globo = null; } K.botones([]);
        quedan--; K.decir(quedan ? (quedan === 1 ? "Falta una." : `Faltan ${quedan}.`) : "Ahora sí. Todos saben qué hacer."); if (!quedan) r();
      } })));
    }));
  });
  await K.elegir(["Soltarlo de nuevo"]);
  pines.forEach(p => K.animar(500, t => p.g.setAttribute("opacity", 1 - t * .65)));
  for (let n = 1; n <= 8; n++) { await paso(K.quieto ? 0 : 260); cal.decir("Día " + Math.round(n / 8 * DIAS)); }
  K.decir("Llegó al final. Compara tu permiso con el que Hamburgo le dio a un robot de verdad.");
  await K.espera(1300); cal.quitar();

  /* 4. El permiso real */
  const r = n => pines[n].res;
  const FILAS = [
    ["Dónde", "3 km alrededor de una tienda", "Tu cerca", 1], ["Cuánto dura", "Del 9 de septiembre de 2016 al 31 de marzo de 2017", plazo, 1], ["A qué hora", "De 9 a 17, sin niebla ni lluvia", hora + ". " + r(0).toLowerCase().replace("se", "Con niebla se").replace(/^sale/, "Con niebla sale"), 1],
    ["Quién paga", "Un seguro obligatorio", r(1), 0], ["Quién responde", "La empresa que lo opera", r(2).replace("A la", "La"), 0], ["Si hay un accidente", "La prueba termina de inmediato", r(3), 0], ["Quién anota", "La policía registra lo que pasa", r(4), 0]
  ];
  // En el teléfono la tabla no cabe en el mapa: la escena toma el alto que la tabla necesita.
  if (alto) { svg.style.display = "none"; K.escena.style.cssText += "width:100%;aspect-ratio:auto;height:auto"; }
  K.escena.append(K.el("div", { class: "hoja" }, K.el("h3", { texto: "El permiso de Hamburgo, 2016 a 2017" }),
    K.el("ol", {}, FILAS.map(f => K.el("li", {}, K.el("b", { texto: f[0] }), K.el("span", { texto: f[1] }), K.el("i", { class: f[3] ? "si" : "", texto: "Tú: " + f[2][0].toLowerCase() + f[2].slice(1) }))))));
  K.decir("Para dejarlo pasar, le pusieron siete límites. En dorado, los que pensaste antes de soltarlo.");
  K.listo();
});
