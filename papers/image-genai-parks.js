/* ¿Quién pidió esa fuente? La persona tiene el botón que al equipo le faltaba: preguntarle a la imagen. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 520], [400, 520]), P = window.PARQUE;
  const suelo = H * (alto ? 0.4 : 0.42);
  const estilo = K.el("style", { texto: `
    .cosa { transition: opacity .3s; }
    .nadie, .nadie * { fill: none !important; stroke: #93b9be !important; stroke-width: 1.8 !important; stroke-dasharray: 3 4 !important; opacity: 1 !important; }
    .nadie .zona { stroke: none !important; fill: transparent !important; }
    rect.nadie { fill: #041a21 !important; stroke: none !important; }
    .pedido { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; gap: .9rem; padding: 1.25rem clamp(1.1rem, 6%, 4rem); }
    .pedido p { max-width: 38rem; line-height: 1.35; transition: opacity .3s; }
    .pedido b { display: block; font-size: .875rem; font-weight: 500; color: var(--tenue); }
    .pedido .no { opacity: .28; }` });
  document.head.append(estilo);

  const CAPAS = [
    ["Ambiente", "Un parque para perros, una gran avenida de árboles que lleva a un prado abierto donde jugar con perros y trotar."],
    ["Actividades", "Gente que trota y pasea perros. Personas de origen hispano sentadas juntas, conversando."],
    ["Objetos", "Bancas limpias de madera o piedra, señales con las reglas del parque para perros y puestos de comida mexicana que venden tacos."],
    ["Lugar", "Los Ángeles."]
  ];
  // [dibujo, x, y, escala, frase del pedido o null, hueco, nombre]. Las posiciones van en fracciones de la escena.
  const G = alto ? 1 : 1.4;
  const una = [
    ["avenida", .5, .5, alto ? .95 : 1.9, "una gran avenida de árboles", "¿De qué especie? Eso no lo dijo nadie.", "los árboles"],
    ["farola", .2, .66, G, null, "", "la farola"],
    ["fuente", .5, .72, 1.15 * G, null, "", "la fuente"],
    ["perro", .73, .74, 1.1 * G, "jugar con perros", "¿De qué raza y tamaño? Quedó a elección de la máquina.", "el perro"],
    ["perro", .3, .87, 1.25 * G, "jugar con perros", "¿Cuántos? El pedido no lo dice.", "otro perro"],
    ["flores", .84, .9, 1.2 * G, null, "", "las flores"],
    ["reja", .15, .93, alto ? .8 : 1.35, null, "", "la reja"]
  ];
  const dos = [
    ["ciudad", .5, suelo / H + .005, alto ? 1 : 1.7, "Los Ángeles", "Una ciudad entera cabe en dos palabras.", "la ciudad"],
    ["palmera", .08, .58, .8 * G, null, "", "la palmera"],
    ["avenida", .5, .53, alto ? .85 : 1.75, "una gran avenida de árboles", "¿De qué especie? Eso no lo dijo nadie.", "los árboles"],
    ["trota", alto ? .5 : .57, .66, .85 * G, "gente que trota", "¿De qué edad? ¿Con qué ropa? No está escrito.", "quien trota"],
    ["columpios", .87, .64, .8 * G, null, "", "los columpios"],
    ["farola", alto ? .2 : .25, .67, .8 * G, null, "", "la farola"],
    ["puesto", alto ? .76 : .72, .78, G, "puestos de comida mexicana que venden tacos", "Pedido, sí. El color del toldo, no.", "el puesto de tacos"],
    ["fuente", alto ? .44 : .5, .78, .9 * G, null, "", "la fuente"],
    ["paseo", alto ? .14 : .13, .82, G, "gente que pasea perros", "¿Cómo es esa persona? La imagen decidió.", "quien pasea"],
    ["cartel", alto ? .93 : .9, .88, G, "señales con las reglas", "¿En qué idioma? Nadie lo dijo.", "la señal"],
    ["banca", alto ? .38 : .33, .95, G, "bancas limpias de madera o piedra", "¿Dónde ponerlas? Eso quedó abierto.", "la banca"],
    ["grupo", alto ? .7 : .6, .965, G, "personas de origen hispano sentadas juntas", "¿Y qué aspecto tienen? Piensa quién decidió eso.", "el grupo que conversa"]
  ];

  const hoja = K.el("div", { class: "pedido" }, CAPAS.map((c, n) => K.el("p", { class: n ? "no" : "" }, K.el("b", { texto: c[0] }), c[1])));
  let svg = null, cosas = [], globo = null, preguntas = 0, avisar = null;

  function preguntar(c) {
    if (globo) globo.quitar();
    preguntas++;
    c.preguntada = true;
    const caja = c.nodo.getBBox(), x = c.x + (caja.x + caja.width / 2) * c.e, y = c.y + caja.y * c.e;
    if (c.frase) globo = K.globo(x, y - 4, [`Venía en el pedido: «${c.frase}».`, K.el("small", { texto: c.hueco })]);
    else {
      c.nodo.classList.add("nadie");
      globo = K.globo(c.cielo ? W / 2 : x, c.cielo ? 74 : y - 4, c.cielo ? "Una tarde despejada. Nadie dijo a qué hora." : "Nadie lo pidió. Algo había que poner ahí.");
    }
    if (avisar) avisar();
  }
  async function dibujar(lista) {
    if (svg) svg.remove();
    if (globo) { globo.quitar(); globo = null; }
    preguntas = 0; cosas = [];
    svg = K.dibujo("Un parque dibujado a partir del pedido. Toca cada cosa para preguntarle por qué está ahí.");
    const f = P.fondo(K, svg, suelo, true), sol = K.s("circle", { cx: W * .8, cy: suelo * .62, r: alto ? 20 : 34, fill: "#ffe2a0" });
    svg.insertBefore(sol, f.prado);
    const camino = K.s("path", { d: `M${W * .47} ${suelo + 4}C${W * .47} ${H * .62} ${W * .36} ${H * .8} ${W * .3} ${H}H${W * .72}C${W * .66} ${H * .8} ${W * .53} ${H * .62} ${W * .53} ${suelo + 4}Z`, fill: "#c9b48a", opacity: .5 });
    svg.append(camino);
    const cielo = { nodo: f.cielo, cielo: true, x: 0, y: 0, e: 1, nombre: "el cielo de la tarde" };
    cosas.push(cielo);
    lista.forEach(a => {
      const c = { x: a[1] * W, y: a[2] * H, e: a[3], frase: a[4], hueco: a[5], nombre: a[6] };
      c.nodo = P.poner(K, a[0], c.x, c.y, .001, "cosa");
      cosas.push(c); svg.append(c.nodo);
    });
    sol.style.pointerEvents = "none";
    for (const c of cosas.slice(1)) {
      K.animar(380, t => c.nodo.setAttribute("transform", `translate(${c.x} ${c.y}) scale(${c.e * t} ${c.e * t * (1 + .12 * Math.sin(t * Math.PI))})`));
      await K.espera(95);
    }
    await K.espera(420);
    cosas.forEach(c => {
      // Una zona invisible hace más fácil tocar lo chico.
      const b = c.nodo.getBBox();
      if (!c.cielo) c.nodo.prepend(K.s("rect", { x: b.x - 6, y: b.y - 6, width: b.width + 12, height: b.height + 12, fill: "transparent", class: "zona" }));
      K.tocable(c.nodo, "Preguntar por " + c.nombre, () => preguntar(c));
    });
    return camino;
  }
  // Espera hasta que se haya preguntado lo suficiente, con al menos dos cosas que nadie pidió.
  const suficientes = (n, sin) => new Promise(r => {
    avisar = () => {
      const u = cosas.filter(c => c.preguntada);
      if (u.length >= n && u.filter(c => !c.frase).length >= sin) { avisar = null; r(); }
    };
  });

  K.escena.append(hoja);
  K.decir("Este es un pedido real para una IA que dibuja parques. Partamos solo con la primera parte.");
  await K.elegir(["Dibujar"]);
  hoja.remove();
  K.decir("Dibujando…");
  await dibujar(una);
  K.decir("Quedó lindo. Ahora toca cualquier cosa y pregúntale: ¿por qué estás aquí?");
  const p1 = K.pista(.5 * W, .66 * H);
  const primera = suficientes(1, 0); await primera; p1.remove();
  await suficientes(3, 2);
  K.decir("Había cosas que nadie pidió. Quizás faltaba detalle. Démosle el pedido completo.");
  await K.elegir(["Usar el pedido completo"]);
  if (globo) { globo.quitar(); globo = null; }
  svg.style.display = "none";
  K.escena.append(hoja);
  for (const p of hoja.children) { p.classList.remove("no"); await K.espera(260); }
  await K.elegir(["Dibujar"]);
  hoja.remove();
  K.decir("Dibujando…");
  await dibujar(dos);
  K.decir("Ahora está casi todo lo pedido. Pregunta otra vez. ¿Queda algo sin dueño?");
  await suficientes(4, 2);
  if (globo) await K.espera(1500);
  K.decir("Por más que detalles, la imagen siempre llega completa. Mira la misma imagen de las dos formas.");
  const honesta = si => {
    if (globo) { globo.quitar(); globo = null; }
    cosas.forEach(c => c.nodo.classList.toggle("nadie", si && !c.frase));
  };
  await new Promise(r => {
    const b = K.botones([
      { t: "Imagen pulida", pulsado: false, al() { cambia(false); } },
      { t: "Imagen honesta", pulsado: false, al() { cambia(true); } }
    ]);
    let vistas = 0;
    function cambia(si) {
      honesta(si);
      b[0].setAttribute("aria-pressed", String(!si)); b[1].setAttribute("aria-pressed", String(si));
      vistas |= si ? 2 : 1;
      K.decir(si ? "En punteado, todo lo que nadie pidió." : "Esta es la que suelen mostrarte.");
      if (vistas === 3) setTimeout(r, 1800);
    }
  });
  await K.elegir(["Entendido"]);
  honesta(true);
  K.decir("Al equipo le faltaba justo ese botón: poder preguntarle a la imagen por qué puso cada cosa.");
  K.listo();
});
