/* Una vela que el viento no apaga. Soplar es la crítica de frente: la llama vuelve más alta.
   El frasco es el desgaste: menos recursos, un equipo sobrecargado, el encargo a terceros. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 540]), C = K.color, cx = W / 2, piso = H * (alto ? .8 : .84), azar = K.azar(9);
  const svg = K.dibujo("Una plaza de noche con una vela encendida");
  svg.innerHTML = `<defs><radialGradient id="aura"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".62"/><stop offset=".45" stop-color="#f4a04a" stop-opacity=".2"/><stop offset="1" stop-color="#f4a04a" stop-opacity="0"/></radialGradient></defs>
    <path fill="#0a2a33" d="M0 ${piso - 70}${Array.from({ length: 14 }, (_, i) => `V${piso - 90 - (i * 37 % 5) * 24}H${(i + 1) * W / 14}`).join("")}V${H}H0Z"/><rect y="${piso - 12}" width="${W}" height="${H}" fill="#0d333d"/>`;
  const aura = K.s("circle", { cx, cy: piso - 130, r: 260, fill: "url(#aura)" });
  svg.append(aura);
  // La gente de la plaza: siluetas con un borde de luz del lado de la vela.
  const plaza = [], n = alto ? 10 : 20;
  for (let i = 0; i < n; i++) {
    const lado = i % 2 ? 1 : -1, d = (alto ? 78 : 130) + Math.floor(i / 2) * (alto ? 27 : 33) + azar() * 6, fila = [.1, .75, .35, 1, .55][Math.floor(i / 2) % 5], g = K.s("g"), k = .8 + fila * .35;
    g.append(K.s("path", { d: "M-19 0v-34q0-19 19-19t19 19V0Z", fill: "#061f27" }), K.s("circle", { cy: -65, r: 13, fill: "#061f27" }),
      K.s("path", { d: `M${-lado * 19} -4v-31q0-17 ${lado * 15}-18M${-lado * 12} -60q${-lado} -8 ${lado * 6} -14`, fill: "none", stroke: "#f4b45a", "stroke-width": 2, "stroke-linecap": "round", class: "borde" }));
    plaza.push({ g, x: cx + lado * d, x0: cx + lado * d, y: piso + 6 + fila * 34, k, lado, f: azar() * 6 });
  }
  plaza.sort((a, b) => a.y - b.y).forEach(p => svg.append(p.g));
  const vela = K.s("g"), top = piso - 104;
  vela.innerHTML = `<rect x="${cx - 46}" y="${piso - 14}" width="92" height="22" rx="4" fill="#2a5b66"/><rect x="${cx - 17}" y="${top}" width="34" height="92" rx="5" fill="#e2f5f4"/><path d="M${cx - 17} ${top + 14}q7 14 9 0t9 9 16-6V${top + 4}h-34Z" fill="#fff"/><path d="M${cx} ${top}v-13" stroke="#06222b" stroke-width="3" stroke-linecap="round"/>`;
  const llama = K.s("path", { fill: "#f4a63c" }), nucleo = K.s("path", { fill: "#fff0b8" }), aire = K.s("g", { stroke: C.hielo, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }), humo = K.s("path", { fill: "none", stroke: C.tenue, "stroke-width": 3, "stroke-linecap": "round", opacity: 0 });
  svg.append(vela, llama, nucleo, humo, aire);

  let alta = 1, real = 1, viento = 0, soplo = 0, ahogo = 0, seguir = null, puede = false;
  const gota = (h, w, dx) => { const y = top - 8; return `M${cx} ${y}C${cx - w} ${y - h * .12} ${cx - w * .9 + dx * .35} ${y - h * .5} ${cx + dx} ${y - h}C${cx + w * .9 + dx * .35} ${y - h * .5} ${cx + w} ${y - h * .12} ${cx} ${y}Z`; };
  K.bucle((t, dt) => {
    viento += (soplo - viento) * Math.min(1, dt * 7); soplo *= Math.pow(.12, dt);
    const meta = alta * (1 - ahogo) * (1 - Math.min(.55, Math.abs(viento) * .5));
    real += (meta - real) * Math.min(1, dt * 5);
    const tiembla = K.quieto ? 0 : Math.sin(t * 9) * .04 + Math.sin(t * 23) * .03, h = Math.max(0, real * 74 * (1 + tiembla)), dx = viento * 58 + Math.sin(t * 3) * 3 * real;
    llama.setAttribute("d", h > 2 ? gota(h, 10 + real * 13, dx) : ""); nucleo.setAttribute("d", h > 8 ? gota(h * .55, 5 + real * 6, dx * .5) : "");
    aura.setAttribute("r", 60 + real * 250); aura.setAttribute("opacity", K.limita(real, 0, 1.3));
    humo.setAttribute("opacity", K.limita((.12 - real) * 9, 0, .8));
    humo.setAttribute("d", `M${cx} ${top - 14}` + [1, 2, 3, 4, 5, 6].map(i => `Q${cx + Math.sin(t * 1.6 + i) * i * 3.5} ${top - 14 - i * 20 + 10} ${cx + Math.sin(t * 1.6 + i + .7) * i * 4} ${top - 14 - i * 20}`).join(""));
    plaza.forEach(p => { p.g.setAttribute("transform", `translate(${p.x + (K.quieto ? 0 : Math.sin(t * .9 + p.f) * 1.5)} ${p.y}) scale(${p.k})`); p.g.lastChild.setAttribute("opacity", K.limita(real, 0, 1)); });
  });

  /* 1. Soplar */
  const CRITICAS = [
    ["«Esto es solo para expertos»", "El equipo dijo en público que cualquiera podía participar, sin importar su formación."],
    ["«No confiamos en este gobierno»", "El equipo se reunió con los grupos más lejanos y conversó cómo asegurar que cada aporte contara."]
  ];
  let soplos = 0, globos = [];
  async function soplar(lado) {
    if (!puede || soplos >= CRITICAS.length) return;
    puede = false; pista.remove(); globos.forEach(g => g.quitar()); globos = [];
    const c = CRITICAS[soplos++]; soplo = lado * 1.7;
    aire.textContent = "";
    [0, 1, 2].forEach(i => { const y = top - 62 + i * 24, x = cx - lado * (alto ? 170 : 250), l = lado * (alto ? 110 : 180), q = K.s("path", { d: `M${x} ${y}q${l * .5} ${i % 2 ? 12 : -12} ${l} 0`, pathLength: 1, "stroke-dasharray": "1 1" }); aire.append(q); K.animar(650, t => { q.setAttribute("stroke-dashoffset", 1 - t * 2); q.setAttribute("opacity", 1 - t * .7); }); });
    globos.push(K.globo(cx - lado * (alto ? 100 : 250), alto ? 92 : 120, c[0]));
    await K.espera(950);
    alta += .32; aire.textContent = "";
    const x0 = plaza.map(p => p.x);
    K.animar(900, t => plaza.forEach((p, i) => { p.x = K.mezcla(x0[i], cx + (x0[i] - cx) * .86, t); }));
    await K.espera(500);
    K.decir(c[1] + " La llama sigue encendida.");
    await K.espera(500);
    puede = true; if (seguir) seguir();
  }
  K.decir("Esta llama es la participación ciudadana, en plena crisis. Intenta apagarla: desliza el dedo como si soplaras.");
  const pista = K.pista(cx - (alto ? 110 : 200), top - 40);
  const zona = K.s("rect", { width: W, height: H, fill: "transparent" }); svg.append(zona);
  let px = 0;
  K.arrastre(zona, { libre: () => puede, toma(p) { px = p.x; }, mueve(p) { if (Math.abs(p.x - px) > W * .13) soplar(Math.sign(p.x - px)); } });
  puede = true;
  await new Promise(r => { seguir = () => { if (soplos >= CRITICAS.length) r(); }; K.botones([{ t: "Soplar", al: () => soplar(soplos % 2 ? -1 : 1) }]); });
  seguir = null; puede = false; zona.remove();
  await K.espera(2300); globos.forEach(g => g.quitar());

  /* 2. El frasco */
  const MARCAS = ["Menos recursos", "Equipo sobrecargado", "Encargo a terceros"], fw = alto ? 118 : 132, fh = 210, y0 = alto ? 34 : 14, y1 = piso - 14 - fh, rec = y1 - y0;
  const frasco = K.s("g", { opacity: 0 });
  frasco.innerHTML = `<rect x="${cx - fw / 2}" y="0" width="${fw}" height="${fh}" rx="20" fill="rgba(147,185,190,.13)" stroke="#e2f5f4" stroke-width="3"/><rect x="${cx - 24}" y="-12" width="48" height="16" rx="8" fill="#e2f5f4"/><path d="M${cx - fw / 2 + 16} 34v${fh - 74}" stroke="#e2f5f4" stroke-width="5" stroke-linecap="round" opacity=".5"/>`;
  svg.append(frasco);
  let caja = null, v = 0, hecha = 0; const etiq = [];
  const rayas = MARCAS.map((m, i) => { const y = y0 + rec * (i + 1) / 3 + fh; const g = K.s("g", { opacity: .35 }, K.s("path", { d: `M${cx + fw / 2 + 8} ${y}h${alto ? 14 : 26}`, stroke: C.hielo, "stroke-width": 3, "stroke-linecap": "round" })); svg.append(g); return { g, y }; });
  const pon = () => { frasco.setAttribute("transform", `translate(0 ${y0 + v * rec})`); ahogo = Math.pow(v, 1.5); };
  pon(); rayas.forEach(q => q.g.setAttribute("opacity", 0));
  K.decir("Soplar no sirvió. Junto a la vela hay un frasco. Bájalo despacio.");
  K.animar(500, t => { frasco.setAttribute("opacity", t); rayas.forEach(q => q.g.setAttribute("opacity", .4 * t)); });
  const p2 = K.pista(cx, y0 + 8);
  await new Promise(r => {
    const cambia = x => {
      v = x / 100; p2.remove(); pon();
      while (hecha < 3 && v >= (hecha + 1) / 3 - .02) {
        const q = rayas[hecha]; q.g.setAttribute("opacity", 1);
        etiq.push(K.globo(cx + fw / 2 + (alto ? 74 : 122), q.y + 14, MARCAS[hecha], "calla")); etiq[hecha].nodo.style.fontSize = alto ? ".875rem" : "1.0625rem"; if (alto) etiq[hecha].nodo.style.maxWidth = "6.2rem";
        hecha++;
        K.decir(["La llama baja un poco. En la plaza nadie se movió.", "Baja más. Sigue sin haber ruido.", ""][hecha - 1] || "Queda un hilo de humo.");
        if (hecha === 3) r();
      }
    };
    caja = K.deslizador(frasco, { etiqueta: "Frasco de vidrio. Usa las flechas para bajarlo.", min: -100, max: 0, valor: 0, paso: 11, eje: "y", recorrido: rec, texto: x => `bajó ${Math.round(-x)} de 100`, cambia: x => cambia(-x), libre: () => hecha < 3 });
    K.botones([{ t: "Bajar el frasco", al() { const a = Math.min(100, -caja.valor + 34); caja.poner(-a); cambia(a); } }]);
  });
  v = 1; pon();
  await K.espera(1100);
  K.decir("No hizo falta soplar.");
  await K.espera(1500);
  await K.elegir(["Levantar el frasco"]);
  etiq.forEach(g => g.quitar());
  await K.animar(900, t => { v = 1 - t; pon(); frasco.setAttribute("opacity", 1 - t); rayas.forEach(q => q.g.setAttribute("opacity", 1 - t)); });

  /* 3. Los dos casos */
  await K.espera(500);
  alta = 1.1;
  K.animar(700, t => plaza.forEach(p => { p.g.setAttribute("opacity", 1 - t * .85); }));
  K.globo(alto ? 200 : 190, alto ? 78 : 235, ["Política de ciencia", K.el("small", { texto: "79 diálogos, un equipo sobrecargado y una consultora de eventos. Los cuatro temas finales fueron los del inicio." })], "calla centro");
  K.globo(alto ? 200 : 710, alto ? 480 : 235, ["Política de IA", K.el("small", { texto: "139 mesas, con menos fondos y críticas directas" + (alto ? "" : " que el equipo pudo responder") + ". El gobierno siguiente la mantuvo y la actualizó." })], "calla centro");
  K.escena.querySelectorAll(".globo").forEach(g => { g.style.maxWidth = alto ? "92%" : "17rem"; g.style.fontSize = "1.125rem"; g.querySelector("small").style.cssText = "font-size:" + (alto ? ".875rem" : "1rem") + ";margin-top:.3rem;opacity:1"; });
  K.decir("Mismo ministerio, y en parte los mismos meses. No se sabe si las opiniones cambiaron el contenido de las políticas.");
  K.listo();
});
