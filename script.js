const contenido = document.getElementById("contenido");
const botones = document.querySelectorAll("#menu button");

const contenidoPrincipios = {

    "Comunicación": `

    <h3> Principio Ético Aplicado</h3>
    <p><strong>Definición del principio: El principio es poder comunicarme de forma efectiva y escuchar a los demás </strong></p>
    <p><strong>Fecha de práctica:</strong> 2025-10-15</p>
    <p><strong>Entorno:</strong> Laboral</p>
    <p><strong>Situación específica:</strong> Practiqué la comunicaci{on efectiva al hablar en una reunión del trabajo sobre procesos que tomaban mucho tiempo y no daban resultados</p>
    <p><strong>Reflexión Ética:</strong> Aprendí que comunicar con empatía fortalece las relaciones.</p>
    <p><strong>Impacto:</strong> Pude exponer lo que necesitaba con asertividad sin hacer senti mal a nadie ni enojarme.</p>
    <p><strong>Compromiso a futuro:</strong> Aprender a escuchar antes de hablar y poder llegar a un punto de mutuo acuerdo.</p>
    <p><strong>Frase de compromiso final:</strong> "Comunicar con el corazón transforma el alma."</p>

    <h3> Reflexión Ética </h3>
    <p><strong>¿Qué aprendió al vivir esta práctica?</strong></p>
    <p>Comprender a las demás personas y aprender a escucharlas</p>
    <p><strong>¿Qué emociones se presentaron?</strong></p>
    <p>Orgullo, miedo, tenacidad</p>
    <p><strong>¿Hubo desafíos al aplicar el principio?</strong></p>
    <p>Es dificil hablar en público y sobre todo enfrentarse a los stakeholders de la empresa</p>
    <p><strong>¿Cómo cambió su relación con los demás?</strong></p>
    <p>Mis compañeros estuvieron de acuerdo con las opiniones que hice</p>

    <h3> Impacto </h3>
    <p><strong>¿Qué efecto tuvo su acción en el entorno?</strong></p>
    <p>Muchos de mis compañeros tenían la misma perspectiva, me ayudo a empatizar con ellos.</p>
    <p><strong>¿Alguien se vio positivamente influenciado?</strong></p>
    <p>Mis compañeros del trabajo</p>
    <p><strong>¿Qué cambios éticos o actitudinales pudo observar?</strong></p>
    <p>Aprender a comunicarme efectiva me ayudó a sentirme mejor conmigo mismo.</p>

    <h3> Compromiso a futuro </h3>
    <p><strong>¿Qué efecto tuvo su acción en el entorno?</strong></p>
    <p>Se revisaron los procesos en el trabajo y algunas ideas rindieron fruto</p>
    <p><strong>¿Alguien se vio positivamente influenciado?</strong></p>
    <p>Todos en el trabajo nos sentimos beneficiados del cambio</p>
    <p><strong>¿Qué cambios éticos o actitudinales pudo observar?</strong></p>
    <p>Mis superiores lograron cambiar la situación y fue más favorable.</p>

    <h3> 5. Frase de compromiso final </h3>
    <p>Las mejores ideas se comunican de la manera correcta</p>
  `,

    "Comprender a las personas": `
    
    <h3> Principio Ético Aplicado</h3>
    <p><strong>Definición del principio: El principio es poder comunicarme de forma efectiva y escuchar a los demás </strong></p>
    <p><strong>Fecha de práctica:</strong> 2025-10-15</p>
    <p><strong>Entorno:</strong> Laboral</p>
    <p><strong>Situación específica:</strong> Practiqué la comunicaci{on efectiva al hablar en una reunión del trabajo sobre procesos que tomaban mucho tiempo y no daban resultados</p>
    <p><strong>Reflexión Ética:</strong> Aprendí que comunicar con empatía fortalece las relaciones.</p>
    <p><strong>Impacto:</strong> Pude exponer lo que necesitaba con asertividad sin hacer senti mal a nadie ni enojarme.</p>
    <p><strong>Compromiso a futuro:</strong> Aprender a escuchar antes de hablar y poder llegar a un punto de mutuo acuerdo.</p>
    <p><strong>Frase de compromiso final:</strong> "Comunicar con el corazón transforma el alma."</p>

    <h3> Reflexión Ética </h3>
    <p><strong>¿Qué aprendió al vivir esta práctica?</strong></p>
    <p>Comprender a las demás personas y aprender a escucharlas</p>
    <p><strong>¿Qué emociones se presentaron?</strong></p>
    <p>Orgullo, miedo, tenacidad</p>
    <p><strong>¿Hubo desafíos al aplicar el principio?</strong></p>
    <p>Es dificil hablar en público y sobre todo enfrentarse a los stakeholders de la empresa</p>
    <p><strong>¿Cómo cambió su relación con los demás?</strong></p>
    <p>Mis compañeros estuvieron de acuerdo con las opiniones que hice</p>

    <h3> Impacto </h3>
    <p><strong>¿Qué efecto tuvo su acción en el entorno?</strong></p>
    <p>Muchos de mis compañeros tenían la misma perspectiva, me ayudo a empatizar con ellos.</p>
    <p><strong>¿Alguien se vio positivamente influenciado?</strong></p>
    <p>Mis compañeros del trabajo</p>
    <p><strong>¿Qué cambios éticos o actitudinales pudo observar?</strong></p>
    <p>Aprender a comunicarme efectiva me ayudó a sentirme mejor conmigo mismo.</p>

    <h3> Compromiso a futuro </h3>
    <p><strong>¿Qué efecto tuvo su acción en el entorno?</strong></p>
    <p>Se revisaron los procesos en el trabajo y algunas ideas rindieron fruto</p>
    <p><strong>¿Alguien se vio positivamente influenciado?</strong></p>
    <p>Todos en el trabajo nos sentimos beneficiados del cambio</p>
    <p><strong>¿Qué cambios éticos o actitudinales pudo observar?</strong></p>
    <p>Mis superiores lograron cambiar la situación y fue más favorable.</p>

    <h3> Frase de compromiso final </h3>
    <p>Las mejores ideas se comunican de la manera correcta</p>
  `,

    "Motivar a las personas": `
    <h3>Comprender a las personas</h3>
    <p><strong>Definición:</strong> Empatía y disposición para ver desde la perspectiva del otro.</p>
    <p><strong>Situación específica:</strong> Escuché con atención a un compañero de clase que tenía dificultades personales.</p>
    <p><strong>Reflexión Ética:</strong> Comprender a otros me ayudó a ser más paciente y menos reactivo.</p>
    <p><strong>Frase de compromiso final:</strong> "Comprender es el primer paso para amar."</p>

  `,

    "Justicia": `

    <h3> Principio Ético Aplicado</h3>
    <p><strong>Definición del principio:</strong> El principio es actuar con equidad y dar a cada persona lo que merece.</p>
    <p><strong>Fecha de práctica:</strong> 2025-10-11</p>
    <p><strong>Entorno:</strong> Escolar</p>
    <p><strong>Situación específica:</strong> Practiqué la justicia al intervenir en una actividad grupal donde un compañero no estaba siendo escuchado.</p>
    <p><strong>Reflexión Ética:</strong> Aprendí que ser justo no es solo repartir igual, sino valorar a cada persona por lo que aporta.</p>
    <p><strong>Impacto:</strong> Logré que se incluyera su opinión sin generar conflicto y el equipo trabajó mejor.</p>
    <p><strong>Compromiso a futuro:</strong> Ser un puente para que otros también sean escuchados y respetados.</p>
    <p><strong>Frase de compromiso final:</strong> "La justicia empieza cuando dejamos de ignorar al otro."</p>

    <h3> Reflexión Ética</h3>
    <p><strong>¿Qué aprendió al vivir esta práctica?</strong></p>
    <p>Que todos merecen ser tratados con respeto y que la equidad mejora el trabajo en equipo.</p>
    <p><strong>¿Qué emociones se presentaron?</strong></p>
    <p>Empatía, incomodidad, satisfacción.</p>
    <p><strong>¿Hubo desafíos al aplicar el principio?</strong></p>
    <p>Algunos compañeros no querían cambiar su postura.</p>
    <p><strong>¿Cómo cambió su relación con los demás?</strong></p>
    <p>Me respetaron más por defender lo justo.</p>

    <h3> Impacto</h3>
    <p><strong>¿Qué efecto tuvo su acción en el entorno?</strong></p>
    <p>El equipo se volvió más colaborativo y abierto.</p>
    <p><strong>¿Alguien se vio positivamente influenciado?</strong></p>
    <p>El compañero que fue escuchado.</p>
    <p><strong>¿Qué cambios éticos o actitudinales pudo observar?</strong></p>
    <p>Más disposición a incluir a todos en las decisiones.</p>

    <h3> Compromiso a futuro</h3>
    <p><strong>¿Qué efecto tuvo su acción en el entorno?</strong></p>
    <p>Se logró un ambiente más justo y participativo.</p>
    <p><strong>¿Alguien se vio positivamente influenciado?</strong></p>
    <p>Todo el grupo se benefició.</p>
    <p><strong>¿Qué cambios éticos o actitudinales pudo observar?</strong></p>
    <p>Mayor sensibilidad hacia la equidad.</p>

    <h3> Frase de compromiso final</h3>
    <p>La justicia se construye con actos pequeños pero firmes.</p>
    `,
    "Crítica": `

      <h3> Principio Ético Aplicado</h3>
      <p><strong>Definición del principio:</strong> El principio es saber expresar opiniones con respeto y apertura al diálogo.</p>
      <p><strong>Fecha de práctica:</strong> 2025-10-12</p>
      <p><strong>Entorno:</strong> Laboral</p>
      <p><strong>Situación específica:</strong> Practiqué la crítica al dar retroalimentación sobre un diseño que no cumplía los objetivos, pero lo hice con tacto.</p>
      <p><strong>Reflexión Ética:</strong> Aprendí que criticar no es atacar, sino ayudar a mejorar.</p>
      <p><strong>Impacto:</strong> Se hicieron ajustes que mejoraron el resultado sin herir a nadie.</p>
      <p><strong>Compromiso a futuro:</strong> Aprender a criticar con empatía y aceptar críticas sin tomarlo personal.</p>
      <p><strong>Frase de compromiso final:</strong> "La crítica que construye deja huellas de respeto."</p>

      <h3>2. Reflexión Ética</h3>
      <p><strong>¿Qué aprendió al vivir esta práctica?</strong></p>
      <p>Que la crítica bien hecha puede mejorar el trabajo sin dañar relaciones.</p>
      <p><strong>¿Qué emociones se presentaron?</strong></p>
      <p>Nervios, respeto, alivio.</p>
      <p><strong>¿Hubo desafíos al aplicar el principio?</strong></p>
      <p>Temía que se tomara mal mi comentario.</p>
      <p><strong>¿Cómo cambió su relación con los demás?</strong></p>
      <p>Me vieron como alguien que aporta con responsabilidad.</p>

      <h3>3. Impacto</h3>
      <p><strong>¿Qué efecto tuvo su acción en el entorno?</strong></p>
      <p>El equipo mejoró el diseño y se sintió más unido.</p>
      <p><strong>¿Alguien se vio positivamente influenciado?</strong></p>
      <p>El diseñador que recibió la crítica.</p>
      <p><strong>¿Qué cambios éticos o actitudinales pudo observar?</strong></p>
      <p>Más apertura a recibir retroalimentación.</p>

      <h3>4. Compromiso a futuro</h3>
      <p><strong>¿Qué efecto tuvo su acción en el entorno?</strong></p>
      <p>Se fortaleció la cultura de mejora continua.</p>
      <p><strong>¿Alguien se vio positivamente influenciado?</strong></p>
      <p>Todo el equipo.</p>
      <p><strong>¿Qué cambios éticos o actitudinales pudo observar?</strong></p>
      <p>Mayor confianza para hablar con honestidad.</p>

      <h3>5. Frase de compromiso final</h3>
      <p>La crítica sincera es una herramienta de crecimiento.</p>
    `,

};


