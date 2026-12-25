/* El interruptor que no se queda quieto. Cada lado enciende unas luces y apaga otras.
   En el centro el interruptor se abre en dos, y hay que sostenerlo mientras el equilibrio se mueve.
   Signos: figura 1 del paper. Orden de las luces: coherencia, consistencia, credibilidad, amplitud. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 540]), C = K.color;
  const LUCES = [["Se puede", "aplicar"], ["No se", "contradice"], ["La gente", "le cree"], ["No deja", "temas fuera"]];
  const TENSIONES = [
    { a: "Regla amplia", b: "Regla precisa", sa: [0, 1, 0, 1], sb: [1, 0, 1, 0], arriba: alto ? "Principios amplios" : "Principios amplios para todo", abajo: alto ? "Un programa con presupuesto" : "Un programa con presupuesto donde importa", dura: 6 },
    { a: "Actuar ya", b: "Esperar evidencia", sa: [0, 0, 1, 0], sb: [1, 1, 0, 1], arriba: "Pilotos y principios desde hoy", abajo: alto ? "La ley con sanciones, después" : "La ley con sanciones, con calma", dura: 4.5 },
    { a: alto ? "Norma mundial" : "Seguir la norma mundial", b: alto ? "A nuestra manera" : "Hacerla a nuestra manera", sa: [0, 0, 1, 1], sb: [1, 1, 0, 0], arriba: alto ? "Partir de lo ya escrito" : "Partir de lo que otros ya escribieron", abajo: alto ? "Ajustarlo a lo de aquí" : "Ajustarlo a las instituciones de aquí", dura: 4.5 }
  ];
  const svg = K.dibujo("Un interruptor con cuatro luces");
  svg.innerHTML = `<defs><radialGradient id="halo"><stop offset="0" stop-color="#f4c64a" stop-opacity=".75"/><stop offset="1" stop-color="#f4c64a" stop-opacity="0"/></radialGradient></defs>`;
  const ly = alto ? 88 : 104, R = alto ? 24 : 34;
  const luces = LUCES.map((t, i) => {
    const x = alto ? 56 + i * 96 : 150 + i * 200, halo = K.s("circle", { cx: x, cy: ly, r: R * 2.5, fill: "url(#halo)" });
    const foco = K.s("circle", { cx: x, cy: ly, r: R, fill: C.oro }), base = K.s("circle", { cx: x, cy: ly, r: R, fill: "none", stroke: C.tenue, "stroke-width": 2 });
    const rot = K.s("text", { x, y: ly + R + (alto ? 22 : 28), "text-anchor": "middle", "font-size": alto ? 15.5 : 18, fill: C.hielo }, K.s("tspan", { x, texto: t[0] }), K.s("tspan", { x, dy: alto ? 17 : 22, texto: t[1] }));
    svg.append(halo, foco, base, rot);
    return { halo, foco, rot, v: .3 };
  });
  const sy = alto ? 330 : 330, x0 = alto ? 74 : 220, x1 = W - x0, cx = W / 2, RX = (x1 - x0) / 2, bw = alto ? 92 : 130, bh = alto ? 76 : 88;
  const riel = K.s("rect", { x: x0 - bw / 2 - 8, y: sy - bh / 2 - 8, width: x1 - x0 + bw + 16, height: bh + 16, rx: 22, fill: C.linea, opacity: .7 });
  const marca = K.s("path", { d: "M0 0l11 15h-22Z", fill: C.oro, opacity: 0 });
  const nombreA = K.s("text", { x: alto ? 16 : x0 - bw / 2 - 6, y: sy + bh / 2 + 38, fill: C.hielo, "font-size": alto ? 17 : 19, "font-weight": 600 });
  const nombreB = K.s("text", { x: alto ? W - 16 : x1 + bw / 2 + 6, y: sy + bh / 2 + 38, "text-anchor": "end", fill: C.hielo, "font-size": alto ? 17 : 19, "font-weight": 600 });
  const mando = K.s("g"), pa = K.s("path", { fill: C.hielo }), pb = K.s("path", { fill: C.hielo });
  const surcos = K.s("path", { stroke: C.tenue, "stroke-width": 4, "stroke-linecap": "round" });
  const ta = K.s("text", { "text-anchor": "middle", fill: C.fondo, "font-size": alto ? 17.5 : 18, "font-weight": 600 }), tb = K.s("text", { "text-anchor": "middle", fill: C.fondo, "font-size": alto ? 17.5 : 18, "font-weight": 600 });
  mando.append(pa, pb, surcos, ta, tb);
  const barra = K.s("rect", { x: alto ? 16 : x0 - bw / 2 - 8, y: H - (alto ? 34 : 34), width: 0, height: 6, rx: 3, fill: C.oro });
  svg.append(riel, marca, nombreA, nombreB, mando, barra);
  const largo = alto ? W - 32 : x1 - x0 + bw + 16;
  const caja = (x, y, w, h, r1, r2) => `M${x + r1} ${y}H${x + w - r1}Q${x + w} ${y} ${x + w} ${y + r1}V${y + h - r2}Q${x + w} ${y + h} ${x + w - r2} ${y + h}H${x + r2}Q${x} ${y + h} ${x} ${y + h - r2}V${y + r1}Q${x} ${y} ${x + r1} ${y}Z`;

  let T, x = -1, meta = 0, abierto = 0, tomado = false, hasta = 0, fase = 0, lleno = 0, lado = -1, auto = false, bloqueo = false, seguir = null, reloj = 0, fijo = 0;
  const vistos = new Set([-1]), huella = [];
  function poner(t) { T = t; nombreA.textContent = t.a; nombreB.textContent = t.b; ta.textContent = t.arriba; tb.textContent = t.abajo; }
  poner(TENSIONES[0]);
  const control = K.deslizador(mando, {
    etiqueta: "Interruptor", min: -1, max: 1, valor: -1, paso: .16, recorrido: RX * 2, texto: v => Math.abs(v - meta) < .2 ? "en el equilibrio" : v < 0 ? T.a : T.b,
    cambia(v) { if (bloqueo) return; x = v; if (!tomado) hasta = performance.now() + 1100; }, suelta() { tomado = false; }
  });
  mando.addEventListener("pointerdown", () => { tomado = true; pista.remove(); });
  mando.addEventListener("keydown", () => pista.remove());
  const pista = K.pista(cx - RX, sy);

  const parar = K.bucle((t, dt) => {
    const sostiene = !bloqueo && (tomado || auto || performance.now() < hasta);
    if (fase >= 2) { reloj += dt; meta = Math.sin(reloj * 1.05) * .5 * Math.min(1, reloj / 2) + Math.sin(reloj * 2.3) * .12 * Math.min(1, reloj / 2); }
    if (auto && !bloqueo) { x += (meta - x) * Math.min(1, dt * 5); control.poner(x); }
    const cerca = Math.abs(x - meta) < (abierto > .5 ? .3 : .2);
    abierto = K.limita(abierto + (sostiene && cerca && fase >= 1 ? dt * 3.2 : -dt * 5), 0, 1);
    if (!sostiene) { // al soltarlo se va de golpe al lado más cercano
      if (Math.abs(x) < .98) { lado = x < meta ? -1 : 1; x = K.limita(x + lado * dt * 3.4, -1, 1); control.poner(x); }
    }
    if (x < -.85) vistos.add(-1); if (x > .85) vistos.add(1);
    const u = (x + 1) / 2, e = K.suave(abierto);
    luces.forEach((l, i) => {
      const orilla = K.mezcla(T.sa[i], T.sb[i], K.suave(K.limita(u, 0, 1))), medio = 1 - Math.pow(Math.abs(x), .8);
      const v = K.mezcla(orilla * (1 - medio * .35), .74 + .1 * Math.sin(t * 5 + i * 1.7), e);
      l.v += (v - l.v) * Math.min(1, dt * 9);
      l.foco.setAttribute("opacity", (.06 + .94 * l.v).toFixed(3)); l.halo.setAttribute("opacity", l.v.toFixed(3)); l.rot.setAttribute("opacity", (.55 + .45 * l.v).toFixed(3));
    });
    const px = cx + x * RX, w = K.mezcla(bw, alto ? 330 : 390, e), sep = e * (alto ? 20 : 22), hh = bh / 2, izq = K.limita(px - w / 2, 8, W - w - 8);
    pa.setAttribute("d", caja(izq, sy - hh - sep, w, hh + .5, 14, 14 * e)); pb.setAttribute("d", caja(izq, sy + sep, w, hh, 14 * e, 14));
    ta.setAttribute("x", izq + w / 2); tb.setAttribute("x", izq + w / 2); ta.setAttribute("y", sy - hh / 2 - sep + 6); tb.setAttribute("y", sy + hh / 2 + sep + 6);
    ta.setAttribute("opacity", K.limita(e * 3 - 2, 0, 1)); tb.setAttribute("opacity", K.limita(e * 3 - 2, 0, 1));
    surcos.setAttribute("d", `M${px - 14} ${sy - 16}v32M${px} ${sy - 16}v32M${px + 14} ${sy - 16}v32`); surcos.setAttribute("opacity", 1 - e);
    marca.setAttribute("transform", `translate(${cx + meta * RX} ${sy + bh / 2 + 14})`); marca.setAttribute("opacity", fase >= 2 ? 1 - e * .3 : 0);
    if (fase >= 1) { fijo += dt; if (fijo > .06) { fijo = 0; huella.push([x, abierto > .5 ? 1 : 0]); } }
    if (abierto > .9) lleno += dt;
    barra.setAttribute("width", fase >= 2 ? largo * K.limita(lleno / T.dura, 0, 1) : 0);
    if (seguir) seguir();
  });

  K.decir("Escribes una regla para la IA. Mueve el interruptor y deja encendidas las cuatro luces.");
  await new Promise(r => { seguir = () => { if (vistos.size === 2 && Math.abs(x) > .95) r(); }; });
  seguir = null; await K.espera(700);
  K.decir("Cada lado enciende dos luces y apaga las otras dos. Llévalo al medio y no lo sueltes.");
  fase = 1;
  K.botones([{ t: "No puedo mantenerlo apretado", pulsado: false, al(e, n) { auto = !auto; n.setAttribute("aria-pressed", String(auto)); if (!auto) hasta = 0; } }]);
  lleno = 0;
  await new Promise(r => { seguir = () => { if (lleno > .15) r(); }; });
  K.decir("Se abrió en dos: una parte amplia y una parte precisa. Siguen las cuatro luces, ninguna al máximo, mientras lo sostengas.");
  await new Promise(r => { seguir = () => { if (lleno > 2.6) r(); }; });
  K.decir("Ahora la tecnología cambia. El equilibrio se mueve: síguelo.");
  for (let n = 0; n < 3; n++) {
    if (n) { poner(TENSIONES[n]); K.decir(n === 1 ? "Otra tensión. Vuelve a buscar el equilibrio." : "Y otra más."); }
    lleno = 0; fase = 2; if (n) { await K.espera(700); bloqueo = false; }
    await new Promise(r => { seguir = () => { if (lleno >= T.dura) r(); }; });
    seguir = null;
    const g = K.globo(cx, alto ? 214 : 226, n < 2 ? "Acuerdo. Válido por ahora." : "Acuerdo. También por ahora.", "vivo centro");
    luces.forEach(l => { l.v = 1.6; });
    await K.espera(1500); g.quitar();
    if (n < 2) { bloqueo = true; tomado = false; await K.espera(850); }
  }
  parar(); K.botones([]);

  /* La línea que dibujó la mano */
  await K.animar(500, t => { [...svg.childNodes].forEach(n => { if (n.setAttribute) n.setAttribute("opacity", 1 - t); }); });
  svg.textContent = "";
  const m = 34, puntos = huella.map((h, i) => [m + i / Math.max(1, huella.length - 1) * (W - 2 * m), (alto ? 230 : 210) - h[0] * (alto ? 120 : 120), h[1]]);
  svg.append(K.s("path", { d: `M${m} ${alto ? 230 : 210}H${W - m}`, stroke: C.linea, "stroke-width": 2, "stroke-dasharray": "3 7" }));
  const tramos = []; let act = null;
  puntos.forEach(p => { if (!act || act.k !== p[2]) { const u = act && act.p[act.p.length - 1]; act = { k: p[2], p: u ? [u] : [] }; tramos.push(act); } act.p.push(p); });
  tramos.forEach(q => svg.append(K.s("path", { d: "M" + q.p.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L"), fill: "none", stroke: q.k ? C.oro : C.tenue, "stroke-width": q.k ? 5 : 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" })));
  const tapa = K.s("rect", { x: 0, y: 0, width: W, height: H, fill: C.hondo }); svg.append(tapa);
  K.decir("Esta es la línea que dibujó tu mano. En dorado, los ratos en que hubo acuerdo.");
  await K.animar(2200, t => { tapa.setAttribute("x", W * t); }, t => t);
  tapa.remove();
  K.globo(W / 2, alto ? 440 : 420, ["Así se ve gobernar algo que cambia.", K.el("small", { texto: "«Buscamos levantar un poco el pie del freno», contó una de las personas entrevistadas." })], "calla centro").nodo.style.cssText += "text-align:center;font-size:1.25rem;max-width:88%";
  K.listo();
});
