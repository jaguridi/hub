/* Ensayar la ley antes del estreno. Cien puntos cruzan un campo con siete tropiezos que nadie ve.
   Primero cruzan todos el último día. Después se ensaya con cinco voluntarias. Todo es simulado. */
empezar(async function (K) {
  const { W, H, alto } = K.medidas([900, 500], [400, 560]), C = K.color, azar = K.azar(24);
  const svg = K.dibujo("Un campo que cien organizaciones deben cruzar");
  // u avanza hacia la meta y v va de lado a lado. En el teléfono se cruza de abajo hacia arriba.
  const XY = (u, v) => alto ? { x: 22 + v * 356, y: 496 - u * 420 } : { x: 96 + u * 700, y: 62 + v * 400 };
  const UV = p => alto ? { u: (496 - p.y) / 420, v: (p.x - 22) / 356 } : { u: (p.x - 96) / 700, v: (p.y - 62) / 400 };
  const R = alto ? 27 : 38;
  svg.innerHTML = `<rect width="${W}" height="${H}" fill="#0d333d"/>` + (alto ? `<rect width="${W}" height="62" fill="#17525f"/><rect y="510" width="${W}" height="50" fill="#0a2a33"/>` : `<rect x="820" width="80" height="${H}" fill="#17525f"/><rect width="76" height="${H}" fill="#0a2a33"/>`);
  for (let i = 0; i < 90; i++) { const p = XY(.03 + azar() * .94, azar()); svg.append(K.s("path", { d: `M${p.x} ${p.y}l3-7m1 7l4-5`, stroke: "#1f5a63", "stroke-width": 2, "stroke-linecap": "round" })); }
  const rot = (t, x, y, giro) => K.s("text", { x, y, fill: C.hielo, "font-size": alto ? 14 : 16, "text-anchor": "middle", transform: giro ? `rotate(${giro} ${x} ${y})` : null, texto: t });
  svg.append(alto ? rot("La ley entra en vigor", W / 2, 38) : rot("La ley entra en vigor", 866, H / 2, 90));
  const TROPIEZOS = [["Nombrar un delegado", .2, .14, 1], ["Saber qué datos tienes", .42, .36], ["Saber de quiénes son", .22, .6], ["Detectar riesgos", .52, .8], ["Escribir protocolos", .74, .16], ["Avisar una filtración", .72, .55], ["Fijar sanciones", .27, .9]];
  // En el teléfono, el nombre de un tropiezo cerca del borde se corre hacia adentro.
  const centro = x => alto ? K.limita(x, 80, W - 80) - x : 0;
  const hoyos = TROPIEZOS.map(t => {
    const p = XY(t[1], t[2]), g = K.s("g", { transform: `translate(${p.x} ${p.y})`, opacity: 0 });
    const boca = K.s("ellipse", { rx: R, ry: R * .72, fill: "#04161c", stroke: C.rosa, "stroke-width": 2.5 }), puente = K.s("g", { opacity: 0 });
    const largo = R * 2.3; puente.innerHTML = `<g transform="rotate(${alto ? 90 : 0})"><rect x="${-largo / 2}" y="${-R * .5}" width="${largo}" height="${R}" rx="4" fill="#d8a05d"/><path d="${[-2, -1, 0, 1, 2].map(k => `M${k * largo / 5.4} ${-R * .5}v${R}`).join("")}" stroke="#a8743c" stroke-width="2.5"/></g>`;
    const nom = K.s("text", { x: centro(p.x), y: alto ? R * 1.15 + 14 : R * .72 + 20, "text-anchor": "middle", fill: C.hielo, "font-size": alto ? 14.5 : 15, "font-weight": 600, texto: t[0] });
    g.append(boca, puente, nom); svg.append(g);
    return { n: t[0], x: p.x, y: p.y, g, puente, chica: !!t[3], visto: false, arreglado: false };
  });
  const capa = K.s("g"); svg.append(capa);
  const cal = K.globo(alto ? 62 : 38, alto ? 552 : 44, "Mes 0", alto ? "vivo" : "vivo centro"); cal.nodo.style.textAlign = "center";
  const ver = h => { if (h.visto) return; h.visto = true; K.animar(250, t => h.g.setAttribute("opacity", t)); };
  const tapar = h => { h.arreglado = true; h.g.firstChild.setAttribute("stroke", C.verde); K.animar(400, t => h.puente.setAttribute("opacity", t)); };

  function gente(n) {
    capa.textContent = "";
    return Array.from({ length: n }, (_, i) => {
      const grande = i % 5 === 0, p = { u: -.075 + azar() * .045, v: (i * 37 % 100) / 100 * .96 + .02, r: grande ? (alto ? 6 : 8) : (alto ? 4 : 5), grande, vel: .15 + azar() * .06, sal: azar() * 1.1, pega: 0, cayo: 0, fase: azar() * 6, van: new Set() };
      p.n = K.s("circle", { r: p.r, fill: C.hielo }); capa.append(p.n); colocar(p); return p;
    });
  }
  function colocar(p) { const q = XY(p.u, p.v); p.x = q.x; p.y = q.y; p.n.setAttribute("cx", q.x); p.n.setAttribute("cy", q.y); }
  // Todos cruzan. Quien pisa un tropiezo sin puente se queda atascado un rato y cambia de color.
  function cruzar(todos) {
    return new Promise(listo => {
      let t0 = 0; const parar = K.bucle((t, dt) => {
        t0 += dt; let faltan = 0;
        for (const p of todos) {
          if (p.u >= 1.03 + (p.fase % .06)) continue;
          faltan++; if (t0 < p.sal) continue;
          if (p.pega > 0) { p.pega -= dt; p.n.setAttribute("cx", p.x + Math.sin(t0 * 26 + p.fase) * 2); continue; }
          p.u += p.vel * dt * (K.quieto ? 4 : 1); p.v = K.limita(p.v + Math.sin(t0 * 1.3 + p.fase) * dt * .012, .01, .99); colocar(p);
          for (const h of hoyos) if (!h.arreglado && !p.van.has(h) && Math.hypot(p.x - h.x, (p.y - h.y) * 1.25) < R * .8 && !(h.chica && p.grande && todos.ensayo)) {
            p.van.add(h); p.pega = .9 + azar() * 1.1; p.cayo++; ver(h); p.n.setAttribute("fill", C.rosa); break;
          }
        }
        if (!faltan) { parar(); listo(todos.filter(p => p.cayo).length); }
      });
    });
  }

  /* 1. Esperar */
  let todos = gente(100);
  K.decir("100 organizaciones deben cumplir una ley nueva. Tienen 24 meses para prepararse. ¿Qué hacen?");
  await K.elegir(["Esperar al mes 24"]);
  for (let m = 1; m <= 24; m++) { cal.decir("Mes " + m); await K.espera(55); }
  K.decir("Llegó el día. Cruzan todas a la vez.");
  let caidas = await cruzar(todos);
  K.decir(`${caidas} tropezaron en los mismos siete lugares, todas el mismo día.`);
  await K.elegir(["Volver al mes 0"]);

  /* 2. Ensayar con cinco voluntarias */
  await K.animar(400, t => hoyos.forEach(h => h.g.setAttribute("opacity", 1 - t)));
  hoyos.forEach(h => { h.visto = false; h.arreglado = false; });
  // El campo se sortea otra vez: los lugares cambian, y lo aprendido de memoria no sirve.
  hoyos.forEach(h => { const p = UV(h), q = XY(p.u, 1 - p.v); h.x = q.x; h.y = q.y; h.g.setAttribute("transform", `translate(${q.x} ${q.y})`); h.g.lastChild.setAttribute("x", centro(q.x)); });
  todos = gente(95); cal.decir("Mes 0");
  const cinco = Array.from({ length: 5 }, () => { const n = K.s("circle", { r: alto ? 7 : 9, fill: C.oro, stroke: C.fondo, "stroke-width": 1.5 }); capa.append(n); return n; });
  const reposo = () => cinco.forEach((n, i) => { const q = XY(-.03, .4 + i * .05); n.setAttribute("cx", q.x); n.setAttribute("cy", q.y); });
  reposo();
  const zona = K.s("rect", { width: W, height: H, fill: "transparent" }), linea = K.s("path", { fill: "none", stroke: C.oro, "stroke-width": 3, "stroke-dasharray": "2 8", "stroke-linecap": "round" });
  svg.append(linea, zona);
  const pista = K.pista(XY(-.03, .5).x, XY(-.03, .5).y);
  for (let e = 0; e < 3; e++) {
    K.decir(e ? (e === 1 ? "Puedes ensayar otra ruta. Prueba por donde no han pasado." : "Último ensayo antes del estreno.") : "Ahora los siete tropiezos cambiaron de lugar. Cinco voluntarias (en dorado) ensayan primero: dibuja su ruta hasta la meta.");
    zona.style.pointerEvents = "auto";
    const ruta = await new Promise(r => {
      let tr = [];
      const recta = v => r(Array.from({ length: 30 }, (_, i) => XY(i / 29, v + Math.sin(i / 5) * .03)));
      K.arrastre(zona, {
        toma(p) { pista.remove(); tr = [XY(0, .5), p]; }, mueve(p) { const u = tr[tr.length - 1]; if (Math.hypot(p.x - u.x, p.y - u.y) > 6) { tr.push(p); linea.setAttribute("d", "M" + tr.map(q => q.x.toFixed(0) + " " + q.y.toFixed(0)).join("L")); } },
        suelta() { if (tr.length > 5 && UV(tr[tr.length - 1]).u > .7) { tr.push(XY(1, UV(tr[tr.length - 1]).v)); r(tr); } else { linea.setAttribute("d", ""); K.decir("La ruta tiene que llegar cerca de la meta."); } }
      });
      K.botones([{ t: alto ? "Izquierda" : "Por arriba", al: () => recta(.16) }, { t: "Por el centro", al: () => recta(.5) }, { t: alto ? "Derecha" : "Por abajo", al: () => recta(.84) }]);
    });
    zona.style.pointerEvents = "none"; K.botones([]); pista.remove();
    linea.setAttribute("d", "M" + ruta.map(q => q.x.toFixed(0) + " " + q.y.toFixed(0)).join("L"));
    const largos = [0]; for (let i = 1; i < ruta.length; i++) largos.push(largos[i - 1] + Math.hypot(ruta[i].x - ruta[i - 1].x, ruta[i].y - ruta[i - 1].y));
    const total = largos[largos.length - 1], en = d => { d = K.limita(d, 0, total); let i = 1; while (i < largos.length - 1 && largos[i] < d) i++; const f = (d - largos[i - 1]) / Math.max(1, largos[i] - largos[i - 1]); return { x: K.mezcla(ruta[i - 1].x, ruta[i].x, f), y: K.mezcla(ruta[i - 1].y, ruta[i].y, f) }; };
    let d = 0, hallados = 0;
    while (d < total + 60) {
      const paso = K.quieto ? 90 : 34; const a = d; d += paso;
      await K.animar(K.quieto ? 0 : 95, t => cinco.forEach((n, i) => { const q = en(K.mezcla(a, d, t) - i * 15), l = (i % 2 ? 1 : -1) * (i ? 9 : 0); n.setAttribute("cx", q.x + (alto ? l : 0)); n.setAttribute("cy", q.y + (alto ? 0 : l)); }), t => t);
      cal.decir("Mes " + Math.min((e + 1) * 8, Math.round(e * 8 + K.limita(d / total, 0, 1) * 8)));
      const q = en(d);
      for (const h of hoyos) if (!h.arreglado && !h.chica && Math.hypot(q.x - h.x, q.y - h.y) < R + (alto ? 16 : 22)) {
        hallados++; ver(h); K.decir(`Una voluntaria se trabó: ${h.n.toLowerCase()}. Se explica mejor la regla y se pone un puente.`); await K.espera(700); tapar(h); await K.espera(650);
      }
    }
    if (!hallados) { K.decir("Esta vez nadie se trabó."); await K.espera(1000); }
    linea.setAttribute("d", ""); reposo();
  }
  cinco.forEach(n => n.remove()); zona.remove();
  await K.elegir(["Mes 24: cruzan las demás"]);
  todos.ensayo = true;
  caidas = await cruzar(todos);
  const ocultos = hoyos.filter(h => !h.arreglado), puentes = 7 - ocultos.length;
  const ch = hoyos.find(h => h.chica); ver(ch);
  K.decir(`${puentes === 1 ? "Donde hubo un puente" : "En los puentes"} nadie cayó. ${ocultos.length > 1 ? "Quedaron tropiezos que tus voluntarias nunca pisaron." : "Quedó un tropiezo que tus voluntarias no vieron."}`);
  await K.espera(600);
  const g = K.globo(ch.x, ch.y + (ch.y < H / 2 ? 58 : -34), ["¿Por qué nadie avisó de este?", K.el("small", { texto: "Tus voluntarias eran grandes. A las chicas les costó más." })], ch.y < H / 2 ? "debajo" : "");
  await K.elegir(["Entiendo"]);
  g.quitar();
  K.decir("Ensayar muestra los tropiezos del camino que recorren tus voluntarias. En Chile esto fue una propuesta: el texto no reporta que se haya hecho.");
  K.listo();
});
