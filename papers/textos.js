/* Textos de cada pieza. La frase del hallazgo, los autores y los enlaces vienen de ../investigacion.js.
   gancho: título de la página. real: qué es dato y qué es dibujo, siempre a la vista.
   parrafos, importa, como, nodice: lo que se lee al terminar. tabla: datos del estudio, si ayudan.
   Después de cambiar algo aquí: node papers/generar.js */
module.exports = {
  "natural-labs": {
    gancho: "Dos antenas iguales. Solo una enseñó.",
    real: "La historia de las dos antenas es real. El juego de alinear es una ilustración, y la aguja la inventamos.",
    parrafos: [
      "Chile presta su desierto a varios de los telescopios más avanzados del planeta. En ALMA, dos consorcios hicieron las mismas antenas. Uno las fabricó, armó y mantuvo con empresas japonesas, y el estudio no encontró aprendizaje en Chile. El otro las armó con contratistas chilenos. Venían de instalar maquinaria minera y aprendieron a montar equipos de alta precisión. Después, la empresa que los supervisaba exploró usar ese saber para montar paneles solares en Atacama.",
      "Con las horas de observación pasó algo parecido. Los primeros convenios no reservaban tiempo para la astronomía chilena. El 10 % apareció en 1968 con un socio, y recién en 1997 llegó a todos los observatorios. Gran parte de lo que un país puede aprender se decide antes de encender el telescopio."
    ],
    importa: "Cuando alguien quiera usar algo único de tu país, sea un cielo, un glaciar o un volcán, haz una pregunta antes de la firma: ¿quién va a aprender a hacerlo aquí?",
    como: "43 entrevistas en observatorios, universidades, gobierno, industria y organizaciones internacionales, la mayoría entre 2015 y 2017, además de documentos y estadísticas públicas.",
    nodice: [
      "Es un solo caso. No permite saber qué habría pasado con otro contrato.",
      "Compara dos formas de contratar. No es un juicio sobre Japón ni sobre Europa.",
      "El uso en paneles solares estaba en exploración cuando se escribió el artículo."
    ],
    tabla: { titulo: "Las dos rutas de una antena", cabeza: ["", "Primera ruta", "Segunda ruta"], filas: [
      ["Fabricación", "Japón", "Europa"], ["Montaje", "Empresas japonesas", "Contratistas chilenos, con supervisión alemana"],
      ["Qué sabían antes", "El estudio no lo dice", "Instalar maquinaria minera grande"], ["Qué quedó en Chile", "Nada que el estudio encontrara", "Montaje de alta precisión y una filial local"]
    ] }
  },
  "image-genai-parks": {
    gancho: "¿Quién pidió esa fuente?",
    real: "El pedido es real: lo escribió el equipo a partir de una entrevista. El parque está dibujado para esta página, y lo que nadie pidió son ejemplos nuestros.",
    parrafos: [
      "Un equipo de Cornell probó un generador de imágenes con entrevistas a inmigrantes sobre un antiguo vertedero de Los Ángeles que será parque. Pasar de palabras a dibujos puede ser más rápido y barato, y ayudó a imaginar opciones, incluso cuando la imagen salía absurda.",
      "También aparecieron límites. Había que detallar el ambiente, las actividades, los objetos y el lugar. Cada corrección rehacía la imagen entera. Y no se podía preguntar por los supuestos del dibujo, que era justo lo que el equipo quería hacer para detectar prejuicios. La IA sirve para explorar si alguien conserva el criterio y desconfía de su aparente objetividad."
    ],
    importa: "Si te muestran tu futura plaza hecha con IA, pregunta qué pidió la gente y qué puso la máquina. Una imagen pulida puede parecer neutral sin serlo.",
    como: "Ocho personas de arquitectura y paisaje trabajaron seis meses con una herramienta de 2023 y con entrevistas ya hechas. Después reflexionaron en cuatro entrevistas internas y un taller.",
    nodice: [
      "En esta etapa no participaron vecinos. En un estudio posterior sí describieron parques, mientras el equipo manejaba la IA.",
      "No mide cuántas imágenes salieron sesgadas. Advierte que es probable cuando la comunidad está poco representada.",
      "Los límites técnicos son del programa que usaron. Otros ya permitían corregir por partes."
    ]
  },
  "fake-perfects": {
    gancho: "El error que abrió la conversación",
    real: "Este parque lo dibuja un programa simple, sin IA. Las citas del final son reales y están traducidas. Lo que respondas no se guarda ni se envía.",
    parrafos: [
      "Nueve jóvenes de familias inmigrantes en Los Ángeles describieron parques mientras el equipo los convertía en imágenes con IA. Una salió con las canchas revueltas. Al corregirla, la participante explicó dónde iba cada cosa, dónde estaba ella y qué veía su tía. Otra, de la misma participante, tenía manchas de color en el cielo, y de ahí salió la paleta para mejorar el parque.",
      "En cambio, ante una imagen casi exacta, otra persona dijo que estaba bonita y solo comentó el color de la arena. A las que abrieron la conversación las llamamos «imperfectas que conversan» y a la última, «falsa perfecta». El error ayudó porque alguien supo preguntar."
    ],
    importa: "Cuando te muestren el dibujo de tu futura plaza, decir «esto está mal» también es participar. Corregir puede ayudarte a explicar lo que de verdad te importa.",
    como: "Nueve entrevistas de una hora con IA en vivo, comparadas con ocho entrevistas anteriores sin IA y con seis meses de ensayos internos.",
    nodice: [
      "No contamos palabras ni minutos. Son pocos casos, analizados por el propio equipo, y los dos grupos hablaron de parques distintos.",
      "No prueba que equivocarse sea siempre mejor. La fidelidad también importa.",
      "Un error que repite un estereotipo puede hacer daño."
    ]
  },
  "thoughtful-nlp": {
    gancho: "Nadie sabe a quién le toca",
    real: "Las cifras cuentan cuántas personas entrevistadas hablaron de cada motivo. La escena es ilustrativa y las frases resumen categorías del estudio: no son citas.",
    parrafos: [
      "Hay programas que ayudan a leer montañas de comentarios ciudadanos, pero los gobiernos los usan poco. Para entender por qué, entrevistamos a 7 autoridades políticas de Chile y a 13 funcionarios de Chile y Uruguay. Las 7 autoridades hablaron de ganar legitimidad. Los 13 funcionarios hablaron de aliviar su carga de trabajo.",
      "¿Y qué frena su uso? Los dos grupos nombraron sobre todo la burocracia y el poco conocimiento de estos programas. Después vienen los reproches. Varias autoridades apuntaron a funcionarios que se resisten al cambio. Varios funcionarios apuntaron a jefes que no lideran. Casi nadie reconoció lo que le reprochaban. Eso sí, los dos grupos pidieron transparencia y explicaciones a medida, aunque no coincidieron en para quién ni en cuánto mostrar."
    ],
    importa: "Si nadie se hace cargo de leer mejor, pueden terminar preguntándote menos. Una persona entrevistada contó que recortaban las preguntas para alcanzar a analizar las respuestas.",
    como: "20 entrevistas de una hora a personas de los dos últimos gobiernos de cada país, de coaliciones opuestas.",
    nodice: [
      "Son 20 personas. No representan a todos los gobiernos.",
      "Que nadie mencione un problema no prueba que no exista.",
      "No acusa a nadie de mala fe. Habla de incentivos distintos."
    ],
    tabla: { titulo: "Quién habló de qué", cabeza: ["", "Autoridades, de 7", "Funcionarios, de 13"], filas: [
      ["Ganar legitimidad", "7", "3"], ["Aliviar la carga de trabajo", "1", "13"], ["Burocracia", "5", "6"], ["Falta conocer estos programas", "4", "9"], ["Los funcionarios se resisten al cambio", "4", "1"],
      ["Falta liderazgo de los jefes", "0", "4"], ["Falta infraestructura", "0", "6"], ["Pedir transparencia", "5", "13"], ["Pedir explicaciones a medida", "5", "8"]
    ] }
  },
  "nlp-constrained": {
    gancho: "Leer 111 papeles en vez de 419",
    real: "Las cantidades son del estudio. Los textos de los papeles, las palabras y los nombres de los montones son ejemplos inventados.",
    parrafos: [
      "Chile le preguntó a la gente cómo debía ser su política de inteligencia artificial. Llegaron 2.689 filas de texto, muy distintas entre sí. Analizarlas a mano tomó unos cuatro meses, con un equipo pequeño y sin presupuesto.",
      "Después probamos un método barato que junta textos según las palabras que comparten. Con las respuestas reunidas en 419 documentos, el programa armó 37 montones sin nombre. Leímos tres documentos de cada montón y los bautizamos. Con esos 111 reconocimos 20 de los 23 objetivos del borrador de la política que se habían conversado en las mesas. Tres se le escaparon al programa. La máquina ordenó. Entender qué decía cada montón siguió siendo trabajo humano."
    ],
    importa: "Cuando opinas en una consulta pública, alguien tiene que leerte. Si leer toma meses, tu opinión puede perderse. Una ayuda simple y barata puede hacer más fácil que la lean.",
    como: "Comparamos los 37 temas del programa con los 26 objetivos del borrador que un equipo del ministerio había escrito leyendo a mano.",
    nodice: [
      "No medimos cuánto tiempo ahorra el programa.",
      "Vale para este caso, en español y con este borrador. Un tema quedó tan amplio que calzaba con once objetivos.",
      "Que un tema aparezca en ambos lados no prueba que la gente haya cambiado la política."
    ]
  },
  "park-for-all": {
    gancho: "Nadie entra solo a un parque",
    real: "Las frases son de personas entrevistadas, traducidas del inglés publicado. El plano y la fuerza de los tirones son una ilustración: el estudio no los midió.",
    parrafos: [
      "En Los Ángeles, un enorme vertedero se está convirtiendo en parque. Conversamos con 21 adultos, casi todos inmigrantes o hijos de inmigrantes, y grabamos 19 recuerdos más en un taller. Aparecieron tres capas. La primera es el lugar: un mango o una planta nativa traen otro país. La segunda es la familia: una madre camina directo hacia los frutales que tenía en su patio. La tercera es la compañía: el fútbol, los vecinos, alguien que habla tu idioma.",
      "También apareció el miedo. Algunas personas evitan parques por temor a la policía, y ciertas advertencias pasan de padres a hijos. El mismo parque atrae a unas personas y aleja a otras."
    ],
    importa: "Un árbol que parece adorno puede ser el patio de la abuela de alguien. Antes de diseñar, cambiar o vigilar un parque, conviene preguntar qué recuerda la gente ahí.",
    como: "21 entrevistas de una a tres horas a adultos de 18 a 40 años, y un quiosco con un micrófono que parecía teléfono antiguo, donde la gente contaba en voz alta su recuerdo favorito de un parque.",
    nodice: [
      "No da porcentajes ni representa a todos los inmigrantes de Los Ángeles.",
      "No dice que el parque ya se haya construido con estos recuerdos. Propone usarlos.",
      "Un autor trabaja en la oficina que diseña el parque, y el artículo lo declara."
    ]
  },
  "translocal": {
    gancho: "¿Cabe todo un barrio en una plaza?",
    real: "Seattle y Copenhague son casos reales. Esta plaza es inventada, igual que los vecinos. Tu dibujo no se guarda ni se envía.",
    parrafos: [
      "Muchos barrios reúnen a personas de decenas de países. ¿Cómo se diseña un lugar para todas? Este trabajo compara dos caminos. En un barrio de Seattle, el diseño buscó reunir varias herencias asiáticas en un espacio común, con el riesgo de que alguna quedara diluida. En Copenhague, el parque Superkilen puso lado a lado objetos de más de 60 países, con el riesgo de convertir culturas enteras en decoración.",
      "Para el futuro parque de Puente Hills, en Los Ángeles, imaginamos otra opción: espacios versátiles, donde la pertenencia crezca con el uso y los recuerdos nuevos convivan con los anteriores."
    ],
    importa: "Cuando tu municipio anuncie una plaza «para todos», puedes preguntar algo concreto: ¿habrá lugar para hacer cosas ahí, o solo cosas para mirar?",
    como: "Un ensayo que compara tres lugares a partir de documentos publicados, y un piloto en que relatos de inmigrantes se convirtieron en imágenes con IA.",
    nodice: [
      "El espacio versátil es una propuesta. Todavía hay que probarla.",
      "No dice que Seattle o Copenhague hayan fracasado.",
      "No mide cuánta pertenencia sienten los vecinos de cada lugar."
    ]
  },
  "mental-wellbeing": {
    gancho: "¿Tu chatbot es vitamina o remedio?",
    real: "La prioridad de cada reclamo sale de la tabla 2 del paper. Que una crisis pase siempre primero es nuestra lectura de sus criterios de seguridad. Las personas y sus frases son inventadas.",
    parrafos: [
      "Entrevistamos a 24 expertos y revisamos más de 100 documentos sobre normas de salud en Estados Unidos. Surgieron cuatro comparaciones. Un chatbot de bienestar puede parecerse a un suplemento, a un instructor de yoga, a un medicamento sin receta o a la atención primaria.",
      "Los dos primeros no garantizan resultados. Su mayor riesgo es ocupar el lugar de un profesional o de tus amigos. Los otros dos prometen alivio, así que deben ser seguros, eficaces y accesibles. Además, quien crea el chatbot debería poder explicar qué lo hace funcionar. Y ante una crisis, preguntar no basta: hay que asegurar que la persona llegue a ayuda clínica."
    ],
    importa: "Antes de contarle tus problemas a un chatbot, pregúntate qué te promete y quién responde si falla. Si nadie lo dice con claridad, úsalo como complemento y mantén cerca a tu gente.",
    como: "18 entrevistas a expertos en tecnología, ética y políticas, análisis de normas y una segunda ronda de nueve para poner a prueba las ideas, con seis personas nuevas, sobre todo especialistas en salud mental.",
    nodice: [
      "No evalúa ningún chatbot. No dice que alguno sirva ni que haga daño.",
      "No entrevistó a pacientes ni a usuarios.",
      "«Menos relevante» no quiere decir que dé lo mismo. Algunos expertos creen que un chatbot que ayuda poco ya es irresponsable."
    ],
    tabla: { titulo: "Cuatro promesas, cuatro responsabilidades", cabeza: ["Se parece a", "Para quién", "Qué promete", "De qué responde"], filas: [
      ["Un suplemento", "Personas sanas, en general", "Una mejora general, sin garantía", "Informar con honestidad y no reemplazar otra ayuda"],
      ["Un instructor de yoga", "Personas sanas, en general", "Usar algo probado, sin garantía", "Informar con honestidad y no reemplazar otra ayuda"],
      ["Un medicamento sin receta", "Personas con algo específico", "Alivio garantizado, sin derivación", "Seguridad, eficacia y acceso"],
      ["La atención primaria", "Personas con algo específico", "Alivio y derivación garantizados", "El cuidado y la derivación"]
    ] }
  },
  "are-you-anonymous": {
    gancho: "Cuarenta personas contra una ruleta",
    real: "Todos los números son de la tabla 1 del paper. El movimiento del avatar está hecho con código: los videos del estudio no se muestran.",
    parrafos: [
      "Cinco integrantes del equipo describieron un parque virtual con un visor que seguía su cabeza y sus manos. Después, 40 estudiantes vieron clips de 30 segundos con un avatar neutro que repetía esos movimientos. Tenían que adivinar edad, género, etnia, peso, estatura y si hablaba inglés de nacimiento.",
      "En la mayoría de los casos empataron con el azar. Hubo pocas ventajas, y muy pequeñas. Eso puede tranquilizar demasiado: otros estudios muestran que un algoritmo sí reconoce a un usuario por sus movimientos, con más de 90 % de exactitud."
    ],
    importa: "Que nadie te reconozca detrás de un avatar puede hacerte sentir anónimo. Tus movimientos quedan guardados como números, y una máquina puede leer en ellos más que otra persona.",
    como: "Un experimento en línea. Cada persona vio 15 clips en tres versiones, y sus respuestas se compararon con 10.000 respuestas al azar por cada persona grabada, que respetaban proporciones reales de la población.",
    nodice: [
      "No dice que seas anónimo en realidad virtual. Los clips eran cortos y solo seguían tres puntos del cuerpo.",
      "No compara personas con máquinas en la misma tarea.",
      "Quienes adivinaban eran estudiantes de una sola universidad."
    ],
    tabla: { titulo: "Aciertos de cada 100. En color, las diferencias que el estudio distingue del azar, por muy poco.", cabeza: ["", "Edad", "Género", "Etnia", "Inglés nativo", "Peso", "Estatura"], filas: [
      ["Azar", "19", "48", "24", "46", "9", "20"], ["Gestos y desplazamiento", "24", "44", "20", "43", "*14", "17"],
      ["Solo desplazamiento", "20", "48", "20", "40", "*14", "*12"], ["Solo gestos", "*25", "48", "*18", "*54", "14", "15"]
    ] }
  },
  "not-global-ai": {
    gancho: "¿Mundial según quién?",
    real: "El juego es ilustrativo: los colegas, el mapa y la dificultad de cada zona son inventados. Las cifras del cierre son reales.",
    parrafos: [
      "Muchos gobiernos leen informes internacionales para decidir qué hacer con la inteligencia artificial. Revisamos uno muy conocido, el AI100 de 2021. Es un trabajo serio, y así lo decimos. Pero prometía mirar el mundo entero. En su equipo no había nadie de América Latina y solo tres personas venían del Sur Global. Tenía pocos datos de esas regiones y no lo advertía.",
      "Un país puede terminar siguiendo consejos pensados para otra realidad, con otra infraestructura y otras prioridades. La propuesta es simple: equipos más diversos, datos más completos y avisos claros sobre lo que falta."
    ],
    importa: "Las reglas de la IA que usas pueden inspirarse en informes hechos lejos de donde vives. Antes de creer la palabra «mundial», pregunta quién lo escribió y qué lugares faltan.",
    como: "Un comentario crítico que examina un informe desde tres lados: quién forma el equipo, qué datos usa y qué relato domina.",
    nodice: [
      "Examina un informe. No prueba que todos tengan el mismo problema.",
      "No acusa a sus autores de mala intención.",
      "Sumar gente local ayuda, y no lo resuelve todo. UNESCO lo hace y aun así le faltan datos."
    ]
  },
  "paradoxical": {
    gancho: "El interruptor que no se queda quieto",
    real: "Qué luz sube o baja viene del estudio. La intensidad, el movimiento y el tiempo son una ilustración: el estudio no mide puntajes.",
    parrafos: [
      "¿Regla precisa o regla amplia? ¿Actuar ya o esperar evidencia? Parece un interruptor: eliges un lado y listo. Entrevistamos a 28 responsables de políticas de IA y encontramos ocho tensiones así. Cada lado arregla algo y rompe otra cosa. Una regla muy precisa da confianza y deja temas fuera. Una muy amplia cubre más temas y cuesta aplicarla.",
      "Lo que describen es sostener ambos lados a la vez: principios amplios junto a unas pocas obligaciones concretas, y una fecha para revisar. El acuerdo dura un tiempo y se vuelve a hacer."
    ],
    importa: "Cuando un gobierno cambie sus reglas sobre IA, pregunta tres cosas: qué dejó firme, qué dejó abierto y cuándo lo va a revisar. Ahí se distingue el cuidado del desorden.",
    como: "28 entrevistas a responsables de políticas públicas de 22 países en cinco continentes, analizadas por dos autores, cada uno por su cuenta. Es un preprint: aún no pasa la revisión de pares.",
    nodice: [
      "No mide qué gobiernos lo hicieron mejor ni los siguió en el tiempo.",
      "No recomienda quedarse a medias. Sostener es ser muy firme en unas cosas y muy abierto en otras.",
      "Las citas y los países van separados para proteger a quienes hablaron."
    ],
    tabla: { titulo: "Ocho tensiones y cómo las sostienen", cabeza: ["De un lado", "Del otro", "Lo que hacen"], filas: [
      ["Regla amplia", "Regla precisa", "Precisión en lo prioritario, amplitud en lo demás"], ["Centralizar", "Descentralizar", "Participación con límites claros"],
      ["Separar en áreas", "Integrar", "Especialistas con coordinación"], ["Fijar", "Experimentar", "Revisiones con fecha"],
      ["Copiar al mundo", "Hacerlo a la propia manera", "Adaptar lo que sirve"], ["Actuar ya", "Esperar", "Dos carriles: un código hoy, una ley después"],
      ["Usar lo que existe", "Crear algo nuevo", "Construir sobre lo que ya hay"], ["Mantener el relato", "Cambiarlo", "Varios relatos para una misma política, según el público"]
    ] }
  },
  "sandboxes-genai": {
    gancho: "Puertas abiertas, los mismos adentro",
    real: "El invento es inventado. Las puertas y quienes entraron salen de documentos públicos hasta agosto de 2026. Aquí miramos solo el tipo de solicitante: cada programa pide además otros requisitos.",
    parrafos: [
      "Muchos gobiernos tienen espacios para probar inventos con IA bajo la mirada del regulador. Se llaman sandboxes. Comparamos 16 programas de 13 países y territorios. Siete aceptan solo empresas. Nueve abren más la puerta: ocho a cualquier organización y uno a empresas y organismos públicos.",
      "En esos nueve contamos 100 participantes: 68 empresas, 17 organismos públicos, 12 académicos, 3 de sociedad civil y ninguna persona por su cuenta. Hoy la IA ayuda a que más gente construya, aunque revisar lo construido sigue pidiendo experiencia. El permiso para probar con apoyo todavía pide ser una organización."
    ],
    importa: "Si quienes hacen las reglas aprenden sobre todo de empresas, pueden no ver los problemas ni las buenas ideas que nacen en tu barrio, tu ONG o tu computador.",
    como: "Una comparación de convocatorias, normas, listas de seleccionados e informes. Hay datos de participantes en 13 de los 16 programas. Es un preprint: aún no pasa la revisión de pares.",
    nodice: [
      "No sabemos si las ONG postularon y quedaron fuera, o si nunca postularon.",
      "No dice que toda restricción sea injusta. En finanzas, la licencia se da a organizaciones.",
      "No es un censo mundial. La muestra buscó variedad."
    ]
  },
  "friction": {
    gancho: "Tu calendario no nació aquí",
    real: "Esta app es inventada. Los dos tiempos y el dato de Chile son del libro de Katharina Reinecke. Usar la traba como herramienta es la idea de la reseña.",
    parrafos: [
      "En su libro Digital Culture Shock, Katharina Reinecke muestra que muchas tecnologías llevan adentro costumbres de quienes las diseñan. Un ejemplo: el calendario digital supone que manda el reloj, aunque muchas reuniones empiezan cuando ya están todos. Según el libro, quienes usan estos calendarios en Chile agendan con menos de ocho días de anticipación, con mucha más espontaneidad que en Alemania.",
      "José Guridi lee el libro desde América Latina y recoge una idea de autores de la región: la molestia sirve para investigar. Cada traba deja ver una regla que nadie te había mostrado. Una app que se adapta sola ayuda, y también puede ocultarla. El paso siguiente es decidir juntos qué cambiar, qué reutilizar y qué construir desde aquí."
    ],
    importa: "La próxima vez que una aplicación te haga sentir torpe, pregúntate qué daba por hecho sobre ti. Esa respuesta sirve para exigir, modificar o crear algo mejor.",
    como: "Es una reseña: una lectura crítica del libro, apoyada en investigación latinoamericana. No recoge datos nuevos.",
    nodice: [
      "No dice que la fricción sea siempre buena. También cansa, y más a quienes tienen menos.",
      "No dice que en Chile se planifique mal. Habla de con cuánta anticipación se agenda.",
      "No pide rechazar la tecnología de afuera."
    ]
  },
  "bid-sandboxes": {
    gancho: "Un permiso lleno de límites",
    real: "El barrio y los incidentes son inventados. Los siete límites son los del permiso real de Hamburgo, de 2016 a 2017. El informe no cuenta si hubo accidentes.",
    parrafos: [
      "En 2016, un robot repartidor salió a las calles de Hamburgo. La ley no estaba pensada para él, así que la ciudad le dio un permiso especial. Podía moverse a 3 kilómetros alrededor de una tienda, de 9 de la mañana a 5 de la tarde y por menos de siete meses. La empresa debía tener seguro y responder por los daños. La policía anotaba las quejas. Cualquier accidente terminaba la prueba.",
      "A estos espacios se les llama sandboxes regulatorios. Esta guía para América Latina y el Caribe estudia cuatro casos y hace ocho recomendaciones para usarlos con la IA, donde se cruzan muchas leyes a la vez."
    ],
    importa: "Un permiso así puede llegar a tu calle o a tu atención de salud. Saber qué límites pedir te sirve para preguntar: ¿hasta cuándo, quién paga y quién lo detiene si sale mal?",
    como: "Una revisión de literatura y guías, y cuatro casos: Alemania, España, Reino Unido y Brasil.",
    nodice: [
      "No demuestra que estos espacios aumenten la innovación. Describe beneficios esperados.",
      "Un sandbox no suspende todas las leyes. Algunos, como el de España, no necesariamente dan excepciones.",
      "Es una foto de 2025. Varios casos seguían en marcha."
    ],
    tabla: { titulo: "El permiso de Hamburgo", cabeza: ["Límite", "Lo que decía"], filas: [
      ["Dónde", "3 km alrededor de una tienda"], ["Hasta cuándo", "Del 9 de septiembre de 2016 al 31 de marzo de 2017"], ["A qué hora", "De 9 a 17 h, y sin niebla ni lluvia"],
      ["Seguro", "Contra daños, como el de un auto"], ["Quién responde", "La empresa"], ["Cuándo se detiene", "Con cualquier accidente, de inmediato"], ["Quién anota", "La policía registra quejas y posibles accidentes"]
    ] }
  },
  "unesco-brief": {
    gancho: "Prohibir la IA no la apaga",
    real: "La oficina es inventada: el informe no mide cuántas personas esconden su uso. Las cifras de calidad y tiempo sí son de un estudio con funcionarios (Fitzpatrick y otros, 2025, preprint).",
    parrafos: [
      "Muchos funcionarios ya usan IA para resumir, escribir o buscar información. Si la institución la prohíbe sin ofrecer otra salida, algunos pueden seguir con su cuenta personal. La jefatura ve cero uso y le cuesta más detectar los errores. Esta guía propone preguntar sin castigar, dar herramientas autorizadas y medir cada tarea.",
      "Medir importa, porque la misma IA puede ayudar y perjudicar. En un estudio con funcionarios mejoró la calidad un 17 % al comprender documentos y la bajó un 12 % al analizar datos. También hay que comparar con mejorar el trámite sin IA. A veces esa es la mejor opción."
    ],
    importa: "En el Estado no siempre puedes irte a otra ventanilla. Si una IA participa en tu trámite, alguien tiene que saberlo, revisarla con tiempo y responder cuando se equivoca.",
    como: "Una guía breve para gobiernos de América Latina y el Caribe. Reúne estudios, normas y casos de otras fuentes. No tiene datos propios.",
    nodice: [
      "No dice cuántos funcionarios usan IA a escondidas.",
      "No dice que prohibir nunca sirva. Pide cambiar o descartar los usos con riesgos graves que no se puedan reducir.",
      "Las cifras de calidad son de un estudio y dos tareas. No valen para todo."
    ]
  },
  "context-matters": {
    gancho: "Mide lo que sí puedes mover",
    real: "El tablero es ilustrativo. Las preguntas y los hallazgos vienen del caso de Las Condes, 2023.",
    parrafos: [
      "UNESCO tiene una metodología para saber si un país está preparado para la inteligencia artificial. Pregunta, por ejemplo, por leyes e inversión en investigación. Un municipio no decide esas cosas. En 2023, Las Condes, en Chile, hizo su propio índice. Preguntó por sus reglas internas, sus compras, su presupuesto y qué oficinas usan IA. Así encontró algo concreto: faltaba un encargado formal de datos.",
      "También escuchó a la comunidad, con 1.564 participantes en una encuesta y 173 vecinos en mesas. Con eso creó su política de IA. Es uno de los cuatro casos del informe. Los otros son Flandes, la agencia de impuestos de Indonesia y Guanajuato."
    ],
    importa: "Las cámaras, el tránsito y muchos trámites se manejan cerca de tu casa. Si tu municipio se mide con las preguntas correctas, puedes exigirle cambios que sí están en sus manos.",
    como: "Una comparación de cuatro casos más chicos que un país. Tres adaptaron la metodología y uno, Guanajuato, se basó en la Recomendación de UNESCO sobre ética de la IA.",
    nodice: [
      "No dice que Las Condes esté lista para la IA. No publica un puntaje.",
      "No representa a todos los municipios. Las Condes es una comuna de altos ingresos.",
      "No rechaza la metodología nacional. La considera vital para los países, aunque dice que suele dejar fuera lo local."
    ],
    tabla: { titulo: "La misma pregunta, a otra escala", cabeza: ["", "Para un país", "Para Las Condes"], filas: [
      ["Reglas", "¿Hay leyes sobre IA?", "¿Hay normas internas de ética, datos y compras?"], ["Dinero", "¿Cuánto se gasta en investigación?", "¿La IA tiene un presupuesto fijo o es un piloto suelto?"],
      ["Infraestructura", "¿Qué conectividad tiene el país?", "¿La usan unas pocas unidades o todo el municipio?"]
    ] }
  },
  "piloteando-datos": {
    gancho: "Ensayar la ley antes del estreno",
    real: "Todo el juego es simulado: los puntos, los voluntarios y dónde están los tropiezos. Los 24 meses y las siete tareas vienen del capítulo.",
    parrafos: [
      "Chile aprobó una nueva ley de datos personales tras siete años de trámite y dio 24 meses para prepararse. Este capítulo propuso usar ese tiempo como ensayo general. Un grupo de empresas probaría cómo cumplir una parte de la ley, con datos simulados o anónimos y apoyo del gobierno. Cada mes contaría dónde se trabó. Con eso se mejorarían las instrucciones antes de que la ley rigiera para todos.",
      "España hizo algo parecido con la ley europea de IA. El capítulo también advierte que lo que funciona en pequeño puede fallar en grande. El juego agrega un aviso nuestro: un ensayo solo muestra los tropiezos de quienes ensayan."
    ],
    importa: "Esa ley protege tus datos. Si las instrucciones son confusas, muchas organizaciones pueden fallar en lo mismo, y las consecuencias te llegan a ti. Ensayar permitiría descubrirlo antes.",
    como: "Un ejercicio teórico: revisión de literatura, el caso de España y el diseño de una propuesta para Chile.",
    nodice: [
      "El capítulo no reporta que el ensayo se haya hecho.",
      "No propone librar a las empresas de la ley ni usar datos que identifiquen a alguien.",
      "Reconoce que todavía hay poca evidencia sobre cuánto sirven estos ensayos."
    ]
  },
  "crises-participacion": {
    gancho: "Una vela que el viento no apaga",
    real: "La vela es una metáfora. El estudio compara dos casos y no afirma que el desgaste fuera a propósito. Las críticas son paráfrasis, no citas.",
    parrafos: [
      "En octubre de 2019, Chile vivió sus mayores protestas en tres décadas. La gente pedía decidir más. Un ministerio recién creado preparaba dos políticas. La de ciencia reunió 79 diálogos con un plazo legal encima, un equipo sobrecargado y una consultora de eventos. También la criticaron por seguir como si nada pasara, y al final llegó la pandemia. Los cuatro pilares finales fueron los mismos temas del inicio, y no hay evidencia pública de cómo se usó lo conversado.",
      "En la de inteligencia artificial, el equipo hizo pruebas para convencer a las autoridades, abrió la convocatoria y sumó 139 mesas. Hubo críticas directas, y pudo responderlas. Esa política siguió vigente con el gobierno siguiente, y creemos que la participación ayudó a protegerla."
    ],
    importa: "Que te inviten a opinar no asegura que tu opinión cuente. Antes de participar, pregunta quién la leerá, con qué recursos y dónde contarán qué hicieron con ella.",
    como: "Dos casos dentro de un mismo ministerio, entre 2019 y 2020, con entrevistas, documentos y la experiencia directa de José, que coordinó el segundo.",
    nodice: [
      "En ninguno de los dos casos está claro cuánto cambiaron las políticas gracias a la gente.",
      "No dice que alguien haya debilitado el primer proceso a propósito. De hecho, tuvo más recursos que el segundo.",
      "Son dos casos de un solo ministerio. No es una regla para todas las crisis."
    ]
  }
};
