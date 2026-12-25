/* Cosas de parque dibujadas en SVG. Todas se apoyan en el punto (0, 0) y miden parecido a una persona de 58 unidades. */
window.PARQUE = (function () {
  "use strict";
  const HOJA = "#3f9d7a", HOJA2 = "#5cc095", TRONCO = "#7a6250", MADERA = "#d3a263", PIEDRA = "#9fbfc1", AGUA = "#4aa3cf", ORO = "#f4c64a", ROSA = "#fb7aa0", HIELO = "#e2f5f4", OSCURO = "#0b3540";
  const persona = (ropa, piel, pelo, pierna) => `<path d="M-5 0V-22M5 0V-22" stroke="${pierna || OSCURO}" stroke-width="5" stroke-linecap="round"/><path d="M-9-20V-37a9 9 0 0 1 18 0V-20Z" fill="${ropa}"/><circle cy="-51" r="7.5" fill="${piel}"/><path d="M-8-51a8 8 0 0 1 16 0c-3-4-12-4-16 0Z" fill="${pelo}"/>`;
  const sentada = (x, ropa, piel, pelo, mira) => `<g transform="translate(${x} 0) scale(${mira} 1)"><path d="M0-17h13V0" stroke="${OSCURO}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9-14v-16a8.5 8.5 0 0 1 17 0v16Z" fill="${ropa}"/><circle cy="-44" r="7" fill="${piel}"/><path d="M-7.5-44a7.5 7.5 0 0 1 15 0c-3-4-11-4-15 0Z" fill="${pelo}"/></g>`;
  const flor = (x, y, c) => `<path d="M${x} ${y}v-9" stroke="${HOJA2}" stroke-width="2"/><circle cx="${x}" cy="${y - 11}" r="3.6" fill="${c}"/>`;
  const P = {
    arbol: `<path d="M-5 0-3-42h6L5 0Z" fill="${TRONCO}"/><circle cx="-18" cy="-52" r="19" fill="${HOJA}"/><circle cx="18" cy="-54" r="20" fill="${HOJA}"/><circle cy="-72" r="25" fill="${HOJA}"/><circle cx="-7" cy="-78" r="15" fill="${HOJA2}"/><circle cx="17" cy="-60" r="9" fill="${HOJA2}"/>`,
    palmera: `<path d="M-4 0C-2-40 4-70 9-104l5 1C10-68 5-38 4 0Z" fill="${TRONCO}"/><g fill="none" stroke="${HOJA2}" stroke-width="6" stroke-linecap="round"><path d="M12-104c-14-14-30-10-36 6"/><path d="M12-104c14-14 30-10 36 6"/><path d="M12-104c-4-18-18-26-30-22"/><path d="M12-104c4-18 18-26 30-22"/><path d="M12-104c-16-2-24 10-24 24"/><path d="M12-104c16-2 24 10 24 24"/></g>`,
    fuente: `<ellipse cy="-6" rx="46" ry="13" fill="${PIEDRA}"/><ellipse cy="-9" rx="39" ry="9.5" fill="${AGUA}"/><path d="M-5-8h10l-2-28h-6Z" fill="${PIEDRA}"/><ellipse cy="-36" rx="17" ry="5" fill="${PIEDRA}"/><path d="M0-38c-3-22-20-22-24 2M0-38c3-22 20-22 24 2M0-38v-24" stroke="${HIELO}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    farola: `<path d="M0 0v-82" stroke="${PIEDRA}" stroke-width="4"/><path d="M-5 0H5" stroke="${PIEDRA}" stroke-width="5" stroke-linecap="round"/><circle cy="-88" r="9" fill="${ORO}"/><circle cy="-88" r="17" fill="${ORO}" opacity=".18"/>`,
    flores: flor(-24, 0, ROSA) + flor(-14, 3, ORO) + flor(-4, -1, HIELO) + flor(6, 3, ROSA) + flor(16, 0, ORO) + flor(26, 2, ROSA),
    reja: `<g stroke="${PIEDRA}" stroke-width="3" stroke-linecap="round"><path d="M-70-24H70M-70-10H70"/>${[-70, -56, -42, -28, -14, 0, 14, 28, 42, 56, 70].map(x => `<path d="M${x} 0v-32"/>`).join("")}</g>`,
    banca: `<path d="M-26 0v-15M26 0v-15" stroke="${OSCURO}" stroke-width="4"/><rect x="-33" y="-20" width="66" height="6" rx="2" fill="${MADERA}"/><rect x="-33" y="-36" width="66" height="5" rx="2" fill="${MADERA}"/><rect x="-33" y="-28" width="66" height="5" rx="2" fill="${MADERA}"/>`,
    cartel: `<path d="M0 0v-44" stroke="${PIEDRA}" stroke-width="4"/><rect x="-20" y="-62" width="40" height="28" rx="3" fill="${HIELO}"/><path d="M-13-54H13M-13-48H8M-13-42H11" stroke="${OSCURO}" stroke-width="2.5"/>`,
    perro: `<g fill="#e8c28d"><path d="M-14-6h22v-10h-22Z"/><path d="M-13 0v-10M-8 0v-10M3 0v-10M8 0v-10" stroke="#e8c28d" stroke-width="4" stroke-linecap="round"/><circle cx="13" cy="-19" r="6.5"/><path d="M15-19h8v5h-7Z"/><path d="M-14-14c-7-2-9-8-7-13" stroke="#e8c28d" stroke-width="3.5" fill="none" stroke-linecap="round"/></g><path d="M9-25l3 9-6-2Z" fill="#a97a45"/><circle cx="15" cy="-20" r="1.3" fill="${OSCURO}"/>`,
    persona: persona("#64bbff", "#d9a177", "#2a1c16"),
    otra: persona(ROSA, "#a9744f", "#1c1210"),
    yo: persona(ORO, "#c98f66", "#2a1c16"),
    trota: `<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"><path d="M0-24 11-14 6 0M0-24-7-12-18-10" stroke="${OSCURO}"/><path d="M3-40 13-32 20-38M3-40-8-33-5-24" stroke="#a9744f" stroke-width="4"/></g><path d="M-6-22 0-46a7 7 0 0 1 10 6L6-22Z" fill="${ORO}"/><circle cx="8" cy="-53" r="7" fill="#a9744f"/><path d="M1-54a7.5 7.5 0 0 1 14-2c-4-2-9-2-14 2Z" fill="#1c1210"/><path d="M1-54c-6 0-9 3-11 7" stroke="#1c1210" stroke-width="4" stroke-linecap="round"/>`,
    paseo: `${persona("#7bd1b0", "#d9a177", "#4a2f22")}<path d="M8-28C20-26 26-22 33-18" stroke="${HIELO}" stroke-width="1.6" fill="none"/><g transform="translate(46 0) scale(.8)"><!--perro--></g>`,
    grupo: `<path d="M-50-15H48M-44-13V0M42-13V0" stroke="${PIEDRA}" stroke-width="6" stroke-linecap="round"/>` + sentada(-34, "#fb7aa0", "#b98058", "#1c1210", 1) + sentada(-2, "#e2f5f4", "#c98f66", "#8f9a9c", 1) + sentada(32, "#64bbff", "#a9744f", "#1c1210", -1),
    puesto: `<rect x="-38" y="-34" width="76" height="34" rx="3" fill="${MADERA}"/><path d="M-34-34v-30M34-34v-30" stroke="${PIEDRA}" stroke-width="4"/><path d="M-44-64h88l-6 16h-76Z" fill="${ROSA}"/><path d="M-22-64h15l-2 16h-15ZM7-64h15l3 16h-15Z" fill="${HIELO}"/><g transform="translate(0 -14)"><path d="M-13 4a13 13 0 0 1 26 0Z" fill="${ORO}"/><path d="M-9 0c3-5 6-1 9-5 3 4 6 0 9 5" stroke="${HOJA}" stroke-width="3" fill="none"/></g>`,
    ciclista: `<g fill="none" stroke="${HIELO}" stroke-width="3"><circle cx="-19" cy="-13" r="12"/><circle cx="20" cy="-13" r="12"/><path d="M-19-13-6-32h20l6 19M-6-32 2-13h-21M14-32l-2-8"/></g><path d="M-8-34 0-56a7 7 0 0 1 9 4L6-42" fill="#7bd1b0"/><path d="M5-50 13-40" stroke="#d9a177" stroke-width="4" stroke-linecap="round"/><path d="M-5-34 5-27 2-13" stroke="${OSCURO}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="-63" r="7" fill="#d9a177"/><path d="M-1-64a8 8 0 0 1 16-1Z" fill="${ORO}"/>`,
    columpios: `<g stroke="${PIEDRA}" stroke-width="4" stroke-linecap="round"><path d="M-44 0-34-66M-24 0-34-66M44 0 34-66M24 0 34-66M-34-66H34"/></g><path d="M-18-66v44M-4-66v44M10-66 16-24M22-66 28-24" stroke="${HIELO}" stroke-width="1.8"/><path d="M-20-21h18M14-23h16" stroke="${ORO}" stroke-width="5" stroke-linecap="round"/>`,
    resbalin: `<path d="M-30 0v-54M-16 0v-54" stroke="${PIEDRA}" stroke-width="4"/><path d="M-30-14h14M-30-28h14M-30-42h14" stroke="${PIEDRA}" stroke-width="3"/><path d="M-16-54C4-52 14-14 42-6" stroke="${ROSA}" stroke-width="9" fill="none" stroke-linecap="round"/>`,
    cancha: `<path d="M-74 0h148L52-36H-52Z" fill="#2f8064"/><g fill="none" stroke="${HIELO}" stroke-width="2.2"><path d="M-68-3H68L48-33H-48ZM0-3v-30"/><ellipse cy="-17" rx="16" ry="6.5"/><path d="M-68-3v-20l14-20v13M68-3v-20L54-43v13"/></g>`,
    aro: `<path d="M0 0v-62" stroke="${PIEDRA}" stroke-width="5"/><rect x="-17" y="-84" width="34" height="24" rx="2" fill="${HIELO}"/><ellipse cy="-62" rx="10" ry="3" fill="none" stroke="${ORO}" stroke-width="3"/><path d="M-9-60l3 13h12l3-13M-3-59l1 12M3-59l-1 12" stroke="${HIELO}" stroke-width="1.4" fill="none"/>`,
    arenero: `<path d="M-46 0H46L34-24H-34Z" fill="${MADERA}"/><path d="M-38-4H38L29-20H-29Z" fill="#f0dcae"/><path d="M-12-9l3-11h12l3 11Z" fill="${ROSA}"/><path d="M14-8 24-19" stroke="${AGUA}" stroke-width="4" stroke-linecap="round"/>`,
    laguna: `<path d="M-60-10c0-14 34-19 62-17 34 1 60 6 58 17S24 2-6 1-60 2-60-10Z" fill="${AGUA}"/><path d="M-32-12h22M4-17h24M-4-5h20" stroke="${HIELO}" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>`,
    piscina: `<path d="M-52 0H52L40-26H-40Z" fill="${HIELO}"/><path d="M-43-4H43L33-22H-33Z" fill="#5fd0ea"/><path d="M36-8v-24a5 5 0 0 1 10 0M36-20h10" stroke="${PIEDRA}" stroke-width="3" fill="none"/>`
  };
  P.paseo = P.paseo.replace("<!--perro-->", P.perro);
  P.avenida = [[-108, .62], [-78, .74], [-42, .88], [42, .88], [78, .74], [108, .62]].map(a => `<g transform="translate(${a[0]} ${-Math.abs(a[0]) * .22 + 12}) scale(${a[1]})">${P.arbol}</g>`).join("");
  P.ciudad = `<g fill="#174b58"><path d="M-150 0v-26h22V-44h20v24h18v-40h16v-18h14v18h10v44h14v-60h20v-14h12v14h12v52h16v-34h22v22h18v-30h20V0Z"/></g><g fill="${ORO}" opacity=".75"><path d="M-104-36h4v5h-4zM-66-50h4v5h-4zM-56-40h4v5h-4zM-6-64h4v5h-4zM4-50h4v5h-4zM14-62h4v5h-4zM50-30h4v5h-4z"/></g>`;
  // Devuelve un grupo de SVG listo para poner en escena.
  function poner(K, cual, x, y, escala, clase) {
    const g = K.s("g", { class: clase || null, transform: `translate(${x} ${y}) scale(${escala || 1})` });
    g.innerHTML = P[cual];
    return g;
  }
  // Cielo y prado. Devuelve los nodos para poder preguntarles o cambiarlos.
  function fondo(K, svg, horizonte, tarde) {
    const { W, H } = K, id = "cielo" + Math.round(horizonte);
    const defs = K.s("defs"); svg.append(defs);
    defs.innerHTML = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tarde ? "#1d4c63" : "#0e4152"}"/><stop offset="1" stop-color="${tarde ? "#d98a74" : "#2b7787"}"/></linearGradient>`;
    const cielo = K.s("rect", { width: W, height: horizonte + 2, fill: `url(#${id})` });
    const prado = K.s("path", { d: `M0 ${horizonte}C${W * .3} ${horizonte - 12} ${W * .65} ${horizonte + 10} ${W} ${horizonte - 4}V${H}H0Z`, fill: "#1f6654" });
    svg.append(cielo, prado);
    return { cielo, prado };
  }
  return { P, poner, fondo };
})();
