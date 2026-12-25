/* Herramientas comunes de las piezas: escena, dibujo, arrastre con dedo, mouse o teclado, textos y cierre.
   Cada pieza define PIEZA(K) y termina llamando a K.listo(). */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const NS = "http://www.w3.org/2000/svg";
  const escena = $("escena"), guia = $("guia"), controles = $("controles"), hallazgo = $("hallazgo");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  let W = 900, H = 530, globos = [];

  function crear(n, atr, hijos) {
    for (const k in atr || {}) {
      const v = atr[k];
      if (v === null || v === undefined || v === false) continue;
      if (k === "texto") n.textContent = v;
      else if (k === "html") n.innerHTML = v;
      else if (k === "estilo") Object.assign(n.style, v);
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    hijos.flat().forEach(h => { if (h !== null && h !== undefined && h !== false) n.append(h); });
    return n;
  }
  const el = (t, atr, ...hijos) => crear(document.createElement(t), atr, hijos);
  const s = (t, atr, ...hijos) => crear(document.createElementNS(NS, t), atr, hijos);
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));
  const mezcla = (a, b, t) => a + (b - a) * t;
  const suave = t => t * t * (3 - 2 * t);

  // Azar con semilla: la misma pieza se ve igual en cada visita.
  function azar(semilla) {
    let a = semilla >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // En una pestaña oculta no hay cuadros de animación: se sigue con un reloj común.
  const cuadro = f => document.hidden ? setTimeout(() => f(performance.now()), 30) : requestAnimationFrame(f);
  const espera = ms => new Promise(r => setTimeout(r, ms));
  function animar(ms, f, curva) {
    if (quieto.matches) ms = 0;
    return new Promise(listo => {
      const t0 = performance.now();
      (function paso(t) {
        const x = ms ? limita((t - t0) / ms, 0, 1) : 1;
        f((curva || suave)(x));
        if (x < 1) cuadro(paso); else listo();
      })(t0);
    });
  }

  /* ───────── Escena ───────── */
  // Dos medidas: apaisada para el computador y más alta para el teléfono.
  function medidas(ancha, alta) {
    const alto = innerWidth < 600 && !!alta, m = alto ? alta : ancha;
    W = m[0]; H = m[1];
    document.documentElement.style.setProperty("--razon", (W / H).toFixed(4));
    return { W, H, alto };
  }
  function dibujo(etiqueta) {
    const n = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "group", "aria-label": etiqueta || "" });
    escena.append(n);
    return n;
  }
  // Lienzo que se dibuja solo mientras se ve. pintar(ctx, segundos, delta)
  function lienzo(pintar, etiqueta) {
    const n = el("canvas", { role: "img", "aria-label": etiqueta || "" }), ctx = n.getContext("2d");
    let visible = true, vivo = true, antes = 0, t = 0;
    escena.append(n);
    function medir() {
      const r = escena.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
      n.width = Math.max(1, Math.round(r.width * d)); n.height = Math.max(1, Math.round(r.height * d));
    }
    new ResizeObserver(medir).observe(escena); medir();
    new IntersectionObserver(v => { visible = v[0].isIntersecting; }).observe(escena);
    (function paso(ahora) {
      if (!vivo) return;
      const dt = Math.min(0.05, (ahora - antes) / 1000 || 0); antes = ahora;
      if (visible || document.hidden) {
        t += dt;
        ctx.setTransform(n.width / W, 0, 0, n.height / H, 0, 0);
        ctx.clearRect(0, 0, W, H);
        pintar(ctx, t, dt);
      }
      cuadro(paso);
    })(performance.now());
    return { nodo: n, ctx, parar() { vivo = false; } };
  }
  // Repite f(segundos, delta) mientras la escena se ve. Devuelve la función que lo detiene.
  function bucle(f) {
    let vivo = true, visible = true, antes = 0, t = 0;
    new IntersectionObserver(v => { visible = v[0].isIntersecting; }).observe(escena);
    (function paso(ahora) {
      if (!vivo) return;
      const dt = Math.min(0.05, (ahora - antes) / 1000 || 0); antes = ahora;
      if (visible || document.hidden) { t += dt; f(t, dt); }
      cuadro(paso);
    })(performance.now());
    return () => { vivo = false; };
  }
  function punto(e) {
    const r = escena.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }

  /* ───────── Gestos ───────── */
  function arrastre(n, f) {
    n.classList.add("arrastra");
    n.addEventListener("pointerdown", e => {
      if (e.button || f.libre && !f.libre()) return;
      const p = punto(e);
      if (f.toma && f.toma(p, e) === false) return;
      e.preventDefault();
      try { n.setPointerCapture(e.pointerId); } catch (x) { /* el puntero ya se soltó */ }
      n.classList.add("tomado");
      const mueve = v => { if (v.pointerId === e.pointerId && f.mueve) f.mueve(punto(v), p, v); };
      const suelta = v => {
        if (v.pointerId !== e.pointerId) return;
        n.removeEventListener("pointermove", mueve); n.removeEventListener("pointerup", suelta); n.removeEventListener("pointercancel", suelta);
        n.classList.remove("tomado");
        if (f.suelta) f.suelta(punto(v), v);
      };
      n.addEventListener("pointermove", mueve); n.addEventListener("pointerup", suelta); n.addEventListener("pointercancel", suelta);
    });
    return n;
  }
  // Un control de un solo eje. o: { etiqueta, min, max, valor, paso, eje, recorrido, texto(v), cambia(v), suelta(v), libre() }
  function deslizador(n, o) {
    let v = o.valor, base = 0, tecla = false;
    const rango = o.max - o.min;
    crear(n, { role: "slider", tabindex: 0, "aria-label": o.etiqueta, "aria-valuemin": o.min, "aria-valuemax": o.max }, []);
    function poner(x, avisa) {
      v = limita(x, o.min, o.max);
      n.setAttribute("aria-valuenow", Math.round(v * 100) / 100);
      if (o.texto) n.setAttribute("aria-valuetext", o.texto(v));
      if (avisa) o.cambia(v);
    }
    arrastre(n, {
      libre: o.libre, toma() { base = v; },
      mueve(p, p0) { poner(base + (o.eje === "y" ? p0.y - p.y : p.x - p0.x) / o.recorrido * rango, true); },
      suelta() { if (o.suelta) o.suelta(v); }
    });
    n.addEventListener("keydown", e => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (!d || o.libre && !o.libre()) return;
      e.preventDefault(); tecla = true; poner(v + d * (o.paso || rango / 20), true);
    });
    // Solo se suelta lo que antes se movió: así una tecla suelta no despierta un control ya cerrado.
    n.addEventListener("keyup", e => { if (tecla && e.key.slice(0, 5) === "Arrow") { tecla = false; if (o.suelta) o.suelta(v); } });
    poner(v);
    return { get valor() { return v; }, poner };
  }
  // Algo que se mueve en dos direcciones. o: { etiqueta, x, y, paso, limites:[x0,y0,x1,y1], mueve(x,y), suelta(x,y), libre() }
  function movible(n, o) {
    let x = o.x, y = o.y, bx = 0, by = 0, tecla = false;
    const L = o.limites || [0, 0, W, H];
    crear(n, { tabindex: 0, role: "button", "aria-label": o.etiqueta }, []);
    const poner = (a, b, avisa) => { x = limita(a, L[0], L[2]); y = limita(b, L[1], L[3]); if (avisa) o.mueve(x, y); };
    arrastre(n, {
      libre: o.libre, toma() { bx = x; by = y; if (o.toma) o.toma(); },
      mueve(p, p0) { poner(bx + p.x - p0.x, by + p.y - p0.y, true); },
      suelta() { if (o.suelta) o.suelta(x, y); }
    });
    n.addEventListener("keydown", e => {
      const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d || o.libre && !o.libre()) return;
      e.preventDefault(); tecla = true; poner(x + d[0] * (o.paso || 20), y + d[1] * (o.paso || 20), true);
    });
    n.addEventListener("keyup", e => { if (tecla && e.key.slice(0, 5) === "Arrow") { tecla = false; if (o.suelta) o.suelta(x, y); } });
    return { poner, get x() { return x; }, get y() { return y; } };
  }
  // Algo que se toca: responde también a Enter y a la barra espaciadora.
  function tocable(n, etiqueta, f) {
    crear(n, { tabindex: 0, role: "button", "aria-label": etiqueta }, []);
    n.classList.add("toca");
    n.addEventListener("click", f);
    n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(e); } });
    return n;
  }
  const toque = (n, etiqueta) => new Promise(r => tocable(n, etiqueta, r));

  /* ───────── Palabras ───────── */
  // En el teléfono la escena se angosta lo justo para que los botones queden a la vista. Solo achica: así no salta.
  let techo = 0, piso = 0;
  function ajustar() {
    if (innerWidth > 480) return;
    techo = Math.max(techo, escena.getBoundingClientRect().top + scrollY); piso = Math.max(piso, controles.offsetHeight);
    document.documentElement.style.setProperty("--aire", techo + piso + 6 + "px");
  }
  function decir(texto) {
    if (guia.textContent === texto) return;
    guia.textContent = texto; ajustar();
    guia.classList.remove("cambia"); void guia.offsetWidth; guia.classList.add("cambia");
  }
  function ubicar(g) {
    const r = escena.getBoundingClientRect(), a = g.nodo.offsetWidth / 2 + 6, h = g.nodo.offsetHeight;
    const py = g.y * r.height / H, clase = g.nodo.classList;
    const arriba = clase.contains("debajo") ? 6 : clase.contains("centro") ? h / 2 + 6 : h + 6;
    const abajo = clase.contains("debajo") ? h + 6 : clase.contains("centro") ? h / 2 + 6 : 6;
    g.nodo.style.left = limita(g.x * r.width / W, a, Math.max(a, r.width - a)) + "px";
    g.nodo.style.top = limita(py, arriba, Math.max(arriba, r.height - abajo)) + "px";
  }
  // Un texto sobre el dibujo, siempre legible. La clase puede ser "debajo", "centro", "calla" (sin fondo).
  function globo(x, y, texto, clase) {
    const g = { x, y, nodo: el("div", { class: "globo " + (clase || "") }) };
    if (typeof texto === "string") g.nodo.textContent = texto; else g.nodo.append(...[].concat(texto));
    escena.append(g.nodo); globos.push(g); ubicar(g);
    g.quitar = () => { g.nodo.remove(); globos = globos.filter(z => z !== g); };
    g.mover = (a, b) => { g.x = a; g.y = b; ubicar(g); };
    g.decir = t => { g.nodo.textContent = t; ubicar(g); };
    return g;
  }
  new ResizeObserver(() => globos.forEach(ubicar)).observe(escena);
  function callar() { globos.slice().forEach(g => g.quitar()); }
  function pista(x, y) {
    const n = el("div", { class: "pista", estilo: { left: x / W * 100 + "%", top: y / H * 100 + "%" } });
    escena.append(n);
    return n;
  }

  /* ───────── Botones y cierre ───────── */
  function botones(lista) {
    controles.textContent = "";
    const puestos = lista.map(b => {
      const n = b instanceof Node ? b : el("button", { type: "button", class: "boton" + (b.fuerte ? " fuerte" : ""), "aria-pressed": b.pulsado === undefined ? null : String(b.pulsado), onclick: e => b.al(e, n) }, b.t);
      if (b.inactivo) n.disabled = true;
      controles.append(n);
      return n;
    });
    ajustar();
    return puestos;
  }
  const elegir = lista => new Promise(r => {
    botones(lista.map((t, n) => ({ t, fuerte: lista.length === 1, al() { controles.textContent = ""; r(n); } })));
  });
  let abierto = false;
  function abrir(lleva) {
    abierto = true; hallazgo.hidden = false; $("sin-jugar").hidden = true;
    if (lleva) { hallazgo.scrollIntoView({ behavior: quieto.matches ? "auto" : "smooth" }); hallazgo.focus({ preventScroll: true }); }
  }
  // Fin de la pieza: aparece el hallazgo y se puede repetir.
  function listo() {
    abrir(false);
    botones([{ t: "Ver qué encontramos", fuerte: true, al() { abrir(true); } }, { t: "Repetir", al: () => location.reload() }]);
  }
  $("sin-jugar").addEventListener("click", () => abrir(true));
  hallazgo.hidden = true;

  const K = {
    escena, el, s, crear, limita, mezcla, suave, azar, espera, animar, medidas, dibujo, lienzo, bucle, punto, arrastre, deslizador, movible, tocable, toque,
    decir, globo, callar, pista, botones, elegir, listo, get W() { return W; }, get H() { return H; }, get quieto() { return quieto.matches; },
    color: { fondo: "#06222b", hondo: "#041a21", linea: "#1c4650", tenue: "#93b9be", hielo: "#e2f5f4", oro: "#f4c64a", azul: "#64bbff", rosa: "#fb7aa0", verde: "#4fd6a8" }
  };
  // Cada pieza se escribe en su propio archivo, que se carga después de este.
  window.empezar = pieza => {
    Promise.resolve().then(() => pieza(K)).catch(e => {
      console.error(e);
      decir("Esta pieza no pudo abrirse en tu navegador. Abajo está el hallazgo.");
      if (!abierto) abrir(false);
    });
  };
})();
