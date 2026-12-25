/* Prohibir la IA no la apaga. El panel dice cero y la luz de la sala lo tapa todo.
   Al apagarla se ve lo que siguió ocurriendo. Las cantidades de la oficina son inventadas. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 560]), C = K.color;
  const svg = K.dibujo("Una oficina pública con 24 escritorios");
  document.head.append(K.el("style", { texto: `.numero { font: 900 ${alto ? 40 : 56}px "Doto"; font-variation-settings: "ROND" 100; } .brillo { transition: opacity .5s; } .pant { transition: fill .4s; } .cuerda { cursor: grab; }` }));
  svg.innerHTML = `<defs><radialGradient id="cel"><stop offset="0" stop-color="#fb7aa0" stop-opacity=".95"/><stop offset=".4" stop-color="#fb7aa0" stop-opacity=".35"/><stop offset="1" stop-color="#fb7aa0" stop-opacity="0"/></radialGradient>
    <radialGradient id="ok"><stop offset="0" stop-color="#f4c64a" stop-opacity=".9"/><stop offset=".4" stop-color="#f4c64a" stop-opacity=".3"/><stop offset="1" stop-color="#f4c64a" stop-opacity="0"/></radialGradient></defs>`;
  const sala = K.s("rect", { width: W, height: H, fill: "#1f4d58" }); svg.append(sala);
  const cols = alto ? 4 : 6, gx = alto ? 92 : 104, gy = alto ? 66 : 104, x0 = alto ? 62 : 74, y0 = alto ? 152 : 74;
  // Quién usa IA y para qué. d: analizar datos, la tarea donde el estudio encontró menos calidad.
  const USOS = { 1: "Resumir un informe de 80 páginas", 3: "Redactar una respuesta", 6: "Buscar una norma", 8: "Analizar una planilla de datos", 10: "Resumir comentarios de vecinos", 13: "Redactar un correo difícil", 14: "Resumir una ley", 17: "Analizar una encuesta", 19: "Buscar un trámite parecido", 20: "Redactar un acta", 22: "Resumir una reunión" };
  const mesas = Array.from({ length: 24 }, (_, i) => {
    const x = x0 + (i % cols) * gx, y = y0 + Math.floor(i / cols) * gy, g = K.s("g", { transform: `translate(${x} ${y}) scale(${alto ? .78 : 1})` });
    const luz = K.s("circle", { class: "brillo", cy: 30, r: 46, fill: "url(#cel)", opacity: 0 }), fono = K.s("rect", { class: "brillo", x: -7, y: 22, width: 14, height: 22, rx: 3, fill: "#ffd9e4", opacity: 0 });
    const pant = K.s("rect", { class: "pant", x: -17, y: -30, width: 34, height: 22, rx: 3, fill: "#2f6f7d" });
    g.append(luz, K.s("rect", { x: -38, y: -10, width: 76, height: 26, rx: 4, fill: "#d8a05d", class: "madera" }), pant, K.s("path", { d: "M-20 54v-14q0-14 20-14t20 14v14Z", fill: "#0d3540" }), K.s("circle", { cy: 16, r: 12, fill: ["#7a4b2f", "#3b2a22", "#a8744f", "#20262b"][i * 7 % 4] }), fono);
    svg.append(g);
    return { i, x, y, g, luz, fono, pant, uso: USOS[i], registrado: false };
  });
  const usan = mesas.filter(m => m.uso);
  const px = alto ? 0 : 664, pared = K.s("rect", { x: px, y: 0, width: alto ? W : W - px, height: alto ? 108 : H, fill: "#0a2a33" });
  const num = K.s("text", { x: alto ? 20 : px + 30, y: alto ? 60 : 104, class: "numero", fill: C.oro, texto: "9" });
  const rot = K.s("text", { x: alto ? 20 : px + 30, y: alto ? 84 : 134, fill: C.hielo, "font-size": alto ? 14 : 17, texto: "usos de IA registrados" });
  const nota = K.s("text", { x: alto ? 20 : px + 30, y: alto ? 101 : 160, fill: C.tenue, "font-size": alto ? 14.5 : 15, texto: "Panel de la jefatura" });
  svg.append(pared, num, rot, nota);
  const cuadroOscuro = K.s("rect", { width: W, height: H, fill: "#020d11", opacity: 0, "pointer-events": "none" });
  // La oscuridad queda debajo de los brillos: se pinta sobre la sala, y los brillos se copian encima.
  svg.append(cuadroOscuro);
  const encima = K.s("g"); svg.append(encima);
  const panel = (n, t) => { num.textContent = n; if (t) nota.textContent = t; };
  const nueve = usan.slice(0, 9); nueve.forEach(m => { m.registrado = true; m.pant.setAttribute("fill", C.oro); });

  K.decir("Diriges esta oficina. El panel muestra 9 usos de IA y te preocupan los errores. ¿Qué haces?");
  await K.elegir(["Prohibir la IA"]);
  for (const m of nueve) { m.registrado = false; m.pant.setAttribute("fill", "#2f6f7d"); panel(usan.filter(z => z.registrado).length); await K.espera(110); }
  panel(0, "Orden cumplida"); num.setAttribute("fill", C.verde);
  await K.espera(900);
  K.decir("Cero usos. Todo en orden. Es tarde: apaga la luz y vete.");
  // El interruptor de la pared
  const ix = alto ? 330 : px + 118, iy = alto ? 56 : 300, llave = K.s("g", { transform: `translate(${ix} ${iy})` });
  llave.append(K.s("rect", { x: -34, y: alto ? -40 : -52, width: 68, height: alto ? 80 : 104, rx: 10, fill: "#e2f5f4" })); const tecla = K.s("rect", { x: -17, y: alto ? -26 : -34, width: 34, height: alto ? 26 : 34, rx: 5, fill: "#2a5b66" }); llave.append(tecla); svg.append(llave);
  const pista = K.pista(ix, iy);
  await K.toque(llave, "Apagar la luz"); pista.remove();
  tecla.setAttribute("y", 0);
  llave.classList.remove("toca"); llave.removeAttribute("tabindex");
  usan.forEach(m => { const g = K.s("g", { transform: m.g.getAttribute("transform") }); g.append(m.luz, m.fono); encima.append(g); m.brillo = g; });
  await K.animar(350, t => cuadroOscuro.setAttribute("opacity", .86 * t));
  await K.espera(450);
  for (const m of usan) { m.luz.setAttribute("opacity", 1); m.fono.setAttribute("opacity", 1); await K.espera(80); }
  K.decir("Bajo los escritorios brillan teléfonos. Toca algunos.");
  let globo = null, leidos = 0;
  const leer = (m, extra) => { if (globo) globo.quitar(); globo = K.globo(m.x, m.y + (m.y < H * .45 ? 46 : -6), [m.uso, K.el("small", { texto: extra })], m.y < H * .45 ? "debajo" : ""); };
  await new Promise(r => {
    usan.forEach(m => K.tocable(m.brillo, "Mirar este teléfono", () => { leer(m, "Desde su cuenta personal"); if (!m.leido) { m.leido = true; leidos++; } if (leidos === 1) K.decir("Trabajo de la oficina, en una cuenta que nadie revisa. Mira otro."); if (leidos === 3) r(); }));
  });
  await K.espera(1500);
  K.decir("El panel sigue diciendo cero. Prender la luz no cambia nada: hay que cambiar la orden.");
  await K.elegir(["Levantar la prohibición"]);
  if (globo) { globo.quitar(); globo = null; }
  await K.animar(600, t => cuadroOscuro.setAttribute("opacity", .86 - .5 * t)); tecla.setAttribute("y", alto ? -26 : -34);
  num.setAttribute("fill", C.oro); panel(0, "Panel de la jefatura");

  const registra = async lista => { for (const m of lista) { m.registrado = true; m.luz.setAttribute("fill", "url(#ok)"); m.fono.setAttribute("fill", "#fff3cf"); m.pant.setAttribute("fill", C.oro); panel(usan.filter(z => z.registrado && !z.fuera).length); await K.espera(170); } };
  K.decir("Ahora prueba otra cosa. ¿Por dónde partes?");
  const PASOS = [
    { t: "Preguntar sin castigar", n: 4, d: "Cuatro personas cuentan para qué la usan. Ya sabes algo que antes no sabías." },
    { t: "Ofrecer una herramienta autorizada", n: 5, d: "Cinco personas dejan su cuenta personal. Los datos vuelven a la oficina." }
  ];
  const pend = PASOS.slice(), cola = usan.filter((m, i) => i !== 4 && i !== 9);
  while (pend.length) { const n = await K.elegir(pend.map(p => p.t)), p = pend.splice(n, 1)[0]; await registra(cola.splice(0, p.n)); K.decir(p.d); await K.espera(1500); }
  await K.elegir(["Probar tarea por tarea"]);
  const bien = usan.filter(m => m.registrado && /Resumir/.test(m.uso)), mal = usan.filter(m => m.registrado && /Analizar/.test(m.uso));
  K.decir("En un estudio con funcionarios, comprender documentos salió mejor: 17 % más de calidad en 34 % menos tiempo.");
  bien.forEach(m => m.luz.setAttribute("r", 62)); if (bien[0]) leer(bien[1] || bien[0], "Aquí ayuda. Sigue.");
  await K.elegir(["¿Y en las otras tareas?"]);
  bien.forEach(m => m.luz.setAttribute("r", 46));
  K.decir("Analizar datos salió peor: 12 % menos de calidad. Esa tarea vuelve a hacerse a mano.");
  if (mal[0]) leer(mal[0], "Aquí no ayudó. Se apaga.");
  mal.forEach(m => { m.fuera = true; m.luz.setAttribute("opacity", 0); m.fono.setAttribute("opacity", 0); m.pant.setAttribute("fill", "#2f6f7d"); });
  panel(usan.filter(z => z.registrado && !z.fuera).length);
  await K.espera(3200); if (globo) globo.quitar();
  await K.animar(700, t => cuadroOscuro.setAttribute("opacity", .36 * (1 - t)));
  nota.textContent = "Y dos que aún no lo cuentan";
  K.decir("El panel ya no dice cero. Dice algo más parecido a la verdad, y con eso se puede decidir.");
  K.listo();
});
