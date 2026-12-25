/* La papa caliente. Cada mesa tiene un motivo para que le toque a la otra.
   Conteos: tablas 5 y 6 del paper. 7 autoridades y 13 funcionarios entrevistados. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 560]), C = K.color;
  const svg = K.dibujo("Dos mesas enfrentadas y una silla vacía al medio");
  document.head.append(K.el("style", { texto: `
    .mano { transition: transform .3s cubic-bezier(.3,1.6,.5,1), opacity .2s; transform: translateY(16px); opacity: 0; } .alza .mano { transform: none; opacity: 1; } .alza .cuerpo { fill: #f4c64a; } .cuerpo { transition: fill .3s; }
    .papel { position: absolute; width: ${alto ? "47%" : "27%"}; padding: .4rem .6rem; border-radius: 6px; background: #0f3b46; font-size: ${alto ? ".8125rem" : ".9375rem"}; line-height: 1.3; animation: globo .3s; } .papel b { display: block; font-weight: 600; } .papel span { color: var(--tenue); }
    .papa { cursor: grab; }` }));
  svg.innerHTML = `<rect y="${H * .8}" width="${W}" height="${H * .2}" fill="#0a2a33"/>`;
  const piel = ["#7a4b2f", "#c98e62", "#a8744f", "#e0ac7d"], pelo = ["#20262b", "#4a2f22", "#93a4a8"];
  function mesa(cx, filas, color, titulo, k0) {
    const g = K.s("g"), gente = []; let n = 0;
    filas.forEach((c, f) => { for (let i = 0; i < c; i++) {
      const x = cx + (i - (c - 1) / 2) * (alto ? 48 : 62), y = H * .8 - 62 - (filas.length - 1 - f) * (alto ? 74 : 72), p = K.s("g", { transform: `translate(${x} ${y}) scale(${alto ? .8 : .95})` });
      p.innerHTML = `<g class="mano"><path d="M17 4V-32" stroke="${piel[(n + k0) % 4]}" stroke-width="8" stroke-linecap="round"/></g><path class="cuerpo" d="M-24 46V18q0-20 24-20t24 20v28Z" fill="${color}"/><circle cy="-14" r="13" fill="${piel[(n + k0) % 4]}"/><path d="M-13-15a13 13 0 0 1 26 0q-6-7-13-7t-13 7Z" fill="${pelo[(n * 2 + k0) % 3]}"/>`;
      g.append(p); gente.push(p); n++;
    } });
    const w = alto ? 180 : 330;
    g.append(K.s("rect", { x: cx - w / 2, y: H * .8 - 24, width: w, height: 22, rx: 4, fill: "#d8a05d" }), K.s("path", { d: `M${cx - w / 2 + 16} ${H * .8 - 2}v52M${cx + w / 2 - 16} ${H * .8 - 2}v52`, stroke: "#a8743c", "stroke-width": 9 }));
    g.append(K.s("text", { x: cx, y: H - (alto ? 28 : 22), "text-anchor": "middle", fill: C.hielo, "font-size": alto ? 15 : 18, "font-weight": 600, texto: titulo }));
    svg.append(g);
    return { g, gente, cx, alzan(k) { gente.forEach((p, i) => p.classList.toggle("alza", i * 5 % gente.length < k && k > 0 || k >= gente.length)); } };
  }
  const A = mesa(alto ? 98 : 196, alto ? [2, 2, 3] : [3, 4], "#2f7f92", alto ? "7 autoridades" : "7 autoridades políticas", 0), F = mesa(alto ? 302 : 704, alto ? [3, 3, 3, 4] : [4, 4, 5], "#3f6f8f", alto ? "13 funcionarios" : "13 funcionarios públicos", 2);
  const mx = W / 2, my = alto ? 92 : 212, silla = K.s("g", { transform: `translate(${mx} ${alto ? H * .8 + 34 : H * .8 + 40}) scale(${alto ? .72 : 1})` });
  silla.innerHTML = '<path d="M-26-96v88M26-34v34M-26-36h52" stroke="#93b9be" stroke-width="7" stroke-linecap="round" fill="none"/>'; svg.append(silla);
  const papa = K.s("g", { class: "papa" });
  papa.innerHTML = '<circle r="60" fill="transparent"/><path d="M-34 4c-4-22 14-32 34-30s38 10 36 30-22 26-40 24-27-8-30-24Z" fill="#d8a05d"/><path d="M-14-8l5 3M10-12l6 2M-4 10l6 2M18 6l4-3" stroke="#a8743c" stroke-width="3" stroke-linecap="round"/><path class="vapor" d="M-12-36q-6-8 0-16t0-16M10-38q-6-8 0-16t0-16" stroke="#e2f5f4" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>';
  svg.append(papa);
  let px = mx, py = my, gx = 0; const pon = () => papa.setAttribute("transform", `translate(${px} ${py}) rotate(${gx}) scale(${alto ? .85 : 1.05})`); pon();
  const volar = async (x, y, alza, ms) => { const a = px, b = py; await K.animar(ms || 520, t => { px = K.mezcla(a, x, t); py = K.mezcla(b, y, t) - Math.sin(t * Math.PI) * alza; gx = t * 360 * Math.sign(x - a || 1); pon(); }, t => t); gx = 0; pon(); };
  const cartel = K.globo(mx, my + (alto ? 46 : 58), "¿Quién echa a andar la herramienta?", "debajo calla"); cartel.nodo.style.maxWidth = alto ? "80%" : "11rem";

  const MOTIVOS = {
    a: [{ t: "«Los funcionarios se resisten al cambio»", n: 4, ac: "Resistencia al cambio", yo: 1 }],
    f: [{ t: "«Falta liderazgo de los jefes»", n: 4, ac: "Falta de liderazgo", yo: 0 }, { t: "«No tenemos infraestructura»", n: 6, ac: "Falta de infraestructura", yo: 0 }]
  };
  const papeles = { a: 0, f: 0 }; let libre = false, lanzar = null, tiros = 0;
  K.decir("Un programa podría leer miles de comentarios ciudadanos. ¿Quién lo echa a andar? Lánzale la papa a una mesa.");
  const pista = K.pista(px, py);
  const mov = K.movible(papa, { etiqueta: "Papa caliente. Flecha izquierda para las autoridades, derecha para los funcionarios.", x: px, y: py, paso: 60, libre: () => libre, mueve(x, y) { px = x; py = y; pon(); }, suelta(x) { if (Math.abs(x - mx) > W * .09) lanzar(x < mx ? "a" : "f"); else { mov.poner(mx, my); px = mx; py = my; pon(); } } });
  const pedir = () => new Promise(r => { libre = true; mov.poner(mx, my); lanzar = l => { libre = false; pista.remove(); K.botones([]); r(l); }; K.botones([{ t: "A las autoridades", al: () => lanzar("a") }, { t: "A los funcionarios", al: () => lanzar("f") }]); });

  while (MOTIVOS.a.length + MOTIVOS.f.length) {
    const l = await pedir(), M = l === "a" ? A : F, O = l === "a" ? F : A, m = MOTIVOS[l].shift(); tiros++; cartel.nodo.style.opacity = 0;
    await volar(M.cx, H * .8 - 44, 70);
    if (!m) { K.decir("Esa mesa ya te la devolvió. Prueba con la otra."); await K.espera(450); await volar(mx, my, 80); cartel.nodo.style.opacity = 1; continue; }
    M.alzan(m.n);
    const g = K.globo(M.cx, alto ? 208 : 172, [m.t, K.el("small", { texto: `Lo dijeron ${m.n} de ${M.gente.length}` })]);
    K.decir(tiros === 1 ? "Está caliente. La devuelven." : "También la devuelven.");
    await K.espera(1900);
    await volar(mx, my, 90);
    // El motivo queda colgado del lado acusado, con lo que ese lado dice de lo mismo.
    const k = l === "a" ? "f" : "a", d = K.el("div", { class: "papel", estilo: { [k === "a" ? "left" : "right"]: alto ? "1.5%" : "2%", top: (alto ? 21.5 + papeles[k] * 13 : 3 + papeles[k] * 15) + "%" } }, K.el("b", { texto: m.ac }), K.el("span", { texto: `En esta mesa lo dijo ${m.yo === 0 ? "nadie" : m.yo + " de " + O.gente.length}` }));
    papeles[k]++; K.escena.append(d); O.alzan(m.yo);
    await K.espera(900); g.quitar(); M.alzan(0);
    K.decir(m.yo ? `Al otro lado, solo ${m.yo} de ${O.gente.length} ve ese problema. Lánzala otra vez.` : "Al otro lado, nadie mencionó ese problema. Lánzala otra vez.");
    await K.espera(700); O.alzan(0); cartel.nodo.style.opacity = 1;
  }
  const u = await pedir(); cartel.quitar();
  await volar(mx + (u === "a" ? -1 : 1) * W * .13, H * .52, 70, 420);
  await volar(mx, H * .8 - (alto ? 6 : 14), 46, 480);
  K.decir("La papa cayó en la silla vacía. Nadie tenía claro a quién le tocaba.");
  await K.elegir(["Juntar las mesas"]);
  K.escena.querySelectorAll(".papel").forEach(n => { n.style.transition = "opacity .5s"; n.style.opacity = 0; setTimeout(() => n.remove(), 600); });
  const dx = alto ? 0 : 88;
  silla.setAttribute("opacity", 0);
  await K.animar(900, t => { A.g.setAttribute("transform", `translate(${dx * t} 0)`); F.g.setAttribute("transform", `translate(${-dx * t} 0)`); py = K.mezcla(H * .8 - 14, H * .8 - 40, t); pon(); });
  papa.querySelector(".vapor").setAttribute("opacity", 0);
  A.alzan(5); F.alzan(13);
  const c = K.globo(mx, alto ? 96 : 58, ["Las dos mesas piden transparencia", K.el("small", { texto: "5 de 7 autoridades y 13 de 13 funcionarios" })], "vivo centro"); c.nodo.style.cssText += "text-align:center;max-width:88%;font-size:1.0625rem";
  K.decir("Se culpan entre sí, y aun así comparten dos pedidos.");
  await K.elegir(["¿Cuál es el otro?"]);
  A.alzan(0); F.alzan(0); await K.espera(300); A.alzan(5); F.alzan(8);
  c.nodo.textContent = ""; c.nodo.append("Y explicaciones hechas a la medida", K.el("small", { texto: "5 de 7 autoridades y 8 de 13 funcionarios" }));
  K.decir("Por ahí proponemos empezar: conversar en la misma mesa antes de comprar la herramienta. Es una propuesta, todavía sin probar.");
  K.listo();
});
