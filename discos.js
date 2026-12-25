/* Dibuja discos de memoria con WebGL2, sin dependencias. Cada disco tiene doce sectores
   (meses o años) y tres pistas, cada una con el color que le da su colección en `paleta`.
   Todo se calcula en el sombreador, así que se ve nítido a cualquier tamaño. */
window.crearDiscos = function (lienzo) {
  "use strict";
  var gl = lienzo.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;

  var VERT = [
    "#version 300 es",
    "in vec2 e;",
    "uniform vec2 pantalla, centro;",
    "uniform float r, k, grosor;",
    "out vec2 v;",
    "void main() {",
    "  v = e * vec2(r * 1.12 + 16., r * abs(k) * 1.12 + 16. + grosor);",
    "  vec2 p = (centro + v) / pantalla * 2. - 1.;",
    "  gl_Position = vec4(p.x, -p.y, 0., 1.);",
    "}"
  ].join("\n");

  var FRAG = [
    "#version 300 es",
    "precision highp float;",
    "in vec2 v;",
    "uniform float r, k, grosor, rot, alfa, relleno, foco, luz, esfera, frente;",
    "uniform float m[12];",
    "uniform vec3 paleta[3];",
    "out vec4 sale;",
    "const float PI = 3.14159265;",
    "const float SECTOR = PI / 6.;",
    "const vec3 HIELO = vec3(.80, .96, .96);",
    "vec3 familia(int j) {",
    "  return j == 0 ? paleta[0] : j == 1 ? paleta[1] : paleta[2];",
    "}",
    // ¿Está encendida la familia j en este mes? El bit 8 es «sin registro».
    "float bit(float mes, int j) { return mod(floor(mes / float(1 << j)), 2.); }",
    "float banda(float x, float a, float b, float f) {",
    "  return smoothstep(a - f, a + f, x) * (1. - smoothstep(b - f, b + f, x));",
    "}",
    "void sobre(inout vec4 c, vec3 color, float a) { c = vec4(color * a, a) + c * (1. - a); }",
    "void main() {",
    "  float ks = abs(k) < .012 ? (k < 0. ? -.012 : .012) : k;",
    "  vec2 q = vec2(v.x, v.y / ks) / r;",
    "  float rho = max(length(q), 1e-4);",
    "  float phi = atan(q.y, q.x);",
    "  float f = max(length(vec2(q.x, q.y / ks)) / (rho * r) * .75, 1e-4);",
    "  float u = mod((phi - rot) / SECTOR, 12.);",
    "  int i = int(u);",
    "  float fu = fract(u);",
    "  float fa = length(vec2(-q.y, q.x / ks)) / (rho * rho * r) / SECTOR * .75;",
    "  float mes = m[i];",
    "  vec4 c = vec4(0.);",

    // Halo del disco enfocado.
    "  sobre(c, HIELO, foco * .20 * exp(-max(rho - 1., 0.) / f * .75 / 9.) * step(1., rho));",

    // Canto: el grosor del disco, que también se enciende.
    "  float s = v.x / r;",
    "  if (abs(s) < 1. && grosor > .2) {",
    "    float h = sqrt(1. - s * s), y = r * abs(ks) * h;",
    "    float w = smoothstep(y - .6, y + .6, v.y) * (1. - smoothstep(y + grosor - .6, y + grosor + .6, v.y));",
    "    float uw = mod((atan(h * sign(ks), s) - rot) / SECTOR, 12.);",
    "    float mw = m[int(uw)];",
    "    vec3 cw = vec3(.045, .20, .235) * (.55 + .75 * pow(1. - abs(s), .6));",
    // Si hubo varias familias, el canto se reparte en franjas en vez de mezclar los colores.
    "    float n = bit(mw, 0) + bit(mw, 1) + bit(mw, 2);",
    "    if (n > 0.) {",
    "      float turno = floor(clamp((v.y - y) / grosor, 0., .999) * n);",
    "      vec3 fam = cw;",
    "      for (int j = 2; j >= 0; j--) if (bit(mw, j) > .5) { if (turno < .5) { fam = familia(j); turno = 99.; } else turno -= 1.; }",
    "      cw = mix(cw, fam, .62 * smoothstep(0., .06, fract(uw)) * smoothstep(1., .94, fract(uw)));",
    "    }",
    "    sobre(c, cw, w * relleno);",
    "  }",

    // Cuerpo de vidrio oscuro con el reflejo de un plato giratorio.
    "  float hueco = mix(.15, 0., esfera);",
    "  float cuerpo = banda(rho, hueco, 1., f);",
    "  if (hueco < .01) cuerpo = 1. - smoothstep(1. - f, 1. + f, rho);",
    "  float a1 = pow(abs(cos(phi - luz)), 26.), a2 = pow(abs(cos(phi - luz - .62)), 90.);",
    "  float brillo = (a1 * .30 + a2 * .22) * smoothstep(.12, .5, rho);",
    "  vec3 vidrio = mix(vec3(.022, .105, .135), vec3(.035, .165, .20), smoothstep(.2, 1., rho));",
    "  vidrio += HIELO * brillo * mix(1., .55, esfera) + HIELO * foco * .035;",
    "  sobre(c, vidrio, cuerpo * mix(.90, .96, esfera) * relleno);",

    // Pistas de datos.
    "  float g = min(1.6 * fa, .3);",
    "  float ang = smoothstep(g, g + 1.5 * fa, fu) * smoothstep(g, g + 1.5 * fa, 1. - fu);",
    "  float dist = abs(mod(u - .5 - frente + 6., 12.) - 6.);",
    "  float leido = mix(mix(1., .58, smoothstep(.35, .75, dist)), 1., esfera);",
    "  for (int j = 0; j < 3; j++) {",
    "    float b0 = .92 - float(j) * .165, a0 = b0 - .135, mid = (a0 + b0) * .5;",
    "    float celda = banda(rho, a0, b0, f) * ang;",
    "    float on = bit(mes, j), nada = bit(mes, 3);",
    "    sobre(c, HIELO, celda * .075 * relleno);",
    "    vec3 fam = familia(j);",
    "    float nucleo = 1. - smoothstep(0., .075, abs(rho - mid));",
    "    float bruma = exp(-pow((rho - mid) / .11, 2.)) * smoothstep(0., .3, fu) * smoothstep(0., .3, 1. - fu);",
    "    c.rgb += fam * on * bruma * .30 * leido * cuerpo * relleno;",
    "    sobre(c, fam + vec3(.16) * nucleo * leido, celda * on * leido * relleno);",
    "    sobre(c, vec3(.54, .63, .65), celda * nada * .55 * leido * relleno);",
    "  }",

    // Líneas: canto exterior y eje.
    "  float px = f / .75;",
    "  sobre(c, HIELO, banda(rho, 1. - 1.1 * px, 1. + .2 * px, f) * (.26 + .62 * foco));",
    "  sobre(c, HIELO, banda(rho, .30, .30 + 1. * px, f) * .22 * relleno * (1. - esfera));",
    "  sobre(c, HIELO, banda(rho, .15, .15 + 1. * px, f) * .30 * relleno * (1. - esfera));",
    "  sobre(c, HIELO, banda(rho, .425, .425 + 1. * px, f) * .28 * esfera);",
    "  sale = c * alfa;",
    "}"
  ].join("\n");

  var prog, loc;
  function sombreador(tipo, texto) {
    var s = gl.createShader(tipo);
    gl.shaderSource(s, texto);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function iniciar() {
    prog = gl.createProgram();
    gl.attachShader(prog, sombreador(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sombreador(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var e = gl.getAttribLocation(prog, "e");
    gl.enableVertexAttribArray(e);
    gl.vertexAttribPointer(e, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    loc = {};
    ["pantalla", "centro", "r", "k", "grosor", "rot", "alfa", "relleno", "foco", "luz", "esfera", "frente", "m", "paleta"].forEach(function (n) {
      loc[n] = gl.getUniformLocation(prog, n);
    });
  }
  iniciar();

  var dpr = 1;
  return {
    alPerder: function (perdido, vuelto) {
      lienzo.addEventListener("webglcontextlost", function (e) { e.preventDefault(); perdido(); });
      lienzo.addEventListener("webglcontextrestored", function () { iniciar(); vuelto(); });
    },
    // Ajusta la resolución al tamaño en pantalla y borra el cuadro anterior.
    preparar: function () {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.round(lienzo.clientWidth * dpr), h = Math.round(lienzo.clientHeight * dpr);
      if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(loc.pantalla, w, h);
    },
    disco: function (d) {
      if (d.alfa < 0.004) return;
      gl.uniform2f(loc.centro, d.x * dpr, d.y * dpr);
      gl.uniform1f(loc.r, d.r * dpr);
      gl.uniform1f(loc.k, d.k);
      gl.uniform1f(loc.grosor, d.grosor * dpr);
      gl.uniform1f(loc.rot, d.rot);
      gl.uniform1f(loc.alfa, d.alfa);
      gl.uniform1f(loc.relleno, d.relleno);
      gl.uniform1f(loc.foco, d.foco);
      gl.uniform1f(loc.luz, d.luz);
      gl.uniform1f(loc.esfera, d.esfera);
      gl.uniform1f(loc.frente, d.frente);
      gl.uniform1fv(loc.m, d.meses);
      gl.uniform3fv(loc.paleta, d.paleta);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  };
};
