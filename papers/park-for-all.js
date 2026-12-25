/* Nadie entra solo a un parque. Un punto se lleva con un elástico: algunos lugares tiran de él.
   Cada cruce agrega el recuerdo de otra persona. Las frases son de las entrevistas; la fuerza es una ilustración. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 580]), C = K.color, azar = K.azar(21);
  const svg = K.dibujo("Un parque visto desde arriba, con una puerta a cada lado");
  const XY = (u, v) => alto ? { x: v * W, y: H - u * H } : { x: u * W, y: v * H }, E = alto ? .82 : 1;
  const A = XY(.05, .56), Z = XY(.95, .5);
  svg.innerHTML = `<rect width="${W}" height="${H}" fill="#256b55"/>`;
  for (let i = 0; i < 26; i++) svg.append(K.s("ellipse", { cx: azar() * W, cy: azar() * H, rx: 30 + azar() * 60, ry: 18 + azar() * 34, fill: azar() > .5 ? "#2b7860" : "#216250", opacity: .7 }));
  // Una huella de camino, de puerta a puerta
  const P = [A, XY(.3, .6), XY(.52, .47), XY(.74, .54), Z];
  svg.append(K.s("path", { d: `M${P[0].x} ${P[0].y}Q${P[1].x} ${P[1].y} ${P[2].x} ${P[2].y}T${P[4].x} ${P[4].y}`, fill: "none", stroke: "#6f9672", "stroke-width": 30 * E, "stroke-linecap": "round", opacity: .55 }));
  const copa = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .25}" cy="${y - r * .28}" r="${r * .55}" fill="#fff" opacity=".12"/>`;
  const fruta = (x, y, c) => [[-9, 4], [8, -6], [4, 11], [-4, -11]].map(q => `<circle cx="${x + q[0]}" cy="${y + q[1]}" r="3.6" fill="${c}"/>`).join("");
  const poner = (p, html) => { const g = K.s("g", { transform: `translate(${p.x} ${p.y}) scale(${E})` }); g.innerHTML = html; svg.append(g); return g; };
  for (let i = 0; i < 20; i++) { const p = XY(azar(), azar() < .5 ? azar() * .1 : .92 + azar() * .1); poner(p, copa(0, 0, 18 + azar() * 12, "#3f9d78")); }
  const L = { frutales: XY(.36, .2), romero: XY(.6, .84), cancha: XY(.68, .22), patrulla: XY(.72, .47) };
  poner(L.frutales, copa(-40, 8, 25, "#48ab72") + fruta(-40, 8, "#f4a63c") + copa(4, -16, 24, "#5cba7e") + fruta(4, -16, "#8a5a36") + copa(42, 12, 25, "#3f9d62") + fruta(42, 12, "#1f4d2e"));
  poner(L.romero, Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 6.283, r = 6 + (i % 3) * 7; return `<path d="M${Math.cos(a) * r * .3} ${Math.sin(a) * r * .3}L${Math.cos(a) * (r + 9)} ${Math.sin(a) * (r + 9)}" stroke="#8fc6a8" stroke-width="4" stroke-linecap="round"/><circle cx="${Math.cos(a) * (r + 9)}" cy="${Math.sin(a) * (r + 9)}" r="2.4" fill="#b9a4ff"/>`; }).join(""));
  poner(L.cancha, '<rect x="-72" y="-42" width="144" height="84" rx="3" fill="#33866a" stroke="#e2f5f4" stroke-width="3"/><path d="M0-42v84M-72-16h16v32h-16M72-16h-16v32h16" fill="none" stroke="#e2f5f4" stroke-width="2.5"/><circle r="13" fill="none" stroke="#e2f5f4" stroke-width="2.5"/>' + [[-40, -14], [-18, 18], [26, -20], [44, 14], [12, 6]].map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="${i % 2 ? "#fb7aa0" : "#64bbff"}"/>`).join(""));
  const patrulla = poner(L.patrulla, '<rect x="-24" y="-12" width="48" height="24" rx="7" fill="#e2f5f4"/><rect x="-10" y="-11" width="20" height="22" rx="3" fill="#0a2a33"/><rect x="-2" y="-10" width="4" height="9" fill="#fb7aa0"/><rect x="-2" y="1" width="4" height="9" fill="#64bbff"/>'); patrulla.setAttribute("opacity", 0);
  [A, Z].forEach(p => svg.append(K.s("rect", { x: p.x - (alto ? 34 : 7), y: p.y - (alto ? 7 : 34), width: alto ? 68 : 14, height: alto ? 14 : 68, rx: 5, fill: "#d8a05d" })));

  const lineas = K.s("g"); svg.append(lineas);
  const elastico = K.s("path", { fill: "none", stroke: C.hielo, "stroke-width": 2, "stroke-dasharray": "2 6", "stroke-linecap": "round" });
  const dedo = K.s("circle", { r: 9, fill: "none", stroke: C.hielo, "stroke-width": 2, opacity: 0 });
  const yo = K.s("g", { class: "arrastra" }); yo.innerHTML = `<circle r="30" fill="transparent"/><circle r="${15 * E}" fill="#f4c64a" stroke="#06222b" stroke-width="3"/>`;
  svg.append(elastico, dedo, yo);
  const CRUCES = [
    { fuerzas: [], color: C.hielo, guia: "Cruza el parque hasta la otra puerta. Lleva el punto con el dedo.", fin: "Derecho y sin desvíos. Todavía es solo un parque." },
    { capa: "De quién vengo", color: C.oro, lugar: "frutales", fuerzas: [["frutales", 5200, 230]], guia: "Ahora crúzalo con el recuerdo de alguien que llegó de El Salvador.", frase: "«Es una forma, para ella, de traer de vuelta lo que tenía en casa.»", nota: "Su madre va hacia los mangos, los cocos y los paltos.", fin: "El parque es el mismo. El mango tiraba." },
    { capa: "De quién vengo", color: C.oro, lugar: "romero", hueco: true, fuerzas: [["romero", 5200, 230]], guia: "Otro recuerdo de El Salvador: el de una abuela y sus plantas.", frase: "«…juntando hierbas o viendo crecer el romero.»", nota: "Las plantas nativas le recuerdan a su abuela, a quien casi no ve.", fin: "Llegaste al arbusto, y al lado quedó un hueco." },
    { capa: "Con quién estoy", color: C.rosa, lugar: "cancha", fuerzas: [["cancha", 4600, 230], ["patrulla", -7600, 150]], guia: "El recuerdo de alguien de México tira hacia la cancha. Hoy, además, hay una patrulla junto al camino.", frase: "«En los parques hice muchas de mis conexiones.»", nota: "Creció como hijo único, con padres que siempre trabajaban.", fin: "Otra persona contó: «Muchos de mis amigos evitan activamente estos espacios». Por eso el rodeo." }
  ];
  let p = { x: A.x, y: A.y, vx: 0, vy: 0 }, f = { x: A.x, y: A.y }, tomado = false, activo = null, traza = [], linea = null, alLlegar = null, tension = 0, visto = false, globo = null;
  const pinta = () => yo.setAttribute("transform", `translate(${p.x} ${p.y})`); pinta();
  // Pasos cortos y fijos: así el elástico se siente igual en un equipo lento.
  let antes = performance.now();
  K.bucle(() => { const ahora = performance.now(); let r = Math.min(.25, (ahora - antes) / 1000); antes = ahora; for (; r > .001 && activo; r -= 1 / 90) paso(Math.min(r, 1 / 90)); });
  function paso(dt) {
    let ax = 0, ay = 0;
    if (tomado) { ax += (f.x - p.x) * 46; ay += (f.y - p.y) * 46; }
    for (const [n, fu, r] of activo.fuerzas) {
      const l = L[n], dx = l.x - p.x, dy = l.y - p.y, d = Math.hypot(dx, dy) || 1, R = r * (alto ? .8 : 1); if (d > R) continue;
      const k = fu * (1 - d / R) * Math.min(1, d / 40) * (visto && fu > 0 ? .45 : 1); ax += dx / d * k; ay += dy / d * k;
      if (fu > 0 && d < 62 * E && !visto) { visto = true; llego(l); }
    }
    p.vx = (p.vx + ax * dt) * Math.pow(.0009, dt); p.vy = (p.vy + ay * dt) * Math.pow(.0009, dt);
    p.x = K.limita(p.x + p.vx * dt, 12, W - 12); p.y = K.limita(p.y + p.vy * dt, 12, H - 12); pinta();
    const u = traza[traza.length - 1]; if (!u || Math.hypot(u.x - p.x, u.y - p.y) > 5) { traza.push({ x: p.x, y: p.y }); linea.setAttribute("d", "M" + traza.map(q => q.x.toFixed(1) + " " + q.y.toFixed(1)).join("L")); }
    elastico.setAttribute("d", tomado ? `M${p.x} ${p.y}L${f.x} ${f.y}` : ""); dedo.setAttribute("cx", f.x); dedo.setAttribute("cy", f.y); dedo.setAttribute("opacity", tomado ? .8 : 0);
    if (Math.hypot(p.x - Z.x, p.y - Z.y) < 34 && (visto || !activo.lugar)) alLlegar();
  }
  function llego(l) {
    const lado = !alto && activo.lugar === "cancha";
    globo = K.globo(lado ? 786 : l.x, lado ? 12 : l.y + (l.y < H * .4 ? 46 : -40) * E, [activo.frase, K.el("small", { texto: activo.nota })], l.y < H * .4 ? "debajo" : ""); globo.nodo.style.maxWidth = alto ? "15rem" : lado ? "12.5rem" : "19rem"; globo.mover(globo.x, globo.y);
    if (activo.hueco) { const g = K.s("circle", { cx: l.x + (alto ? 44 : 52), cy: l.y + 8, r: 15 * E, fill: "none", stroke: C.hielo, "stroke-width": 2.5, "stroke-dasharray": "3 6", opacity: 0 }); lineas.append(g); K.animar(700, t => g.setAttribute("opacity", t)); }
    K.decir("El elástico cede. Quédate un momento, o sigue hasta la puerta.");
  }
  const pista = K.pista(A.x, A.y);
  K.arrastre(yo, { libre: () => !!activo, toma(q) { tomado = true; f = q; pista.remove(); }, mueve(q) { f = q; }, suelta() { tomado = false; } });
  K.crear(yo, { tabindex: 0, role: "button", "aria-label": "Tu punto. Usa las flechas para llevarlo." }, []);
  let apaga; yo.addEventListener("keydown", e => { const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || !activo) return; e.preventDefault(); pista.remove(); if (!tomado) { tomado = true; f = { x: p.x, y: p.y }; } f = { x: K.limita(f.x + d[0] * 30, 10, W - 10), y: K.limita(f.y + d[1] * 30, 10, H - 10) }; clearTimeout(apaga); apaga = setTimeout(() => { tomado = false; }, 1500); });
  // Quien no puede arrastrar mira el recorrido.
  async function solo() { pista.remove(); const meta = activo.lugar ? [L[activo.lugar], Z] : [Z]; tomado = true; f = { x: p.x, y: p.y }; for (const m of meta) { const a = { ...f }, b = m === Z ? { x: Z.x + (Z.x - a.x) * .06, y: Z.y + (Z.y - a.y) * .06 } : m; await K.animar(m === Z ? 2600 : 1500, t => { if (activo) f = { x: K.mezcla(a.x, b.x, t), y: K.mezcla(a.y, b.y, t) }; }, t => t); if (activo && m !== Z) await K.espera(1500); } for (let i = 0; i < 90 && activo; i++) await K.espera(100); if (activo) alLlegar(); }

  for (let i = 0; i < CRUCES.length; i++) {
    const c = CRUCES[i];
    linea = K.s("path", { fill: "none", stroke: c.color, "stroke-width": 5 * E, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: .95 }); lineas.append(linea); c.linea = linea;
    if (i === 3) await K.animar(500, t => patrulla.setAttribute("opacity", t));
    p = { x: A.x, y: A.y, vx: 0, vy: 0 }; f = { x: A.x, y: A.y }; tomado = false; visto = false; traza = []; pinta();
    K.decir(c.guia); activo = c; K.botones([{ t: "Ver el cruce sin arrastrar", al() { K.botones([]); solo(); } }]);
    await new Promise(r => { alLlegar = r; });
    activo = null; tomado = false; elastico.setAttribute("d", ""); dedo.setAttribute("opacity", 0); K.botones([]);
    K.decir(c.fin);
    await K.elegir([i < 3 ? ["Cruzar otra vez", "Otro recuerdo", "Uno más"][i] : "Ver los cuatro cruces"]);
    if (globo) { globo.quitar(); globo = null; }
    if (i < 3) linea.setAttribute("opacity", .3);
  }
  yo.remove();
  /* Las cuatro líneas juntas */
  CRUCES[1].linea.setAttribute("stroke", C.verde);
  CRUCES.forEach(c => c.linea.setAttribute("opacity", 1));
  const TODAS = [["De dónde vengo", [1, 2], "Un mango o un romero traen otro país."], ["De quién vengo", [1, 2], "La madre va a los frutales. La abuela aparece en un arbusto."], ["Con quién estoy", [3], "En la cancha se hacen amigos, a veces sin decir palabra. Y con algunos se da un rodeo."]];
  K.decir("El mismo parque, cuatro cruces. ¿Qué tiraba de cada línea?");
  const vistos = new Set();
  await new Promise(r => {
    const b = K.botones(TODAS.map((x, n) => ({ t: x[0], pulsado: false, al() {
      b.forEach((z, i) => z.setAttribute("aria-pressed", String(i === n)));
      CRUCES.forEach((c, i) => { const si = x[1].includes(i); c.linea.setAttribute("opacity", si ? 1 : .2); c.linea.setAttribute("stroke", si ? [C.verde, C.oro, C.rosa][n] : C.hielo); });
      K.decir(x[2]); vistos.add(n); if (vistos.size === 3) setTimeout(r, 2200);
    } })));
  });
  CRUCES.forEach((c, i) => { c.linea.setAttribute("opacity", 1); c.linea.setAttribute("stroke", [C.hielo, C.verde, C.oro, C.rosa][i]); });
  K.decir("Un árbol es más que un árbol cuando alguien lo reconoce. ¿Qué tira de ti en tu parque?");
  K.listo();
});
