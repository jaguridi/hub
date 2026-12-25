/* Tu calendario no nació aquí. Una app de calendario se traba tres veces: quien juega la deja arreglarse sola o abre la tapa.
   Solo las reglas abiertas se pueden reescribir después. La app y el almuerzo son inventados; el dato de Chile es del libro reseñado. */
empezar(async function (K) {
  const { alto } = K.medidas([900, 500], [400, 620]), C = K.color;
  document.head.append(K.el("style", { texto: `
    .mesa { position: absolute; inset: 0; display: grid; ${alto ? "grid-template-rows: auto 1fr; gap: .5rem; padding: .5rem;" : "grid-template-columns: .82fr 1fr; gap: 1.6rem; padding: 1.4rem 1.8rem; align-items: center;"} }
    .chat { display: grid; gap: .5rem; align-content: ${alto ? "start" : "center"}; } .msj { justify-self: start; max-width: 100%; padding: .5rem .8rem; border-radius: 4px 14px 14px; background: #17434e; line-height: 1.3; animation: globo .3s; } .msj small { display: block; color: var(--tenue); font-size: .8125rem; } .msj.yo { justify-self: end; border-radius: 14px 4px 14px 14px; background: #f4c64a; color: #06222b; }
    .app { width: 100%; max-width: 25rem; justify-self: center; align-self: center; padding: ${alto ? ".6rem .8rem .7rem" : "1rem 1.1rem 1.1rem"}; border-radius: 18px; background: #f7fafa; color: #0a2a33; line-height: 1.3; box-shadow: 0 0 0 6px #0f3440; }
    .app h3 { font-size: 1.0625rem; font-weight: 700; margin-bottom: ${alto ? ".3rem" : ".6rem"}; display: flex; justify-content: space-between; } .app h3 span { color: #55747c; font-weight: 400; }
    .campo { position: relative; margin-top: ${alto ? ".35rem" : ".5rem"}; perspective: 700px; } .campo .dentro { position: absolute; inset: 0; display: grid; align-content: center; padding: .35rem .8rem; border-radius: 9px; background: #0a2a33; color: #f4c64a; font-size: ${alto ? ".875rem" : ".9375rem"}; line-height: 1.2; }
    .campo .dentro small { color: #9fb8be; font-size: .75rem; } .tapa { position: relative; min-height: 3.4rem; padding: ${alto ? ".3rem .7rem" : ".5rem .8rem"}; border: 2px solid #c6d6d9; border-radius: 9px; background: #fff; transform-origin: 0 100%; transition: transform .7s cubic-bezier(.4,0,.2,1), opacity .5s; } .tapa small { display: block; color: #55747c; font-size: .8125rem; } .tapa b { font-weight: 600; }
    .campo.mal .tapa { border-color: #d33c63; background: #fdeef2; animation: no .35s; } .campo.abierto .tapa { transform: rotateX(-112deg); opacity: 0; } .campo .dentro { visibility: hidden; } .campo.abierto .dentro { visibility: visible; } .campo.nueva .dentro { background: #4fd6a8; color: #06222b; } .campo.nueva .dentro small { color: #06222b; }
    @keyframes no { 25% { transform: translateX(-7px); } 75% { transform: translateX(7px); } }
    .franja { margin-top: ${alto ? ".4rem" : ".8rem"}; padding: .55rem .8rem; border-radius: 9px; font-weight: 600; text-align: center; } .franja.malo { background: #d33c63; color: #fff; } .franja.bueno { background: #4fd6a8; }
    .patio { position: relative; min-height: ${alto ? "6.2rem" : "18rem"}; } .patio svg { position: absolute; inset: 0; width: 100%; height: 100%; }` }));
  const chat = K.el("div", { class: "chat" }), app = K.el("div", { class: "app" }), mesa = K.el("div", { class: "mesa" }, chat, app); K.escena.append(mesa);
  const mensaje = (de, t, yo) => { const n = K.el("p", { class: "msj" + (yo ? " yo" : "") }, de ? K.el("small", { texto: de }) : "", t); chat.append(n); if (alto) while (chat.children.length > 2) chat.firstChild.remove(); return n; };
  const REGLAS = [
    { r: "Hora de inicio", mal: "¿A qué hora exacta?", auto: "13:00", regla: alto ? "Se empieza cuando lo dice el reloj." : "Un encuentro empieza cuando lo dice el reloj.", nueva: "Empieza cuando lleguen 6 personas.", dije: "Cuando estemos todos" },
    { r: "Hora de término", mal: "Falta la hora de término", auto: "14:00", regla: alto ? "Se termina antes del siguiente." : "Todo encuentro termina antes de que empiece el siguiente.", nueva: "Termina cuando se vaya el último.", dije: "No sé, cuando se acabe" },
    { r: "Anticipación", mal: alto ? "Avisas con 3 días. ¿Emergencia?" : "Lo agendaste con 3 días. ¿Es una emergencia?", auto: "Marcado como urgente", regla: alto ? "La gente seria avisa con semanas." : "La gente seria agenda con semanas de anticipación.", nueva: "Tres días está bien.", dije: "Es el domingo, nada más" }
  ];
  const titulo = d => K.el("h3", {}, "Almuerzo", K.el("span", { texto: d }));
  app.append(titulo("domingo"));
  const campos = REGLAS.map(x => { const n = K.el("div", { class: "campo", estilo: { display: "none" } }, K.el("div", { class: "dentro" }, K.el("small", { texto: "La regla que había debajo" }), K.el("span", { texto: x.regla })), K.el("div", { class: "tapa" }, K.el("small", { texto: x.r }), K.el("b", { texto: x.dije }))); app.append(n); return { x, n, abierta: false, cambiada: false }; });
  const valor = (c, t) => { c.n.querySelector("b").textContent = t; };

  /* 1. Tres trabas */
  mensaje("Tía Rosa", "El domingo almorzamos en mi casa. Partimos cuando estemos todos.");
  K.decir("Pon el almuerzo del domingo en tu calendario.");
  await K.elegir(["Agendar el almuerzo"]);
  for (let i = 0; i < 3; i++) {
    const c = campos[i]; c.n.style.display = ""; await K.espera(900);
    c.n.classList.add("mal"); c.n.querySelector(".tapa small").textContent = c.x.mal;
    K.decir(["La app no entiende «cuando estemos todos». ¿Qué haces?", "Tampoco acepta un almuerzo sin final.", "Y ahora le parece que avisaste tarde."][i]);
    const q = await K.elegir(["Que se arregle sola", "Abrir la tapa"]);
    c.n.classList.remove("mal");
    if (q) { c.abierta = true; c.n.classList.add("abierto"); await K.espera(700); K.decir(i === 2 ? "Alguien decidió cuánto es «con tiempo». Según el libro, en Chile se agenda con menos de 8 días de anticipación." : "Alguien escribió esa regla, y no te la había contado."); await K.elegir(["Seguir"]); }
    else { valor(c, c.x.auto); c.n.querySelector(".tapa small").textContent = c.x.r; K.decir("Listo. Ni te enteraste de por qué."); await K.espera(1100); }
  }

  /* 2. Domingo */
  const patio = K.el("div", { class: "patio" }), svg = K.s("svg", { viewBox: "0 0 400 260", role: "img", "aria-label": "Una mesa larga donde va llegando gente" }); patio.append(svg);
  function escena() { svg.innerHTML = `<rect x="0" y="0" width="400" height="260" rx="14" fill="#17434e"/><circle cx="346" cy="48" r="22" fill="#f4c64a"/><path d="M0 210h400v36a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14Z" fill="#256b55"/><g class="g"></g><rect x="70" y="150" width="260" height="16" rx="5" fill="#d8a05d"/><path d="M92 166v56M308 166v56" stroke="#a8743f" stroke-width="10" stroke-linecap="round"/><g class="p"></g>`; }
  const TON = ["#7a4b2f", "#c98e62", "#e0ac7d", "#a8744f"], ROP = ["#fb7aa0", "#64bbff", "#f4c64a", "#b9a4ff", "#4fd6a8", "#ff9d5c"];
  async function llega(k) {
    const x = 98 + (k % 6) * 41, g = K.s("g"); g.innerHTML = `<path d="M-15 40v-8q0-16 15-16t15 16v8Z" fill="${ROP[k % 6]}"/><circle cy="2" r="12.5" fill="${TON[k * 3 % 4]}"/><path d="M-12-1q1-14 12-14t12 14q-12-8-24 0" fill="#22333a"/>`; svg.querySelector(".g").append(g);
    const plato = K.s("ellipse", { cx: x, cy: 149, rx: 13, ry: 4.5, fill: "#f3efe2", opacity: 0 }); svg.querySelector(".p").append(plato);
    await K.animar(500, t => { g.setAttribute("transform", `translate(${K.mezcla(420, x, t)} ${112 - Math.abs(Math.sin(t * 9)) * 6})`); plato.setAttribute("opacity", t); });
  }
  const franja = K.el("p", { class: "franja", texto: "13:00" });
  const reloj = t => { app.querySelector("h3 span").textContent = t; };
  async function domingo() {
    chat.replaceChildren(patio); escena(); reloj("domingo, 13:00"); franja.remove();
    const inicio = campos[0].cambiada;
    K.decir("Domingo, 13:00. Empieza a llegar la gente."); await llega(0); await llega(1);
    reloj("domingo, 13:05"); await K.espera(600);
    if (!inicio) {
      franja.className = "franja malo"; franja.textContent = "Evento fallido: 2 de 9 asistentes"; app.append(franja);
      K.decir("A las 13:05 hay dos personas. La app da el almuerzo por fallido y lo borra."); await K.espera(1500);
      for (let k = 2; k < 6; k++) await llega(k);
      K.decir("Al lado, el almuerzo recién comienza."); return false;
    }
    K.decir("13:05. La app espera."); for (let k = 2; k < 6; k++) { reloj(`domingo, 13:${10 + k * 6}`); await llega(k); }
    franja.className = "franja bueno"; franja.textContent = "Llegaron 6. Empezó el almuerzo"; app.append(franja);
    return true;
  }
  await K.elegir(["Llega el domingo"]);
  await domingo();
  const abiertas = campos.filter(c => c.abierta);
  await K.elegir([abiertas.length ? "Cambiar las reglas" : "Cambiar algo"]);
  franja.remove(); reloj("ajustes");

  /* 3. Reescribir lo que se abrió */
  if (!campos[0].abierta) {
    K.decir(abiertas.length ? "La regla de la hora de inicio la dejaste tapada. Lo que no se ve no se puede cambiar." : "Dejaste que todo se arreglara solo, así que no hay ninguna regla a la vista. ¿Miras debajo?");
    await K.elegir(["Abrir la hora de inicio"]); campos[0].abierta = true; campos[0].n.classList.add("abierto"); await K.espera(600);
  }
  const pend = new Set(campos.filter(c => c.abierta));
  K.decir("Estas reglas ya las viste. Ahora las puedes escribir tú.");
  await new Promise(r => {
    const pintar = () => {
      const l = [...pend].slice(0, alto ? 1 : 3).map(c => ({ t: c.x.nueva, al() { c.cambiada = true; pend.delete(c); c.n.classList.add("nueva"); c.n.querySelector(".dentro small").textContent = "Tu regla"; c.n.querySelector(".dentro span").textContent = c.x.nueva; K.decir("Escrita."); pintar(); } }));
      if (campos[0].cambiada) l.push({ t: "Repetir el domingo", fuerte: true, al: r });
      K.botones(l);
    };
    pintar();
  });
  K.botones([]);
  await domingo();
  const tapadas = campos.filter(c => !c.abierta).length;
  K.decir("La traba te mostró la regla." + (tapadas ? ` ${tapadas === 1 ? "Queda una" : "Quedan dos"} sin abrir.` : "") + " ¿Quién escribe la próxima?");
  K.listo();
});