const contenidoVotos = {
    "Honestidad": `
    <h3>Nombre del Voto: Honestidad</h3>
    <h3>Propósito</h3>
    <p>Esto sirve para crear una vida basada en la verdad.</p>

    <h3>Ámbitos de Aplicación</h3>

    <h3>Personal</h3>
    <p><strong>¿Qué valor quiere proteger?</strong></p>
    <p>La autenticidad en mis palabras y acciones, evitando las mentiras, las excusas y las apariencias.</p>
    <p><strong>¿Qué actitud desea reforzar?</strong></p>
    <p>La valentía de decir la verdad incluso cuando es incómodo o difícil.</p>
    <p><strong>¿Cuáles son los enemigos a vencer?</strong></p>
    <p>El miedo a ser juzgado, la costumbre de exagerar o maquillar la verdad, y la presión social por aparentar.</p>
    <p><strong>¿Cuál es el compromiso?</strong></p>
    <p>1. Ser transparente con mis emociones y opiniones sin herir a los demás.<br>
       2. Admitir mis errores sin justificarme ni culpar a otros.<br>
       3. Evitar decir “mentiras piadosas” y buscar formas honestas de comunicarme con respeto.</p>

    <h3>Familiar</h3>
    <p><strong>¿Qué valor quiere proteger?</strong></p>
    <p>La confianza mutua dentro de mi familia.</p>
    <p><strong>¿Qué actitud desea reforzar?</strong></p>
    <p>La coherencia entre lo que digo y lo que hago frente a mis seres queridos.</p>
    <p><strong>¿Cuáles son los enemigos a vencer?</strong></p>
    <p>El deseo de evitar conflictos, el silencio ante situaciones incómodas y la falta de comunicación.</p>
    <p><strong>¿Cuál es el compromiso?</strong></p>
    <p>1. Compartir mis pensamientos y decisiones con mi familia con sinceridad.<br>
       2. No prometer lo que no puedo cumplir.<br>
       3. Reconocer cuando he fallado y pedir perdón sin excusas.</p>

    <h3>Laboral</h3>
    <p><strong>¿Qué valor quiere proteger?</strong></p>
    <p>La integridad profesional y la credibilidad ante mis compañeros y superiores.</p>
    <p><strong>¿Qué actitud desea reforzar?</strong></p>
    <p>La responsabilidad de actuar con ética, incluso cuando nadie me está observando.</p>
    <p><strong>¿Cuáles son los enemigos a vencer?</strong></p>
    <p>La tentación de justificar errores, el miedo a represalias y la presión por obtener resultados a cualquier costo.</p>
    <p><strong>¿Cuál es el compromiso?</strong></p>
    <p>1. Reportar errores o fallos sin ocultarlos.<br>
       2. Cumplir con mis tareas de forma transparente.<br>
       3. Ser honesto en mis evaluaciones y retroalimentaciones.</p>

    <h3>Frase de compromiso final</h3>
    <p>La verdad no siempre es fácil, pero siempre es lo correcto.</p>
  `,
    "Generosidad": `
      <h3>Nombre del Voto: Generosidad</h3>
      <h3>Propósito</h3>
      <p>Este voto busca cultivar una vida centrada en el dar sin esperar nada a cambio, compartiendo con los demás desde el corazón.</p>

      <h3>Ámbitos de Aplicación</h3>

      <h3>Personal</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La capacidad de compartir lo que tengo, incluso cuando no me sobra.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La disposición a ayudar sin esperar reconocimiento.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>El egoísmo, la avaricia y la comodidad. Para superarlos, practicaré la gratitud diaria, me pondré en el lugar del otro y recordaré que lo que doy también me transforma.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Compartir mi tiempo con quienes lo necesiten.<br>
        2. Donar ropa o alimentos a quienes lo requieran.<br>
        3. Ayudar a mis amigos o compañeros sin esperar nada a cambio.</p>

      <h3>Familiar</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La solidaridad y el apoyo mutuo en el hogar.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La generosidad emocional: estar disponible para escuchar, acompañar y cuidar.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La indiferencia, el cansancio y la rutina. Para superarlos, me propondré estar más presente, preguntar cómo están los demás y ofrecer mi ayuda sin que me la pidan.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Ayudar en las tareas del hogar sin que me lo pidan.<br>
        2. Escuchar con atención cuando alguien necesite hablar.<br>
        3. Compartir momentos de calidad con mi familia.</p>

      <h3>Laboral</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>El trabajo en equipo y el compañerismo.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La disposición a colaborar y apoyar a mis colegas.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La competencia desleal, la envidia y el individualismo. Para superarlos, celebraré los logros de otros, ofreceré mi ayuda y compartiré recursos e ideas.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Ayudar a un compañero cuando esté sobrecargado.<br>
        2. Compartir mis conocimientos sin egoísmo.<br>
        3. Reconocer el trabajo de los demás públicamente.</p>

      <h3>Frase de compromiso final</h3>
      <p>Dar con amor es sembrar esperanza en el corazón de otro.</p>
    `,
    "Trabajo duro": `
      <h3>Nombre del Voto: Trabajo Duro</h3>
      <h3>Propósito</h3>
      <p>Este voto busca cultivar una vida de esfuerzo constante, disciplina y compromiso para alcanzar metas con integridad.</p>

      <h3>Ámbitos de Aplicación</h3>

      <h3>Personal</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La perseverancia y la capacidad de esforzarme por mis objetivos sin rendirme ante la dificultad.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La constancia, la autodisciplina y la responsabilidad personal.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La pereza, la procrastinación y el miedo al fracaso. Para superarlos, estableceré rutinas claras, dividiré mis metas en pasos pequeños y me rodearé de personas que me inspiren a seguir adelante.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Organizar mi día con horarios definidos.<br>
        2. Cumplir con mis tareas aunque no tenga ganas.<br>
        3. Evaluar mi progreso semanalmente y ajustar lo necesario.</p>

      <h3>Familiar</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>El ejemplo de esfuerzo y dedicación dentro del hogar.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La responsabilidad compartida y el compromiso con el bienestar familiar.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La comodidad excesiva, la falta de iniciativa y el desinterés por colaborar. Para superarlos, asumiré tareas domésticas con constancia y buscaré motivar a otros con mi ejemplo.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Cumplir con mis responsabilidades en casa sin que me lo pidan.<br>
        2. Apoyar a mis familiares en sus metas personales.<br>
        3. Ser constante en los hábitos que fortalecen la convivencia.</p>

      <h3>Laboral</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La ética del esfuerzo y la excelencia profesional.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La disciplina, la puntualidad y el compromiso con los resultados.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La mediocridad, la falta de motivación y el conformismo. Para superarlos, me enfocaré en mejorar continuamente, pedir retroalimentación y mantener una actitud proactiva.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Cumplir con mis tareas en tiempo y forma.<br>
        2. Buscar soluciones en lugar de excusas.<br>
        3. Superarme constantemente en mis habilidades laborales.</p>

      <h3>Frase de compromiso final</h3>
      <p>El esfuerzo constante convierte los sueños en logros reales.</p>
    `,
      "Humildad": `
      <h3>Nombre del Voto: Humildad</h3>
      <h3>Propósito</h3>
      <p>Este voto busca cultivar una vida en la que reconozco mis límites, aprendo de los demás y actúo sin orgullo ni superioridad.</p>

      <h3>Ámbitos de Aplicación</h3>

      <h3>Personal</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La capacidad de reconocer mis errores, aprender de otros y mantenerme con los pies en la tierra.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La apertura para recibir consejos, aceptar críticas y valorar a los demás sin compararme.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>El orgullo, la necesidad de tener siempre la razón y el miedo a parecer débil. Para superarlos, practicaré la escucha activa, pediré ayuda cuando la necesite y recordaré que todos estamos aprendiendo.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Reconocer cuando me equivoco y pedir disculpas sinceramente.<br>
        2. Escuchar sin interrumpir ni imponer mi opinión.<br>
        3. Agradecer a quienes me enseñan algo, sin importar su edad o experiencia.</p>

      <h3>Familiar</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>El respeto mutuo y la igualdad entre todos los miembros de mi familia.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La disposición a servir, aprender de los demás y no imponer mis ideas.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La soberbia, el autoritarismo y la falta de empatía. Para superarlos, me comprometo a dialogar con respeto, valorar las opiniones de todos y no buscar tener siempre la última palabra.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Escuchar con atención a cada miembro de mi familia.<br>
        2. Aceptar cuando me equivoco y corregir sin justificarme.<br>
        3. Reconocer los aportes de los demás y agradecerlos.</p>

      <h3>Laboral</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La colaboración, el respeto profesional y el aprendizaje constante.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La humildad para aprender de mis colegas, aceptar retroalimentación y trabajar en equipo sin competir.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La arrogancia, el ego profesional y la resistencia al cambio. Para superarlos, me comprometo a pedir opiniones, aceptar correcciones y reconocer que siempre hay algo nuevo por aprender.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Pedir retroalimentación sobre mi trabajo y aplicarla.<br>
        2. Reconocer los logros de mis compañeros sin envidia.<br>
        3. Compartir mis conocimientos sin buscar protagonismo.</p>

      <h3>Frase de compromiso final</h3>
      <p>La humildad no me hace menos, me hace más humano.</p>
    `,
    "Planificación efectiva": `
      <h3>Nombre del Voto: Planificación Efectiva</h3>
      <h3>Propósito</h3>
      <p>Este voto busca fomentar una vida organizada, con metas claras y acciones bien pensadas para lograr resultados significativos.</p>

      <h3>Ámbitos de Aplicación</h3>

      <h3>Personal</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La claridad de propósito y el uso consciente del tiempo.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La disciplina, la organización y la constancia en mis hábitos diarios.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La improvisación constante, la procrastinación y la falta de prioridades. Para superarlos, estableceré rutinas, usaré herramientas de planificación y revisaré mis metas semanalmente.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Definir objetivos semanales y diarios por escrito.<br>
        2. Usar una agenda o calendario digital para organizar mis actividades.<br>
        3. Evaluar al final del día qué logré y qué puedo mejorar.</p>

      <h3>Familiar</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La armonía y el cumplimiento de responsabilidades compartidas en el hogar.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La coordinación, el respeto por los tiempos de los demás y la previsión.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>El desorden, los olvidos y la falta de comunicación. Para superarlos, propondré reuniones familiares breves, usaré recordatorios visibles y me comprometeré a cumplir lo que prometo.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Planificar las tareas domésticas en conjunto.<br>
        2. Respetar los horarios familiares establecidos.<br>
        3. Anticiparme a fechas importantes y preparar lo necesario con tiempo.</p>

      <h3>Laboral</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La eficiencia, la productividad y el cumplimiento de objetivos profesionales.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La proactividad, la gestión del tiempo y la priorización de tareas clave.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La saturación de tareas, la falta de enfoque y el trabajo reactivo. Para superarlos, usaré herramientas de gestión de proyectos, delegaré cuando sea necesario y revisaré mis avances semanalmente.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Priorizar tareas según impacto y urgencia.<br>
        2. Reservar bloques de tiempo para trabajo profundo sin interrupciones.<br>
        3. Comunicar mis planes y avances con claridad al equipo.</p>

      <h3>Frase de compromiso final</h3>
      <p>Una meta sin plan es solo un deseo; planear es el primer paso para lograrlo.</p>
    `,
    "Sentido común": `
      <h3>Nombre del Voto: Sentido Común</h3>
      <h3>Propósito</h3>
      <p>Este voto busca cultivar una vida guiada por la lógica, la prudencia y la capacidad de tomar decisiones prácticas y equilibradas en el día a día.</p>

      <h3>Ámbitos de Aplicación</h3>

      <h3>Personal</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La capacidad de pensar con claridad, actuar con coherencia y evitar decisiones impulsivas o innecesarias.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La reflexión antes de actuar, el análisis de consecuencias y el uso de la experiencia para decidir mejor.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La impulsividad, el exceso de confianza y la influencia de emociones intensas. Para superarlos, me comprometo a hacer pausas antes de decidir, consultar otras opiniones y aprender de mis errores.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Pensar en las consecuencias antes de actuar.<br>
        2. Evitar decisiones apresuradas cuando estoy alterado.<br>
        3. Consultar a personas de confianza cuando tenga dudas importantes.</p>

      <h3>Familiar</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La armonía y la resolución práctica de los conflictos cotidianos.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La prudencia, el diálogo y la búsqueda de soluciones simples y efectivas.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>Las discusiones innecesarias, el orgullo y la falta de escucha. Para superarlos, me comprometo a mantener la calma, priorizar lo importante y evitar conflictos por cosas menores.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Escuchar antes de responder en una discusión.<br>
        2. Buscar acuerdos prácticos en lugar de imponer mi punto de vista.<br>
        3. Evitar reaccionar con enojo ante problemas menores.</p>

      <h3>Laboral</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La eficiencia, la toma de decisiones racionales y el trabajo colaborativo.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La lógica, la objetividad y la capacidad de resolver problemas con soluciones realistas.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La burocracia innecesaria, la falta de criterio y la presión por actuar sin pensar. Para superarlos, me comprometo a priorizar lo funcional, simplificar procesos y comunicar con claridad.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Proponer soluciones simples y efectivas en reuniones.<br>
        2. Evitar complicar tareas que pueden resolverse fácilmente.<br>
        3. Tomar decisiones basadas en hechos y no en suposiciones.</p>

      <h3>Frase de compromiso final</h3>
      <p>El sentido común no es común, pero puede cultivarse con atención y humildad.</p>
    `,
    "Dominio propio": `
      <h3>Nombre del Voto: Dominio Propio</h3>
      <h3>Propósito</h3>
      <p>Este voto busca cultivar una vida en la que las emociones, impulsos y deseos estén bajo control, permitiendo actuar con sabiduría y equilibrio.</p>

      <h3>Ámbitos de Aplicación</h3>

      <h3>Personal</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La estabilidad emocional y la capacidad de tomar decisiones conscientes en lugar de reacciones impulsivas.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La paciencia, la templanza y la capacidad de pensar antes de actuar.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>La impulsividad, el enojo descontrolado y la falta de límites personales. Para superarlos, practicaré la respiración consciente, me alejaré de situaciones que me alteran y buscaré apoyo cuando lo necesite.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Tomar una pausa antes de responder en momentos de tensión.<br>
        2. Establecer límites claros para proteger mi bienestar.<br>
        3. Reflexionar diariamente sobre mis reacciones y cómo pude manejarlas mejor.</p>

      <h3>Familiar</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La armonía y el respeto mutuo en la convivencia diaria.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La tolerancia, la escucha activa y el control de emociones en discusiones familiares.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>Las respuestas agresivas, el sarcasmo y el deseo de imponer mi voluntad. Para superarlos, me comprometo a dialogar con calma, evitar discusiones innecesarias y pedir disculpas cuando me equivoque.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Escuchar sin interrumpir cuando alguien esté molesto.<br>
        2. Evitar levantar la voz en momentos de tensión.<br>
        3. Buscar soluciones en lugar de culpables.</p>

      <h3>Laboral</h3>
      <p><strong>¿Qué valor quiere proteger?</strong></p>
      <p>La profesionalidad, el respeto en el ambiente laboral y la toma de decisiones racionales.</p>
      <p><strong>¿Qué actitud desea reforzar?</strong></p>
      <p>La serenidad ante la presión, el autocontrol frente a conflictos y la capacidad de actuar con madurez.</p>
      <p><strong>¿Cuáles son los enemigos a vencer (malos hábitos, costumbres, carácter, influencias, otras) qué le puede dificultar vivir este voto y cómo va a superarlo?</strong></p>
      <p>El estrés, la impulsividad en reuniones y la reacción emocional ante críticas. Para superarlos, practicaré la gestión emocional, me enfocaré en soluciones y pediré retroalimentación constructiva.</p>
      <p><strong>¿Cuál es el compromiso? Mencione al menos 3 comportamientos que pondrá en práctica para cumplir este voto.</strong></p>
      <p>1. Mantener la calma en reuniones difíciles.<br>
        2. Evitar responder correos o mensajes cuando esté molesto.<br>
        3. Tomar decisiones después de analizar los hechos, no desde la emoción.</p>

      <h3>Frase de compromiso final</h3>
      <p>El dominio propio no es represión, es libertad para elegir lo mejor en cada momento.</p>
    `
};


