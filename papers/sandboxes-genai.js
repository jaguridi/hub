/* Puertas abiertas, los mismos adentro. El invento no cambia nunca: cambia quién lo presenta.
   Datos: tabla 1 del paper. acepta: o cualquier organización, e solo empresas, p empresas u organismos públicos.
   dentro: [empresas, organismos públicos, academia, sociedad civil], o null si no hay datos públicos. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 560]);
  const PUERTAS = [
    ["Brasil", "Datos personales", "o", [3, 0, 0, 0]], ["Brasil", "Educación", "o", [6, 0, 2, 0]], ["Colombia", "Datos personales", "o", [2, 1, 0, 0]], ["Egipto", "Finanzas", "e", null],
    ["Francia", "Datos personales", "p", [7, 3, 4, 0]], ["Hong Kong", "Finanzas", "e", [48, 0, 0, 0]], ["Israel", "Salud", "e", null], ["Kenia", "Tecnologías de la información", "e", null],
    ["Noruega", "Datos personales", "o", [9, 6, 4, 0]], ["Singapur", "Datos personales", "o", [11, 4, 0, 1]], ["Corea del Sur", "Finanzas", "e", [288, 0, 0, 0]], ["España", "Ley europea de IA", "o", [11, 0, 1, 0]],
    ["Emiratos", "Finanzas", "e", [8, 0, 0, 0]], ["Reino Unido", "Finanzas", "e", [23, 0, 0, 0]], ["Reino Unido", "Salud", "o", [11, 1, 0, 0]], ["Reino Unido", "Datos personales", "o", [8, 2, 1, 2]]
  ];
  const TIPOS = [["empresa", "empresas"], ["organismo público", "organismos públicos"], ["institución académica", "instituciones académicas"], ["organización social", "organizaciones sociales"]];
  const COLOR = [K.color.tenue, K.color.azul, K.color.oro, K.color.rosa];
  const SOMBREROS = [
    { t: "Yo", tipo: -1, abre: () => 0 }, { t: "Grupo de vecinos", tipo: -1, abre: () => 0 },
    { t: "ONG", tipo: 3, abre: p => p[2] === "o" ? 1 : 0 }, { t: "Universidad", tipo: 2, abre: p => p[2] === "o" ? 1 : p[2] === "p" ? .35 : 0 },
    { t: "Organismo público", tipo: 1, abre: p => p[2] === "e" ? 0 : 1 }, { t: "Empresa", tipo: 0, abre: () => 1 }
  ];
  document.head.append(K.el("style", { texto: `
    .hoja { transition: transform .45s cubic-bezier(.3,.8,.3,1); transform-box: fill-box; transform-origin: 0 50%; }
    .cerrada:active .hoja { transform: translateX(1.5px); }
    @keyframes no { 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } }
    .no .hoja { animation: no .16s 2; }
    .luz { transition: opacity .4s; }
    .cuenta { font: 900 ${alto ? 44 : 58}px "Doto", sans-serif; font-variation-settings: "ROND" 100; letter-spacing: -.04em; }` }));
  const svg = K.dibujo("Dieciséis puertas, una por programa");
  const cols = alto ? 4 : 8, aw = alto ? 62 : 72, ah = alto ? 84 : 116, gx = alto ? 92 : 104, gy = alto ? 116 : 162, x0 = (W - gx * (cols - 1)) / 2, y0 = alto ? 96 : 146;
  const cuenta = K.s("text", { x: alto ? 16 : 34, y: alto ? 60 : 82, fill: K.color.hielo, class: "cuenta", texto: "0" });
  const rotulo = K.s("text", { x: alto ? 16 : 34, y: alto ? 80 : 106, fill: K.color.tenue, "font-size": alto ? 14.5 : 16, texto: "de 16 puertas te aceptan" });
  // El invento: una hoja con texto. Se queda igual toda la pieza.
  const app = K.s("g", { transform: `translate(${W - (alto ? 178 : 284)} ${alto ? 24 : 36})` });
  app.innerHTML = `<rect width="${alto ? 40 : 52}" height="${alto ? 52 : 68}" rx="7" fill="#e2f5f4"/><path d="M9 15h${alto ? 22 : 34}M9 24h${alto ? 16 : 26}M9 33h${alto ? 20 : 31}" stroke="#06222b" stroke-width="3.5" stroke-linecap="round"/>`;
  const quien = K.s("text", { x: alto ? 48 : 64, y: alto ? 22 : 28, fill: K.color.hielo, "font-size": alto ? 14 : 17, "font-weight": 600, texto: "Tu app" });
  const quien2 = K.s("text", { x: alto ? 48 : 64, y: alto ? 40 : 50, fill: K.color.tenue, "font-size": alto ? 14 : 15, texto: alto ? "La llevas tú" : "La presentas tú" });
  app.append(quien, quien2); svg.append(cuenta, rotulo, app);

  let sombrero = SOMBREROS[0], globo = null, toques = 0, asomo = false, alTocar = null;
  const puertas = PUERTAS.map((d, n) => {
    const x = x0 + (n % cols) * gx - aw / 2, y = y0 + Math.floor(n / cols) * gy, g = K.s("g", { class: "cerrada", transform: `translate(${x} ${y})` });
    const luz = K.s("rect", { class: "luz", width: aw, height: ah, rx: 3, fill: "#0f3b46" }), gente = K.s("g", { opacity: 0, class: "luz" });
    const total = d[3] ? d[3].reduce((a, b) => a + b, 0) : 0, puntos = [];
    if (d[3]) {
      const lista = d[3].flatMap((c, k) => Array(Math.min(c, 24)).fill(k)).slice(0, 24), porFila = 4, paso = aw / 5;
      lista.forEach((k, i) => { const c = K.s("circle", { cx: paso * (1 + i % porFila), cy: ah - 11 - Math.floor(i / porFila) * (ah / 7.4), r: alto ? 4 : 5, fill: COLOR[k] }); c.tipo = k; puntos.push(c); gente.append(c); });
    }
    const hoja = K.s("g", { class: "hoja" }, K.s("rect", { width: aw, height: ah, rx: 3, fill: "#2a5b66" }), K.s("path", { d: `M8 9h${aw - 16}v${ah * .36}h-${aw - 16}ZM8 ${ah * .52}h${aw - 16}v${ah * .39}h-${aw - 16}Z`, fill: "none", stroke: "#1c4650", "stroke-width": 2.5 }), K.s("circle", { cx: aw - 9, cy: ah * .49, r: 3.2, fill: K.color.hielo }));
    const marco = K.s("rect", { width: aw, height: ah, rx: 3, fill: "none", stroke: K.color.tenue, "stroke-width": 1.5, opacity: .6 });
    g.append(luz, gente, hoja, marco, K.s("text", { x: aw / 2, y: ah + 16, "text-anchor": "middle", fill: K.color.hielo, "font-size": alto ? 14 : 14, texto: d[0] }));
    svg.append(g);
    const p = { d, g, hoja, luz, gente, puntos, total, x: x + aw / 2, y };
    K.tocable(g, `${d[0]}, ${d[1].toLowerCase()}`, () => tocar(p));
    return p;
  });

  function lista(d) { return d[3].map((c, k) => c ? c + " " + TIPOS[k][c > 1 ? 1 : 0] : "").filter(Boolean).join(", "); }
  function tocar(p) {
    if (globo) globo.quitar();
    const a = sombrero.abre(p.d), d = p.d; let t, chica = d[1];
    toques++;
    if (!a) {
      p.g.classList.remove("no"); void p.g.getBBox(); p.g.classList.add("no");
      t = d[2] === "e" ? "Solo empresas." : d[2] === "p" ? "Empresas u organismos públicos." : "Tienes que ser una organización.";
    } else {
      asomo = true;
      if (!d[3]) t = "Abierta, pero no hay datos públicos de quiénes entraron.";
      else {
        const n = d[3][sombrero.tipo], T = TIPOS[sombrero.tipo];
        t = n ? (n === 1 ? `Adentro hay 1 ${T[0]}.` : `Adentro hay ${n} ${T[1]}.`) : `Nadie como tú adentro.`;
        chica = `${d[1]}. Entraron: ${lista(d)}.` + (d[0] === "Hong Kong" ? " Solo bancos autorizados; las tecnológicas entran con un banco." : "") + (p.total > 24 ? " Se dibujan solo 24." : "") + (a < 1 ? " La convocatoria habla de empresas y organismos públicos, y aun así hay academia." : "");
      }
    }
    globo = K.globo(p.x, p.y + (p.y > H * .55 ? -4 : ah * .55), [t, K.el("small", { texto: chica })], p.y > H * .55 ? "" : "debajo");
    if (alTocar) alTocar();
  }
  function ponerse(s) {
    sombrero = s; if (globo) { globo.quitar(); globo = null; }
    let n = 0;
    puertas.forEach((p, i) => {
      const a = s.abre(p.d);
      if (a === 1) n++;
      setTimeout(() => {
        p.hoja.style.transform = a ? `scaleX(${a === 1 ? .14 : .62}) skewY(${a === 1 ? -14 : -7}deg)` : "";
        p.luz.setAttribute("fill", a ? (p.d[3] ? "#17525f" : "#0a2a33") : "#0f3b46");
        p.gente.style.opacity = a ? 1 : 0;
        p.puntos.forEach(c => { const mio = c.tipo === s.tipo; c.setAttribute("opacity", mio ? 1 : .4); c.setAttribute("stroke", mio ? K.color.hielo : "none"); c.setAttribute("stroke-width", 1.6); });
        p.g.setAttribute("class", a ? "toca" : "toca cerrada");
      }, K.quieto ? 0 : i * 28);
    });
    cuenta.textContent = n; rotulo.textContent = n === 1 ? "de 16 puertas te acepta" : "de 16 puertas te aceptan";
    quien2.textContent = s.t === "Yo" ? (alto ? "La llevas tú" : "La presentas tú") : (alto ? "" : "La presenta: ") + s.t.replace("Grupo", "grupo").replace("Universidad", "universidad").replace("Organismo", "organismo").replace("Empresa", "empresa");
    return n;
  }

  K.decir("Hiciste una app con IA que explica trámites en palabras simples. Quieres probarla junto al regulador. Toca una puerta.");
  const pista = K.pista(puertas[2].x, puertas[2].y + ah / 2);
  await new Promise(r => { alTocar = r; });
  pista.remove();
  K.decir("Prueba otra.");
  await new Promise(r => {
    alTocar = () => { if (toques >= 3) r(); };
    K.botones([{ t: "Tocarlas todas", al() { if (globo) { globo.quitar(); globo = null; } puertas.forEach((p, i) => setTimeout(() => p.g.classList.add("no"), i * 40)); setTimeout(r, 900); } }]);
  });
  alTocar = null;
  await K.espera(700);
  K.decir("Ninguna te acepta. Cambia quién la presenta. La app sigue siendo la misma.");
  const vistos = new Set(["Yo"]);
  await new Promise(r => {
    const b = K.botones(SOMBREROS.map((s, n) => ({ t: s.t, pulsado: !n, al() {
      b.forEach((x, i) => x.setAttribute("aria-pressed", String(i === n)));
      const c = ponerse(s); vistos.add(s.t);
      K.decir(c ? `${c} puertas abiertas. Asómate a una para ver quiénes entraron.` : "Sigue sin abrirse ninguna.");
      revisar();
    } })));
    let salida = false;
    function revisar() {
      if (salida || vistos.size < 4 || !asomo) return;
      salida = true;
      const x = K.el("button", { type: "button", class: "boton fuerte", texto: "Ver a todos los que entraron", onclick: r });
      document.getElementById("controles").append(x);
    }
    alTocar = revisar;
  });

  /* Las 100 personas y organizaciones de los nueve programas más abiertos */
  K.botones([]); if (globo) globo.quitar();
  alTocar = () => {};
  const abiertas = puertas.filter(p => p.d[2] !== "e"), todos = [];
  K.decir("Estos son los 100 participantes de los nueve programas que aceptan a alguien más que empresas.");
  const capa = K.s("g"); svg.append(capa);
  abiertas.forEach(p => p.d[3].forEach((c, k) => { for (let i = 0; i < c; i++) todos.push({ k, x: p.x + (i % 4 - 1.5) * 12, y: p.y + ah - 12 - Math.floor(i / 4) * 14 }); }));
  todos.sort((a, b) => a.k - b.k);
  const lado = alto ? 27 : 33, gx0 = alto ? 28 : 70, gy0 = alto ? 40 : 60, grupos = [68, 17, 12, 3];
  todos.forEach((o, n) => { o.n = K.s("circle", { cx: o.x, cy: o.y, r: alto ? 6 : 7, fill: COLOR[o.k] }); o.mx = alto ? gx0 + (n % 13) * lado : gx0 + (n % 10) * lado; o.my = alto ? gy0 + Math.floor(n / 13) * lado : gy0 + Math.floor(n / 10) * lado; capa.append(o.n); });
  await K.animar(1300, t => {
    [...puertas.map(p => p.g), cuenta, rotulo, app].forEach(n => n.setAttribute("opacity", 1 - t));
    todos.forEach((o, n) => { const u = K.suave(K.limita(t * 1.5 - n / 200, 0, 1)); o.n.setAttribute("cx", K.mezcla(o.x, o.mx, u)); o.n.setAttribute("cy", K.mezcla(o.y, o.my, u)); o.n.setAttribute("r", K.mezcla(5, alto ? 9 : 11, u)); });
  }, t => t);
  puertas.forEach(p => p.g.remove());
  const nombres = ["empresas", "organismos públicos", "de la academia", "de la sociedad civil", "personas por su cuenta"], filas = grupos.concat(0);
  filas.forEach((n, i) => {
    const y = alto ? 320 + i * 47 : 92 + i * 74, x = alto ? 96 : 560;
    capa.append(K.s("text", { x, y, "text-anchor": "end", class: "cuenta", fill: COLOR[i] || K.color.hielo, texto: n, estilo: { fontSize: (alto ? 38 : 54) + "px" } }),
      K.s("text", { x: x + 14, y: y - 4, fill: K.color.hielo, "font-size": alto ? 16 : 20, texto: nombres[i] }));
  });
  await K.espera(1400);
  K.decir("Tu app fue siempre la misma. No sabemos si las ONG postularon y quedaron fuera, o si nunca postularon.");
  K.listo();
});
