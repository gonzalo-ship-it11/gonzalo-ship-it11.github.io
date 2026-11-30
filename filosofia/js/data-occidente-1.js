/* ============================================================
   FILOSOFÍA OCCIDENTAL — PARTE 1: EDAD ANTIGUA Y EDAD MEDIA
   ============================================================ */

window.PHILO_DATA = window.PHILO_DATA || [];

window.PHILO_DATA.push(
  {
    id: 'tales',
    name: 'Tales de Mileto',
    dates: 'c. 624 – c. 546 a. C.',
    sortYear: -624,
    place: 'Mileto (Jonia, actual Turquía)',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Presocráticos · Escuela de Mileto',
    quote: '«El principio de todas las cosas es el agua; todo está lleno de dioses.»',
    shortSummary: 'Considerado el primer filósofo de Occidente: sustituyó las explicaciones míticas por la búsqueda racional del principio (arjé) de la naturaleza.',
    portrait: { palette: 'occidente_antigua', skin: 'olive', hairColor: '#d6d3d1', robe: '#1d4ed8', accent: '#f59e0b', beard: 'full', hat: 'none', symbol: '≈' },
    biography: 'Mercader, ingeniero, astrónomo y geómetra de la próspera ciudad portuaria de Mileto. Fue incluido entre los Siete Sabios de Grecia. Predijo el eclipse solar del 585 a. C. y midió la altura de las pirámides de Egipto comparando sus sombras. Su gran revolución no fue la respuesta exacta que dio, sino el tipo de pregunta que inauguró: explicar el universo mediante causas naturales inteligibles en lugar de caprichos de los dioses olímpicos.',
    question: '¿Cuál es el principio único (arjé) del que nacen todas las cosas y al que todas regresan?',
    pillars: [
      { title: 'Del Mito al Logos', text: 'Inauguró la filosofía occidental al buscar una explicación racional, observable y universal de la naturaleza (physis) sin recurrir a relatos mitológicos.' },
      { title: 'El Agua como Arjé', text: 'Observó que todo alimento es húmedo, las semillas brotan con humedad y la vida depende del agua; por ello propuso que el agua es la sustancia originaria de la que todo procede.' },
      { title: 'Hilozoísmo', text: 'Al decir que «todo está lleno de dioses» y observar cómo el imán mueve el hierro, entendió la naturaleza como algo vivo y dotado de principio interno de movimiento (alma).' }
    ],
    works: [
      { title: 'Tradición oral y fragmentos (testimonios de Aristóteles y Diógenes Laercio)', year: 's. VI a. C.', summary: 'No se conservan escritos directos suyos (algunas fuentes antiguas le atribuyen una «Astronomía náutica» y tratados «Sobre el solsticio» y «Sobre el equinoccio»). Conocemos su pensamiento sobre todo gracias al Libro I de la Metafísica de Aristóteles.' },
      { title: 'Teoremas geométricos de Tales', year: 'c. 585 a. C.', summary: 'Demostró propiedades fundamentales sobre triángulos semejantes, ángulos inscritos en semicírculos y bisección del círculo, inaugurando la geometría deductiva griega.' }
    ],
    concepts: [
      { term: 'Arjé (ἀρχή)', def: 'Principio originario, sustrato y ley que da origen y unidad a toda la realidad.' },
      { term: 'Physis (φύσις)', def: 'La naturaleza entendida como totalidad viva, ordenada y comprensible por la razón.' },
      { term: 'Hilozoísmo', def: 'Concepción según la cual la materia misma posee vida o principio de movimiento.' }
    ],
    influences: { from: [], to: ['heraclito', 'parmenides', 'aristoteles'] },
    aquinasView: {
      summary: 'Santo Tomás, siguiendo el relato histórico de Aristóteles en su Comentario a la Metafísica, reconoce a Tales el mérito histórico de iniciar la búsqueda racional de las causas.',
      agreements: 'Aplaude la confianza en que el universo es inteligible y posee un orden racional investigable por el entendimiento humano.',
      critique: 'Señala que Tales se quedó únicamente en la «causa material» (de qué están hechas las cosas), sin elevarse todavía a la causa formal, la causa eficiente ni la causa final, ni mucho menos al Ser subsistente inmaterial.',
      principle: 'Las cuatro causas y el ascenso desde lo sensible hacia el Primer Motor inmaterial.'
    },
    startReading: 'Lee el Libro I, capítulo 3 de la Metafísica de Aristóteles, donde se explica el nacimiento de la filosofía con Tales.'
  },

  {
    id: 'heraclito',
    name: 'Heráclito de Éfeso',
    dates: 'c. 535 – c. 475 a. C.',
    sortYear: -535,
    place: 'Éfeso (Jonia)',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Presocráticos · Filosofía del Devenir',
    quote: '«Nadie se baña dos veces en el mismo río, pues nuevas aguas corren siempre sobre ti.»',
    shortSummary: 'El filósofo del fuego, el cambio perpetuo y la armonía oculta de los opuestos regida por el Logos universal.',
    portrait: { palette: 'occidente_antigua', skin: 'olive', hairColor: '#44403c', robe: '#991b1b', accent: '#f97316', beard: 'full', hat: 'none', symbol: '🔥' },
    biography: 'Aristócrata de Éfeso que renunció a sus privilegios políticos para dedicarse a la contemplación. Apodado «el Oscuro» por su estilo aforístico y enigmático, depositó su libro en el templo de Artemisa. Frente a quienes buscan un mundo inmóvil, Heráclito descubrió que la realidad es un flujo constante, una tensión viva entre contrarios.',
    question: '¿Cómo puede existir orden en un universo donde todo cambia sin cesar?',
    pillars: [
      { title: 'Panta Rhei (Todo fluye)', text: 'Nada permanece estático: el cosmos es un devenir continuo simbolizado por el fuego vivo que «se enciende con medida y se apaga con medida».' },
      { title: 'Unidad de los contrarios', text: 'Día y noche, salud y enfermedad, guerra y paz no se destruyen mutuamente: se necesitan para existir. Como la cuerda tensada de un arco o una lira, la armonía nace de fuerzas opuestas.' },
      { title: 'El Logos universal', text: 'El cambio no es caos absurdo. Existe una Razón o Ley cósmica (Logos) común a todos, aunque la mayoría viva «como dormida» sin prestarle atención.' }
    ],
    works: [
      { title: 'Sobre la naturaleza (Peri Physeos) — ~130 fragmentos conservados', year: 'c. 500 a. C.', summary: 'Dividido por los antiguos en tres secciones: sobre el universo, sobre la política y sobre la teología. Sus aforismos concentran una visión radical del devenir, el fuego cósmico, el alma profunda y la ley común.' }
    ],
    concepts: [
      { term: 'Logos (Λόγος)', def: 'Razón universal, medida y palabra que gobierna el orden oculto del cosmos.' },
      { term: 'Panta Rhei', def: '«Todo fluye»: la realidad es proceso y transformación incesante.' },
      { term: 'Pólemos', def: 'La tensión o lucha entre contrarios que engendra toda armonía y novedad.' }
    ],
    influences: { from: ['tales'], to: ['platon', 'marco-aurelio', 'hegel', 'nietzsche', 'heidegger'] },
    aquinasView: {
      summary: 'Santo Tomás estudia a Heráclito a través de Aristóteles y ve en él tanto una intuición aguda sobre la mutabilidad del mundo sensible como un peligro epistemológico.',
      agreements: 'Coincide en que el mundo material está en cambio continuo (generación y corrupción) y en que existe una Razón ordenadora (el Logos) que gobierna el cosmos.',
      critique: 'Advierte que si absolutamente todo cambiara sin ninguna sustancia estable, el conocimiento verdadero y el principio de no contradicción serían imposibles. En el cambio siempre hay algo que permanece (la sustancia) y algo que cambia (los accidentes).',
      principle: 'Distinción aristotélico-tomista entre sustancia y accidentes, acto y potencia.'
    },
    startReading: 'Cualquier edición comentada de los «Fragmentos» de Heráclito (son breves y luminosos para meditar uno al día).'
  },

  {
    id: 'parmenides',
    name: 'Parménides de Elea',
    dates: 'c. 515 – c. 450 a. C.',
    sortYear: -515,
    place: 'Elea (Magna Grecia, sur de Italia)',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Presocráticos · Escuela Eleática',
    quote: '«El ser es y el no-ser no es; lo mismo es pensar y ser.»',
    shortSummary: 'Fundador de la ontología: demostró mediante pura lógica que el Ser verdadero es uno, eterno, indivisible e inmutable.',
    portrait: { palette: 'occidente_antigua', skin: 'light', hairColor: '#d6d3d1', robe: '#1e3a8a', accent: '#f59e0b', beard: 'full', hat: 'laurel', symbol: '◉' },
    biography: 'Político, legislador y filósofo de Elea, en el sur de Italia. Escribió su filosofía en forma de poema épico donde una diosa le revela los dos caminos de la investigación: la vía de la Verdad (Alétheia), guiada por la razón, y la vía de la Opinión engañosa (Doxa), guiada por los sentidos. Su desafío lógico obligó a Platón y Aristóteles a crear la metafísica.',
    question: '¿Qué es lo que verdaderamente ES frente a las apariencias cambiantes de los sentidos?',
    pillars: [
      { title: 'El Principio de Identidad', text: 'Solo el Ser existe y puede pensarse; la nada (no-ser) ni existe ni puede pensarse verdaderamente.' },
      { title: 'Atributos del Ser', text: 'Si el Ser no puede venir de la nada ni convertirse en nada, entonces el Ser es ingénito, imperecedero, único, continuo, inmóvil y perfecto como una esfera bien redondeada.' },
      { title: 'Razón frente a Sentidos', text: 'Nuestros ojos nos muestran cambio, nacimiento y muerte, pero si eso contradice la lógica rigurosa, debemos fiarnos de la razón y no de la apariencia (doxa).' }
    ],
    works: [
      { title: 'Poema «Sobre la naturaleza» (Proemio, Vía de la Verdad y Vía de la Opinión)', year: 'c. 480 a. C.', summary: 'Uno de los textos fundacionales de la historia del pensamiento. Presenta la primera deducción lógica rigurosa de Occidente sobre la naturaleza del Ser y distingue radicalmente entre ciencia racional y opinión sensible.' }
    ],
    concepts: [
      { term: 'Ser (τὸ ὄν)', def: 'La realidad plena, eterna e inmutable captada por el intelecto.' },
      { term: 'Alétheia vs. Doxa', def: 'Verdad racional desvelada frente a la mera opinión engañosa de los sentidos.' },
      { term: 'Monismo ontológico', def: 'Tesis de que la realidad última es una sola e indivisible.' }
    ],
    influences: { from: ['tales'], to: ['platon', 'aristoteles', 'spinoza', 'heidegger'] },
    aquinasView: {
      summary: 'Santo Tomás considera a Parménides el gran descubridor de la pregunta por el Ser, aunque corrige su rígido monismo con la doctrina del acto y la potencia.',
      agreements: 'Celebra que Parménides viera que el objeto primero del intelecto es el Ser y que el Ser absoluto es eterno, inmutable y perfecto (rasgos que en verdad pertenecen a Dios).',
      critique: 'Parménides entendió el «ser» de manera unívoca (o se es absolutamente, o no se es nada), por lo que negó el cambio y la multiplicidad de las criaturas. Santo Tomás responde que el ser se dice de manera análoga: el cambio es el paso del «ser en potencia» al «ser en acto», no de la nada absoluta al ser.',
      principle: 'Analogía del ser (analogia entis) y composición de acto y potencia.'
    },
    startReading: 'Lee el breve Poema de Parménides seguido del diálogo «Parménides» de Platón.'
  },

  {
    id: 'socrates',
    name: 'Sócrates',
    dates: '470 – 399 a. C.',
    sortYear: -470,
    place: 'Atenas (Grecia)',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Filosofía Clásica Griega',
    quote: '«Una vida sin examen no merece ser vivida.»',
    shortSummary: 'Bajó la filosofía del cielo a la plaza pública: el maestro del diálogo, la ironía, la conciencia moral y el «solo sé que no sé nada».',
    portrait: { palette: 'occidente_antigua', skin: 'olive', hairColor: '#a8a29e', robe: '#78350f', accent: '#f59e0b', beard: 'full', hat: 'none', symbol: '?' },
    biography: 'Hijo de un escultor y una partera, Sócrates no escribió ni una sola línea ni cobró jamás por enseñar. Pasaba los días en el ágora de Atenas conversando con políticos, artesanos, poetas y jóvenes para desenmascarar la falsa sabiduría y cuidar el alma. Acusado injustamente de corromper a la juventud y de impiedad, aceptó su condena a beber cicuta antes que traicionar la justicia y las leyes de su ciudad.',
    question: '¿Qué es la virtud, cómo debo cuidar mi alma y qué significa vivir justamente?',
    pillars: [
      { title: 'El Método Socrático (Ironía y Mayéutica)', text: 'Mediante preguntas incisivas desmonta las falsas certezas del interlocutor (ironía) para ayudarle a «dar a luz» la verdad desde su propia razón (mayéutica, el arte de su madre partera).' },
      { title: 'Intelectualismo Moral', text: 'Nadie hace el mal sabiendo verdaderamente que es mal para su alma. Conocer el bien conduce a practicarlo; la raíz del vicio es la ignorancia sobre lo que realmente nos hace plenos.' },
      { title: 'Primacía de la Conciencia y el Alma', text: 'Más vale sufrir una injusticia que cometerla. La riqueza o la fama nada valen si el alma se corrompe; la filosofía es preparación para vivir y morir con integridad.' }
    ],
    works: [
      { title: 'Sin obra escrita — Conservado en los diálogos tempranos de Platón', year: 'c. 399–387 a. C.', summary: 'Obras como «Apología de Sócrates» (su defensa ante el tribunal), «Critón» (obediencia a la ley y conciencia), «Eutifrón» (qué es la piedad), «Laques» (la valentía) y «Cármides» (la templanza).' },
      { title: 'Testimonios de Jenofonte («Memorables», «Apología», «Banquete»)', year: 'c. 370 a. C.', summary: 'Ofrecen un retrato más práctico, cotidiano y ciudadano de las conversaciones morales de Sócrates.' }
    ],
    concepts: [
      { term: 'Mayéutica', def: 'Arte de «parir» ideas verdaderas a través del diálogo y el examen crítico.' },
      { term: 'Daimon (Δαίμων)', def: 'Voz interior de la conciencia que disuadía a Sócrates de obrar injustamente.' },
      { term: 'Areté (Ἀρετή)', def: 'Virtud o excelencia del alma humana, clave de la verdadera felicidad.' }
    ],
    influences: { from: ['heraclito', 'parmenides'], to: ['platon', 'aristoteles', 'marco-aurelio', 'kierkegaard', 'arendt'] },
    aquinasView: {
      summary: 'Santo Tomás venera a Sócrates como un modelo noble de búsqueda de la verdad moral y de fidelidad a la conciencia incluso ante la muerte.',
      agreements: 'Comparte plenamente que la felicidad reside en la virtud del alma y no en bienes externos, y que vale más padecer el mal que cometerlo.',
      critique: 'Corrige el «intelectualismo moral» extremo de Sócrates: saber qué es el bien no basta automáticamente para hacerlo, porque la voluntad humana puede elegir el mal por debilidad o pasión desordenada (lo que Aristóteles llamó akrasía y la teología llama fragilidad de la voluntad).',
      principle: 'Distinción entre intelecto y voluntad libre; necesidad de virtudes morales (hábitos) además del conocimiento.'
    },
    startReading: 'Empieza por la «Apología de Sócrates» de Platón: es breve, emocionante y la mejor puerta de entrada a toda la filosofía.'
  },

  {
    id: 'platon',
    name: 'Platón',
    dates: '427 – 347 a. C.',
    sortYear: -427,
    place: 'Atenas (Grecia)',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Academia · Idealismo Clásico',
    quote: '«La filosofía es un silencioso diálogo del alma consigo misma en torno al ser.»',
    shortSummary: 'Discípulo de Sócrates y fundador de la Academia: creador de la Teoría de las Ideas, la Alegoría de la Caverna y la filosofía política clásica.',
    portrait: { palette: 'occidente_antigua', skin: 'light', hairColor: '#78716c', robe: '#1d4ed8', accent: '#dc2626', beard: 'full', hat: 'none', symbol: '△' },
    biography: 'Nacido en una familia aristocrática ateniense, quedó marcado de por vida por la ejecución injusta de su maestro Sócrates. Fundó en Atenas la Academia (c. 387 a. C.), primera institución de enseñanza superior de Occidente, en cuya entrada figuraba el lema «No entre nadie que no sepa geometría». Escribió en forma de diálogos literarios de incomparable belleza filosófica.',
    question: '¿Cómo es posible la justicia eterna y el conocimiento verdadero en un mundo lleno de sombras y engaños?',
    pillars: [
      { title: 'Teoría de las Ideas (Formas)', text: 'Existen dos niveles de realidad: el mundo sensible (cambiante, imperfecto, captado por los sentidos) y el mundo inteligible de las Ideas eternas (Justicia, Belleza, Bien en sí), de las cuales las cosas físicas son copias o participaciones.' },
      { title: 'Alegoría de la Caverna y Educación', text: 'Los humanos vivimos encadenados mirando sombras en la pared. Educar no es meter datos en la cabeza, sino girar el alma entera hacia la luz del Sol (la Idea del Bien).' },
      { title: 'El Alma Tripartita y la Ciudad Justa', text: 'El alma tiene razón (sabiduría), ánimo (valentía) y deseo (templanza). Una sociedad es justa cuando cada parte cumple su función con armonía y gobiernan quienes aman la verdad y el bien común (reyes-filósofos).' },
      { title: 'Eros Filosófico', text: 'El amor (Eros) es el impulso del alma que asciende desde la belleza de un cuerpo hasta la belleza de las almas, las leyes y finalmente la Belleza eterna.' }
    ],
    works: [
      { title: 'Apología de Sócrates, Critón y Gorgias', year: 'c. 399–387 a. C.', summary: 'Diálogos de juventud que defienden la ética socrática frente al relativismo y la retórica manipuladora de los sofistas.' },
      { title: 'Fedón, El Banquete y Fedro', year: 'c. 385–370 a. C.', summary: 'Exploran la inmortalidad del alma, la naturaleza ascendente del amor (Eros), la belleza y el mito del carro alado.' },
      { title: 'La República (Politeia)', year: 'c. 375 a. C.', summary: 'Su obra maestra: investiga qué es la justicia en el individuo y en el Estado, contiene la Alegoría de la Caverna, la Línea Dividida y la teoría de los regímenes políticos.' },
      { title: 'Teeteto, Parménides y El Sofista', year: 'c. 369–360 a. C.', summary: 'Diálogos críticos de madurez donde Platón revisa su propia Teoría de las Ideas y analiza qué es el conocimiento y el no-ser.' },
      { title: 'Timeo y Las Leyes', year: 'c. 360–347 a. C.', summary: 'El «Timeo» expone la cosmología del Demiurgo que ordena el universo mirando las Ideas; «Las Leyes» es su obra política final, más realista y constitucional.' }
    ],
    concepts: [
      { term: 'Idea / Forma (Εἶδος)', def: 'Modelo eterno, inmutable y perfecto que da ser e inteligibilidad a las cosas sensibles.' },
      { term: 'Anamnesis', def: 'Reminiscencia: aprender las verdades eternas es recordar lo que el alma ya contempló.' },
      { term: 'Idea del Bien', def: 'Cumbre del mundo inteligible: da verdad al conocimiento y ser a lo conocido.' }
    ],
    influences: { from: ['socrates', 'parmenides', 'heraclito'], to: ['aristoteles', 'plotino', 'san-agustin', 'descartes', 'kant'] },
    aquinasView: {
      summary: 'Aunque Santo Tomás prefiere a Aristóteles en teoría del conocimiento, absorbe profundamente la metafísica platónica de la participación a través de San Agustín y el Pseudo-Dionisio.',
      agreements: 'Recoge la idea de que las criaturas existen por «participación» en el Ser y el Bien supremo, y sitúa las «Ideas ejemplares» de Platón dentro de la mente divina de Dios (ejemplarismo).',
      critique: 'Rechaza el dualismo antropológico platónico (ver el cuerpo como «cárcel del alma») y rechaza que las Ideas existan flotando separadas de las cosas físicas; para Tomás, el cuerpo es esencial al ser humano y conocemos abstrayendo la forma desde la experiencia sensible.',
      principle: 'Metafísica de la participación + rechazo del dualismo cuerpo-alma.'
    },
    startReading: 'Lee «El Banquete» (sobre el amor) o el Libro VII de «La República» (la Alegoría de la Caverna).'
  },

  {
    id: 'aristoteles',
    name: 'Aristóteles',
    dates: '384 – 322 a. C.',
    sortYear: -384,
    place: 'Estagira / Atenas (Grecia)',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Liceo · Peripatetismo · Realismo',
    quote: '«Todos los hombres desean por naturaleza saber.»',
    shortSummary: 'El pensador más sistemático de la Antigüedad: fundó la lógica, la biología, la metafísica realista, la ética de la virtud y la ciencia política.',
    portrait: { palette: 'occidente_antigua', skin: 'olive', hairColor: '#57534e', robe: '#b45309', accent: '#1e3a8a', beard: 'short', hat: 'none', symbol: 'Ω' },
    biography: 'Nacido en Estagira (Macedonia), estudió veinte años en la Academia de Platón, fue preceptor de Alejandro Magno y fundó el Liceo en Atenas, donde enseñaba paseando (peripatéticos). A diferencia de Platón, Aristóteles miró hacia la tierra: clasificó animales, constituciones políticas, silogismos, tragedias y virtudes humanas, construyendo un edificio intelectual que dominó dos milenios.',
    question: '¿Cómo funciona realmente el mundo concreto, qué es la sustancia y cómo alcanza el ser humano la plenitud (eudaimonía)?',
    pillars: [
      { title: 'Hilemorfismo y Acto/Potencia', text: 'Las esencias no están en otro mundo, sino dentro de las cosas mismas: todo ser físico se compone de materia (de qué está hecho) y forma (qué es). El cambio es el paso de la potencia (lo que puede ser) al acto (lo que ya es).' },
      { title: 'Las Cuatro Causas y el Primer Motor', text: 'Para entender cualquier cosa debemos conocer su causa material, formal, eficiente (quién la hace) y final (para qué existe). Toda la cadena del movimiento remite a un Primer Motor Inmóvil, Acto Puro.' },
      { title: 'Ética de la Virtud y Término Medio', text: 'El fin último del hombre es la felicidad (eudaimonía), lograda al vivir conforme a la razón mediante hábitos virtuosos. La virtud es un término medio racional entre dos extremos viciosos (ej. valentía entre cobardía y temeridad).' },
      { title: 'El Animal Político y la Lógica', text: 'El ser humano es por naturaleza un «animal político» (zoon politikón) que solo se realiza en la polis. Además inventó la lógica formal del silogismo como instrumento (Órganon) de toda ciencia.' }
    ],
    works: [
      { title: 'Órganon (Categorías, Sobre la interpretación, Analíticos Primeros y Segundos, Tópicos)', year: 'c. 350–330 a. C.', summary: 'Fundación completa de la lógica formal, la teoría del silogismo, la demostración científica y la argumentación dialéctica.' },
      { title: 'Física y Acerca del alma (De Anima)', year: 'c. 340–325 a. C.', summary: 'Analiza el movimiento, el tiempo, el infinito, las cuatro causas y la naturaleza del alma como forma del cuerpo vivo (vegetativa, sensitiva y racional).' },
      { title: 'Metafísica', year: 'c. 340–325 a. C.', summary: 'Estudio del «ser en cuanto ser», la sustancia, el acto y la potencia, la crítica a las Ideas platónicas y la teología del Primer Motor Inmóvil.' },
      { title: 'Ética a Nicómaco', year: 'c. 330 a. C.', summary: 'La obra cumbre de la ética occidental: desarrolla la felicidad (eudaimonía), las virtudes morales e intelectuales, la prudencia (phrónesis), la justicia y la amistad.' },
      { title: 'Política, Retórica y Poética', year: 'c. 335–323 a. C.', summary: 'Analiza la ciudad, la ciudadanía y las formas de gobierno; el arte de la persuasión (ethos, pathos, logos); y la teoría de la tragedia y la catarsis.' }
    ],
    concepts: [
      { term: 'Eudaimonía', def: 'Plenitud o florecimiento humano logrado a través de la vida virtuosa y contemplativa.' },
      { term: 'Hilemorfismo', def: 'Unión sustancial de materia (hyle) y forma (morphé) en todo ente físico.' },
      { term: 'Phrónesis', def: 'Prudencia o sabiduría práctica para discernir lo correcto en cada situación concreta.' },
      { term: 'Acto y Potencia', def: 'Clave metafísica que explica el movimiento y el desarrollo real de los seres.' }
    ],
    influences: { from: ['platon', 'socrates'], to: ['tomas-de-aquino', 'avicena', 'averroes', 'maimonides', 'hegel', 'nussbaum'] },
    aquinasView: {
      summary: 'Santo Tomás lo llama simplemente «El Filósofo». Fue su gran interlocutor y base filosófica, cuyos textos comentó línea por línea para bautizar la razón griega.',
      agreements: 'Adopta su realismo epistemológico, la lógica, el hilemorfismo, las cuatro causas, la ética de la virtud, la amistad y el carácter social del ser humano.',
      critique: 'Santo Tomás supera a Aristóteles en tres puntos decisivos: demuestra que el mundo es creado de la nada (no eterno por necesidad), profundiza la metafísica pasando de la «forma» al «acto de ser» (esse), y muestra que Dios no es un Motor indiferente que solo se piensa a sí mismo, sino un Creador providente que conoce y ama a cada criatura.',
      principle: 'Síntesis tomista: Aristóteles llevado hasta la metafísica del Esse y la creación libre.'
    },
    startReading: 'Empieza por la «Ética a Nicómaco» (especialmente los Libros I, II y VIII sobre felicidad, virtud y amistad).'
  },

  {
    id: 'epicuro',
    name: 'Epicuro de Samos',
    dates: '341 – 270 a. C.',
    sortYear: -341,
    place: 'Samos / Atenas (El Jardín)',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Epicureísmo · Helenismo',
    quote: '«Nada es suficiente para quien lo suficiente es poco.»',
    shortSummary: 'Filósofo de la serenidad y la amistad: enseñó en El Jardín —abierto a mujeres y esclavos— a vencer el miedo y vivir con sobriedad gozosa.',
    portrait: { palette: 'occidente_antigua', skin: 'olive', hairColor: '#78716c', robe: '#15803d', accent: '#f59e0b', beard: 'full', hat: 'none', symbol: '🌿' },
    biography: 'En una época de crisis tras la muerte de Alejandro Magno, Epicuro compró una casa con huerta en las afueras de Atenas llamada «El Jardín». Allí formó una comunidad filosófica igualitaria donde la filosofía funcionaba como medicina del alma. Contra la caricatura popular, Epicuro no predicaba excesos ni banquetes, sino pan, agua, conversación y ausencia de angustia.',
    question: '¿Cómo librarnos del sufrimiento y del miedo a la muerte para vivir en paz?',
    pillars: [
      { title: 'El Tetrafármaco (Cuádruple remedio)', text: '1) No temas a los dioses; 2) No temas a la muerte (cuando estamos, ella no está; cuando llega, ya no estamos); 3) Lo bueno es fácil de conseguir; 4) Lo terrible es fácil de soportar.' },
      { title: 'Placer como Ataraxia', text: 'El verdadero placer no es el desenfreno (que trae resaca y dolor), sino la ausencia de dolor en el cuerpo (aponía) y de turbación en el alma (ataraxia).' },
      { title: 'Clasificación de los Deseos', text: 'Distingue deseos naturales y necesarios (alimento, amistad, filosofía), naturales no necesarios (lujos) y vanos (fama, poder sin límite).' },
      { title: 'Física Atomista y Clinamen', text: 'Siguiendo a Demócrito, todo está hecho de átomos y vacío, pero introduce una mínima desviación espontánea (clinamen) que salva la libertad humana.' }
    ],
    works: [
      { title: 'Carta a Meneceo', year: 'c. 300 a. C.', summary: 'Joya breve de la ética antigua: resume su doctrina sobre los dioses, la muerte, el cálculo inteligente de los placeres y la vida sabia.' },
      { title: 'Carta a Heródoto y Carta a Pitocles', year: 'c. 300 a. C.', summary: 'Exponen su física atomista, la percepción sensible y la explicación natural de los fenómenos celestes para eliminar la superstición.' },
      { title: 'Máximas Capitales y Sentencias Vaticanas', year: 'c. 290 a. C.', summary: 'Colecciones de aforismos prácticos para memorizar sobre la amistad, la justicia como pacto útil y la sobriedad.' }
    ],
    concepts: [
      { term: 'Ataraxia', def: 'Imperturbabilidad y paz serena del espíritu.' },
      { term: 'Tetrafármaco', def: 'Cuatro medicinas filosóficas contra las principales angustias humanas.' },
      { term: 'Clinamen', def: 'Desviación imprevisible de los átomos que rompe el determinismo rígido.' }
    ],
    influences: { from: ['aristoteles'], to: ['locke', 'hume', 'marx', 'nietzsche'] },
    aquinasView: {
      summary: 'Santo Tomás combate el materialismo y el hedonismo epicúreo en la Suma Teológica, aunque aprecia su defensa de la templanza y la amistad.',
      agreements: 'Coincide en que la amistad es un bien altísimo de la vida humana y en que los deseos desordenados destruyen la paz interior (virtud de la templanza).',
      critique: 'Refuta que el placer (aunque sea sereno) sea el fin último del hombre: el placer acompaña a la buena actividad, pero el fin último es el Bien verdadero y Dios. También rechaza el atomismo materialista y la negación de la providencia y la inmortalidad del alma.',
      principle: 'La bienaventuranza consiste en el acto más alto del intelecto y el amor, no en el mero deleite.'
    },
    startReading: 'Lee la «Carta a Meneceo» completa: se lee en quince minutos y desarma muchos mitos sobre Epicuro.'
  },

  {
    id: 'marco-aurelio',
    name: 'Marco Aurelio (Estoicismo)',
    dates: '121 – 180 d. C.',
    sortYear: 121,
    place: 'Roma (Imperio Romano)',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Estoicismo (junto a Zenón, Séneca y Epicteto)',
    quote: '«Tienes poder sobre tu mente, no sobre los acontecimientos externos. Date cuenta de esto y encontrarás la fuerza.»',
    shortSummary: 'Emperador-filósofo y cumbre del estoicismo: enseñó a gobernar las propias emociones, aceptar el destino con serenidad y servir al bien común.',
    portrait: { palette: 'occidente_antigua', skin: 'med', hairColor: '#44403c', robe: '#7c2d12', accent: '#f59e0b', beard: 'full', hat: 'laurel', symbol: '⚖' },
    biography: 'Emperador de Roma durante guerras fronterizas y una devastadora peste, Marco Aurelio representó la culminación del estoicismo iniciado por Zenón de Citio (c. 300 a. C.) y continuado por Séneca y el esclavo liberto Epicteto. Por las noches, en su tienda de campaña junto al Danubio, escribía notas privadas para recordarse cómo ser humilde, justo y sereno teniendo el poder absoluto.',
    question: '¿Cómo mantener la paz interior, la integridad y el deber en medio del caos, el dolor y la incertidumbre?',
    pillars: [
      { title: 'Dicotomía del Control', text: 'Algunas cosas dependen de nosotros (nuestros juicios, deseos y acciones) y otras no (salud, fama, clima, muerte). La serenidad nace de enfocar toda nuestra energía solo en lo que depende de nosotros.' },
      { title: 'La Ciudadela Interior', text: 'Las cosas externas no dañan el alma; lo que nos perturba es el juicio que emitimos sobre ellas. Si cambias tu juicio, recuperas tu libertad inmediata.' },
      { title: 'Cosmopolitismo y Deber', text: 'Todos los seres humanos compartimos la misma Razón (Logos) y somos ciudadanos de una misma gran ciudad universal. Nacimos para cooperar como los pies, las manos y los párpados.' },
      { title: 'Amor Fati y Memento Mori', text: 'Recordar la brevedad de la vida nos libera de rencores triviales y nos enseña a amar el presente y transformar cada obstáculo en camino de virtud.' }
    ],
    works: [
      { title: 'Meditaciones (A sí mismo — Ta eis heautón)', year: 'c. 170–180 d. C.', summary: 'Doce libros de reflexiones íntimas escritas en griego que nunca pensó publicar. Son un manual insuperable de entrenamiento mental, humildad, gratitud, autodominio y servicio cívico.' },
      { title: 'Contexto del canon estoico (Enquiridión de Epicteto y Cartas a Lucilio de Séneca)', year: 's. I–II d. C.', summary: 'Junto con las Meditaciones forman la gran trilogía práctica del estoicismo romano que influyó en toda la ética europea y la psicoterapia cognitiva moderna.' }
    ],
    concepts: [
      { term: 'Logos / Providencia', def: 'Orden racional que impregna todo el universo.' },
      { term: 'Apatheia', def: 'No es frialdad, sino liberación de pasiones destructivas e irracionales (ira, envidia, pánico).' },
      { term: 'Oikeiosis', def: 'Apropiación moral que extiende nuestro cuidado desde nosotros mismos hasta toda la humanidad.' }
    ],
    influences: { from: ['heraclito', 'socrates'], to: ['san-agustin', 'descartes', 'spinoza', 'kant'] },
    aquinasView: {
      summary: 'Santo Tomás admira enormemente la altura moral de los estoicos (cita con frecuencia a Séneca y Cicerón), pero corrige su visión rígida de las emociones y su panteísmo.',
      agreements: 'Comparte la supremacía de la virtud moral, la ley natural universal que une a todos los hombres, la fortaleza ante la adversidad y el servicio al bien común.',
      critique: 'En la Suma Teológica (I-II, q. 24), Tomás refuta a los estoicos sobre las pasiones: las emociones (alegría, tristeza, compasión, ira justa) NO son enfermedades que haya que extirpar, sino fuerzas buenas de la naturaleza humana cuando están ordenadas por la razón. También rechaza el fatalismo panteísta estoico.',
      principle: 'Las pasiones humanas son moralmente buenas cuando son guiadas por la razón y la caridad.'
    },
    startReading: 'Lee los Libros II, IV y V de las «Meditaciones» de Marco Aurelio; son directos, humanos y aplicables hoy mismo.'
  },

  {
    id: 'plotino',
    name: 'Plotino',
    dates: '204 – 270 d. C.',
    sortYear: 204,
    place: 'Licópolis (Egipto) / Roma',
    tradition: 'occidente',
    era: 'Edad Antigua',
    school: 'Neoplatonismo',
    quote: '«Nunca el ojo habría visto el sol si no se hubiera vuelto él mismo semejante al sol.»',
    shortSummary: 'Creador del neoplatonismo: concibió toda la realidad como una emanación luminosa desde el Uno inefable y un camino místico de retorno.',
    portrait: { palette: 'occidente_antigua', skin: 'tan', hairColor: '#292524', robe: '#4338ca', accent: '#f59e0b', beard: 'short', hat: 'none', symbol: '☀' },
    biography: 'Nacido en Egipto, estudió en Alejandría con Amonio Saccas, viajó con una expedición imperial a Persia deseando conocer la sabiduría persa e india, y finalmente fundó su escuela en Roma. Su pensamiento tendió un puente inmenso entre Platón, el cristianismo patrístico, la filosofía islámica y la mística medieval.',
    question: '¿Cómo nace la multiplicidad del universo a partir de una Unidad absoluta y cómo retorna el alma a su fuente?',
    pillars: [
      { title: 'Las Tres Hipóstasis', text: 'De lo más alto a lo más bajo: 1) El Uno (absolutamente simple, más allá del ser y las palabras); 2) el Intelecto o Nous (donde residen las Ideas); 3) el Alma del Mundo (que da vida y forma al cosmos).' },
      { title: 'Emanación (Procesión)', text: 'Como el sol irradia luz sin disminuir ni perder nada, el Uno desborda su sobreabundancia generando gradualmente todos los niveles de la realidad.' },
      { title: 'El Mal como Privación', text: 'El mal no es una sustancia positiva creada por un dios oscuro, sino ausencia o debilitamiento del bien en los confines más alejados de la luz del Uno.' },
      { title: 'Retorno Contemplativo (Epistrophé)', text: 'El alma debe «esculpir su propia estatua» mediante la virtud y la contemplación interior hasta unirse místicamente con el Uno.' }
    ],
    works: [
      { title: 'Enéadas (54 tratados agrupados en 6 libros de 9 tratados por su discípulo Porfirio)', year: 'c. 253–270 d. C.', summary: 'Obra monumental sobre la belleza (I, 6), la inmortalidad del alma, el tiempo y la eternidad, la providencia, contra los gnósticos (defendiendo la bondad del cosmos) y sobre el Uno (VI, 9).' }
    ],
    concepts: [
      { term: 'El Uno (τὸ Ἕν)', def: 'Fuente suprema, absolutamente simple e inefable de toda existencia y belleza.' },
      { term: 'Emanación', def: 'Desbordamiento continuo y necesario del ser desde lo superior hacia lo inferior.' },
      { term: 'Éxtasis (Henosis)', def: 'Unión contemplativa del alma con el Uno más allá del pensamiento discursivo.' }
    ],
    influences: { from: ['platon', 'aristoteles'], to: ['san-agustin', 'al-farabi', 'avicena', 'tomas-de-aquino', 'spinoza'] },
    aquinasView: {
      summary: 'Santo Tomás recibió la herencia neoplatónica a través de San Agustín, el Pseudo-Dionisio y el «Liber de Causis» (basado en Proclo), integrándola en su metafísica.',
      agreements: 'Aprecia profundamente la visión del mal como privación del bien, la belleza como esplendor de la forma y la tesis de que Dios trasciende todos nuestros conceptos humanos (teología negativa/analógica).',
      critique: 'Corrige la doctrina de la «emanación necesaria»: el universo no brota de Dios de forma automática ni escalonada a través de hipóstasis intermedias, sino por un acto de creación libre, directa y amorosa de Dios. Además, para Tomás Dios no está «más allá del ser», sino que es el Ser mismo subsistente.',
      principle: 'Creación libre ex nihilo frente a emanación necesaria.'
    },
    startReading: 'Lee el tratado «Sobre la Belleza» (Enéada I, 6): es breve, poético y fascinó a San Agustín y al Renacimiento.'
  },

  {
    id: 'san-agustin',
    name: 'San Agustín de Hipona',
    dates: '354 – 430 d. C.',
    sortYear: 354,
    place: 'Tagaste / Hipona (Norte de África, actual Argelia)',
    tradition: 'occidente',
    era: 'Edad Media',
    school: 'Patrística · Platonismo Cristiano',
    quote: '«No salgas fuera, vuelve a ti mismo; en el interior del hombre habita la verdad.»',
    shortSummary: 'El gran filósofo de la interioridad, el tiempo, la memoria, la libertad y la historia: puente decisivo entre el mundo antiguo y la Edad Media.',
    portrait: { palette: 'occidente_medieval', skin: 'tan', hairColor: '#292524', robe: '#7c2d12', accent: '#d97706', beard: 'short', hat: 'none', symbol: '♥' },
    biography: 'Nacido en el norte de África, pasó por el maniqueísmo, el escepticismo y el neoplatonismo antes de convertirse al cristianismo en Milán (386) y ser obispo de Hipona. Su escritura une un genio psicológico sin precedentes con una profundidad metafísica que marcó tanto a la teología católica y protestante como a filósofos modernos como Descartes, Pascal y Heidegger.',
    question: '¿Cómo encuentro la verdad en mi interior, de dónde viene el mal y qué sentido tiene el tiempo y la historia?',
    pillars: [
      { title: 'Interioridad y «Si fallor, sum»', text: 'Mil doscientos años antes de Descartes, derrotó al escepticismo señalando: «Si me equivoco, existo». La verdad inmutable brilla en la interioridad del alma por iluminación divina.' },
      { title: 'Filosofía del Tiempo y la Memoria', text: '«¿Qué es el tiempo? Si nadie me lo pregunta, lo sé; si quiero explicarlo, no lo sé». Descubrió que el tiempo es distensión del alma: presente del pasado (memoria), presente del presente (atención) y presente del futuro (espera).' },
      { title: 'El Problema del Mal y el Libre Albedrío', text: 'El mal no es una sustancia creada por Dios, sino privación de bien (privatio boni). El mal moral nace del mal uso de la libertad humana cuando ama bienes inferiores por encima del Bien supremo.' },
      { title: 'Las Dos Ciudades y la Historia', text: 'La historia humana no es un ciclo eterno sin sentido, sino un drama lineal atravesado por dos amores: la Ciudad Terrena (amor propio hasta el desprecio de Dios) y la Ciudad de Dios (amor a Dios y al prójimo).' }
    ],
    works: [
      { title: 'Confesiones', year: '397–400', summary: 'Primera gran autobiografía filosófica de la historia. Combina análisis psicológico de la memoria, la culpa y el deseo con un tratado magistral sobre el tiempo (Libro XI).' },
      { title: 'La Ciudad de Dios (De Civitate Dei)', year: '413–426', summary: 'Monumental filosofía de la historia y crítica política escrita tras el saqueo de Roma (410), contraponiendo el imperio del poder y la comunidad de la justicia.' },
      { title: 'Sobre el libre albedrío (De Libero Arbitrio)', year: '388–395', summary: 'Diálogo filosófico riguroso sobre el origen del mal, la libertad humana y la prueba de la existencia de Dios a partir de las verdades eternas.' },
      { title: 'Sobre la Trinidad (De Trinitate) y Contra los Académicos', year: '386–419', summary: 'Explora la refutación del escepticismo y la estructura trinitaria de la mente humana (memoria, inteligencia y voluntad).' }
    ],
    concepts: [
      { term: 'Iluminación', def: 'Luz interior de la verdad eterna que permite al alma juzgar lo verdadero.' },
      { term: 'Ordo Amoris', def: 'El orden recto de los amores: la virtud consiste en amar cada cosa según su verdadero valor.' },
      { term: 'Privatio Boni', def: 'El mal entendido como carencia o corrupción de un bien debido.' }
    ],
    influences: { from: ['platon', 'plotino'], to: ['san-anselmo', 'tomas-de-aquino', 'descartes', 'kierkegaard', 'arendt'] },
    aquinasView: {
      summary: 'San Agustín es la autoridad teológica más citada por Santo Tomás en toda la Suma Teológica; Tomás lo armoniza con el realismo aristotélico.',
      agreements: 'Comparte su doctrina del mal como privación, la primacía de la caridad (ordo amoris), la ley eterna y la armonía profunda entre la fe y la inteligencia.',
      critique: 'Tomás matiza dos herencias platónicas de Agustín: 1) sustituye la «iluminación divina directa» por el intelecto agente natural que abstrae conceptos a partir de los sentidos (aunque creado por Dios); 2) subraya más fuertemente la unidad natural de cuerpo y alma.',
      principle: 'El intelecto agente humano es ya una participación creada de la luz divina.'
    },
    startReading: 'Lee los Libros I, VIII y XI de las «Confesiones».'
  },

  {
    id: 'san-anselmo',
    name: 'San Anselmo de Canterbury',
    dates: '1033 – 1109',
    sortYear: 1033,
    place: 'Aosta (Italia) / Bec / Canterbury',
    tradition: 'occidente',
    era: 'Edad Media',
    school: 'Escolástica Temprana',
    quote: '«Creo para entender, y entiendo para creer mejor (Fides quaerens intellectum).»',
    shortSummary: 'Padre de la escolástica medieval y creador del célebre Argumento Ontológico sobre la existencia de Dios.',
    portrait: { palette: 'occidente_medieval', skin: 'light', hairColor: '#d6d3d1', robe: '#1e293b', accent: '#f59e0b', beard: 'none', hat: 'tonsure', symbol: '∞' },
    biography: 'Monje benedictino nacido en los Alpes italianos, abad de Bec en Normandía y luego arzobispo de Canterbury. Inauguró el método escolástico al intentar demostrar verdades fundamentales de la fe mediante «razones necesarias» (sola ratione), inaugurando uno de los debates filosóficos más duraderos de la historia.',
    question: '¿Puede demostrarse la existencia de Dios a partir de la sola definición racional de lo que significa «Dios»?',
    pillars: [
      { title: 'La Fe que Busca Entender', text: 'La fe no es enemiga de la razón, sino su impulso: creer con seriedad despierta el deseo intelectual de comprender las razones profundas de la verdad.' },
      { title: 'El Argumento Ontológico', text: 'Define a Dios como «aquello mayor que lo cual nada puede pensarse». Si eso solo existiera en la mente y no en la realidad, podríamos pensar algo aún mayor (que existiera también en la realidad), lo cual es contradictorio. Por tanto, existe necesariamente.' },
      { title: 'Teoría de la Verdad y la Libertad', text: 'Define la verdad como «rectitud perceptible solo por la mente» y la libertad no como poder pecar, sino como el poder de conservar la rectitud de la voluntad por sí misma.' }
    ],
    works: [
      { title: 'Monologion', year: '1076', summary: 'Medita sobre la esencia divina mediante argumentos a posteriori (a partir de los grados de bondad, ser y perfección en el mundo).' },
      { title: 'Proslogion (y Respuesta a Gaunilón)', year: '1077–1078', summary: 'Presenta el célebre Argumento Ontológico y responde a la brillante objeción del monje Gaunilón sobre la «isla perfecta».' },
      { title: 'Sobre la verdad (De Veritate) y Sobre el libre albedrío', year: '1080–1085', summary: 'Tratados rigurosos sobre la naturaleza de la verdad lógica, moral y ontológica, y la esencia de la libertad.' },
      { title: 'Cur Deus Homo (¿Por qué Dios se hizo hombre?)', year: '1098', summary: 'Diálogo racional sobre la justicia, la misericordia y la redención.' }
    ],
    concepts: [
      { term: 'Argumento Ontológico', def: 'Prueba a priori que deduce la existencia de Dios desde el concepto mismo de perfección máxima.' },
      { term: 'Fides quaerens intellectum', def: '«La fe que busca entender»: lema clásico de la teología filosófica.' }
    ],
    influences: { from: ['san-agustin'], to: ['tomas-de-aquino', 'descartes', 'leibniz', 'kant', 'hegel'] },
    aquinasView: {
      summary: 'En una de las críticas más famosas de la Edad Media (Suma Teológica, I, q. 2, a. 1), Santo Tomás rechaza el Argumento Ontológico de San Anselmo.',
      agreements: 'Coincide plenamente con el espíritu de «la fe que busca entender» y con que en Dios mismo su existencia es evidente por sí (en sí misma, quoad se).',
      critique: 'Tomás explica que aunque la existencia de Dios es evidente en sí misma, NO es evidente para nosotros (quoad nos), porque no conocemos la esencia divina directamente. Pasar del concepto mental de Dios a su existencia real es un salto ilícito. Por eso Tomás propone sus Cinco Vías a posteriori, partiendo de la experiencia sensible del mundo.',
      principle: 'Conocimiento a posteriori: nada hay en el intelecto que no haya pasado antes por los sentidos.'
    },
    startReading: 'Lee los capítulos 1 al 4 del «Proslogion» junto con la objeción de Gaunilón: es un duelo lógico fascinante.'
  },

  {
    id: 'tomas-de-aquino',
    name: 'Santo Tomás de Aquino',
    dates: '1225 – 1274',
    sortYear: 1225,
    place: 'Roccasecca (Italia) / París / Nápoles',
    tradition: 'occidente',
    era: 'Edad Media',
    school: 'Escolástica · Tomismo (Eje dialógico de este Atlas)',
    quote: '«Toda verdad, dígala quien la diga, procede del Espíritu Santo.»',
    shortSummary: 'Cumbre de la filosofía medieval: armonizó fe y razón, transformó la metafísica aristotélica con la doctrina del Acto de Ser y dialogó con griegos, árabes y judíos.',
    portrait: { palette: 'tomismo', skin: 'light', hairColor: '#57534e', robe: '#1c1917', accent: '#f59e0b', beard: 'none', hat: 'tonsure', symbol: '☀' },
    biography: 'Nacido en el castillo de Roccasecca en una familia noble, ingresó joven en la Orden de Predicadores (dominicos) pese a la oposición familiar. Estudió con San Alberto Magno en París y Colonia, donde sus compañeros lo apodaron «el buey mudo» por su silencio reflexivo —a lo que Alberto replicó: «sus mugidos resonarán por el mundo entero»—. En solo veinte años de docencia produjo una obra colosal que sintetiza lo mejor de Grecia, Roma, el mundo islámico, el judaísmo y el cristianismo.',
    question: '¿Cómo se armonizan la razón y la fe, cuál es el fundamento último del ser y cómo se ordena la vida humana hacia su plenitud?',
    pillars: [
      { title: 'Metafísica del Acto de Ser (Esse)', text: 'Da un paso más allá de Aristóteles: en toda criatura la esencia (qué es) se distingue realmente de su acto de ser (que existe). Solo en Dios esencia y existencia se identifican: Dios es el Ipsum Esse Subsistens (el Ser mismo subsistente).' },
      { title: 'Las Cinco Vías (Demostración Racional de Dios)', text: 'Partiendo de hechos observables (el movimiento, la causalidad eficiente, la contingencia, los grados de perfección y la finalidad en la naturaleza), la razón asciende a la existencia de una Causa Primera inteligente y necesaria.' },
      { title: 'Armonía entre Fe y Razón', text: 'Dado que ambas proceden de la misma fuente de verdad, nunca pueden contradecirse realmente. La razón purifica la fe de la superstición y la fe ensancha el horizonte de la razón.' },
      { title: 'Ley Natural, Virtud y Bien Común', text: 'La ética no es un código arbitrario: nuestra razón descubre una ley natural («haz el bien y evita el mal») inscrita en la inclinación hacia la vida, la verdad y la sociedad. La ley política justa se ordena al bien común.' },
      { title: 'Unidad Corpóreo-Espiritual', text: 'El ser humano no es un fantasma atrapado en un cuerpo: el alma racional es la única forma sustancial del cuerpo humano, garantizando a la vez nuestra unidad material y nuestra dignidad espiritual.' }
    ],
    works: [
      { title: 'Suma Teológica (Summa Theologiae)', year: '1265–1273', summary: 'Su obra maestra monumental (más de 3.000 artículos en 3 partes): abarca la existencia y naturaleza de Dios, la creación, los ángeles, el hombre, las pasiones, las virtudes, la ley, la justicia y la gracia. Modelo insuperable de claridad, donde siempre expone primero las mejores objeciones de sus rivales antes de responder.' },
      { title: 'Suma contra los gentiles (Summa contra Gentiles)', year: '1259–1265', summary: 'Gran tratado filosófico-apologético pensado para dialogar racionalmente con pensadores islámicos, judíos y filósofos paganos usando argumentos accesibles a la razón natural.' },
      { title: 'El ente y la esencia (De Ente et Essentia)', year: 'c. 1252–1256', summary: 'Pequeña obra maestra metafísica de juventud donde formula con precisión cristalina la distinción real entre esencia y acto de ser.' },
      { title: 'Cuestiones disputadas sobre la verdad (De Veritate) y sobre el mal (De Malo)', year: '1256–1272', summary: 'Debates universitarios de máxima profundidad sobre el conocimiento, la conciencia moral, la libertad humana y el problema del mal.' },
      { title: 'Comentarios a Aristóteles y Sobre la unidad del intelecto contra los averroístas', year: '1268–1273', summary: 'Doce comentarios exhaustivos (Metafísica, Ética a Nicómaco, Física, Política, De Anima) y su célebre defensa de la inteligencia personal individual frente al averroísmo latino.' }
    ],
    concepts: [
      { term: 'Ipsum Esse Subsistens', def: 'El Ser mismo subsistente: nombre metafísico más profundo de Dios en el tomismo.' },
      { term: 'Cinco Vías', def: 'Cinco caminos racionales a posteriori para demostrar la existencia de Dios desde el mundo observable.' },
      { term: 'Ley Natural', def: 'Participación de la ley eterna en la criatura racional, base de la ética y los derechos humanos.' },
      { term: 'Realismo Moderado', def: 'Los conceptos universales tienen fundamento real en las cosas, pero existen como universales en la mente.' }
    ],
    influences: { from: ['aristoteles', 'san-agustin', 'avicena', 'averroes', 'maimonides', 'plotino'], to: ['descartes', 'leibniz', 'sor-juana', 'nussbaum'] },
    aquinasView: {
      summary: 'Santo Tomás es el eje dialógico de todo este Atlas: su método —escuchar la mejor versión del adversario, rescatar toda semilla de verdad y corregir el error desde principios realistas— guía los comentarios tomistas de los otros 72 pensadores.',
      agreements: '«Estudiar filosofía no consiste en saber qué pensaron los hombres, sino cuál es la verdad de las cosas» (Comentario al De Caelo).',
      critique: 'Incluso ante su propia obra mantuvo una humildad radical: tras una profunda experiencia mística en diciembre de 1273 dejó de escribir diciendo: «Todo lo que he escrito me parece paja comparado con lo que he visto».',
      principle: 'Gratia non tollit naturam, sed perficit (La gracia no destruye la naturaleza, sino que la perfecciona).'
    },
    startReading: 'Empieza por «El ente y la esencia» o las cuestiones 1–2 de la Primera Parte de la «Suma Teológica» (sobre la ciencia sagrada y las Cinco Vías).'
  },

  {
    id: 'ockham',
    name: 'Guillermo de Ockham',
    dates: 'c. 1285 – 1347',
    sortYear: 1285,
    place: 'Ockham (Inglaterra) / Oxford / Múnich',
    tradition: 'occidente',
    era: 'Edad Media',
    school: 'Nominalismo · Escolástica Tardía',
    quote: '«No han de multiplicarse los entes sin necesidad.»',
    shortSummary: 'Lógico franciscano célebre por la «Navaja de Ockham»: desmontó los universales reales, separó fe y razón y abrió la puerta a la ciencia moderna.',
    portrait: { palette: 'occidente_medieval', skin: 'light', hairColor: '#78716c', robe: '#78350f', accent: '#d97706', beard: 'none', hat: 'tonsure', symbol: '✂' },
    biography: 'Fraile franciscano inglés educado en Oxford, conocido como el «Doctor Invencible». Su crítica radical a la metafísica escolástica tradicional y su defensa de la pobreza evangélica y la separación entre el poder del Papa y el del Emperador lo llevaron a exiliarse en Múnich bajo protección imperial. Su nominalismo preparó el terreno para el empirismo británico y la ciencia moderna.',
    question: '¿Existen realmente las «esencias universales» fuera de nuestra mente o solo existen individuos concretos?',
    pillars: [
      { title: 'La Navaja de Ockham (Principio de Parsimonia)', text: 'Entre dos explicaciones que dan cuenta igualmente bien de un fenómeno, debemos elegir la más simple y evitar inventar entidades ocultas innecesarias.' },
      { title: 'Nominalismo', text: 'En la realidad solo existen seres individuales concretos (este árbol, aquella persona). Los «universales» (humanidad, bondad) no son cosas reales, sino nombres o signos mentales útiles.' },
      { title: 'Voluntarismo y Separación Fe-Razón', text: 'Subraya la omnipotencia absoluta de Dios: la razón no puede demostrar las verdades de la fe (fideísmo), lo que impulsa a la razón a concentrarse en la observación empírica de la naturaleza.' }
    ],
    works: [
      { title: 'Suma de Lógica (Summa Logicae)', year: 'c. 1323', summary: 'Obra maestra de lógica medieval sobre términos, proposiciones, suposición semántica y silogística que anticipa la lógica moderna.' },
      { title: 'Comentario a las Sentencias (Ordinatio y Reportatio)', year: '1317–1319', summary: 'Desarrolla su epistemología intuitiva del singular, su crítica al realismo de los universales y su teología de la potencia absoluta de Dios.' },
      { title: 'Breviloquio sobre el gobierno tiránico y Diálogo', year: '1339–1342', summary: 'Defiende la separación entre poder espiritual y poder político temporal y esboza nociones tempranas de derechos subjetivos.' }
    ],
    concepts: [
      { term: 'Navaja de Ockham', def: 'Principio metodológico de economía explicativa: no multiplicar entidades sin necesidad.' },
      { term: 'Nominalismo', def: 'Doctrina según la cual solo existen individuos singulares; los universales son signos.' },
      { term: 'Voluntarismo', def: 'Primacía de la voluntad libre (especialmente divina) sobre el intelecto y las esencias fijas.' }
    ],
    influences: { from: ['aristoteles', 'tomas-de-aquino'], to: ['locke', 'hume', 'wittgenstein'] },
    aquinasView: {
      summary: 'El nominalismo de Ockham representa el gran giro histórico que desarmó la síntesis realista de Santo Tomás al final de la Edad Media.',
      agreements: 'Tomás también aplica el principio de economía racional (no introducir causas sobrenaturales donde bastan las causas naturales) y reconoce que en la realidad solo existen sustancias individuales.',
      critique: 'Tomás rechazaría el nominalismo y el voluntarismo de Ockham: si no hay naturalezas o esencias reales compartidas por los individuos, la ciencia pierde su fundamento objetivo y la moral se vuelve un mandato arbitrario de la voluntad divina en lugar de expresión de la Sabiduría y la ley natural.',
      principle: 'Realismo moderado: la esencia existe individualizada en las cosas y fundamenta la ley natural.'
    },
    startReading: 'Lee una antología de la «Suma de Lógica» (Primera parte, sobre los universales).'
  }
);