const contenidoReflexiones = {
    "Capítulo primero: La cosmovisión": `
  <p><strong>Descripción:</strong> El deber de elegir los valores que serán el fundamento de su vida.</p>
  <p><strong>¿Cuál es el contexto?</strong></p>
  <p>Durante el semestre reflexioné sobre los principios que guían mis decisiones. Me di cuenta de que muchas veces actuaba por impulso o por costumbre, sin detenerme a pensar en lo que realmente creo.</p>
  <p><strong>¿Influye de alguna manera en su forma de pensar? Explique.</strong></p>
  <p>Ahora pienso más en las consecuencias éticas de mis acciones. Me pregunto si lo que hago refleja los valores que quiero defender, como la honestidad, el respeto y la empatía.</p>
  <p><strong>¿Provocó algún cambio en su estilo de vida? Explique.</strong></p>
  <p>He comenzado a tomar decisiones más conscientes, como dedicar tiempo a escuchar a los demás y evitar juicios rápidos. También he dejado de justificar actitudes que no se alinean con mis principios.</p>
`,

    "Capítulo segundo: La sabiduría": `
  <p><strong>Descripción:</strong> El deber de enfrentar las realidades y los desafíos sabiamente.</p>
  <p><strong>¿Cuál es el contexto?</strong></p>
  <p>Tuve que enfrentar situaciones difíciles en mi entorno familiar y académico. Antes me frustraba fácilmente, pero este capítulo me ayudó a ver los desafíos como oportunidades para crecer.</p>
  <p><strong>¿Influye de alguna manera en su forma de pensar? Explique.</strong></p>
  <p>Aprendí que la sabiduría no es solo conocimiento, sino saber cuándo actuar, cuándo callar y cómo responder con equilibrio. Me esfuerzo por pensar antes de reaccionar.</p>
  <p><strong>¿Provocó algún cambio en su estilo de vida? Explique.</strong></p>
  <p>Ahora busco consejos antes de tomar decisiones importantes, y trato de aprender de mis errores en lugar de ignorarlos. Me siento más sereno y menos impulsivo.</p>
`,

    "Capítulo tercero: La madurez": `
  <p><strong>Descripción:</strong> El deber de elegir convertirse en una persona madura.</p>
  <p><strong>¿Cuál es el contexto?</strong></p>
  <p>En el pasado solía evadir responsabilidades o culpar a otros por mis errores. Este capítulo me confrontó con la necesidad de asumir mi papel en cada situación.</p>
  <p><strong>¿Influye de alguna manera en su forma de pensar? Explique.</strong></p>
  <p>Ahora entiendo que la madurez implica reconocer mis fallas, pedir perdón cuando es necesario y actuar con coherencia, incluso cuando nadie me observa.</p>
  <p><strong>¿Provocó algún cambio en su estilo de vida? Explique.</strong></p>
  <p>He empezado a organizar mejor mi tiempo, cumplir mis compromisos y cuidar mi lenguaje. Me esfuerzo por ser un ejemplo, no solo un estudiante más.</p>
`,

    "Capítulo cuarto: Los pensamientos equivocados": `
  <p><strong>Descripción:</strong> Razón de la decepción.</p>
  <p><strong>¿Cuál es el contexto?</strong></p>
  <p>Me di cuenta de que muchas de mis frustraciones venían de ideas erróneas, como creer que todo debía salir perfecto o que los demás debían entenderme sin explicarme.</p>
  <p><strong>¿Influye de alguna manera en su forma de pensar? Explique.</strong></p>
  <p>He aprendido a cuestionar mis pensamientos automáticos y a identificar creencias que me limitan. Esto me ha ayudado a ser más paciente y comprensivo.</p>
  <p><strong>¿Provocó algún cambio en su estilo de vida? Explique.</strong></p>
  <p>Ahora practico la autoobservación y escribo mis pensamientos cuando me siento abrumado. Esto me permite ver con más claridad y evitar decisiones precipitadas.</p>
`,

    "Capítulo quinto: Conceptos erróneos": `
  <p><strong>Descripción:</strong> Percepciones equivocadas que afectan la vida.</p>
  <p><strong>¿Cuál es el contexto?</strong></p>
  <p>Este capítulo me hizo reflexionar sobre cómo ciertas ideas que aprendí desde niño no siempre son correctas. Por ejemplo, pensar que mostrar emociones es debilidad.</p>
  <p><strong>¿Influye de alguna manera en su forma de pensar? Explique.</strong></p>
  <p>Ahora valoro más la vulnerabilidad y la autenticidad. He dejado de esconder lo que siento por miedo al juicio y trato de expresarme con honestidad.</p>
  <p><strong>¿Provocó algún cambio en su estilo de vida? Explique.</strong></p>
  <p>Me comunico mejor con mi familia y amigos. También he cambiado mi forma de estudiar, buscando entender en lugar de memorizar sin sentido.</p>
`,

    "Capítulo sexto: La actitud": `
  <p><strong>Descripción:</strong> El deber de elegir el contentamiento.</p>
  <p><strong>¿Cuál es el contexto?</strong></p>
  <p>Pasé por momentos de estrés y desánimo, especialmente cuando sentía que no avanzaba. Este capítulo me enseñó que la actitud es una elección diaria.</p>
  <p><strong>¿Influye de alguna manera en su forma de pensar? Explique.</strong></p>
  <p>Ahora trato de enfocarme en lo que sí tengo, en lo que sí puedo hacer, y en agradecer incluso los pequeños logros. La gratitud cambió mi perspectiva.</p>
  <p><strong>¿Provocó algún cambio en su estilo de vida? Explique.</strong></p>
  <p>He incorporado hábitos como escribir tres cosas buenas del día y evitar quejas innecesarias. Me siento más motivado y menos dependiente de lo externo para estar bien.</p>
`,

    "Capítulo séptimo: Las relaciones": `
  <p><strong>Descripción:</strong> El deber de elegir relaciones interpersonales saludables.</p>
  <p><strong>¿Cuál es el contexto?</strong></p>
  <p>Me di cuenta de que algunas amistades me drenaban emocionalmente. Este capítulo me ayudó a evaluar con quién comparto mi tiempo y energía.</p>
  <p><strong>¿Influye de alguna manera en su forma de pensar? Explique.</strong></p>
  <p>Aprendí que una relación sana se basa en respeto mutuo, comunicación clara y apoyo genuino. Ya no busco agradar a todos, sino conectar con quienes me valoran.</p>
  <p><strong>¿Provocó algún cambio en su estilo de vida? Explique.</strong></p>
  <p>He fortalecido vínculos con personas que me inspiran y me he alejado de ambientes tóxicos. También practico la empatía y el perdón con más frecuencia.</p>
`,

    "Capítulo octavo: La familia": `
  <p><strong>Descripción:</strong> El deber de ser un aporte sabio para la vida familiar.</p>
  <p><strong>¿Cuál es el contexto?</strong></p>
  <p>Antes veía a mi familia como una rutina más. Este capítulo me hizo ver que mi rol en casa también es ético y transformador.</p>
  <p><strong>¿Influye de alguna manera en su forma de pensar? Explique.</strong></p>
  <p>Ahora entiendo que cada gesto cuenta: una palabra amable, ayudar sin que me lo pidan, escuchar con atención. La familia es mi primer espacio de práctica ética.</p>
  <p><strong>¿Provocó algún cambio en su estilo de vida? Explique.</strong></p>
  <p>He mejorado mi relación con mis padres y hermanos. Participo más en las tareas del hogar y busco momentos para compartir sin pantallas ni distracciones.</p>
`
};

