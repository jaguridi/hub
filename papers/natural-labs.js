/* Dos antenas iguales. La izquierda la arma un equipo detrás de una cerca. La derecha la armas tú.
   Quedan idénticas. La diferencia aparece después, cuando hay que alinear otra cosa. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 540]), C = K.color, azar = K.azar(1963);
  const svg = K.dibujo("Dos bases en el desierto, de noche");
  const suelo = H * .74, E = alto ? .6 : 1, XS = alto ? [104, 296] : [250, 650], cy = suelo - 170 * E;
  svg.innerHTML = `<defs><linearGradient id="noche" x2="0" y2="1"><stop offset="0" stop-color="#04131c"/><stop offset="1" stop-color="#143f52"/></linearGradient><linearGradient id="alba" x2="0" y2="1"><stop offset="0" stop-color="#2d6f8a"/><stop offset="1" stop-color="#f0a878"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#noche)"/><rect id="dia" width="${W}" height="${H}" fill="url(#alba)" opacity="0"/>`;
  const dia = svg.querySelector("#dia"), estrellas = K.s("g"); svg.append(estrellas);
  for (let i = 0; i < 130; i++) estrellas.append(K.s("circle", { cx: azar() * W, cy: azar() * suelo * .95, r: .6 + azar() * azar() * 2, fill: "#fff", opacity: .35 + azar() * .6 }));
  const meta = K.s("g", { transform: `translate(${W / 2} ${H * .1})` }); meta.innerHTML = '<circle r="4" fill="#f4c64a"/><path d="M0-15v9M0 6v9M-15 0h9M6 0h9" stroke="#f4c64a" stroke-width="2" stroke-linecap="round"/>'; svg.append(meta);
  svg.append(K.s("path", { d: `M0 ${suelo - 26}L${W * .16} ${suelo - 74}L${W * .3} ${suelo - 30}L${W * .5} ${suelo - 62}L${W * .7} ${suelo - 24}L${W * .87} ${suelo - 84}L${W} ${suelo - 40}V${H}H0Z`, fill: "#5a3a3a", opacity: .75 }), K.s("rect", { y: suelo - 6, width: W, height: H, fill: "#7d5144" }));
  XS.forEach(x => svg.append(K.s("ellipse", { cx: x, cy: suelo + 14, rx: 92 * E, ry: 15 * E, fill: "#5e3b36" })));

  /* Una antena: un plato de tres gajos sobre un pedestal */
  const gajo = k => { const a0 = -90 + k * 120, a1 = a0 + 120, r = 84, p = a => `${(Math.cos(a * Math.PI / 180) * r).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * r).toFixed(1)}`; return `<path d="M0 0L${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}Z" fill="#e2f5f4" stroke="#8fb4ba" stroke-width="2.5"/>` + [30, 58].map(q => { const z = a => `${(Math.cos(a * Math.PI / 180) * q).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * q).toFixed(1)}`; return `<path d="M${z(a0)}A${q} ${q} 0 0 1 ${z(a1)}" fill="none" stroke="#b5cfd3" stroke-width="1.6"/>`; }).join(""); };
  function antena(x) {
    const g = K.s("g"), pie = K.s("g", { transform: `translate(${x} ${suelo + 10}) scale(${E})` }), plato = K.s("g");
    pie.innerHTML = '<path d="M-34 0l12-74h44l12 74Z" fill="#b9d2d6"/><path d="M-30-74h60v16h-60Z" fill="#8fb4ba"/><path d="M-26-58l10-52h32l10 52Z" fill="#d3e5e7"/>';
    const piezas = [0, 1, 2].map(k => { const p = K.s("g", { opacity: 0 }); p.innerHTML = gajo(k); plato.append(p); return p; });
    const centro = K.s("g", { opacity: 0 }); centro.innerHTML = '<path d="M-42-26L0-4L42-26M0 44V0" stroke="#5f8188" stroke-width="3" fill="none"/><circle r="9" fill="#5f8188"/>'; plato.append(centro);
    g.append(pie, plato); svg.append(g);
    const a = { x, pie, plato, piezas, centro, giro: 0, achata: 1 };
    a.pinta = () => plato.setAttribute("transform", `translate(${x} ${cy}) scale(${E}) rotate(${a.giro}) scale(1 ${a.achata})`);
    a.pinta(); pie.setAttribute("opacity", 0);
    return a;
  }
  const [A, B] = XS.map(antena);
  const nombre = (x, t) => K.globo(x, H - (alto ? 40 : 34), t, "calla centro");
  nombre(XS[0], "Consorcio 1"); nombre(XS[1], "Consorcio 2");
  K.escena.querySelectorAll(".globo").forEach(n => { n.style.fontSize = "1.0625rem"; });

  /* La aguja: marca cuánto falta para que una pieza quede derecha */
  function aguja(x, y) {
    const g = K.s("g", { transform: `translate(${x} ${y}) scale(${alto ? .82 : 1})` });
    g.innerHTML = '<path d="M-58 0A58 58 0 0 1 58 0Z" fill="#04161c" stroke="#e2f5f4" stroke-width="2.5"/><path d="M-8-52L0-40L8-52Z" fill="#f4c64a"/><path d="M-47-16l8 3M-32-37l5 7M47-16l-8 3M32-37l-5 7" stroke="#93b9be" stroke-width="2.5" stroke-linecap="round"/>';
    const n = K.s("path", { d: "M-3 0L0-42L3 0Z", fill: C.rosa }); g.append(n, K.s("circle", { r: 6, fill: C.hielo })); svg.append(g);
    return { nodo: g, marca(e) { n.setAttribute("transform", `rotate(${K.limita(e * 1.7, -80, 80)})`); n.setAttribute("fill", Math.abs(e) < 4 ? C.verde : C.rosa); }, quitar() { g.remove(); } };
  }
  // Girar algo hasta que quede derecho. f(e) lo dibuja con ese error. Se resuelve cuando se suelta alineado.
  function alinear(n, etiqueta, error, tolera, f, indica) {
    return new Promise(r => {
      let hecho = false, e = error;
      const ctl = K.deslizador(n, { etiqueta, min: -60, max: 60, valor: error, paso: 3, recorrido: alto ? 250 : 330, texto: v => Math.abs(v) < 4 ? "derecho" : `${Math.abs(Math.round(v))} grados a la ${v < 0 ? "izquierda" : "derecha"}`, libre: () => !hecho,
        cambia(v) { e = v; f(v); if (indica) indica.marca(v); },
        suelta() { if (hecho || Math.abs(e) > tolera) return; hecho = true; const e0 = e; K.animar(180, t => { f(e0 * (1 - t)); if (indica) indica.marca(e0 * (1 - t)); }).then(r); } });
      f(error); if (indica) indica.marca(error);
    });
  }

  /* 1. La izquierda se arma sola, detrás de una cerca */
  K.decir("Dos consorcios van a poner la misma antena en el desierto de Chile. Toca la primera base.");
  const base = K.s("rect", { x: XS[0] - 95 * E, y: cy - 90 * E, width: 190 * E, height: suelo + 40 - cy + 90 * E, fill: "transparent" }); svg.append(base);
  const p1 = K.pista(XS[0], suelo - 20); await K.toque(base, "Primera base"); p1.remove(); base.remove();
  const cerca = K.s("g"); const cw = 178 * E;
  cerca.innerHTML = `<rect x="${XS[0] - cw / 2}" y="${suelo - 70 * E}" width="${cw}" height="${84 * E}" fill="#0a2a33" opacity=".86"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${XS[0] - cw / 2 + i * cw / 8} ${suelo - 78 * E}V${suelo + 16}" stroke="#93b9be" stroke-width="3"/>`).join("") + `<path d="M${XS[0] - cw / 2} ${suelo - 60 * E}h${cw}" stroke="#93b9be" stroke-width="3"/>`;
  svg.append(cerca);
  const luces = [0, 1, 2].map(i => { const c = K.s("circle", { cx: XS[0] - 50 * E + i * 50 * E, cy: suelo - 34 * E, r: 5, fill: C.oro }); svg.append(c); return c; });
  const parar = K.bucle(t => luces.forEach((c, i) => c.setAttribute("cx", XS[0] + Math.sin(t * (1.6 + i * .5) + i * 2) * 62 * E)));
  K.decir("Llega un equipo completo desde afuera y levanta una cerca. Tócala, si quieres.");
  let toco = null, obra = true;
  K.tocable(cerca, "Cerca", () => { if (!obra) return; if (toco) toco.quitar(); toco = K.globo(XS[0], suelo - 84 * E, "Trabajo en curso. No pasar."); });
  await K.animar(500, t => A.pie.setAttribute("opacity", t)); await K.espera(500);
  for (const p of A.piezas) { await K.animar(420, t => p.setAttribute("opacity", t)); await K.espera(320); }
  A.centro.setAttribute("opacity", 1); await K.espera(500); parar(); luces.forEach(c => c.remove()); if (toco) toco.quitar(); obra = false;
  await K.animar(400, t => cerca.setAttribute("opacity", 1 - t)); cerca.remove();
  K.decir("Lista. Mantenerla también queda en manos de afuera.");
  await K.elegir(["Ir a la segunda base"]);

  /* 2. La derecha la armas tú */
  await K.animar(400, t => B.pie.setAttribute("opacity", t));
  const ag = aguja(alto ? XS[1] : W / 2, alto ? 178 : 232), errores = [-46, 38, -30], guias = ["Aquí falta gente de la zona: tú. Arrastra el panel hacia los lados hasta que la aguja quede en el triángulo.", "Bien. Otro panel, esta vez sin ayuda.", "El último."];
  for (let k = 0; k < 3; k++) {
    K.decir(guias[k]);
    const pz = B.piezas[k], dir = (-90 + k * 120 + 60) * Math.PI / 180;
    pz.setAttribute("opacity", 1);
    const p = k ? null : K.pista(XS[1] + 40 * E, cy); if (p) pz.addEventListener("pointerdown", () => p.remove(), { once: true });
    await alinear(pz, `Panel ${k + 1} de 3`, errores[k], [4, 5, 8][k], e => { const f = Math.abs(e) * .45; pz.setAttribute("transform", `translate(${Math.cos(dir) * f} ${Math.sin(dir) * f}) rotate(${e})`); }, ag);
    if (p) p.remove(); pz.classList.remove("arrastra"); pz.style.pointerEvents = "none"; pz.removeAttribute("tabindex");
  }
  B.centro.setAttribute("opacity", 1);
  await K.espera(300); ag.quitar();

  /* 3. Idénticas */
  K.decir("Las dos apuntan a la misma estrella. Desde lejos, nadie nota la diferencia.");
  await K.animar(1500, t => [A, B].forEach((a, i) => { a.giro = (i ? -24 : 24) * t; a.achata = 1 - .22 * t; a.pinta(); }));
  const rayos = K.s("path", { d: XS.map(x => `M${x} ${cy}L${W / 2} ${H * .1}`).join(""), stroke: C.oro, "stroke-width": 2, "stroke-dasharray": "3 8", opacity: 0 }); svg.append(rayos);
  await K.animar(600, t => rayos.setAttribute("opacity", t * .8));
  await K.elegir(["Pasan los años"]);

  /* 4. Al amanecer, otra cosa que alinear */
  await K.animar(1300, t => { dia.setAttribute("opacity", t); estrellas.setAttribute("opacity", 1 - t); rayos.setAttribute("opacity", .8 * (1 - t)); meta.setAttribute("opacity", 1 - t); [A, B].forEach(a => { const z = 1 - .52 * t, dx = (a === A ? -1 : 1) * (alto ? 34 : 116) * t; const m = `translate(${a.x * (1 - z) + dx} ${suelo * (1 - z)}) scale(${z})`; a.pie.parentNode.setAttribute("transform", m); }); });
  const panelSol = x => {
    const g = K.s("g", { transform: `translate(${x} ${suelo - 86 * E}) scale(${E * 1.15})` }), t = K.s("g");
    g.innerHTML = '<path d="M-5 0h10v88h-10Z" fill="#d3e5e7"/>'; t.innerHTML = `<rect x="-74" y="-40" width="148" height="56" rx="4" fill="#123f6b" stroke="#e2f5f4" stroke-width="3"/><path d="M-37-40v56M0-40v56M37-40v56M-74-12h148" stroke="#5e95c9" stroke-width="2"/><rect x="-80" y="-48" width="160" height="72" fill="transparent"/>`;
    g.append(t); svg.append(g); return t;
  };
  const S1 = panelSol(XS[0]), S2 = panelSol(XS[1]); S1.setAttribute("transform", "rotate(-26)"); S2.setAttribute("transform", "rotate(31)");
  K.decir("Años después hay que instalar paneles solares, y quedaron torcidos. Prueba con el de la izquierda.");
  const p4 = K.pista(XS[0], suelo - 90 * E); let g1 = null;
  await new Promise(r => {
    const no = () => { p4.remove(); S1.animate([{ rotate: "0deg" }, { rotate: "2deg" }, { rotate: "-2deg" }, { rotate: "0deg" }], 220); if (!g1) { g1 = K.globo(XS[0], suelo - 160 * E, "Aquí solo miraste. No hay con qué medir."); setTimeout(r, 1500); } };
    S1.style.cursor = "pointer"; S1.addEventListener("pointerdown", no); K.crear(S1, { tabindex: 0, role: "button", "aria-label": "Panel solar de la izquierda" }, []); S1.addEventListener("keydown", e => { if (/Arrow|Enter| /.test(e.key)) { e.preventDefault(); no(); } });
  });
  K.decir("Ahora el de la derecha.");
  const ag2 = aguja(XS[1], suelo - (alto ? 118 : 178));
  await alinear(S2, "Panel solar de la derecha", 31, 6, e => S2.setAttribute("transform", `rotate(${e})`), ag2);
  S2.classList.remove("arrastra");
  await K.espera(400);
  if (g1) g1.quitar();
  K.globo(W / 2, alto ? 96 : 92, ["¿Notaste que ya sabías?", K.el("small", { texto: "Eso es lo que se quedó en Chile." })], "vivo centro").nodo.style.cssText += "font-size:1.25rem;text-align:center";
  K.decir("Quién arma se decide antes de la obra. El convenio de 1963 con el observatorio europeo tardó 34 años en renegociarse.");
  K.listo();
});
