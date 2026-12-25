/* Cuarenta personas contra una ruleta. Quien juega apuesta si la gente, mirando a un avatar, le gana al azar.
   Porcentajes de acierto: tabla 1 del paper. s marca las diferencias que el estudio pudo distinguir de la suerte. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 540]), C = K.color;
  const DATOS = ["Edad", "Género", "Etnia", "Inglés nativo", "Peso", "Estatura"], AZAR = [19, 48, 24, 46, 9, 20];
  const CLIPS = [
    { t: "Mueve las manos sin desplazarse", c: "Solo gestos", v: [25, 48, 18, 54, 14, 15], s: [1, 0, 1, 1, 0, 0] },
    { t: "Se desplaza sin gesticular", c: "Solo desplazamiento", v: [20, 48, 20, 40, 14, 12], s: [0, 0, 0, 0, 1, 1] },
    { t: "Se mueve y gesticula", c: "Las dos cosas", v: [24, 44, 20, 43, 14, 17], s: [0, 0, 0, 0, 1, 0] }
  ];
  const quien = (c, d) => !CLIPS[c].s[d] ? 2 : CLIPS[c].v[d] > AZAR[d] ? 0 : 1; // 0 la gente, 1 la ruleta, 2 empate
  const svg = K.dibujo("Un avatar neutro: una cabeza y dos manos");
  document.head.append(K.el("style", { texto: `.grande { font: 900 ${alto ? 40 : 54}px "Doto"; font-variation-settings: "ROND" 100; } .sello { position: absolute; left: 50%; top: 50%; padding: .3rem 1rem; border: 4px solid currentColor; border-radius: 8px; background: rgba(4,26,33,.85); font-size: 1.75rem; font-weight: 700; transform: translate(-50%, -50%) rotate(-7deg); animation: sello .3s; z-index: 4; white-space: nowrap; } @keyframes sello { from { transform: translate(-50%, -50%) rotate(-7deg) scale(2.2); opacity: 0; } }` }));

  /* El avatar */
  const av = K.s("g"); av.innerHTML = '<ellipse class="som" cx="0" cy="150" rx="70" ry="11" fill="#020d11" opacity=".6"/><g class="cab"><rect x="-38" y="-46" width="76" height="86" rx="34" fill="#dfeef0"/><rect x="-32" y="-22" width="64" height="26" rx="13" fill="#0a2a33"/><path d="M-20-14h14" stroke="#64bbff" stroke-width="4" stroke-linecap="round"/></g><g class="m1"><rect x="-15" y="-17" width="30" height="34" rx="13" fill="#dfeef0"/><rect x="8" y="-12" width="9" height="18" rx="4.5" fill="#dfeef0"/></g><g class="m2"><rect x="-15" y="-17" width="30" height="34" rx="13" fill="#dfeef0"/><rect x="-17" y="-12" width="9" height="18" rx="4.5" fill="#dfeef0"/></g>';
  svg.append(av);
  const cab = av.querySelector(".cab"), m1 = av.querySelector(".m1"), m2 = av.querySelector(".m2");
  let clip = 0, ax = W / 2, ay = alto ? 190 : 200, ez = alto ? 1.05 : 1.25, fase = 0;
  const RIT = [[2.1, 1, 0], [1.5, .12, 1], [2.6, .9, .8]];
  K.bucle((t, dt) => {
    if (K.quieto) dt *= .25;
    const r = RIT[clip]; fase += dt * r[0]; const g = r[1], d = r[2], x = Math.sin(fase * .55) * 110 * d * (alto ? .6 : 1), y = Math.abs(Math.sin(fase * 2)) * 6 * d;
    av.setAttribute("transform", `translate(${ax + x * ez / 1.25} ${ay - y}) scale(${ez})`);
    cab.setAttribute("transform", `rotate(${Math.sin(fase * .8) * 7 * (.4 + g)} 0 40) translate(${Math.sin(fase * .5) * 5} 0)`);
    m1.setAttribute("transform", `translate(${-78 + Math.sin(fase * 1.3) * 24 * g} ${74 - (Math.sin(fase) + 1) * 40 * g}) rotate(${Math.sin(fase * 1.7) * 30 * g})`);
    m2.setAttribute("transform", `translate(${78 + Math.cos(fase * 1.1) * 24 * g} ${74 - (Math.sin(fase * 1.4 + 1) + 1) * 40 * g}) rotate(${Math.cos(fase * 1.3) * -30 * g})`);
  });
  const mover = (x, y, z) => { const a = ax, b = ay, c = ez; return K.animar(600, t => { ax = K.mezcla(a, x, t); ay = K.mezcla(b, y, t); ez = K.mezcla(c, z, t); }); };

  /* Dos grillas de cien puntos */
  const capa = K.s("g"); svg.append(capa);
  const azar = K.azar(40);
  async function grillas(c, d) {
    capa.textContent = "";
    const paso = alto ? 15.5 : 21, lado = paso * 9, ys = alto ? 345 : 170, xs = alto ? [28, 228] : [380, 650], vals = [CLIPS[c].v[d], AZAR[d]], tit = ["La gente", "La ruleta"], nums = [];
    const puntos = xs.map((x, k) => {
      const orden = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [orden[i], orden[j]] = [orden[j], orden[i]]; }
      const ps = Array.from({ length: 100 }, (_, i) => { const p = K.s("circle", { cx: x + (i % 10) * paso, cy: ys + Math.floor(i / 10) * paso, r: paso * .33, fill: C.linea }); capa.append(p); return p; });
      const num = K.s("text", { x: x - 6, y: ys - (alto ? 34 : 40), class: "grande", fill: k ? C.tenue : C.oro, texto: "0" }); nums.push(num);
      capa.append(num, K.s("text", { x: x - 5, y: ys - (alto ? 14 : 16), fill: C.hielo, "font-size": alto ? 14 : 16, texto: `${tit[k]} acierta, de 100` }));
      return orden.slice(0, vals[k]).map(i => ps[i]);
    });
    const max = Math.max(...vals);
    for (let n = 0; n < max; n++) { puntos.forEach((p, k) => { if (p[n]) { p[n].setAttribute("fill", k ? C.tenue : C.oro); nums[k].textContent = n + 1; } }); if (n % 2) await K.espera(max > 30 ? 34 : 60); }
  }

  /* Tres apuestas */
  const RONDAS = [[0, 1], [1, 5], [0, 0]], FR = ["le ganó a la ruleta", "perdió contra la ruleta", "empató con la ruleta"];
  let buenas = 0;
  K.decir("En el estudio, un avatar así repetía los movimientos de una persona real que hablaba. ¿Se puede adivinar cómo es?");
  await K.elegir(["Quiero apostar"]);
  await mover(alto ? 200 : 170, alto ? 118 : 215, alto ? .8 : 1);
  const PREG = ["su género", "su estatura", "su edad"];
  for (let n = 0; n < 3; n++) {
    const [c, d] = RONDAS[n]; clip = c; capa.textContent = "";
    const rot = K.globo(alto ? 200 : 170, alto ? 240 : 432, CLIPS[c].t, "calla centro"); rot.nodo.style.color = "var(--tenue)"; rot.nodo.style.maxWidth = "95%"; rot.mover(rot.x, rot.y);
    K.decir(`${n ? "Otro clip" : "40 personas ven este clip"}. Adivinan ${PREG[n]}. Una ruleta responde sin mirar. ¿Quién acierta más?`);
    const a = await K.elegir(["La gente", "La ruleta", "Empatan"]), q = quien(c, d);
    await grillas(c, d);
    const s = K.el("div", { class: "sello", texto: ["Gana la gente", "Gana la ruleta", "Empate"][q], estilo: { left: alto ? "50%" : "69%", top: alto ? "77%" : "53%", color: [C.oro, C.rosa, C.hielo][q] } }); K.escena.append(s);
    if (a === q) buenas++;
    const difer = Math.abs(CLIPS[c].v[d] - AZAR[d]);
    K.decir((a === q ? "Acertaste. " : "No esta vez. ") + (q === 2 ? (difer ? "La diferencia es tan chica que puede ser suerte." : "Aciertan exactamente lo mismo.") : q ? "Acertaron menos que el azar, y el estudio no explica por qué." : "Con la edad, los gestos sí dieron una pista."));
    await K.elegir([n < 2 ? "Otra apuesta" : "Ver las 18 pruebas"]);
    s.remove(); rot.quitar();
  }

  /* El tablero completo */
  capa.textContent = ""; await mover(alto ? 200 : 136, alto ? 82 : 210, alto ? .55 : .66);
  const x0 = alto ? 14 : 262, y0 = alto ? 190 : 92, cw = alto ? 90 : 142, ch = alto ? 52 : 57, tx = alto ? 100 : 150;
  CLIPS.forEach((c, j) => { const p = c.c.split(" "); capa.append(K.s("text", { x: x0 + tx + cw * j + cw / 2 - 4, y: y0 - 14, "text-anchor": "middle", fill: C.tenue, "font-size": alto ? 14.5 : 15, texto: alto ? ["Gestos", "Moverse", "Ambas"][j] : c.c })); });
  const cuenta = [0, 0, 0];
  for (let d = 0; d < 6; d++) {
    capa.append(K.s("text", { x: x0, y: y0 + d * ch + ch / 2 + 2, fill: C.hielo, "font-size": alto ? 14 : 17, texto: DATOS[d] }));
    for (let c = 0; c < 3; c++) {
      const q = quien(c, d); cuenta[q]++;
      const g = K.s("g", { opacity: 0 }, K.s("rect", { x: x0 + tx + cw * c, y: y0 + d * ch, width: cw - 8, height: ch - 8, rx: 7, fill: [C.oro, C.rosa, "#17434e"][q] }), K.s("text", { x: x0 + tx + cw * c + cw / 2 - 4, y: y0 + d * ch + ch / 2 + 2, "text-anchor": "middle", fill: q === 2 ? C.hielo : C.fondo, "font-size": alto ? 14.5 : 16, "font-weight": 600, texto: ["Gente", "Ruleta", "Empate"][q] }));
      capa.append(g); K.animar(250, t => g.setAttribute("opacity", t)); await K.espera(60);
    }
  }
  clip = 2;
  K.decir(`De 18 pruebas, ${cuenta[2]} fueron empate, ${cuenta[0]} las ganó la gente y ${cuenta[1]} la ruleta.`);
  await K.elegir(["¿Entonces el avatar me esconde?"]);
  K.decir("De otras personas, en clips de 30 segundos, casi siempre. De un algoritmo quizás no: otros estudios reconocen a un usuario ya conocido con más de 90 % de acierto. Es otra tarea y aquí no se probó.");
  K.listo();
});