botones.forEach(btn => {
    btn.addEventListener("click", () => {
        const seccion = btn.dataset.section;
        cargarContenido(seccion);
    });
});

function cargarContenido(seccion) {
    switch (seccion) {
        case "portada":
            contenido.innerHTML = `
        <section class="portada">
        <div class="portada-texto">
            <h1 class="titulo-proyecto">Proyecto Ético</h1>
            <h2 class="nombre-autor">Abner Eduardo Zepeda Herrarte</h2>
            <p class="frase-inspiradora">"Transforma tu vida con propósito"</p>
            <p class="descripcion">
            Este proyecto representa un recorrido reflexivo y transformador a lo largo del semestre. 
            A través de principios, votos y experiencias personales, se busca fomentar una vida ética, 
            consciente y comprometida con el crecimiento personal y social.
            </p>
        </div>
        <div class="portada-imagen">
            <img src="img/etica.jpg" alt="Imagen ética inspiradora" />
        </div>
        </section>
    `;
            break;

        case "bitacora":
            contenido.innerHTML = `
        <h1>Conductas y paradigmas</h1>
        <h2>Domingo 20 de Julio de 2025</h2>
        <h3>Entorno</h3>
        <ul>
          <li><strong>Personal:</strong> Siempre llegar tarde, hostilidad, egoísmo, tacañería</li>
          <li><strong>Laboral:</strong> No respetar los horarios, no respetar a mis superiores</li>
          <li><strong>Familiar:</strong> Poca empatía, falta de respeto en el entorno familiar</li>
          <li><strong>Situación específica:</strong> En el entorno laboral llegaba tarde muy seguido y por lo general me quejaba por cualquier cosa. Esto me ayudó a poder externalizar mejor estas prácticas y decirlas de forma asertiva.</li>
        </ul>
        <h1>Reflexión Ética</h1>
        <ul>
          <li><strong>¿Qué aprendió al vivir esta práctica?</strong> A valorar la razón verdadera de la puntualidad y comunicación en mi entorno de trabajo</li>
          <li><strong>¿Qué emociones se presentaron?</strong> [Agrega aquí tus emociones]</li>
        </ul>
      `;
            break;

        case "introduccion":
            contenido.innerHTML = `
        <h2>Introducción</h2>
        <p>Este proyecto ético representa el fin del semestre y cómo ha impactado en mi vida.
        Es una serie de diferentes consideraciones que utilicé para poder avanzar en la vida y crecer en conocimiento.
        Utilizar lo aprendido en la clase para avanzar como persona y poder interactuar mejor en sociedad.</p>
      `;
            break;

        case "principios":
            mostrarPrincipios();
            break;

        case "votos":
            mostrarVotos();
            break;

        case "reflexiones":
            mostrarReflexiones();
            break;

        case "discurso":
            contenido.innerHTML = `
        <h2>Discurso Final</h2>
        <p>Durante este proyecto ético he aprendido a aplicar valores fundamentales que han transformado mi forma de pensar, actuar y relacionarme con los demás. Este proceso ha sido clave para mi crecimiento personal y profesional.</p>
      `;
            break;
    }
}

