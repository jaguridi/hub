/* Mide lo que sí puedes mover. A escala de país, las palancas se devuelven: las sujeta otro.
   A escala de comuna, la misma mano sí puede con ellas. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 580]), C = K.color, azar = K.azar(346);
  const svg = K.dibujo("Un tablero con tres palancas");
  document.head.append(K.el("style", { texto: `
    .pregunta { position: absolute; transform: translateX(-50%); text-align: center; line-height: 1.25; font-size: ${alto ? ".8125rem" : "1rem"}; width: ${alto ? 31 : 21}%; }
    .pregunta b { display: block; font-size: ${alto ? ".9375rem" : "1.0625rem"}; }
    .cambio { animation: globo .5s; }` }));
  // Las 346 comunas de Chile, en una franja larga. Una sola es la tuya.
  const mapa = K.s("g"), cx = alto ? 200 : 118, alza = alto ? 0 : 20; let mia = null;
  for (let n = 0; n < 346; n++) {
    const f = Math.floor(n / (alto ? 35 : 8)), c = n % (alto ? 35 : 8), x = alto ? 24 + c * 10.4 : 60 + c * 13 + Math.sin(f * .35) * 9, y = alto ? 20 + f * 10 : alza + 14 + f * 10.3;
    const p = K.s("circle", { cx: x, cy: y, r: 3.2, fill: C.linea }); mapa.append(p);
    if (n === (alto ? 155 : 148)) { mia = { x, y, p }; p.setAttribute("fill", C.oro); p.setAttribute("r", 5); }
  }
  svg.append(mapa);
  const TITULO = ["Examen de IA para un país", "Índice de IA para una comuna"];
  const titulo = K.globo(alto ? W / 2 : 560, alto ? 156 : 50, TITULO[0], "centro calla"); titulo.nodo.style.fontSize = alto ? "1.0625rem" : "1.1875rem"; titulo.nodo.style.maxWidth = "90%";
  const PAL = [
    { n: "Reglas", pais: "¿Hay leyes sobre IA?", comuna: alto ? "¿Hay normas propias de ética y datos?" : "¿Hay normas internas de ética, datos y compras?", sujeta: "Las leyes las hace el Congreso.", halla: alto ? "Faltaba un encargado de datos." : "Faltaba un encargado formal de datos." },
    { n: "Dinero", pais: "¿Cuánto se invierte en investigación?", comuna: alto ? "¿Presupuesto fijo o piloto suelto?" : "¿La IA tiene presupuesto fijo o es un piloto suelto?", sujeta: "Esa cifra es de todo el país.", halla: alto ? "El informe no da la respuesta." : "Pregunta útil. El informe no publica la respuesta." },
    { n: "Infraes\u00ADtructura", pais: "¿Qué conectividad tiene el país?", comuna: alto ? "¿La usan pocas oficinas o todas?" : "¿La usan unas pocas oficinas o todo el municipio?", sujeta: "La red nacional no depende de ti.", halla: alto ? "La usaban unos pocos grupos." : "Se usaba en unos pocos grupos, y eso limitaba su alcance." }
  ];
  const y0 = alto ? 412 : 330, y1 = alto ? 215 : 110, alt = y0 - y1;
  let escala = 0, intentos = 0, seguir = null, globo = null;
  PAL.forEach((p, i) => {
    const x = alto ? 72 + i * 128 : 340 + i * 215;
    p.x = x; p.v = 0;
    p.riel = K.s("rect", { x: x - 5, y: y1, width: 10, height: alt, rx: 5, fill: C.linea });
    p.lleno = K.s("rect", { x: x - 5, y: y0, width: 10, height: 0, rx: 5, fill: C.oro });
    p.muelle = K.s("path", { fill: "none", stroke: C.tenue, "stroke-width": 2.5, "stroke-linecap": "round" });
    p.mango = K.s("g", {}, K.s("rect", { x: x - 40, y: -20, width: 80, height: 40, rx: 20, fill: C.hielo }), K.s("path", { d: `M${x - 13}-5h26M${x - 13} 5h26`, stroke: C.fondo, "stroke-width": 3, "stroke-linecap": "round" }));
    svg.append(p.riel, p.lleno, p.muelle, p.mango);
    p.texto = K.el("div", { class: "pregunta", estilo: { left: x / W * 100 + "%", top: (y0 + (alto ? 28 : 32)) / H * 100 + "%" } }, K.el("b", { texto: p.n }), K.el("span", { texto: p.pais }));
    K.escena.append(p.texto);
    p.pinta = () => {
      const y = y0 - p.v * alt; p.mango.setAttribute("transform", `translate(0 ${y})`);
      p.lleno.setAttribute("y", y); p.lleno.setAttribute("height", y0 - y); p.lleno.style.opacity = escala ? 1 : .3;
      let d = ""; // un resorte que tira hacia abajo mientras la escala es la del país
      if (!escala) { const n = 9, z = 12; d = `M${x + 26} ${y0 + 14}`; for (let k = 0; k <= n; k++) d += `L${x + 26 + (k % 2 ? z : -z) * .7} ${K.mezcla(y0 + 10, y + 22, k / n).toFixed(1)}`; }
      p.muelle.setAttribute("d", p.v > .02 ? d : "");
    };
    p.control = K.deslizador(p.mango, {
      etiqueta: p.n, min: 0, max: 100, valor: 0, paso: 12, eje: "y", recorrido: alt, texto: v => Math.round(v) + " de 100", libre: () => !!seguir && !p.listo && !p.vuelve,
      cambia(v) {
        // A escala de país cuesta cada vez más y nunca llega arriba.
        p.v = escala ? v / 100 : .42 * (1 - Math.exp(-v / 45));
        p.pinta();
        if (escala && v >= 96) termina(p);
      },
      suelta() { if (escala || p.vuelve) return; if (p.v > .06) devuelve(p); else { p.control.poner(0); p.v = 0; p.pinta(); } }
    });
    p.pinta();
  });
  async function devuelve(p) {
    const v0 = p.v; p.vuelve = true; intentos++;
    if (globo) globo.quitar();
    globo = K.globo(p.x, y0 - v0 * alt - 26, p.sujeta);
    await K.animar(750, t => { p.v = Math.abs(v0 * Math.exp(-4.5 * t) * Math.cos(t * 13)); if (t === 1) p.v = 0; p.pinta(); }, t => t);
    p.control.poner(0); p.vuelve = false;
    if (seguir) seguir();
  }
  function termina(p) {
    p.listo = true; p.v = 1; p.pinta();
    p.mango.classList.remove("arrastra"); p.mango.querySelector("rect").setAttribute("fill", C.oro);
    p.texto.lastChild.textContent = p.halla; p.texto.lastChild.style.color = C.oro; p.texto.classList.add("cambio");
    seguir();
  }

  K.decir("Gobiernas una comuna. Un examen nacional mide si está lista para la IA. Sube las tres palancas.");
  const pista = K.pista(PAL[0].x, y0);
  await new Promise(r => { seguir = () => { pista.remove(); if (intentos >= 2) r(); else K.decir("Se devolvió. Prueba con otra."); }; });
  await K.espera(500);
  K.decir("Ninguna se queda arriba: las sujeta otro. ¿Y si cambias la escala de la pregunta?");
  await K.elegir(["Preguntar a escala de comuna"]);
  if (globo) globo.quitar();
  K.decir("Las mismas tres palancas, con preguntas para una comuna.");
  PAL.forEach(p => { p.v = 0; p.pinta(); });
  await K.animar(1300, t => {
    const z = 1 + t * t * 26;
    mapa.setAttribute("transform", `translate(${mia.x * (1 - z) + (alto ? 200 - mia.x : 118 - mia.x) * t} ${mia.y * (1 - z) + (alto ? 70 - mia.y : 250 - mia.y) * t}) scale(${z})`);
    mapa.childNodes.forEach(n => { if (n !== mia.p) n.setAttribute("opacity", 1 - Math.min(1, t * 1.6)); });
    mia.p.setAttribute("r", K.mezcla(5, alto ? 2 : 3.1, t));
  });
  if (globo) globo.quitar();
  escala = 1; titulo.decir(TITULO[1]);
  PAL.forEach(p => { p.texto.lastChild.textContent = p.comuna; p.texto.classList.remove("cambio"); void p.texto.offsetWidth; p.texto.classList.add("cambio"); p.pinta(); });
  K.decir("Ahora súbelas otra vez.");
  await new Promise(r => { seguir = () => { const n = PAL.filter(p => p.listo).length; if (n === 3) r(); else K.decir(n === 1 ? "Se quedó arriba. Y mostró algo que se puede arreglar." : "Falta una."); }; });
  seguir = null;
  await K.espera(900);
  // La comuna se abre: 173 vecinos en diez mesas.
  const gente = K.s("g"), mx = alto ? 200 : 118, my = alto ? 70 : 250, puntos = [];
  svg.append(gente);
  for (let m = 0; m < 10; m++) {
    const n = m < 3 ? 18 : 17, ex = alto ? 48 + (m % 5) * 76 : 78 + (m % 2) * 88, ey = alto ? 36 + Math.floor(m / 5) * 70 : 58 + Math.floor(m / 2) * 96;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, r = alto ? 23 : 28, c = K.s("circle", { cx: mx, cy: my, r: 3.4, fill: C.oro }); gente.append(c); puntos.push([c, ex + Math.cos(a) * r, ey + Math.sin(a) * r]); }
  }
  const disco = mia.p; K.animar(500, t => disco.setAttribute("opacity", 1 - t));
  await K.animar(1100, t => puntos.forEach(q => { q[0].setAttribute("cx", K.mezcla(mx, q[1], t)); q[0].setAttribute("cy", K.mezcla(my, q[2], t)); }));
  K.decir("Nada cambió en tu comuna. Cambió la pregunta. Las Condes lo hizo en 2023, y escuchó a 1.564 personas en una encuesta y a 173 vecinos en diez mesas.");
  K.listo();
});
