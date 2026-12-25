/* ¿Cabe todo un barrio en una plaza? El garabato de quien juega pasa por tres formas de diseñar: fundir, poner al lado, dejar lugar.
   Seattle y Superkilen son casos reales; la plaza, los vecinos y los garabatos son inventados. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 540]), C = K.color, azar = K.azar(60), N = 64;
  const svg = K.dibujo("Una plaza vacía donde se puede dibujar");
  const fondo = K.s("rect", { width: W, height: H, fill: "#0a2a33" }), capa = K.s("g"); svg.append(fondo, capa);
  const cx = W / 2, cy = H / 2, R = alto ? 130 : 165;
  const trazo = (pts, at) => K.s("path", { d: "M" + pts.map(p => p.x.toFixed(1) + " " + p.y.toFixed(1)).join("L"), fill: "none", stroke: C.oro, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round", ...at });
  function remuestra(pts) {
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    const T = L[L.length - 1] || 1, sal = []; let j = 1;
    for (let n = 0; n < N; n++) { const d = T * n / (N - 1); while (j < pts.length - 1 && L[j] < d) j++; const a = pts[j - 1], b = pts[j] || a, t = (d - L[j - 1]) / ((L[j] - L[j - 1]) || 1); sal.push({ x: K.mezcla(a.x, b.x, K.limita(t, 0, 1)), y: K.mezcla(a.y, b.y, K.limita(t, 0, 1)) }); }
    return sal;
  }
  function normal(pts) { // centrado en 0, tamaño 1
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), e = Math.max(x1 - x0, y1 - y0) || 1;
    return pts.map(p => ({ x: (p.x - (x0 + x1) / 2) / e, y: (p.y - (y0 + y1) / 2) / e }));
  }
  function garabato(s) { // abstracto, sin símbolos de nadie
    const r = K.azar(s), a = 1 + Math.floor(r() * 3), b = 1 + Math.floor(r() * 4), f = r() * 6.28, g = r() * .9, h = 2 + Math.floor(r() * 5);
    return normal(Array.from({ length: N }, (_, i) => { const t = i / (N - 1) * 6.283; return { x: Math.sin(a * t + f) + g * Math.cos(h * t) * .5, y: Math.cos(b * t) + g * Math.sin((h + 1) * t + f) * .45 }; }));
  }
  const pon = (pts, x, y, e) => pts.map(p => ({ x: x + p.x * e, y: y + p.y * e }));

  /* 1. Tu garabato */
  K.decir("Van a rehacer la plaza de tu barrio. Dibuja de un solo trazo algo que te recuerde a tu casa.");
  const guia = K.s("rect", { x: cx - R, y: cy - R, width: R * 2, height: R * 2, rx: 18, fill: "transparent", stroke: C.tenue, "stroke-width": 2, "stroke-dasharray": "3 9" }); capa.append(guia);
  let mio = null;
  await new Promise(r => {
    let pts = null, linea = null, ok = null;
    const listo = p => { mio = normal(remuestra(p)); r(); };
    const pista = K.pista(cx, cy);
    K.arrastre(svg, { libre: () => !mio, toma(p) { pista.remove(); if (linea) linea.remove(); pts = [p]; linea = trazo(pts); capa.append(linea); }, mueve(p) { const u = pts[pts.length - 1]; if (Math.hypot(p.x - u.x, p.y - u.y) > 3) { pts.push(p); linea.setAttribute("d", "M" + pts.map(q => q.x + " " + q.y).join("L")); } },
      suelta() { const largo = pts.reduce((s, p, i) => i ? s + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y) : 0, 0); if (largo < 60) { linea.remove(); linea = null; return; } K.decir("Ese es tuyo. ¿Lo dejas así?"); K.botones([{ t: "Este es mi garabato", fuerte: true, al: () => listo(pts) }]); } });
    K.botones([{ t: "Dibújalo por mí", al: () => { pista.remove(); if (linea) linea.remove(); listo(garabato(7)); } }]);
  });
  svg.style.cursor = "";
  capa.textContent = ""; K.botones([]);
  let forma = mio, tuyo = trazo(pon(mio, cx, cy, R * 1.5)); capa.append(tuyo);

  /* 2. Fundir */
  const COL = [C.azul, C.rosa, C.verde, "#b9a4ff", "#ff9d5c", "#8fe3e8"], lugares = alto ? [[62, 62], [200, 52], [338, 62], [62, 478], [200, 488], [338, 478]] : [[110, 100], [110, 250], [110, 400], [790, 100], [790, 250], [790, 400]];
  await K.animar(500, t => tuyo.setAttribute("opacity", .3 + .7 * t));
  K.decir("Llegan seis vecinos con los suyos. Primera idea: fundir todo en una sola forma. Arrástralos sobre el tuyo.");
  let van = 0;
  await new Promise(r => {
    const vecinos = lugares.map((l, i) => {
      const g = K.s("g", { class: "arrastra", transform: `translate(${l[0]} ${l[1]})` }), f = garabato([20, 33, 46, 59, 205, 212][i]);
      g.append(K.s("circle", { r: alto ? 44 : 58, fill: "transparent" }), trazo(pon(f, 0, 0, alto ? 62 : 84), { stroke: COL[i], "stroke-width": 5 })); capa.append(g);
      const v = { g, f, i, x: l[0], y: l[1], usado: false }; let ini = null;
      K.arrastre(g, { libre: () => !v.usado, toma(p) { ini = { dx: v.x - p.x, dy: v.y - p.y }; g.parentNode.append(g); }, mueve(p) { v.x = p.x + ini.dx; v.y = p.y + ini.dy; g.setAttribute("transform", `translate(${v.x} ${v.y})`); }, suelta() { if (Math.hypot(v.x - cx, v.y - cy) < R * 1.05) fundir(v); else { v.x = l[0]; v.y = l[1]; g.setAttribute("transform", `translate(${v.x} ${v.y})`); } } });
      return v;
    });
    async function fundir(v) {
      if (v.usado) return; v.usado = true; van++; const k = van, antes = forma;
      const nueva = forma.map((p, i) => ({ x: (p.x * k + v.f[i].x) / (k + 1), y: (p.y * k + v.f[i].y) / (k + 1) })); forma = nueva;
      const x = v.x, y = v.y;
      await K.animar(450, t => { v.g.setAttribute("transform", `translate(${K.mezcla(x, cx, t)} ${K.mezcla(y, cy, t)}) scale(${1 + t * .6})`); v.g.setAttribute("opacity", 1 - t); });
      v.g.remove(); await K.animar(350, t => tuyo.setAttribute("d", "M" + pon(antes.map((p, i) => ({ x: K.mezcla(p.x, nueva[i].x, t), y: K.mezcla(p.y, nueva[i].y, t) })), cx, cy, R * 1.5).map(p => p.x.toFixed(1) + " " + p.y.toFixed(1)).join("L")));
      if (k === 6) setTimeout(r, 300);
    }
    K.botones([{ t: "Fundir uno", al: () => { const v = vecinos.find(x => !x.usado); if (v) fundir(v); } }]);
  });
  K.botones([]);
  // La mezcla se cierra y se rellena
  await K.animar(700, t => { tuyo.setAttribute("fill", `rgba(159,184,190,${t})`); tuyo.setAttribute("stroke", t > .5 ? "#9fb8be" : C.oro); tuyo.setAttribute("stroke-width", 7 + 26 * t); });
  K.decir("Quedó una forma tranquila, de todos. Ahora toca la parte que era tuya.");
  const donde = await new Promise(r => {
    const f = e => { const p = e && e.clientX ? K.punto(e) : { x: cx, y: cy }; svg.removeEventListener("click", f); r(p); };
    svg.addEventListener("click", f); K.botones([{ t: "No la encuentro", al: () => f() }]);
  });
  const g0 = K.globo(donde.x, donde.y - 12, "¿Aquí? Ya no hay cómo saberlo."); K.decir("La mezcla une, y también puede diluir. El barrio internacional de Seattle vivió esa tensión.");
  await K.elegir(["Probar otra idea"]); g0.quitar(); const mancha = tuyo.cloneNode(); capa.textContent = "";

  /* 3. Poner al lado */
  const cols = alto ? 7 : 12, filas = alto ? 9 : 6, dx = W / cols, dy = (H - 10) / filas, mia = Math.floor(cols * filas * .58), vit = K.s("g"); capa.append(vit); fondo.setAttribute("fill", "#0f3440");
  const ped = [];
  for (let i = 0; i < cols * filas; i++) {
    const x = dx * (i % cols + .5), y = 5 + dy * (Math.floor(i / cols) + .5), e = i === mia;
    const g = K.s("g", { opacity: 0 }, K.s("rect", { x: x - dx * .36, y: y - dy * .38, width: dx * .72, height: dy * .76, rx: 5, fill: "#17434e", stroke: e ? C.oro : "none", "stroke-width": 2 }), trazo(pon(e ? mio : garabato(200 + i * 7), x, y, Math.min(dx, dy) * .48), { stroke: e ? C.oro : COL[i % 6], "stroke-width": 2.6 }));
    vit.append(g); ped.push({ x, y }); setTimeout(() => K.animar(200, t => g.setAttribute("opacity", t)), K.quieto ? 0 : i * 14);
  }
  K.decir("Segunda idea: poner cada garabato en su pedestal, uno al lado del otro. El tuyo sigue entero.");
  await K.espera(1500);
  const yo = K.s("g", { class: "arrastra" }); yo.innerHTML = `<circle r="30" fill="transparent"/><circle r="${alto ? 13 : 16}" fill="${C.hielo}" stroke="${C.fondo}" stroke-width="3"/>`; svg.append(yo);
  let px = cx, py = H - 22, choques = 0; const va = () => yo.setAttribute("transform", `translate(${px} ${py})`); va();
  K.decir("Ahora llega alguien que quiere sentarse a comer. Búscale un lugar libre.");
  await new Promise(r => {
    K.arrastre(yo, { toma() {}, mueve(p) { px = p.x; py = p.y; va(); }, suelta() { choques++; const g = K.globo(px, py - 18, ["Aquí hay un pedestal.", "Aquí también.", "Cada objeto se ve. Sentarse es otra cosa."][Math.min(2, choques - 1)]); setTimeout(() => g.quitar(), 1500); if (choques >= 3) setTimeout(r, 1600); } });
    K.movible && yo.setAttribute("aria-label", "Persona que busca dónde sentarse");
    K.botones([{ t: "No hay lugar", al: r }]);
  });
  yo.remove(); K.decir("Todo se ve, y puede quedar en adorno. Superkilen, en Copenhague, reunió objetos de más de 60 países, y se discute a quién representa de verdad.");
  await K.elegir(["Probar una más"]);
  const vitrina = vit.cloneNode(true); capa.textContent = "";

  /* 4. Dejar lugar */
  fondo.setAttribute("fill", "#256b55");
  const suelo = K.s("g"), gente = K.s("g"); capa.append(suelo, gente);
  const arbol = [[.14, .2], [.84, .26], [.78, .82]].map(p => ({ x: p[0] * W, y: p[1] * H })); arbol.forEach(a => suelo.append(K.s("circle", { cx: a.x, cy: a.y, r: alto ? 24 : 34, fill: "#3f9d78" })));
  K.decir("Tercera idea: dejar lugar. La plaza parte casi vacía. Mantén apretado para que pase el tiempo y camina tú también.");
  let apretado = false, dedo = null, tiempo = 0; const marcas = [], meta = 9;
  const rutas = Array.from({ length: 16 }, (_, i) => { const b = i % 2, p = azar() * H, q = azar() * H; return { x: b ? -10 : W + 10, y: p, dx: b ? 1 : -1, qy: q, v: 90 + azar() * 80, c: COL[i % 6], t: i * .42, pasos: 0, base: azar() * 6 }; });
  rutas.forEach(p => { p.n = K.s("circle", { r: alto ? 7 : 9, fill: p.c, stroke: C.fondo, "stroke-width": 2, cx: -30 }); gente.append(p.n); });
  const yoN = K.s("circle", { r: alto ? 9 : 11, fill: C.oro, stroke: C.fondo, "stroke-width": 3, cx: -40 }); gente.append(yoN);
  const huella = (x, y, m) => { const h = K.s("circle", { cx: x, cy: y, r: alto ? 8 : 10, fill: m ? C.oro : "#c9a878", opacity: m ? .28 : .13 }); suelo.append(h); if (m) marcas.push(h); };
  const barra = K.s("rect", { x: 0, y: H - 6, width: 0, height: 6, fill: C.hielo }); svg.append(barra);
  let yx = W * .1, yy = H * .7, ux = -99, uy = -99;
  await new Promise(r => {
    const parar = K.bucle((t, dt) => {
      if (!apretado) return; tiempo += dt; barra.setAttribute("width", W * Math.min(1, tiempo / meta));
      rutas.forEach(p => { if (tiempo < p.t) return; const s = p.v * dt * 1.5; p.x += p.dx * s; const k = K.limita(p.dx > 0 ? p.x / W : 1 - p.x / W, 0, 1), y = K.mezcla(p.y, p.qy, k) + Math.sin(k * 7 + p.base) * 26; p.n.setAttribute("cx", p.x); p.n.setAttribute("cy", y); p.pasos += s; if (p.pasos > 13) { p.pasos = 0; huella(p.x, y); } if (p.x < -20 || p.x > W + 20) { p.dx *= -1; p.y = p.qy; p.qy = azar() * H; } });
      const m = dedo || { x: W * (.5 + .36 * Math.sin(tiempo * .8 - 1)), y: H * (.5 + .3 * Math.sin(tiempo * 1.7)) }; yx += (m.x - yx) * Math.min(1, dt * 7); yy += (m.y - yy) * Math.min(1, dt * 7);
      yoN.setAttribute("cx", yx); yoN.setAttribute("cy", yy); if (Math.hypot(yx - ux, yy - uy) > 11) { ux = yx; uy = yy; huella(yx, yy, true); }
      if (tiempo >= meta) { parar(); r(); }
    });
    K.arrastre(svg, { libre: () => tiempo < meta, toma(p) { apretado = true; dedo = p; }, mueve(p) { dedo = p; }, suelta() { apretado = false; } });
    K.botones([{ t: "Dejar pasar el tiempo", al: () => { K.botones([]); dedo = null; apretado = true; } }]);
  });
  K.botones([]); svg.style.cursor = ""; barra.remove(); apretado = false;
  gente.remove(); await K.animar(700, t => marcas.forEach(m => m.setAttribute("opacity", .28 + .5 * t)));
  K.decir("Nadie puso un cartel. La gente fue pasando, y tu camino sigue ahí junto a los demás. Nada borró lo anterior.");
  await K.elegir(["Ver las tres plazas"]);

  /* 5. Las tres juntas */
  const plaza = suelo.cloneNode(true); capa.textContent = ""; fondo.setAttribute("fill", C.hondo);
  const e = alto ? .4 : .31, TIT = ["Fundir", "Poner al lado", "Dejar lugar"], SUB = ["Une, y puede diluir", "Se ve, y puede ser adorno", "Se usa, y toma tiempo"];
  [[mancha, "#0a2a33"], [vitrina, "#0f3440"], [plaza, "#256b55"]].forEach((m, i) => {
    const w = W * e, h = H * e, x = alto ? 14 : 18 + i * (w + 13), y = alto ? 8 + i * (h * .82) : 116, id = "rec" + i, ee = alto ? e * .78 : e;
    const g = K.s("g", { transform: `translate(${x} ${y}) scale(${ee})` }, K.s("clipPath", { id }, K.s("rect", { width: W, height: H, rx: 26 })), K.s("g", { "clip-path": `url(#${id})` }, K.s("rect", { width: W, height: H, fill: m[1] }), m[0]));
    capa.append(g, K.s("text", { x: alto ? x + W * ee + 18 : x + w / 2, y: alto ? y + h * .36 : y + h + 34, "text-anchor": alto ? "start" : "middle", fill: C.hielo, "font-size": alto ? 19 : 21, "font-weight": 600, texto: TIT[i] }), K.s("text", { x: alto ? x + W * ee + 18 : x + w / 2, y: alto ? y + h * .36 + 24 : y + h + 58, "text-anchor": alto ? "start" : "middle", fill: C.tenue, "font-size": alto ? 14.5 : 16, texto: SUB[i] }));
  });
  K.decir("¿En cuál estás tú? Los autores proponen la tercera. Falta probarla: si nadie va, el suelo queda en blanco.");
  K.listo();
});