function mostrarPrincipios() {
    const principios = [
        "Comunicación", "Comprender a las personas", "Motivar a las personas",
        "Justicia", "Crítica", "Perdón", "Confiar en Dios", "Integridad"
    ];

    contenido.innerHTML = `
    <h2>Principios para una vida plena</h2>
    <p>Haz clic en un principio para ver su contenido:</p>
    <div class="principios-grid"></div>
  `;

    const grid = contenido.querySelector(".principios-grid");

    principios.forEach(p => {
        const btn = document.createElement("button");
        btn.className = "principio-btn";
        btn.textContent = p;
        btn.onclick = () => mostrarContenidoPrincipio(p);
        grid.appendChild(btn);
    });
}


function mostrarVotos() {
    const votos = [
        "Honestidad", "Generosidad", "Trabajo duro",
        "Humildad", "Planificación efectiva", "Sentido común", "Dominio propio"
    ];

    contenido.innerHTML = `
    <h2>Los 7 votos del éxito</h2>
    <p>Haz clic en un voto para ver su contenido:</p>
    <div class="votos-grid"></div>
  `;

    const grid = contenido.querySelector(".votos-grid");

    votos.forEach(v => {
        const btn = document.createElement("button");
        btn.className = "voto-btn";
        btn.textContent = v;
        btn.onclick = () => mostrarContenidoVoto(v);
        grid.appendChild(btn);
    });
}


