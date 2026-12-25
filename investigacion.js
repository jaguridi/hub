/* Datos de la investigación. Para agregar un paper, copia una ficha y cambia sus campos.
   anios: en qué año salió algo. R revista o congreso, P preprint, I informe o capítulo.
   historial: lo más nuevo primero, con la fecha tan completa como se conozca.
   pieza: cuánto dura la pieza de papers/<id>.html. Sin este campo, la ficha no ofrece probarla.
   Los textos largos de cada pieza están en papers/textos.js. */
window.INVESTIGACION = {
  ultimoAnio: 2027,
  intro: "19 publicaciones sobre cómo decidimos el uso de la tecnología. Casi todas tienen una pieza corta para descubrir lo que encontramos, sin leer el paper. Elige un disco y pruébala.",
  empezar: ["fake-perfects", "sandboxes-genai", "unesco-brief", "paradoxical", "natural-labs", "mental-wellbeing", "park-for-all", "are-you-anonymous"],
  grupos: [
    { id: "gobernar", nombre: "Gobernar lo que aún no entendemos" },
    { id: "decidir", nombre: "Decidir con la gente" },
    { id: "usar", nombre: "Usar sin perder lo humano" }
  ],
  fichas: [
    {
      id: "context-matters", grupo: "gobernar", nombre: "Palancas trabadas",
      que: "Sobre medir si un municipio está listo para la IA.",
      titulo: "Context Matters: Localising UNESCO's Readiness Assessment Methodology", tipo: "Informe",
      autores: "Adya Danaditya, Jose Antonio Guridi Bustos, Shazade Jameson, Cristina Martínez Pinto",
      donde: "UNESCO, 2026", url: "https://unesdoc.unesco.org/ark:/48223/pf0000397306", pieza: "1 minuto",
      hallazgo: "Los exámenes nacionales de IA preguntan por cosas que un municipio no controla. Las Condes creó su propio índice con las que sí puede cambiar.",
      anios: { "2026": "I" }, historial: [["2026", "Publicado por UNESCO"]]
    },
    {
      id: "paradoxical", grupo: "gobernar", nombre: "El interruptor inquieto",
      que: "Sobre cómo se gobierna una tecnología que cambia mientras la regulas.",
      titulo: "Paradoxical Strategies for Emerging Technology Governance", tipo: "Preprint",
      autores: "Jose A. Guridi, Julio Pertuze, Clara Caffrey, Cristobal Cheyre",
      donde: "SSRN, 2026", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6253395", pieza: "2 minutos",
      hallazgo: "Gobernar la IA rara vez consiste en elegir un lado. Responsables de 22 países cuentan que sostienen exigencias opuestas y las reajustan una y otra vez.",
      anios: { "2025": "R", "2026": "P" },
      historial: [["2026", "Preprint en SSRN"], ["2025", "Primera versión, en la Atlanta Conference on Science and Innovation Policy"]]
    },
    {
      id: "sandboxes-genai", grupo: "gobernar", nombre: "Puertas abiertas",
      que: "Sobre quién puede probar una IA junto al regulador.",
      titulo: "Redesigning AI Regulatory Sandboxes for Generative AI: Beyond Traditional For-Profit Innovation", tipo: "Preprint",
      autores: "Jose A. Guridi, Bhargavi Ganesh, Thiago Moraes",
      donde: "SSRN, 2026", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6828339", pieza: "1 minuto",
      hallazgo: "De 16 programas para probar IA junto al regulador, ninguno acepta explícitamente a personas sin organización. Donde hay datos, las empresas son siempre el grupo más grande.",
      anios: { "2026": "P" },
      historial: [["2026", "Preprint en SSRN, discutido en la Privacy Law Scholars Conference"]]
    },
    {
      id: "bid-sandboxes", grupo: "gobernar", nombre: "Suelta al robot",
      que: "Sobre dar un permiso especial para probar un invento.",
      titulo: "Recomendaciones para la implementación de sandboxes regulatorios de IA", lengua: "es", tipo: "Informe",
      autores: "Jose A. Guridi, Pilar Trivelli",
      donde: "Banco Interamericano de Desarrollo, 2025", url: "https://publications.iadb.org/es/recomendaciones-para-la-implementacion-de-sandboxes-regulatorios-de-ia", pieza: "2 minutos",
      hallazgo: "Un sandbox puede dejar que un invento se salte una regla concreta. A cambio fija dónde, cuándo, quién responde y qué obliga a detener la prueba.",
      anios: { "2025": "I" }, historial: [["2025-09", "Publicado por el BID"]]
    },
    {
      id: "piloteando-datos", grupo: "gobernar", nombre: "Ensayar la ley",
      que: "Sobre practicar una ley antes de que rija.",
      titulo: "Sandboxes regulatorios como herramientas de prototipado de política pública: piloteando la Ley de Protección de Datos Personales en Chile", lengua: "es", tipo: "Capítulo de libro",
      autores: "Jose A. Guridi, Carla Illanes",
      donde: "En Actas de las Primeras Jornadas Latinoamericanas de Derecho y Tecnología, Tirant lo Blanch, 2025", pieza: "2 minutos",
      hallazgo: "Una propuesta para Chile: usar los 24 meses previos a la nueva ley de datos para ensayar uno de sus reglamentos con algunas empresas y corregirlo a tiempo.",
      anios: { "2024": "R", "2025": "I" },
      historial: [["2025", "Publicado como capítulo"], ["2024-09", "Presentado en las Jornadas Latinoamericanas de Derecho y Tecnología"]]
    },
    {
      id: "not-global-ai", grupo: "gobernar", nombre: "¿Mundial según quién?",
      que: "Sobre los informes internacionales que guían a los gobiernos.",
      titulo: "This is not Global AI: International Reports on AI as Vehicles of Colonialism in the Age of Generative AI", tipo: "Preprint",
      autores: "Jose A. Guridi, Cristobal Cheyre",
      donde: "SSRN, 2024", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4682872", pieza: "2 minutos",
      hallazgo: "Un informe de 2021 prometía mirar la IA en todo el mundo. En su equipo no había nadie de América Latina, y no avisaba qué datos faltaban.",
      anios: { "2024": "P" }, historial: [["2024", "Preprint en SSRN"]]
    },
    {
      id: "natural-labs", grupo: "gobernar", nombre: "Dos antenas iguales",
      que: "Sobre lo que Chile aprende cuando presta su cielo.",
      titulo: "Natural laboratories as policy instruments for technological learning and institutional capacity building: The case of Chile's astronomy cluster", tipo: "Artículo de revista",
      autores: "Jose A. Guridi, Julio A. Pertuze, Sebastian M. Pfotenhauer",
      donde: "Research Policy, 49(2), 2020", url: "https://doi.org/10.1016/j.respol.2019.103899", pieza: "1 minuto y medio",
      hallazgo: "Tener el mejor cielo del mundo no basta para aprender de él. Importa qué se negocia y quién pone las manos durante la construcción.",
      anios: { "2017": "R", "2019": "R", "2020": "R" },
      historial: [["2020", "Publicado en Research Policy, 49(2)"], ["2019-11", "Disponible en línea"], ["2017", "Primera versión, en la Atlanta Conference on Science and Innovation Policy"]]
    },

    {
      id: "crises-participacion", grupo: "decidir", nombre: "La vela y el frasco",
      que: "Sobre la participación ciudadana en medio de una crisis.",
      titulo: "Crises, Deliberation, and Science, Technology and Innovation Policy in Chile: Can Political Unrest Institutionalise Participation?", tipo: "Capítulo de libro",
      autores: "Iñaki Goñi, Jose A. Guridi",
      donde: "En Science, Society and Innovation, editado por G. Pellegrini y C. Piccolo, Vernon Press, 2027", url: "https://vernonpress.com/book/2626", pieza: "1 minuto",
      hallazgo: "En plena crisis, la participación ciudadana resistió mejor las críticas de frente que el desgaste silencioso: pocos recursos, un equipo sobrecargado y tareas encargadas a terceros.",
      anios: { "2027": "I" }, historial: [["2027", "Capítulo 7 de Science, Society and Innovation, a la venta desde noviembre de 2026"]]
    },
    {
      id: "park-for-all", grupo: "decidir", nombre: "Nadie entra solo",
      que: "Sobre lo que cada persona trae consigo a un parque.",
      titulo: "A park for all: layering transgenerational, translocal, and parochial experiences of immigrant communities in Los Angeles", tipo: "Artículo de revista",
      autores: "Rosie Nguyen, Lee Humphreys, Maria Goula, Cristobal Cheyre, Duarte Santo, Jose A. Guridi, Marco Rangel",
      donde: "Journal of Ethnic and Migration Studies, 2026", url: "https://doi.org/10.1080/1369183X.2026.2655878", pieza: "1 minuto y medio",
      hallazgo: "Para inmigrantes entrevistados en Los Ángeles, un parque guarda la tierra de su familia, los abuelos y la comunidad. A veces también guarda miedo.",
      anios: { "2026": "R" }, historial: [["2026-04-07", "Publicado en Journal of Ethnic and Migration Studies"]]
    },
    {
      id: "fake-perfects", grupo: "decidir", nombre: "El error que conversa",
      que: "Sobre imaginar un parque con vecinos y una IA que se equivoca.",
      titulo: "From Fake Perfects to Conversational Imperfects: Exploring Image-Generative AI as a Boundary Object for Participatory Design of Public Spaces", tipo: "Artículo de congreso",
      autores: "Jose A. Guridi, Angel Hsing-Chi Hwang, Duarte Santo, Maria Goula, Cristobal Cheyre, Lee Humphreys, Marco Rangel",
      donde: "Proceedings of the ACM on Human-Computer Interaction, 9(2), CSCW 2025", url: "https://doi.org/10.1145/3710912", pieza: "2 minutos",
      hallazgo: "Al imaginar un parque con IA, varias imágenes equivocadas despertaron recuerdos y detalles. Una imagen casi exacta, en cambio, dejó poco que decir.",
      anios: { "2024": "P", "2025": "R" }, historial: [["2025-04", "Publicado en PACM HCI, CSCW 2025"], ["2024-11", "Preprint en arXiv"]]
    },
    {
      id: "thoughtful-nlp", grupo: "decidir", nombre: "¿A quién le toca?",
      que: "Sobre por qué los gobiernos usan poco los programas que leen opiniones.",
      titulo: "Thoughtful Adoption of NLP for Civic Participation: Understanding Differences Among Policymakers", tipo: "Artículo de congreso",
      autores: "Jose A. Guridi, Cristobal Cheyre, Qian Yang",
      donde: "Proceedings of the ACM on Human-Computer Interaction, 9(2), CSCW 2025", url: "https://doi.org/10.1145/3711091", pieza: "1 minuto",
      hallazgo: "Autoridades y funcionarios quieren cosas distintas de los programas que leen opiniones ciudadanas, se culpan entre sí por su poco uso y nadie tiene claro quién debe impulsarlos.",
      anios: { "2024": "P", "2025": "R" }, historial: [["2025-04", "Publicado en PACM HCI, CSCW 2025"], ["2024-10", "Preprint en arXiv"]]
    },
    {
      id: "translocal", grupo: "decidir", nombre: "Un barrio en una plaza",
      que: "Sobre diseñar un lugar para gente de muchos países.",
      titulo: "Translocal Imaginaries and Sense of Belonging: Narratives and Mythologies in the Design of the Migrant Urban Commons", tipo: "Artículo de congreso",
      autores: "Duarte Santo, Maria Goula, Lee Humphreys, Cristobal Cheyre, Jose A. Guridi, Marco Rangel",
      donde: "AMPS Proceedings Series, 40(1), 565-577, 2025", url: "https://amps-research.com/wp-content/uploads/2025/03/Amps-Proceedings-Series_40.1.pdf", pieza: "1 minuto y medio",
      hallazgo: "Mezclar los símbolos de todos puede diluirlos y ponerlos en fila puede volverlos adorno. Proponemos dejar lugar para que la gente acumule recuerdos.",
      anios: { "2025": "R" }, historial: [["2025", "Publicado en AMPS Proceedings Series, 40(1)"]]
    },
    {
      id: "image-genai-parks", grupo: "decidir", nombre: "¿Quién pidió esa fuente?",
      que: "Sobre dibujar con IA los parques que la gente describe.",
      titulo: "Image Generative AI to Design Public Spaces: a Reflection of how AI Could Improve Co-Design of Public Parks", tipo: "Artículo de revista",
      autores: "Jose A. Guridi, Cristobal Cheyre, Maria Goula, Duarte Santo, Lee Humphreys, Achilleas Souras, Aishwarya Shankar",
      donde: "Digital Government: Research and Practice, 6(1), 2025", url: "https://doi.org/10.1145/3656588", pieza: "1 minuto y medio",
      hallazgo: "La IA dibuja en segundos los parques que la gente describe. Quienes diseñan echaron de menos poder preguntarle a la imagen por qué puso cada cosa.",
      anios: { "2024": "R", "2025": "R" }, historial: [["2025-02", "Publicado en Digital Government: Research and Practice"], ["2024-04", "Disponible en línea"]]
    },
    {
      id: "nlp-constrained", grupo: "decidir", nombre: "La montaña de papeles",
      que: "Sobre leer miles de opiniones con poco tiempo y sin presupuesto.",
      titulo: "Supporting Participation Processes Using NLP in Constrained Resources Settings", tipo: "Artículo de congreso",
      autores: "Jose A. Guridi, Julio Pertuze, Catalina Zamora",
      donde: "EGOV-CeDEM-ePart 2024, CEUR Workshop Proceedings, vol. 3737", url: "https://ceur-ws.org/Vol-3737/paper30.pdf", pieza: "2 minutos",
      hallazgo: "Un programa sencillo ordenó lo que conversaron más de 1.700 personas. Leyendo 111 de 419 textos, reconocimos 20 de los 23 objetivos que habían salido en las mesas.",
      anios: { "2024": "R" }, historial: [["2024", "Publicado en las actas de EGOV-CeDEM-ePart"]]
    },

    {
      id: "qual-chi27", grupo: "usar", nombre: "Lo que la IA da y quita",
      que: "Sobre hacer investigación cualitativa con ayuda de una IA.",
      titulo: "What AI Gives and Takes from Qualitative Researchers", tipo: "Artículo de congreso",
      autores: "Jose A. Guridi, Mai Ichihara, Jessica McClearn, Daye Kang, Laura Cortes-Rico",
      donde: "CHI 2027, en prensa",
      hallazgo: "Se publica en 2027. Cuando el paper esté disponible, aquí estará lo que encontramos y una pieza para probarlo.",
      anios: { "2027": "R" }, historial: [["2027", "En prensa, CHI 2027"]]
    },
    {
      id: "unesco-brief", grupo: "usar", nombre: "Prohibir no apaga",
      que: "Sobre qué hacer con la IA que ya se usa en el Estado.",
      titulo: "IA en la administración pública: cómo decidir y organizar su uso", lengua: "es", tipo: "Informe",
      autores: "Jose A. Guridi",
      donde: "Oficina de la UNESCO en San José y CILAC, 2026", url: "https://unesdoc.unesco.org/ark:/48223/pf0000399851", pieza: "1 minuto y medio",
      hallazgo: "Cuando una oficina pública prohíbe la IA, su uso puede seguir en cuentas personales. Conviene saber dónde se usa y probar, tarea por tarea, si de verdad ayuda.",
      anios: { "2026": "I" }, historial: [["2026-10-22", "Publicado por UNESCO"]]
    },
    {
      id: "mental-wellbeing", grupo: "usar", nombre: "¿Vitamina o remedio?",
      que: "Sobre los chatbots que prometen cuidar tu ánimo.",
      titulo: "Framing Responsible Design of AI for Mental Well-Being: AI as Primary Care, Nutritional Supplement, or Yoga Instructor?", tipo: "Artículo de congreso",
      autores: "Ned Cooper, Jose A. Guridi, Angel Hsing-Chi Hwang, Beth Kolko, Beth McGinty, Qian Yang",
      donde: "CHI 2026", url: "https://doi.org/10.1145/3772318.3791556", pieza: "1 minuto y medio",
      hallazgo: "Lo que un chatbot de bienestar te promete define de qué debe responder. Si garantiza alivio, tiene que cumplirlo. Si solo anima, debe evitar reemplazar la ayuda que necesitas.",
      anios: { "2026": "RP" }, historial: [["2026-04-13", "Publicado en CHI 2026"], ["2026-02", "Preprint en arXiv"]]
    },
    {
      id: "friction", grupo: "usar", nombre: "Un reloj de otra parte",
      que: "Sobre las costumbres que una app da por hechas.",
      titulo: "Friction as method: a Latin American reading of Digital Culture Shock", tipo: "Reseña de libro",
      autores: "Jose A. Guridi",
      donde: "Tapuya: Latin American Science, Technology and Society, 9(1), 2026", url: "https://doi.org/10.1080/25729861.2025.2607201", pieza: "1 minuto y medio",
      hallazgo: "Cuando una tecnología choca con tu forma de vivir, ese choque muestra a quién imaginaron sus creadores. La reseña propone aprovecharlo antes de esconderlo.",
      anios: { "2026": "R" }, historial: [["2026-03-23", "Publicada en Tapuya"]]
    },
    {
      id: "are-you-anonymous", grupo: "usar", nombre: "Cuarenta contra el azar",
      que: "Sobre lo que tus movimientos dicen de ti en realidad virtual.",
      titulo: "Are You Anonymous? Inferring Personal Information from Nonverbal Behavior Data Tracked in Immersive Virtual Reality", tipo: "Artículo de congreso",
      autores: "Yeonju Jang, Jose A. Guridi, Daniel Molitor, Rachel Kwon, Sneha Nagarajan",
      donde: "CSCW 2023 Companion", url: "https://doi.org/10.1145/3584931.3607004", pieza: "1 minuto y medio",
      hallazgo: "Al ver los movimientos de alguien en realidad virtual, 40 personas casi nunca adivinaron cómo era mejor que el azar. Solo asomaron ventajas mínimas en edad, inglés nativo y peso.",
      anios: { "2023": "R" }, historial: [["2023-10", "Publicado en CSCW 2023 Companion"]]
    }
  ]
};
