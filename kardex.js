(function () {
  "use strict";
  var datos = window.INVENTARIO;
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var FAMILIA = { C: "Claude", O: "GPT", G: "Gemini", x: "modelo sin registro" };
  var ESTADO = {
    linea: "En línea", restringido: "Acceso restringido", local: "Solo en mi computador",
    terminado: "Terminado", caido: "Fuera de línea"
  };

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function fecha(f) {
    var p = f.split("-"), mes = MESES[+p[1] - 1].slice(0, 3);
    return (p[2] ? +p[2] + " " : "") + mes + " " + p[0];
  }
  function tiempo(f, clase) {
    var t = el("time", clase, fecha(f));
    t.dateTime = f;
    return t;
  }
  // Guion que no se corta: evita "GPT-" al final de una línea.
  function junto(modelo) { return modelo.replace(/-/g, "\u2011"); }
  function familia(modelo) {
    if (!modelo) return "x";
    return /^Claude/.test(modelo) ? "C" : /^GPT/.test(modelo) ? "O" : "G";
  }

  // Los doce meses que terminan en la última actualización.
  var fin = datos.actualizado.split("-"), escala = [];
  for (var i = 11; i >= 0; i--) {
    var d = new Date(Date.UTC(+fin[0], +fin[1] - 1 - i, 1));
    escala.push(d.toISOString().slice(0, 7));
  }

  function crearEscala(ficha) {
    var caja = el("span", "escala");
    caja.setAttribute("aria-hidden", "true");
    escala.forEach(function (clave) {
      var mes = MESES[+clave.slice(5) - 1];
      var celda = el("span", "mes"), marcas = ficha.meses[clave] || "";
      celda.appendChild(el("b", null, mes[0].toUpperCase()));
      marcas.split("").forEach(function (m) { celda.appendChild(el("i", "pestana " + m)); });
      if (marcas) {
        celda.dataset.mes = mes[0].toUpperCase() + mes.slice(1) + " " + clave.slice(0, 4);
        celda.dataset.marcas = marcas;
      }
      caja.appendChild(celda);
    });
    return caja;
  }

  function crearFicha(ficha) {
    var ultimo = ficha.historial[0];
    var caja = el("details", "ficha");
    caja.id = ficha.id;
    caja.dataset.visitable = ficha.url ? "si" : "no";

    var canto = el("summary", "canto");
    canto.appendChild(el("span", "nombre", ficha.nombre));
    canto.appendChild(el("span", "que", ficha.que));
    canto.appendChild(crearEscala(ficha));
    canto.appendChild(tiempo(ultimo[0], "cuando"));
    caja.appendChild(canto);

    var cuerpo = el("div", "cuerpo");

    var nota = el("section", "ultimo");
    nota.appendChild(el("h3", null, "Lo último"));
    nota.appendChild(el("p", "texto", ultimo[1]));
    var con = el("p", "con");
    con.appendChild(tiempo(ultimo[0]));
    con.appendChild(document.createTextNode(ultimo[2] ? ", con " + junto(ultimo[2]) : ", sin registro del modelo"));
    nota.appendChild(con);
    var pie = el("div", "acceso");
    if (ficha.url) {
      var a = el("a", "boton", ficha.accion);
      a.href = ficha.url;
      a.setAttribute("aria-label", ficha.accion + ": " + ficha.nombre);
      pie.appendChild(a);
    }
    pie.appendChild(el("span", "estado", ESTADO[ficha.estado]));
    nota.appendChild(pie);
    if (ficha.nota) nota.appendChild(el("p", "aclaracion", ficha.nota));
    nota.appendChild(el("p", "oculto", "Meses con trabajo: " + Object.keys(ficha.meses).map(function (k) {
      return MESES[+k.slice(5) - 1] + " " + k.slice(0, 4) + " (" + ficha.meses[k].split("").map(function (m) { return FAMILIA[m]; }).join(", ") + ")";
    }).join("; ") + "."));
    cuerpo.appendChild(nota);

    var antes = ficha.historial.slice(1);
    if (!antes.length) { cuerpo.classList.add("unico"); caja.appendChild(cuerpo); return caja; }
    var tabla = el("table", "movimientos"), cab = el("tr");
    tabla.appendChild(el("caption", null, "Historial anterior de " + ficha.nombre));
    ["Antes", "Qué hice", "Modelo"].forEach(function (t) {
      var th = el("th", null, t); th.scope = "col"; cab.appendChild(th);
    });
    var thead = el("thead"), tbody = el("tbody");
    thead.appendChild(cab); tabla.appendChild(thead); tabla.appendChild(tbody);
    antes.forEach(function (h) {
      var tr = el("tr"), f = el("td", "f"), m = el("td", "m");
      f.appendChild(tiempo(h[0]));
      m.appendChild(el("i", "muestra " + familia(h[2])));
      m.appendChild(el("span", null, h[2] ? junto(h[2]) : "Sin registro"));
      tr.appendChild(f); tr.appendChild(el("td", "q", h[1])); tr.appendChild(m);
      tbody.appendChild(tr);
    });
    cuerpo.appendChild(tabla);
    caja.appendChild(cuerpo);
    return caja;
  }

  var raiz = document.getElementById("gavetas"), gavetas = [];
  datos.grupos.forEach(function (g) {
    var fichas = datos.fichas.filter(function (f) { return f.grupo === g.id; })
      .sort(function (a, b) { return a.historial[0][0] < b.historial[0][0] ? 1 : a.historial[0][0] > b.historial[0][0] ? -1 : 0; });
    var caja = el("section", "gaveta"), rotulo = el("h2", "rotulo", g.nombre), pila = el("div", "pila");
    var cuenta = el("span", "cuenta");
    rotulo.appendChild(cuenta);
    rotulo.id = "g-" + g.id;
    caja.setAttribute("aria-labelledby", rotulo.id);
    fichas.forEach(function (f) { pila.appendChild(crearFicha(f)); });
    caja.appendChild(rotulo); caja.appendChild(pila); raiz.appendChild(caja);
    gavetas.push({ caja: caja, cuenta: cuenta });
  });
  document.getElementById("intro").textContent = datos.fichas.length + " " +
    document.getElementById("intro").textContent.replace(/^J/, "j");
  document.getElementById("actualizado").textContent = "Actualizado el " + (+fin[2]) + " de " + MESES[+fin[1] - 1] + " de " + fin[0] + ".";

  function filtrar(cual) {
    gavetas.forEach(function (g) {
      var visibles = 0;
      g.caja.querySelectorAll(".ficha").forEach(function (f) {
        f.hidden = cual === "visitables" && f.dataset.visitable === "no";
        if (!f.hidden) visibles++;
      });
      g.cuenta.textContent = visibles === 1 ? "1 ficha" : visibles + " fichas";
      g.caja.hidden = !visibles;
    });
    botones.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filtro === cual)); });
  }
  var botones = Array.prototype.slice.call(document.querySelectorAll("[data-filtro]"));
  botones.forEach(function (b) { b.addEventListener("click", function () { filtrar(b.dataset.filtro); }); });
  filtrar("todas");

  // Enlace directo a una ficha: hub.jaguridi.cl/#voidcaster
  function abrirDesdeEnlace() {
    var f = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!f || !f.classList.contains("ficha")) return false;
    if (f.hidden) filtrar("todas");
    f.open = true;
    f.scrollIntoView({ block: "start" });
    return true;
  }
  if (!abrirDesdeEnlace()) raiz.querySelector(".ficha").open = true;
  window.addEventListener("hashchange", abrirDesdeEnlace);

  // Detalle del mes al pasar por la escala.
  var globo = document.getElementById("globo");
  raiz.addEventListener("pointerover", function (e) {
    var c = e.target.closest(".mes[data-marcas]");
    if (!c || e.pointerType === "touch") { globo.hidden = true; return; }
    globo.textContent = "";
    globo.appendChild(el("strong", null, c.dataset.marcas.split("").map(function (m) { return FAMILIA[m]; }).join(", ")));
    globo.appendChild(el("span", null, c.dataset.mes));
    globo.hidden = false;
    var r = c.getBoundingClientRect(), w = globo.offsetWidth;
    globo.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
    globo.style.top = (r.top - globo.offsetHeight - 10) + "px";
  });
  raiz.addEventListener("pointerleave", function () { globo.hidden = true; });
  addEventListener("scroll", function () { globo.hidden = true; }, { passive: true });
})();
