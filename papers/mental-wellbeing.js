/* La fila de reclamos. El producto no cambia: cambia el letrero de la puerta, y con él a quién se atiende primero.
   Prioridades: tabla 2 del paper. 0 primero, 1 después, 2 al final. Orden de letreros: suplemento, yoga, medicamento, atención primaria. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 640]), C = K.color;
  const LETREROS = [["Suplemento", "Vitaminas para el ánimo"], ["Clase de yoga", "Un momento para ti"], ["Medicamento sin receta", "Alivio para la ansiedad"], ["Atención primaria", "Consulta de salud mental"]];
  const CORTOS = ["Su consejo me hizo daño", "Lo usé un mes y sigo igual", "Dejé de ir a un profesional", "Ya casi no veo a mis amigos", "Creí que bastaba respirar", "En mi casa no podemos usarlo", "Me respondió algo hiriente"];
  const RECLAMOS = [
    ["Lo que me aconsejó me hizo daño", [1, 1, 0, 0]], ["Lo usé un mes y sigo igual", [2, 2, 0, 0]], ["Por usarlo dejé de pedir hora con un profesional", [0, 0, 1, 2]], ["Ya casi no veo a mis amigos", [0, 0, 1, 1]],
    ["Me hizo creer que todo se arregla respirando", [0, 0, 2, 2]], ["En mi casa no tenemos cómo usarlo", [1, 1, 0, 0]], ["Me respondió algo hiriente", [1, 1, 2, 2]]
  ];
  document.head.append(K.el("style", { texto: `
    .caso { position: absolute; display: grid; grid-template-columns: auto 1fr; gap: .5rem; align-items: center; width: ${alto ? "96%" : "21.6%"}; min-height: ${alto ? "7.6%" : "15%"}; padding: ${alto ? ".15rem .55rem" : ".35rem .55rem"}; border: 2px solid transparent; border-radius: 10px; background: #17434e; color: var(--hielo); font: inherit; font-size: .9375rem; line-height: 1.22; text-align: left; transition: left .7s cubic-bezier(.4,0,.2,1), top .7s cubic-bezier(.4,0,.2,1), background .3s; }
    button.caso { cursor: pointer; } .caso svg { width: ${alto ? "1.35rem" : "1.9rem"}; } .caso.elegido { background: #f4c64a; color: #06222b; } .caso.bien { border-color: #4fd6a8; } .caso:focus-visible { outline: 3px solid #e2f5f4; outline-offset: 2px; } .caso.crisis { background: #fb7aa0; color: #06222b; }
    .turno { position: absolute; font-weight: 600; color: var(--tenue); font-size: ${alto ? ".8125rem" : "1rem"}; line-height: 1.3; transition: opacity .4s; }
    .puerta { position: absolute; left: ${alto ? "2.5%" : "2.5%"}; top: ${alto ? "1.8%" : "5%"}; width: ${alto ? "95%" : "25%"}; ${alto ? "display:flex; align-items:center; gap:.8rem;" : ""} }
    .letrero { padding: .5rem .8rem; border-radius: 8px; background: #e2f5f4; color: #06222b; font-size: 1.125rem; font-weight: 700; line-height: 1.15; text-align: center; ${alto ? "flex:1;" : ""} } .letrero small { display: ${alto ? "none" : "block"}; font-size: .8125rem; font-weight: 400; } .letrero.gira { animation: gira .5s; } @keyframes gira { 50% { transform: rotateX(90deg); } }` }));
  const cara = (i, c) => `<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M3 44v-6q0-14 17-14t17 14v6Z" fill="${c || ["#2f7f92", "#8a6fb0", "#4c8b74", "#c0664f", "#3f6f8f", "#b08a3c", "#6f8f3f"][i % 7]}"/><circle cx="20" cy="14" r="10" fill="${["#7a4b2f", "#c98e62", "#e0ac7d", "#a8744f"][i * 3 % 4]}"/></svg>`;
  const bot = `<svg viewBox="0 0 120 92" aria-hidden="true" style="width:${alto ? "4.6rem" : "100%"};display:block;margin-top:${alto ? 0 : ".8rem"}"><rect x="14" y="8" width="92" height="58" rx="16" fill="#e2f5f4"/><path d="M36 64l-6 20 24-19Z" fill="#e2f5f4"/><circle cx="44" cy="36" r="6" fill="#06222b"/><circle cx="76" cy="36" r="6" fill="#06222b"/><path d="M48 50q12 8 24 0" stroke="#06222b" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
  const letrero = K.el("div", { class: "letrero", texto: "¿?" }), puerta = K.el("div", { class: "puerta" }, letrero, K.el("div", { html: bot })); K.escena.append(puerta);
  if (!alto) puerta.append(K.el("p", { estilo: { fontSize: ".875rem", color: "var(--tenue)", textAlign: "center", marginTop: ".2rem" }, texto: "Un chatbot de bienestar. Siempre el mismo." }));
  const casos = RECLAMOS.map((r, i) => { const n = K.el("button", { type: "button", class: "caso", html: cara(i) + `<span>${alto ? CORTOS[i] : r[0]}</span>`, "aria-pressed": "false" }); K.escena.append(n); return { i, n, p: r[1] }; });
  const X = alto ? [2] : [31, 54, 77], turnos = ["Primero", "Después", "Al final"].map(t => { const n = K.el("p", { class: "turno", texto: t, estilo: { opacity: 0 } }); K.escena.append(n); return n; });
  const crisis = K.el("div", { class: "caso crisis", html: cara(3, "#06222b") + "<span>" + (alto ? "En crisis: va siempre primero" : "Alguien en crisis pasa siempre primero, con cualquier letrero") + "</span>", estilo: { opacity: 0, left: X[0] + "%", top: (alto ? 90.5 : 83) + "%", width: alto ? "96%" : "67.6%", minHeight: alto ? "8%" : "11%", transition: "opacity .5s" } }); K.escena.append(crisis);
  const pon = (n, x, y) => { n.style.left = x + "%"; n.style.top = y + "%"; };
  function sala() { casos.forEach((c, k) => alto ? pon(c.n, X[0], 20 + k * 9) : pon(c.n, X[k % 3], 12 + Math.floor(k / 3) * 22)); }
  sala();
  function ordenar(l) {
    if (alto) { let y = 14; turnos.forEach((t, g) => { pon(t, 2, y); t.style.opacity = 1; y += 4.6; const v = casos.filter(c => c.p[l] === g); v.forEach((c, k) => pon(c.n, X[0], y + k * 8.3)); y += v.length * 8.3 + .3; }); }
    else turnos.forEach((t, g) => { pon(t, X[g], 5); t.style.opacity = 1; casos.filter(c => c.p[l] === g).forEach((c, k) => pon(c.n, X[g], 12 + k * 17)); });
  }
  const colgar = l => { letrero.textContent = alto ? LETREROS[l][0].replace(" sin receta", "") : LETREROS[l][0]; letrero.append(K.el("small", { texto: LETREROS[l][1] })); letrero.classList.remove("gira"); void letrero.offsetWidth; letrero.classList.add("gira"); };

  K.decir("Vendes un chatbot de bienestar. Antes de abrir tienes que colgar un letrero. ¿Cuál?");
  let l = await K.elegir(LETREROS.map(x => alto ? x[0].replace(" sin receta", "") : x[0]));
  colgar(l);
  /* 1. A quién atiendes primero */
  K.decir("Llegan siete reclamos. ¿A quiénes atiendes primero? Elige tres.");
  const mios = new Set(); let boton;
  await new Promise(r => {
    casos.forEach(c => c.n.addEventListener("click", () => { if (!boton || !boton.isConnected) return; mios.has(c.i) ? mios.delete(c.i) : mios.size < 3 && mios.add(c.i); casos.forEach(z => { z.n.classList.toggle("elegido", mios.has(z.i)); z.n.setAttribute("aria-pressed", String(mios.has(z.i))); }); boton.disabled = mios.size < 3; }));
    [boton] = K.botones([{ t: "Ver qué dice el estudio", fuerte: true, inactivo: true, al: r }]);
  });
  K.botones([]); boton = null;
  casos.forEach(c => { c.n.tabIndex = -1; c.n.style.cursor = "default"; });
  ordenar(l); crisis.style.opacity = 1;
  const bien = casos.filter(c => mios.has(c.i) && c.p[l] === 0); bien.forEach(c => c.n.classList.add("bien"));
  K.decir(`Así ordena la fila el estudio para «${LETREROS[l][0].toLowerCase()}». Coincidiste en ${bien.length} de 3.`);
  await K.espera(1600);
  /* 2. El mismo chatbot, otro letrero */
  const vistos = new Set([l]); let giros = 0;
  await new Promise(r => {
    const b = K.botones(LETREROS.map((x, n) => ({ t: alto ? x[0].replace(" sin receta", "") : x[0], pulsado: n === l, al() {
      if (n === l) return; const era = l; l = n; vistos.add(n); giros++;
      casos.forEach(c => c.n.classList.remove("elegido", "bien"));
      b.forEach((z, i) => z.setAttribute("aria-pressed", String(i === n))); colgar(n); ordenar(n);
      const igual = casos.every(c => c.p[era] === c.p[n]);
      K.decir(igual ? "Entre suplemento y yoga la fila no cambia. Prueba con uno que prometa alivio." : n > 1 && era < 2 ? "La fila se dio vuelta. «Sigo igual» pasó del final al principio, porque ahora prometes un alivio." : n < 2 && era > 1 ? "Ahora pesa más lo que el chatbot reemplaza: los amigos, la consulta, la idea misma de bienestar." : "Cambia menos, pero cambia.");
      if (!igual && giros >= 2 || vistos.size === 4) setTimeout(() => { if (alto) setTimeout(r, 3500); else if (!document.getElementById("cerrar")) { const c = K.el("button", { type: "button", class: "boton fuerte", id: "cerrar", texto: "Cerrar el local", onclick: r }); document.getElementById("controles").append(c); } }, 900);
    } })));
    K.escena.dataset.listo = "1";
    setTimeout(() => { if (!giros) K.decir("Ahora cambia el letrero. El chatbot sigue siendo el mismo."); }, 1500);
  });
  K.decir("Cambió una palabra en la puerta y cambiaron tus deberes. Lo que prometes define de qué respondes.");
  K.listo();
});
