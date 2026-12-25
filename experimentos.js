/* Datos del inventario. Para actualizar una ficha, agrega un movimiento ARRIBA en
   `historial` y, si corresponde, la letra del mes en `meses`.

   estado:  linea | restringido | local | terminado | caido
   meses:   C = Claude, O = GPT (OpenAI), G = Gemini, x = sin registro del modelo
   historial: [fecha, qué hice, modelo]   (el primero es "lo último")
   captura: true si existe capturas/<id>.webp, de 960 × 600                      */
window.INVENTARIO = {
  actualizado: "2026-12-24",
  grupos: [
    { id: "juegos", nombre: "Juegos" },
    { id: "sitios", nombre: "Sitios" },
    { id: "apps", nombre: "Aplicaciones" }
  ],
  fichas: [
    /* ───────── Juegos ───────── */
    {
      id: "voidcaster", grupo: "juegos", nombre: "Voidcaster",
      que: "Juego de cartas y horror cósmico, inspirado en Dawncaster",
      estado: "linea", url: "https://voidcaster.j-guridi-b.workers.dev/", accion: "Jugar", captura: true,
      meses: { "2026-09": "COG", "2026-11": "G", "2026-12": "C" },
      historial: [
        ["2026-12-24", "Versión 4.0. Dos historias nuevas que se abren al terminar la original, ocho subclases y mejoras que se conservan entre intentos. Sin ellas es casi imposible ganar.", "Claude Opus 5.6"],
        ["2026-12-24", "Versión 3.3. Se adapta a teléfono, tableta y computador: las cartas ya no se tapan y todos los textos se leen enteros. La revisé en 65 pantallas y 24 tamaños de ventana.", "Claude Opus 5.6"],
        ["2026-12-23", "Versión 3.2. Empieza con un prólogo de tres etapas que enseña a jugar como parte de la historia. Con ella quedó en línea todo lo hecho desde la 2.0.", "Claude Opus 5.6"],
        ["2026-12-23", "Versión 3.1, de equilibrio. Probé 20 mazos con jugadores simulados: todos pueden ganar y cada nivel de dificultad cuesta más que el anterior.", "Claude Opus 5.6"],
        ["2026-12-21", "Versión 3.0. Combate pintado a pantalla completa, nueve eventos, tres jefes y música generada en el navegador. El arte lo hice en mi computador con Z‑Image‑Turbo.", "Claude Opus 5.6"],
        ["2026-11-23", "Versión 2.2. Ilustraciones propias por carta, retratos, sonido ambiental y juego con teclado.", "Gemini 4 Neon"],
        ["2026-09-05", "Versiones 2.0 y 2.1. Pactos, guardado exacto de la partida y un experimento de 3.000 partidas simuladas.", "GPT-6 Astra"],
        ["2026-09-03", "Combate contra varios enemigos, talentos, forja y la historia de Echo-4. Fable coordinó y revisó; Opus programó.", "Claude Fable 5.1 y Opus 5"],
        ["2026-09-02", "Primera versión, y el mismo día una auditoría con GPT-5.6 Sol que mostró que era demasiado fácil.", "Gemini 3.8 Flash"]
      ]
    },
    {
      id: "ultima-aurora", grupo: "juegos", nombre: "La Última Aurora",
      que: "Juego de rol que avanza cuando termino mis tareas reales",
      estado: "linea", url: "https://pmrpg.jaguridi.cl/", accion: "Abrir",
      nota: "Se entra con una cuenta de Google.",
      meses: { "2026-08": "CO", "2026-09": "CO", "2026-10": "CO" },
      historial: [
        ["2026-10-22", "Servidor para que jueguen amigos, clases, mazmorras y refugio. Arreglé una caída al girar el teléfono.", "Claude Opus 5.5"],
        ["2026-10-15", "De nueve pantallas a cuatro secciones, audio en el teléfono y un ritmo de clases más lento.", "Claude Opus 5.5"],
        ["2026-09-09", "Revisión completa de gráficos, historia y mecánicas, que terminó en la segunda versión.", "GPT-6 Astra"],
        ["2026-09-07", "El segundo acto, los Pantanos, se puede jugar entero.", "Claude Fable 5.1"],
        ["2026-08-13", "Imágenes, revisión de la historia y versión para celular.", "GPT-5.6 Sol"],
        ["2026-08-10", "Nace como una capa de juego sobre mi panel de proyectos.", "Claude Fable 5 y Opus 5"]
      ]
    },
    {
      id: "preludio", grupo: "juegos", nombre: "Preludio",
      que: "Juego de rol táctico, precuela de El corazón de la música",
      estado: "linea", url: "https://juegopreludiocdm.jaguridi.cl/", accion: "Jugar", captura: true,
      nota: "En línea está la primera versión.",
      meses: { "2026-06": "C", "2026-07": "C", "2026-12": "C" },
      historial: [
        ["2026-12-23", "Empecé a rehacerlo desde cero, después de un análisis crítico de la primera versión.", "Claude Opus 5.6"],
        ["2026-07-11", "Plan de mejora: ni las mecánicas ni los gráficos me convencían.", "Claude Fable 5"],
        ["2026-06-15", "Batallas grandes en todas las etapas, misiones opcionales, cofres y dificultad equilibrada.", "Claude Opus 4.8"],
        ["2026-06-13", "Primera versión jugable, con Phaser 3.", "Claude Opus 4.8"]
      ]
    },
    {
      id: "eplye", grupo: "juegos", nombre: "Eplye",
      que: "Estrategia narrativa por ciclos en el mundo de la saga",
      estado: "local",
      meses: { "2026-12": "O" },
      historial: [
        ["2026-12-21", "Cuarta edición. Mapa con 18 lugares, visitas en 2.5D y una maqueta 3D.", "GPT-6.3 Astra"],
        ["2026-12-11", "Partió como un mapa interactivo del mundo de la novela.", "GPT-6.3 Astra"]
      ]
    },
    {
      id: "cancionero", grupo: "juegos", nombre: "El Cancionero",
      que: "Aventura de escucha dentro de los cuadros de la saga",
      estado: "local",
      meses: { "2026-07": "C" },
      historial: [
        ["2026-07-10", "Demo del primer episodio: explorar óleos y responder tocando motivos musicales.", "Claude Fable 5"]
      ]
    },
    {
      id: "huella", grupo: "juegos", nombre: "Huella",
      que: "Juego de rol táctico para PC, con la lógica de Hunter × Hunter",
      estado: "local",
      meses: { "2026-09": "O", "2026-10": "O", "2026-11": "O", "2026-12": "O" },
      historial: [
        ["2026-12-11", "Lecciones de combate dentro de la aventura y un barrio que cambia con la partida.", "GPT-6.3 Astra"],
        ["2026-10-17", "Laboratorio de combate con 22 personajes y 116 habilidades.", "GPT-6 Astra y GPT-6.1 Sol"],
        ["2026-09-06", "Diseño y primer piloto en Godot.", "GPT-6 Astra"]
      ]
    },
    {
      id: "odisea", grupo: "juegos", nombre: "Odisea",
      que: "Colonia espacial que cambia en cada expedición a Marte",
      estado: "local",
      meses: { "2026-12": "O" },
      historial: [
        ["2026-12-11", "Primera versión completa: campaña por ciclos y recorrido en 3D de la nave y la colonia. Cabe en un solo archivo y funciona sin conexión.", "GPT-6.3 Astra"]
      ]
    },
    {
      id: "apocalipsis", grupo: "juegos", nombre: "Apocalipsis",
      que: "Versión digital de un juego de mesa",
      estado: "local",
      meses: { "2026-01": "x" },
      historial: [
        ["2026-01-08", "Importé cartas, personajes y reglas, y generé las imágenes por lote en Antigravity.", null]
      ]
    },

    /* ───────── Sitios ───────── */
    {
      id: "doble-click", grupo: "sitios", nombre: "Doble Click",
      que: "Blog diario de noticias de IA con mirada latinoamericana",
      estado: "linea", url: "https://dobleclick.jaguridi.cl/", accion: "Leer", captura: true,
      nota: "Las entradas las escribe Claude y se publican solas.",
      meses: { "2026-05": "C", "2026-06": "C", "2026-07": "C", "2026-08": "CO", "2026-09": "C", "2026-10": "C", "2026-11": "C", "2026-12": "C" },
      historial: [
        ["2026-12-23", "Pedí una revisión crítica de todas las rutinas y del sitio. La entrada del día la escribió Opus 5.5.", "Claude Opus 5.6"],
        ["2026-10-27", "Doble Lectura, la sección de papers y reportes, pasa a salir lunes y jueves.", "Claude Opus 5.5"],
        ["2026-10-02", "Versión en inglés, con audio doblado.", "Claude Opus 5.5"],
        ["2026-09-28", "Opus 5.5 empieza a escribir las entradas. Nuevo detalle de fuentes y fe de erratas.", "Claude Opus 5.5"],
        ["2026-08-21", "GPT-5.6 Sol revisó el sitio y Claude implementó el plan de mejoras.", "Claude Fable 5"],
        ["2026-06-04", "Nace Doble Lectura.", "Claude Opus 4.8"],
        ["2026-06-01", "El correo semanal de noticias se convierte en blog.", "Claude Opus 4.8"],
        ["2026-05-13", "Primeras rutinas automáticas para reunir noticias.", "Claude Opus 4.7"]
      ]
    },
    {
      id: "corazon-de-la-musica", grupo: "sitios", nombre: "El corazón de la música",
      que: "Saga de novelas, con arte, música, cómic y audiolibro",
      estado: "linea", url: "https://corazondelamusica.jaguridi.cl/", accion: "Explorar", captura: true,
      meses: { "2026-06": "CO", "2026-07": "CO", "2026-08": "CO", "2026-09": "COG", "2026-10": "CO", "2026-11": "COG", "2026-12": "COG" },
      historial: [
        ["2026-12-22", "Edición final a mano de la primera novela. Revisé el prólogo y que ningún cambio contradijera al resto.", "Claude Opus 5.6"],
        ["2026-11-23", "Retomé el audiolibro y probé voces para el narrador.", "Claude Opus 5.5"],
        ["2026-07-30", "La novela gráfica del primer libro llega al sitio. Las páginas las generé en Codex, con GPT-5.6 Sol.", "Claude Opus 5"],
        ["2026-07-11", "Lectura en línea del primer libro, con banda sonora por capítulo.", "Claude Opus 4.8"],
        ["2026-06-14", "Primera versión del sitio.", "Claude Opus 4.8"],
        ["2026-06-11", "Mi borrador de novela se convierte en el plan de una saga.", "Claude Fable 5 y Opus 4.8"]
      ]
    },
    {
      id: "leo-veo-juego", grupo: "sitios", nombre: "Lo que leo, veo y juego",
      que: "Mi repisa de libros, series y videojuegos",
      estado: "linea", url: "https://ocio.jaguridi.cl/", accion: "Mirar", captura: true,
      meses: { "2026-09": "C", "2026-10": "C", "2026-11": "C", "2026-12": "C" },
      historial: [
        ["2026-12-23", "Lomos hechos con las portadas reales y datos al día: 774 libros, 299 series y 113 juegos.", "Claude Opus 5.6"],
        ["2026-11-08", "Rediseño como una repisa iluminada.", "Claude Opus 5.5"],
        ["2026-09-29", "Carátulas para los juegos.", "Claude Opus 5.5"],
        ["2026-09-28", "Primera versión.", "Claude Opus 5.5"]
      ]
    },
    {
      id: "pagina-academica", grupo: "sitios", nombre: "Página académica",
      que: "Investigación, publicaciones, charlas y CV",
      estado: "linea", url: "https://www.jaguridi.cl/", accion: "Visitar", captura: true,
      meses: { "2026-01": "C", "2026-02": "C", "2026-03": "C", "2026-04": "C", "2026-05": "C", "2026-06": "C", "2026-07": "CO", "2026-08": "CO", "2026-09": "CG", "2026-10": "C", "2026-11": "COG", "2026-12": "C" },
      historial: [
        ["2026-12-22", "CV nuevo y estado de las publicaciones al día.", "Claude Opus 5.6"],
        ["2026-09-30", "Estadísticas de Google Scholar, que se actualizan cada semana.", "Claude Opus 5.5"],
        ["2026-07-13", "Revisión completa, leyéndola como alguien que no me conoce.", "Claude Fable 5 y Opus 4.8"],
        ["2026-02-27", "Modo oscuro, accesibilidad y proyectos ordenados en tres capas.", "Claude Opus 4.6"],
        ["2025-11-25", "Partió de una plantilla para páginas académicas.", null]
      ]
    },
    {
      id: "participation-atlas", grupo: "sitios", nombre: "Participation Atlas",
      que: "Panel bilingüe sobre IA y participación ciudadana",
      estado: "linea", url: "https://www.jaguridi.cl/participation-atlas/", accion: "Explorar",
      nota: "Sin el enlace del equipo se abre vacío: los datos están en una planilla.",
      meses: { "2026-11": "CO" },
      historial: [
        ["2026-11-19", "Primera versión: herramientas, países, fechas y literatura, con enlace a cada fuente. Claude ayudó a integrarlo a mi página.", "GPT-6.2 Astra"]
      ]
    },
    {
      id: "ida-y-vuelta", grupo: "sitios", nombre: "Ida y vuelta",
      que: "Mapa de mis viajes y de los libros que traigo de cada país",
      estado: "local",
      meses: { "2026-11": "C", "2026-12": "C" },
      historial: [
        ["2026-12-23", "Portadas nuevas en la estantería y repaso de los viajes, que ya suman 24 países.", "Claude Opus 5.6"],
        ["2026-12-21", "Una ficha para cada libro: de qué trata, por qué importa en su país y quién lo hizo.", "Claude Opus 5.6"],
        ["2026-11-08", "Primera versión, con mapa, estantería, bitácora y pasaporte.", "Claude Opus 5.5"]
      ]
    },
    {
      id: "atlas-de-libros", grupo: "sitios", nombre: "Atlas de Libros",
      que: "El intento anterior a Ida y vuelta",
      estado: "local",
      meses: { "2026-09": "O" },
      historial: [
        ["2026-09-29", "Mejora visual y residencias separadas de los viajes. En noviembre empecé de nuevo con Ida y vuelta.", "GPT-6 Astra"],
        ["2026-09-22", "Primera versión, con Astro.", "GPT-6 Astra"]
      ]
    },
    {
      id: "wanderlust", grupo: "sitios", nombre: "Wanderlust",
      que: "Mi primer mapa de países visitados",
      estado: "caido",
      meses: { "2026-03": "C" },
      historial: [
        ["2026-03-20", "Lo armé en un día: varias visitas por país, escalas e historial de viajes.", "Claude Opus 4.6"]
      ]
    },
    {
      id: "taller-de-mundos", grupo: "sitios", nombre: "Taller de Mundos",
      que: "Taller para aprender a trabajar con IA construyendo un mundo de ficción",
      estado: "restringido",
      meses: { "2026-06": "C" },
      historial: [
        ["2026-06-24", "Taller completo en cuatro capas y un sitio sobrio, pensado para empresas y sector público.", "Claude Opus 4.8"]
      ]
    },
    {
      id: "encuesta-sandboxes", grupo: "sitios", nombre: "Encuesta de sandboxes",
      que: "Panel con las respuestas de un taller sobre sandboxes regulatorios",
      estado: "terminado",
      meses: { "2026-11": "O" },
      historial: [
        ["2026-11-13", "Resultados finales del taller, con las respuestas revisadas.", "GPT-6 Astra"],
        ["2026-11-03", "Primera versión, con respuestas simuladas para probar los gráficos.", "GPT-6 Astra"]
      ]
    },
    {
      id: "visor-de-zines", grupo: "sitios", nombre: "Visor de zines",
      que: "Páginas ilustradas que suenan al recorrerlas",
      estado: "caido",
      meses: { "2026-02": "C" },
      historial: [
        ["2026-02-11", "Prototipo de visor con imágenes y audio por página.", "Claude Opus 4.6"]
      ]
    },
    {
      id: "hub", grupo: "sitios", nombre: "Este inventario",
      que: "El lugar donde anoto todo lo demás",
      estado: "linea",
      meses: { "2026-06": "C", "2026-12": "C" },
      historial: [
        ["2026-12-24", "Sumé mi investigación: 19 publicaciones, y piezas cortas para probar lo que encontramos en 18 de ellas.", "Claude Opus 5.6"],
        ["2026-12-24", "Al girar el bloque se lee qué hice en cada mes, y seis proyectos muestran cómo se ven.", "Claude Opus 5.6"],
        ["2026-12-24", "Rediseño cibernético. Cada experimento es un disco de memoria, y el bloque se gira para recorrer los meses.", "Claude Opus 5.6"],
        ["2026-12-23", "El hub pasó de seis tarjetas a un kárdex con historial y modelos.", "Claude Opus 5.6"],
        ["2026-06-24", "Sexta tarjeta, para el Taller de Mundos.", "Claude Opus 4.8"],
        ["2026-06-17", "Primera versión, con cinco enlaces.", "Claude Opus 4.8"]
      ]
    },

    /* ───────── Aplicaciones ───────── */
    {
      id: "fitfamily", grupo: "apps", nombre: "FitFamily",
      que: "App familiar de ejercicio, con metas, hábitos y láminas",
      estado: "linea", url: "https://fitness.jaguridi.cl/", accion: "Abrir",
      nota: "Se entra con un PIN de la familia.",
      meses: { "2026-02": "C", "2026-03": "C", "2026-05": "C", "2026-06": "C", "2026-07": "C", "2026-08": "C", "2026-09": "CO", "2026-10": "C", "2026-11": "C" },
      historial: [
        ["2026-11-20", "Versión 2. Se acabaron las multas: ahora hay metas propias, hábitos, rachas y un álbum de 53 láminas.", "Claude Fable 5.2 y Opus 5.5"],
        ["2026-09-11", "Versión 1.8, con reglas de recuperación más claras.", "Claude Fable 5.1"],
        ["2026-08-12", "Deportes a elección. Los textos dentro de la app pasan a GPT-5.6 Luna.", "Claude Fable 5"],
        ["2026-06-11", "Mejoras de diseño y de organización.", "Claude Fable 5"],
        ["2026-02-17", "Primera versión.", "Claude Opus 4.6 y Sonnet 4.6"]
      ]
    },
    {
      id: "mi-bitacora", grupo: "apps", nombre: "Mi Bitácora",
      que: "Registro personal de juegos, libros, series y películas",
      estado: "local",
      meses: { "2026-12": "G" },
      historial: [
        ["2026-12-01", "Primera versión. Importa desde Goodreads, SeriesGuide y Nintendo.", "Gemini 4 Hydrogen"]
      ]
    },
    {
      id: "mesa-de-luz", grupo: "apps", nombre: "Mesa de luz",
      que: "Comparador de imágenes, voces y música de la saga",
      estado: "restringido",
      meses: { "2026-07": "CO", "2026-09": "O", "2026-10": "CO" },
      historial: [
        ["2026-10-22", "Segunda versión, con aprobación de textos y registro de cada decisión.", "Claude Opus 5.5"],
        ["2026-09-11", "Suma voces y música, y guarda favoritas por archivo.", "GPT-6 Astra"],
        ["2026-07-18", "La mudé a mi propio servidor en Cloudflare.", "Claude Fable 5"],
        ["2026-07-12", "Primera versión.", "GPT-5.6 Sol"]
      ]
    },
    {
      id: "panel-de-proyectos", grupo: "apps", nombre: "Panel de proyectos",
      que: "Mis tareas y proyectos en un solo lugar",
      estado: "restringido",
      meses: { "2026-06": "C", "2026-07": "C", "2026-08": "C" },
      historial: [
        ["2026-08-17", "Revisión de la sincronización y del diseño de las tareas. Desde entonces el trabajo siguió en La Última Aurora.", "Claude Fable 5"],
        ["2026-07-03", "Cada proyecto muestra su información, sus colaboradores y sus archivos.", "Claude Opus 4.8"],
        ["2026-06-22", "Primera versión, sobre Google Tasks.", "Claude Opus 4.8"]
      ]
    }
  ]
};
