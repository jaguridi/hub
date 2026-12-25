/* Arma la lista, el bloque de discos y la ficha de cada experimento.
   El HTML manda: cada disco se dibuja a la altura de su nombre en la lista. */
(function () {
  "use strict";
  var datos = window.INVENTARIO;
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var FAMILIA = { C: "Claude", O: "GPT", G: "Gemini", x: "modelo sin registro" };
  var BIT = { C: 1, O: 2, G: 4, x: 8 };
  var ESTADO = {
    linea: "En línea", restringido: "Acceso restringido", local: "Solo en mi computador",
    terminado: "Terminado", caido: "Fuera de línea"
  };
  var PI = Math.PI, SECTOR = PI / 6, INCLINADO = 0.27;
  var ancho = matchMedia("(min-width: 1000px) and (min-height: 620px)");
  var quieto = matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (id) { return document.getElementById(id); };

  /* ───────── Utilidades ───────── */
  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function svg(tag, attrs, padre, texto) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (var a in attrs) n.setAttribute(a, attrs[a]);
    if (texto != null) n.textContent = texto;
    if (padre) padre.appendChild(n);
    return n;
  }
  function icono(d) {
    var s = svg("svg", { viewBox: "0 0 16 16", width: 16, height: 16, "aria-hidden": "true" });
    svg("path", { d: d, fill: "none", stroke: "currentColor", "stroke-width": 1.75, "stroke-linecap": "round", "stroke-linejoin": "round" }, s);
    return s;
  }
  var IZQ = "M10 3 5 8l5 5", DER = "m6 3 5 5-5 5", EQUIS = "m4 4 8 8m0-8-8 8";
  function fecha(f) {
    var p = f.split("-");
    return +p[2] + " " + MESES[+p[1] - 1].slice(0, 3) + " " + p[0];
  }
  function tiempo(f, clase) { var t = el("time", clase, fecha(f)); t.dateTime = f; return t; }
  function mayus(t) { return t[0].toUpperCase() + t.slice(1); }
  // Guion que no se corta: evita "GPT-" al final de una línea.
  function junto(modelo) { return modelo.replace(/-/g, "\u2011"); }
  function familias(modelo) {
    if (!modelo) return "x";
    return /^(Claude|Opus|Fable|Sonnet|Haiku)/.test(modelo) ? "C" : /^GPT/.test(modelo) ? "O" : "G";
  }
  function mezcla(a, b, t) { return a + (b - a) * t; }
  function suave(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }

  /* ───────── Datos ───────── */
  // Los doce meses que terminan en la última actualización, o en el movimiento más nuevo si es posterior.
  var fin = datos.fichas.reduce(function (m, f) { return f.historial[0][0] > m ? f.historial[0][0] : m; }, datos.actualizado).split("-"), escala = [];
  for (var i = 11; i >= 0; i--) {
    escala.push(new Date(Date.UTC(+fin[0], +fin[1] - 1 - i, 1)).toISOString().slice(0, 7));
  }
  function porFecha(a, b) { return a.historial[0][0] < b.historial[0][0] ? 1 : a.historial[0][0] > b.historial[0][0] ? -1 : 0; }
  // Posición de una fecha en la esfera, de 0 a 12, o null si quedó fuera de la escala.
  function posicion(f) {
    var n = escala.indexOf(f.slice(0, 7)), p = f.split("-");
    if (n < 0) return null;
    return n + (+p[2] - 0.5) / new Date(Date.UTC(+p[0], +p[1], 0)).getUTCDate();
  }

  var discos = [], porId = {}, grupos = [];
  datos.grupos.forEach(function (g) {
    var caja = el("section", "grupo"), titulo = el("h2", null, g.nombre), ul = el("ul");
    datos.fichas.filter(function (f) { return f.grupo === g.id; }).sort(porFecha).forEach(function (f) {
      var li = el("li"), a = el("a", "fila"), luces = el("span", "luces");
      a.href = "#" + f.id;
      luces.setAttribute("aria-hidden", "true");
      ["C", "O", "G"].forEach(function (c) { luces.appendChild(el("i", c)); });
      a.appendChild(luces);
      a.appendChild(el("span", "nombre", f.nombre));
      li.appendChild(a); ul.appendChild(li);
      var d = {
        ficha: f, li: li, fila: a, nombre: a.lastChild, luces: luces, visible: true,
        meses: new Float32Array(escala.map(function (m) {
          return (f.meses[m] || "").split("").reduce(function (s, c) { return s + (BIT[c] || 0); }, 0);
        })),
        // Estado animado: y y alfa siguen a la lista; s va de 0 (en el bloque) a 1 (abierto).
        y: null, yMeta: 0, alfa: 0, fuera: 0, foco: 0, s: 0
      };
      discos.push(d); porId[f.id] = d;
    });
    caja.appendChild(titulo); caja.appendChild(ul); $("lista").appendChild(caja);
    grupos.push(caja);
  });

  /* ───────── Bloque de discos ───────── */
  var principal = null, segundo = null;
  try { principal = window.crearDiscos($("lienzo")); } catch (e) { console.error(e); }
  if (!principal) document.documentElement.classList.add("sin-gl");
  else principal.alPerder(
    function () { document.documentElement.classList.add("sin-gl"); },
    function () { document.documentElement.classList.remove("sin-gl"); despertar(); });

  var geo = { cx: 0, R: 0, W: 0, nombres: 0, k: INCLINADO, paso: 26, grosor: 4, alza: 0, esfera: null };
  var elegido = null, encima = null, filtro = "todos";
  var frente = 0, frenteMeta = 11, luz = 0.9, luzMeta = 0.9, andando = false, antes = 0;

  function medir() {
    var nav = $("indice"), W = nav.clientWidth, visibles = discos.filter(function (d) { return d.visible; });
    if (ancho.matches) {
      geo.R = Math.max(104, Math.min(200, W * 0.262));
      geo.cx = W - geo.R - 22;
      var libre = $("lista").clientHeight - parseFloat(getComputedStyle($("lista")).paddingTop);
      grupos.forEach(function (g) { if (!g.hidden) libre -= g.firstChild.offsetHeight; });
      nav.style.setProperty("--fila", Math.max(18, Math.min(38, libre / visibles.length)).toFixed(2) + "px");
    } else {
      // En el teléfono el disco se asoma por la derecha y deja libre el nombre más largo.
      if (geo.W !== W) geo.nombres = 0;
      visibles.forEach(function (d) { geo.nombres = Math.max(geo.nombres, d.nombre.getBoundingClientRect().right); });
      geo.W = W;
      var entero = W >= 700;
      geo.R = entero ? Math.min(190, W * 0.25) : Math.max(92, Math.min(170, (W - geo.nombres - 8) / 1.42));
      geo.cx = entero ? W - geo.R - 24 : W - geo.R * 0.42;
      nav.style.removeProperty("--fila");
    }
    nav.style.setProperty("--cx", geo.cx + "px");
    nav.style.setProperty("--R", geo.R + "px");
    var o = $("lienzo").getBoundingClientRect(), primero = Infinity, r1 = visibles[0].fila.getBoundingClientRect();
    geo.paso = r1.height;
    geo.grosor = Math.min(5, geo.paso * 0.17);
    // La inclinación se ajusta para que el primer disco no se corte arriba.
    geo.k = Math.min(INCLINADO, (r1.bottom - o.top - geo.grosor - 4) / (2 * geo.R));
    // Sube cada disco para que su borde de adelante, que es lo que se ve, quede frente al nombre.
    geo.alza = geo.R * geo.k + geo.grosor - geo.paso / 2;
    visibles.forEach(function (d) {
      var r = d.fila.getBoundingClientRect();
      d.yMeta = r.top - o.top + r.height / 2 - geo.alza;
      primero = Math.min(primero, d.yMeta);
      if (d.y === null) d.y = d.yMeta;
    });
    nav.style.setProperty("--tope", primero + "px");
    var e = $("detalle").hidden ? null : $("detalle").querySelector(".esfera");
    if (e) {
      var q = e.getBoundingClientRect();
      // Los meses se leen aunque la esfera sea chica.
      e.style.setProperty("--letra", Math.max(10, Math.min(14, 2700 / q.width)).toFixed(1) + "px");
      // La esfera ocupa 200 de las 260 unidades del dibujo que lleva encima.
      geo.esfera = { x: q.left - o.left + q.width / 2, y: q.top - o.top + q.height / 2, r: q.width * 100 / 260, ancho: q.width };
    }
    despertar();
  }

  function despertar() {
    if (andando) return;
    andando = true; antes = 0;
    requestAnimationFrame(cuadro);
  }

  function cuadro(t) {
    var dt = antes ? Math.min(0.1, (t - antes) / 1000) : 0.016, vivo = false;
    antes = t;
    var salto = quieto.matches;
    function acercar(a, b, vel, eps) {
      if (salto || Math.abs(b - a) < eps) return b;
      vivo = true;
      return a + (b - a) * (1 - Math.exp(-dt * vel));
    }
    frente = arrastre ? frenteMeta : acercar(frente, frenteMeta, entrada ? 3.2 : 9, 0.002);
    if (frente === frenteMeta) entrada = false;
    luz = acercar(luz, luzMeta, 6, 0.002);
    discos.forEach(function (d, n) {
      var listo = !entrada || frente > n * 0.22;
      d.y = acercar(d.y === null ? d.yMeta : d.y, d.yMeta, 11, 0.1);
      d.alfa = acercar(d.alfa, d.visible && listo ? 1 : 0, 9, 0.004);
      if (!listo) vivo = true;
      d.fuera = acercar(d.fuera, d === encima && d !== elegido ? 1 : 0, 13, 0.004);
      d.foco = acercar(d.foco, d === encima || d === elegido ? 1 : 0, 13, 0.004);
      var meta = d === elegido ? 1 : 0;
      if (d.s !== meta) {
        d.s = salto ? meta : meta ? Math.min(1, d.s + dt / 0.85) : Math.max(0, d.s - dt / 0.6);
        vivo = true;
      }
    });
    if (principal) pintar();
    // Los meses y el brazo aparecen cuando el disco ya se dio vuelta.
    if (elegido && (elegido.s > 0.86 || !principal)) detalle.classList.add("girado");
    if (vivo || arrastre) requestAnimationFrame(cuadro); else andando = false;
  }

  function enBloque(d) {
    return {
      x: geo.cx + d.fuera * geo.R * 0.2 + (1 - d.alfa) * geo.R * 0.5, y: d.y, r: geo.R, k: -geo.k, meses: d.meses,
      rot: -PI / 2 - (frente + 0.5) * SECTOR, alfa: d.alfa, relleno: 1, foco: d.foco, luz: luz - frente * SECTOR * 0.35,
      esfera: 0, frente: frente, grosor: geo.grosor
    };
  }
  // Del bloque a la esfera: primero sale, después se da vuelta.
  function abierto(d, base, meta, s) {
    var sale = suave(0, 0.8, s), gira = suave(0.25, 1, s), giro = -PI / 2 - base.rot;
    giro = ((giro + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI;
    base.x = mezcla(base.x, meta.x, sale);
    base.y = mezcla(base.y, meta.y, suave(0.12, 0.92, s));
    base.r = mezcla(base.r, meta.r, gira);
    base.k = mezcla(-geo.k, 1, gira);
    base.rot += giro * gira;
    base.luz = mezcla(base.luz, 0.7, gira);
    base.esfera = suave(0.6, 1, s);
    base.grosor *= 1 - gira;
    base.foco *= 1 - 0.6 * gira;
    return base;
  }
  function pintar() {
    principal.preparar();
    // De abajo hacia arriba: el bloque se mira desde lo alto.
    var orden = discos.slice().sort(function (a, b) { return b.y - a.y; }), arriba = [];
    orden.forEach(function (d) {
      var p = enBloque(d);
      if (!ancho.matches || d.s === 0 || !geo.esfera) { principal.disco(p); return; }
      var hueco = Object.assign({}, p, { relleno: 0, foco: 0.25, grosor: 0 });
      principal.disco(hueco);
      var q = abierto(d, p, geo.esfera, d.s);
      if (d.s > 0.3) arriba.push(q); else principal.disco(q);
    });
    arriba.forEach(function (q) { principal.disco(q); });
    if (segundo && elegido && !ancho.matches && geo.esfera) {
      segundo.preparar();
      var c = geo.esfera.ancho / 2, b = enBloque(elegido);
      b.x = c; b.y = c; b.r = geo.esfera.r; b.alfa = 1;
      segundo.disco(abierto(elegido, b, { x: c, y: c, r: geo.esfera.r }, elegido.s));
    }
  }

  /* ───────── Meses ───────── */
  // Al llegar a la portada, el bloque se arma mientras recorre el año. Con enlace directo, no.
  var entrada = !quieto.matches && !location.hash, arrastre = null;
  if (!entrada) frente = frenteMeta;

  function ponerMes(n) {
    frenteMeta = Math.max(0, Math.min(11, n));
    leerMes();
    despertar();
  }
  function leerMes() {
    var n = Math.round(Math.max(0, Math.min(11, frenteMeta))), clave = escala[n], cuenta = 0;
    discos.forEach(function (d) {
      var marcas = d.ficha.meses[clave] || "";
      if (d.visible && marcas) cuenta++;
      d.fila.classList.toggle("activa", !!marcas);
      Array.prototype.forEach.call(d.luces.children, function (l) {
        l.classList.toggle("on", marcas.indexOf(l.classList[0]) >= 0);
        l.classList.toggle("nada", marcas === "x");
      });
    });
    $("mes-nombre").textContent = mayus(MESES[+clave.slice(5) - 1]) + " " + clave.slice(0, 4);
    $("mes-cuenta").textContent = !cuenta ? "Ningún experimento" : cuenta === 1 ? "1 experimento" : cuenta + " experimentos";
    $("ver-mes").textContent = "Ver " + (cuenta === 1 ? "el experimento" : "los " + cuenta + " experimentos");
    $("ver-mes").hidden = !cuenta;
    $("mes-antes").disabled = $("hecho-antes").disabled = n === 0;
    $("mes-despues").disabled = $("hecho-despues").disabled = n === 11;
    contarMes(clave);
  }

  // Qué se hizo en el mes elegido: una fila por proyecto, con su último movimiento de ese mes.
  var contado = null;
  function enlace(f, clase) { var a = el("a", clase); a.href = "#" + f.id; return a; }
  function contarMes(clave) {
    if (contado === clave + filtro) return;
    contado = clave + filtro;
    var ol = $("hecho").querySelector("ol"), nombre = MESES[+clave.slice(5) - 1] + " de " + clave.slice(0, 4), filas = [], otros = [];
    discos.forEach(function (d) {
      if (!d.visible) return;
      var h = d.ficha.historial.filter(function (x) { return x[0].slice(0, 7) === clave; });
      if (h.length) filas.push([h, d.ficha]); else if (d.ficha.meses[clave]) otros.push(d.ficha);
    });
    filas.sort(function (a, b) { return a[0][0][0] < b[0][0][0] ? 1 : a[0][0][0] > b[0][0][0] ? -1 : 0; });
    $("t-hecho").textContent = "Lo que hice en " + nombre;
    ol.textContent = "";
    filas.forEach(function (x) {
      var h = x[0][0], li = el("li"), a = enlace(x[1], "cambio"), t = tiempo(h[0]);
      t.textContent = t.textContent.slice(0, -5);
      a.appendChild(t);
      a.appendChild(el("strong", null, x[1].nombre));
      a.appendChild(modelo(h[2], "span"));
      if (x[0].length > 1) a.appendChild(el("span", "mas", "+" + (x[0].length - 1) + " más"));
      a.appendChild(el("span", "hice", h[1]));
      li.appendChild(a); ol.appendChild(li);
    });
    if (otros.length || !filas.length) {
      var li = el("li", "otros");
      li.appendChild(document.createTextNode(!otros.length ? "Nada registrado en este mes" + (filtro === "todos" ? "." : " con este filtro.") : filas.length ? "También trabajé en " : "Trabajé en "));
      otros.forEach(function (f, n) {
        if (n) li.appendChild(document.createTextNode(n < otros.length - 1 ? ", " : " y "));
        var a = enlace(f); a.textContent = f.nombre; li.appendChild(a);
      });
      if (otros.length) li.appendChild(document.createTextNode(", sin un cambio que anotar."));
      ol.appendChild(li);
    }
    ol.scrollTop = 0;
  }
  function pasarMes(paso) { ponerMes(Math.round(frenteMeta) + paso); }
  ["mes", "hecho"].forEach(function (x) {
    $(x + "-antes").appendChild(icono(IZQ));
    $(x + "-despues").appendChild(icono(DER));
    $(x + "-antes").addEventListener("click", function () { pasarMes(-1); });
    $(x + "-despues").addEventListener("click", function () { pasarMes(1); });
  });
  // En el teléfono la lista del mes queda más abajo: este botón lleva hasta ella.
  $("ver-mes").addEventListener("click", function () {
    $("hecho").scrollIntoView({ behavior: quieto.matches ? "auto" : "smooth" });
    $("t-hecho").focus({ preventScroll: true });
  });
  // Rueda del mouse: hacia abajo se retrocede en el tiempo. En un panel táctil también vale hacia los lados.
  var rueda = 0, ultimaRueda = 0;
  $("indice").addEventListener("wheel", function (e) {
    if (!ancho.matches || e.ctrlKey) return;
    e.preventDefault();
    var lado = Math.abs(e.deltaX) > Math.abs(e.deltaY), d = (lado ? e.deltaX : -e.deltaY) * (e.deltaMode ? 30 : 1);
    if (e.timeStamp - ultimaRueda > 250 || d * rueda < 0) rueda = 0;
    ultimaRueda = e.timeStamp;
    rueda += d;
    if (Math.abs(rueda) < 60) return;
    pasarMes(rueda > 0 ? 1 : -1);
    rueda = 0;
  }, { passive: false });

  // Qué disco hay bajo el puntero. El de más arriba tapa a los demás.
  function discoEn(e) {
    var o = $("lienzo").getBoundingClientRect(), x = e.clientX - o.left, y = e.clientY - o.top;
    var lista = discos.filter(function (d) { return d.visible && d !== elegido; }).sort(function (a, b) { return a.yMeta - b.yMeta; });
    for (var n = 0; n < lista.length; n++) {
      var dx = (x - geo.cx) / geo.R, dy = (y - lista[n].yMeta - 2) / (geo.R * geo.k + 2);
      if (dx * dx + dy * dy <= 1) return lista[n];
    }
    return null;
  }
  function rutaCaptura(f) { return "capturas/" + f.id + ".webp"; }
  function enfocar(d) {
    if (encima === d) return;
    if (encima) encima.fila.classList.remove("encima");
    encima = d;
    if (d) {
      d.fila.classList.add("encima");
      if (d.ficha.captura && !d.vista) { d.vista = new Image(); d.vista.src = rutaCaptura(d.ficha); }
    }
    despertar();
  }
  var bloque = $("bloque");
  bloque.addEventListener("pointerdown", function (e) {
    if (e.button) return;
    arrastre = { x: e.clientX, desde: frenteMeta, movido: false, t: e.timeStamp, ux: e.clientX, v: 0 };
    bloque.setPointerCapture(e.pointerId);
    entrada = false;
  });
  bloque.addEventListener("pointermove", function (e) {
    if (!arrastre) {
      if (e.pointerType === "mouse") {
        var d = discoEn(e);
        enfocar(d);
        bloque.style.cursor = d ? "pointer" : "";
      }
      return;
    }
    var dx = e.clientX - arrastre.x;
    if (!arrastre.movido && Math.abs(dx) < 6) return;
    if (!arrastre.movido) { arrastre.movido = true; enfocar(null); bloque.classList.add("girando"); }
    var pasado = e.timeStamp - arrastre.t;
    if (pasado > 0) { arrastre.v = mezcla(arrastre.v, (e.clientX - arrastre.ux) / pasado, 0.6); arrastre.t = e.timeStamp; arrastre.ux = e.clientX; }
    frenteMeta = Math.max(-0.35, Math.min(11.35, arrastre.desde - dx / (geo.R * 0.52)));
    leerMes();
    despertar();
  });
  function soltar(e) {
    if (!arrastre) return;
    // Un gesto rápido sigue de largo; si el dedo se detuvo antes de soltar, no.
    var movido = arrastre.movido, impulso = e.timeStamp - arrastre.t < 80 ? arrastre.v * 160 / (geo.R * 0.52) : 0;
    arrastre = null;
    bloque.classList.remove("girando");
    if (movido) ponerMes(Math.round(frenteMeta - impulso));
    else if (e.type === "pointerup") { var d = discoEn(e); if (d) location.hash = d.ficha.id; }
  }
  bloque.addEventListener("pointerup", soltar);
  bloque.addEventListener("pointercancel", soltar);
  bloque.addEventListener("pointerleave", function () { if (!arrastre) enfocar(null); });
  addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || !ancho.matches) return;
    luzMeta = 0.4 + e.clientX / innerWidth * 1.1;
    if (Math.abs(luzMeta - luz) > 0.01) despertar();
  }, { passive: true });

  /* ───────── Lista ───────── */
  var lista = $("lista");
  function deFila(e) {
    var a = e.target.closest && e.target.closest(".fila");
    return a ? porId[a.hash.slice(1)] : null;
  }
  lista.addEventListener("pointerover", function (e) { if (e.pointerType === "mouse") enfocar(deFila(e)); });
  lista.addEventListener("pointerleave", function () { enfocar(null); });
  lista.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) enfocar(deFila(e)); });
  lista.addEventListener("focusout", function () { enfocar(null); });
  // ↑ ↓ recorren la lista; ← → cambian de mes o, con una ficha abierta, de proyecto.
  addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var paso = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      if (elegido) mover(paso); else pasarMes(paso);
      e.preventDefault();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      var v = discos.filter(function (d) { return d.visible; }), n = v.indexOf(deFila(e));
      if (n < 0) return;
      if (v[n + paso]) v[n + paso].fila.focus();
      e.preventDefault();
    }
  });

  /* ───────── Filtros ───────── */
  var FILTROS = [
    { id: "todos", nombre: "Todos", pasa: function () { return true; } },
    { id: "visitables", nombre: "Se pueden visitar", pasa: function (f) { return !!f.url; } }
  ].concat(["C", "O", "G"].map(function (c) {
    return { id: c, nombre: FAMILIA[c], muestra: c, pasa: function (f) {
      return Object.keys(f.meses).some(function (m) { return f.meses[m].indexOf(c) >= 0; });
    } };
  }));
  FILTROS.forEach(function (x) {
    var b = el("button");
    b.type = "button";
    if (x.muestra) b.appendChild(el("i", "muestra " + x.muestra));
    b.appendChild(el("span", null, x.nombre));
    b.appendChild(el("span", "cuenta", datos.fichas.filter(x.pasa).length));
    b.addEventListener("click", function () { filtrar(x.id); });
    x.boton = b;
    $("filtros").appendChild(b);
  });
  function filtrar(cual) {
    filtro = cual;
    var x = FILTROS.filter(function (f) { return f.id === cual; })[0];
    FILTROS.forEach(function (f) { f.boton.setAttribute("aria-pressed", String(f === x)); });
    discos.forEach(function (d) { d.visible = x.pasa(d.ficha); d.li.hidden = !d.visible; });
    grupos.forEach(function (g) { g.hidden = !g.querySelector("li:not([hidden])"); });
    enfocar(null);
    leerMes();
    if (elegido && !elegido.visible) cerrar(); else { if (elegido) vecinos(); medir(); }
  }

  /* ───────── Ficha abierta ───────── */
  var detalle = $("detalle"), brazo = null, lectura = null, botones = {}, giroBrazo = 0;

  function apuntar(h) {
    var p = posicion(h[0]), partes = h[0].split("-");
    lectura.firstChild.textContent = +partes[2] + " " + MESES[+partes[1] - 1].slice(0, 3);
    lectura.lastChild.textContent = partes[0];
    brazo.classList.toggle("ausente", p === null);
    if (p !== null) {
      // Por el camino más corto, sin dar la vuelta completa.
      var dif = ((p * 30 - giroBrazo) % 360 + 540) % 360 - 180;
      giroBrazo += dif;
      brazo.style.transform = "rotate(" + giroBrazo + "deg)";
    }
    detalle.querySelectorAll("[data-n]").forEach(function (x) { x.classList.toggle("leido", +x.dataset.n === h.n); });
  }

  function crearEsfera(f, historial) {
    var caja = el("div", "esfera"), s = svg("svg", { viewBox: "-130 -130 260 260", "aria-hidden": "true" });
    caja.appendChild(el("canvas"));
    // Dibujo de respaldo, solo si el navegador no tiene WebGL.
    var resp = svg("g", { "class": "respaldo" }, s);
    svg("circle", { r: 100 }, resp);
    escala.forEach(function (m, n) {
      ["C", "O", "G"].forEach(function (c, j) {
        var r = 85 - j * 16.5, a = (n * 30 - 88) * PI / 180, b = (n * 30 - 62) * PI / 180, marcas = f.meses[m] || "";
        svg("path", {
          d: "M" + r * Math.cos(a) + " " + r * Math.sin(a) + "A" + r + " " + r + " 0 0 1 " + r * Math.cos(b) + " " + r * Math.sin(b),
          "class": marcas === "x" ? "x" : marcas.indexOf(c) >= 0 ? c : ""
        }, resp);
      });
      var am = (n * 30 - 75) * PI / 180, cx = 121 * Math.cos(am), cy = 119 * Math.sin(am);
      svg("text", { x: cx.toFixed(1), y: (cy + 3.6).toFixed(1), "class": f.meses[m] ? "con" : "" }, s, MESES[+m.slice(5) - 1].slice(0, 3));
    });
    brazo = svg("g", { "class": "brazo" }, s);
    svg("path", { d: "M0-43V-104" }, brazo);
    svg("circle", { cx: 0, cy: -104, r: 4.5 }, brazo);
    historial.forEach(function (h, n) {
      var p = posicion(h[0]);
      if (p === null) return;
      var a = (p * 30 - 90) * PI / 180;
      svg("circle", { cx: (104 * Math.cos(a)).toFixed(2), cy: (104 * Math.sin(a)).toFixed(2), r: 2.6, "class": "punto", "data-n": n }, s);
    });
    caja.appendChild(s);
    lectura = el("p", "lectura");
    lectura.setAttribute("aria-hidden", "true");
    lectura.appendChild(el("b")); lectura.appendChild(el("span"));
    caja.appendChild(lectura);
    return caja;
  }

  function modelo(m, tag) {
    var p = el(tag || "p", "modelo");
    p.appendChild(el("i", "muestra " + familias(m)));
    p.appendChild(el("span", null, m ? junto(m) : "Sin registro del modelo"));
    return p;
  }

  // La captura se forma punto a punto, como los títulos. Repite el botón, así que el teclado la salta.
  function verCaptura(f) {
    var a = el("a", "captura"), img = el("img");
    a.href = f.url;
    a.tabIndex = -1;
    a.setAttribute("aria-hidden", "true");
    img.width = 960; img.height = 600; img.alt = ""; img.decoding = "async";
    img.addEventListener("load", function () { a.classList.add("llega"); });
    img.addEventListener("error", function () { a.remove(); detalle.classList.remove("con-captura"); medir(); });
    img.addEventListener("animationend", function () { a.classList.replace("llega", "lista"); });
    img.src = rutaCaptura(f);
    a.appendChild(img);
    return a;
  }

  function llenar(d) {
    var f = d.ficha, ultimo = f.historial[0], n;
    var historial = f.historial.map(function (h, i) { var c = h.slice(); c.n = i; return c; });
    detalle.textContent = "";
    detalle.classList.remove("girado");

    var barra = el("div", "barra");
    [["antes", "Anterior", IZQ], ["despues", "Siguiente", DER], ["cerrar", "Cerrar", EQUIS]].forEach(function (x) {
      var b = el("button", x[0]);
      b.type = "button";
      b.appendChild(icono(x[2]));
      b.insertBefore(el("span", null, x[1]), x[0] === "antes" ? null : b.firstChild);
      botones[x[0]] = b;
      barra.appendChild(b);
    });
    botones.antes.addEventListener("click", function () { mover(-1); });
    botones.despues.addEventListener("click", function () { mover(1); });
    botones.cerrar.addEventListener("click", cerrar);
    detalle.appendChild(barra);

    var cab = el("header"), rotulo = el("div", "rotulo");
    var h2 = el("h2", f.nombre.length > 14 ? "largo" : null, f.nombre);
    h2.id = "d-nombre"; h2.tabIndex = -1;
    rotulo.appendChild(h2);
    rotulo.appendChild(el("p", "que", f.que));
    var acceso = el("div", "acceso");
    if (f.url) {
      var a = el("a", "boton", f.accion);
      a.href = f.url;
      a.setAttribute("aria-label", f.accion + ": " + f.nombre);
      acceso.appendChild(a);
    }
    acceso.appendChild(el("span", null, ESTADO[f.estado]));
    rotulo.appendChild(acceso);
    if (f.nota) rotulo.appendChild(el("p", "aclaracion", f.nota));
    cab.appendChild(rotulo);
    detalle.classList.toggle("con-captura", !!f.captura);
    if (f.captura) cab.appendChild(verCaptura(f));
    detalle.appendChild(cab);

    detalle.appendChild(crearEsfera(f, historial));

    var texto = el("div", "texto"), nota = el("section", "ultimo");
    nota.dataset.n = 0;
    nota.appendChild(el("h3", null, "Lo último"));
    nota.appendChild(el("p", "hice", ultimo[1]));
    var pie = el("p", "firma");
    pie.appendChild(tiempo(ultimo[0]));
    nota.appendChild(pie);
    nota.appendChild(modelo(ultimo[2]));
    nota.appendChild(el("p", "oculto", "Meses con trabajo: " + Object.keys(f.meses).map(function (k) {
      return MESES[+k.slice(5) - 1] + " " + k.slice(0, 4) + " (" + f.meses[k].split("").map(function (m) { return FAMILIA[m]; }).join(", ") + ")";
    }).join("; ") + "."));
    texto.appendChild(nota);

    if (historial.length > 1) {
      texto.appendChild(el("h3", "t-antes", "Antes"));
      var ol = el("ol", "movimientos");
      for (n = 1; n < historial.length; n++) {
        var li = el("li"), h = historial[n];
        li.dataset.n = n;
        li.appendChild(tiempo(h[0]));
        li.appendChild(el("p", "hice", h[1]));
        li.appendChild(modelo(h[2]));
        ol.appendChild(li);
      }
      texto.appendChild(ol);
    }
    detalle.appendChild(texto);

    // Leer un movimiento mueve el brazo hasta su fecha.
    function leer(e) {
      var x = e.target.closest("[data-n]");
      if (x) apuntar(historial[+x.dataset.n]);
    }
    texto.addEventListener("pointerover", leer);
    texto.addEventListener("click", leer);
    detalle.querySelector("svg").addEventListener("pointerover", leer);
    texto.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") apuntar(historial[0]); });

    var p0 = posicion(ultimo[0]);
    giroBrazo = p0 === null ? 0 : p0 * 30 - 60;
    brazo.style.transform = "rotate(" + giroBrazo + "deg)";
    vecinos();
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (elegido === d) apuntar(historial[0]); }); });
  }

  function vecinos() {
    var v = discos.filter(function (d) { return d.visible; }), n = v.indexOf(elegido);
    botones.antes.disabled = n <= 0;
    botones.despues.disabled = n === v.length - 1;
  }
  function mover(paso) {
    var v = discos.filter(function (d) { return d.visible; }), otro = v[v.indexOf(elegido) + paso];
    if (!otro) return;
    var enLista = document.activeElement && document.activeElement.classList.contains("fila");
    history.replaceState(null, "", "#" + otro.ficha.id);
    elegir(otro);
    if (enLista) { otro.fila.focus({ preventScroll: true }); return; }
    var b = botones[paso < 0 ? "antes" : "despues"];
    (b.disabled ? $("d-nombre") : b).focus({ preventScroll: true });
  }

  function elegir(d) {
    if (d === elegido) return;
    if (d && !d.visible) filtrar("todos");
    var previo = elegido;
    if (previo) previo.fila.removeAttribute("aria-current");
    elegido = d;
    document.body.classList.toggle("abierto", !!d);
    detalle.hidden = !d;
    $("pagina").inert = !!d && !ancho.matches;
    document.title = (d ? d.ficha.nombre + ", en el inventario" : "Inventario de experimentos") + " de José Guridi";
    segundo = null;
    if (d) {
      d.fila.setAttribute("aria-current", "true");
      llenar(d);
      detalle.scrollTop = 0;
      if (!ancho.matches) {
        d.s = 0;
        if (principal) try { segundo = window.crearDiscos(detalle.querySelector("canvas")); } catch (e) { console.error(e); }
        $("d-nombre").focus({ preventScroll: true });
      }
    } else if (previo && !ancho.matches) {
      previo.s = 0;
      previo.fila.focus({ preventScroll: true });
    }
    medir();
  }
  function cerrar() {
    var previo = elegido;
    history.pushState(null, "", location.pathname + location.search);
    elegir(null);
    if (previo && previo.visible) previo.fila.focus({ preventScroll: true });
    enfocar(null);
  }
  function desdeEnlace() { elegir(porId[decodeURIComponent(location.hash.slice(1))] || null); }
  addEventListener("hashchange", desdeEnlace);
  addEventListener("popstate", desdeEnlace);
  addEventListener("keydown", function (e) { if (e.key === "Escape" && elegido) cerrar(); });

  /* ───────── Portada ───────── */
  $("intro").textContent = datos.fichas.length + " " + $("intro").textContent.replace(/^J/, "j");
  $("actualizado").textContent = "Actualizado el " + (+fin[2]) + " de " + MESES[+fin[1] - 1] + " de " + fin[0] + ".";

  /* ───────── Arranque ───────── */
  filtrar("todos");
  desdeEnlace();
  new ResizeObserver(medir).observe($("indice"));
  addEventListener("resize", medir);
  ancho.addEventListener("change", function () {
    var d = elegido;
    if (d) { elegir(null); elegir(d); }
    medir();
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
})();