function mostrarReflexiones() {
    const capitulos = Object.keys(contenidoReflexiones);

    contenido.innerHTML = `
    <h2>Reflexiones: La vida no es lo que te imaginas</h2>
    <p>Haz clic en un capítulo para ver su contenido:</p>
    <div class="reflexiones-grid"></div>
  `;

    const grid = contenido.querySelector(".reflexiones-grid");

    capitulos.forEach(c => {
        const btn = document.createElement("button");
        btn.className = "reflexion-btn";
        btn.textContent = c;
        btn.onclick = () => mostrarContenidoReflexion(c);
        grid.appendChild(btn);
    });
}


function mostrarContenidoReflexion(nombre) {
    contenido.innerHTML = `
    <h2>${nombre}</h2>
    ${contenidoReflexiones[nombre] || "<p>Contenido no disponible aún.</p>"}
    <button onclick="mostrarReflexiones()">← Volver a la lista</button>
  `;
}

function mostrarContenidoPrincipio(nombre) {
    contenido.innerHTML = `
    <h2>${nombre}</h2>
    ${contenidoPrincipios[nombre] || "<p>Contenido no disponible aún.</p>"}
    <button onclick="mostrarPrincipios()">← Volver a la lista</button>
  `;
}


function mostrarContenidoVoto(nombre) {
    contenido.innerHTML = `
    <h2>${nombre}</h2>
    ${contenidoVotos[nombre] || "<p>Contenido no disponible aún.</p>"}
    <button onclick="mostrarVotos()">← Volver a la lista</button>

  `;
}


function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}



