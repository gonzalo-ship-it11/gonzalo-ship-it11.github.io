/* ============================================================
   FILOSOFÍA ISLÁMICA, PERSA Y JUDÍA MEDIEVAL Y MODERNA
   ============================================================ */

window.PHILO_DATA = window.PHILO_DATA || [];

window.PHILO_DATA.push(
  {
    id: 'al-kindi',
    name: 'Al-Kindi',
    dates: 'c. 801 – 873',
    sortYear: 801,
    place: 'Kufa / Bagdad (Califato Abasí)',
    tradition: 'islam',
    era: 'Edad de Oro Oriental (Falsafa)',
    school: 'Falsafa · Casa de la Sabiduría',
    quote: '«No debemos avergonzarnos de apreciar la verdad y adquirirla venga de donde venga, incluso de pueblos lejanos.»',
    shortSummary: 'El «Filósofo de los Árabes»: dirigió la traducción de los griegos en Bagdad, creó el vocabulario filosófico árabe y fundó la armonía entre ciencia y revelación.',
    portrait: { palette: 'islam', skin: 'tan', hairColor: '#292524', robe: '#0e7490', accent: '#f59e0b', beard: 'full', hat: 'turban', symbol: '★' },
    biography: 'Polímata árabe vinculado a la célebre Casa de la Sabiduría (Bayt al-Hikma) de Bagdad. Escribió más de 250 tratados sobre filosofía, medicina, criptografía (inventó el criptoanálisis por frecuencia de letras), óptica, música y astronomía, inaugurando el esplendor filosófico del mundo islámico.',
    question: '¿Cómo integrar la herencia científica y filosófica griega con la fe monoteísta?',
    pillars: [
      { title: 'Universalidad de la Verdad', text: 'Defendió apasionadamente que la verdad no tiene patria ni religión exclusiva: todos los pueblos colaboran acumulativamente en su descubrimiento.' },
      { title: 'Creación en el Tiempo y el Uno Verdadero', text: 'A diferencia de Aristóteles, demostró filosóficamente (mediante la imposibilidad de un infinito actual recorrido) que el universo tuvo un comienzo en el tiempo creado de la nada por el Uno verdadero.' },
      { title: 'Medicina del Alma', text: 'En su célebre epístola sobre cómo disipar la tristeza, enseña que la paz nace de amar bienes intelectuales imperecederos que nadie puede arrebatarnos.' }
    ],
    works: [
      { title: 'Sobre la filosofía primera (Fi al-Falsafa al-Ula)', year: 'c. 840', summary: 'Obra fundacional de la metafísica árabe: estudia la Causa Primera, el Uno y la imposibilidad del universo eterno.' },
      { title: 'Sobre el intelecto (Risala fi al-Aql)', year: 'c. 850', summary: 'Distingue cuatro sentidos del intelecto, inaugurando un debate central durante cinco siglos en Islam y Europa.' },
      { title: 'Epístola sobre el arte de disipar la tristeza', year: 'c. 860', summary: 'Bellísima joya ética de consuelo filosófico al estilo socrático y estoico.' }
    ],
    concepts: [
      { term: 'Falsafa', def: 'Tradición filosófica racional en lengua árabe en diálogo con Grecia.' },
      { term: 'El Uno Verdadero', def: 'Dios como unidad absoluta, causa creadora libre del cosmos.' }
    ],
    influences: { from: ['aristoteles', 'plotino'], to: ['al-farabi', 'avicena', 'tomas-de-aquino'] },
    aquinasView: {
      summary: 'Santo Tomás conocía a Al-Kindi en traducción latina y comparte casi palabra por palabra su célebre principio de apertura a la verdad venga de donde venga.',
      agreements: 'Coinciden plenamente en la universalidad de la verdad, en la creación libre ex nihilo y en la armonía entre filosofía y fe.',
      critique: 'En cuanto a la eternidad del mundo, Tomás es más prudente: cree por fe que el mundo tuvo comienzo temporal, pero sostiene que la sola razón filosófica (como intentó Al-Kindi) no puede demostrar de modo apodíctico si el universo creado tuvo o no principio en el tiempo.',
      principle: 'Universalidad de la verdad + rigor metodológico sobre qué demuestra la razón y qué conoce la fe.'
    },
    startReading: 'Lee la breve y conmovedora «Epístola sobre el arte de disipar la tristeza».'
  },

  {
    id: 'al-farabi',
    name: 'Al-Farabi',
    dates: 'c. 872 – 950',
    sortYear: 872,
    place: 'Farab (Asia Central) / Bagdad / Damasco',
    tradition: 'islam',
    era: 'Edad de Oro Oriental (Falsafa)',
    school: 'Neoplatonismo Aristotélico · Filosofía Política Islámica',
    quote: '«La ciudad virtuosa es aquella en la que las personas cooperan libremente para alcanzar la verdadera felicidad.»',
    shortSummary: 'Conocido como «El Segundo Maestro» (tras Aristóteles): fundó la filosofía política islámica, clasificó todas las ciencias y unió música, lógica y metafísica.',
    portrait: { palette: 'islam', skin: 'tan', hairColor: '#57534e', robe: '#1e3a8a', accent: '#f59e0b', beard: 'full', hat: 'turban', symbol: '♪' },
    biography: 'Nacido en Asia Central, estudió lógica con maestros cristianos nestorianos en Bagdad, vivió con gran austeridad y fue también un músico virtuoso. Su clasificación de las ciencias y su teoría del Estado virtuoso inspiraron directamente a Avicena, Averroes y Maimónides.',
    question: '¿Cómo se organiza una sociedad ideal y cómo se relacionan la filosofía racional y la revelación profética?',
    pillars: [
      { title: 'La Ciudad Virtuosa (Al-Madina al-Fadila)', text: 'Inspirado en Platón y Aristóteles, describe una comunidad política donde gobernantes y ciudadanos cooperan hacia la plenitud intelectual y moral, contrastándola con ciudades ignorantes (obsesionadas con riqueza, placer o dominio).' },
      { title: 'Filosofía y Profecía', text: 'La filosofía expresa la verdad mediante demostración racional; la religión profética expresa esa misma verdad mediante símbolos imaginativos accesibles a toda la población.' },
      { title: 'Clasificación de las Ciencias y Lógica', text: 'Estructuró sistemáticamente lenguaje, lógica, matemáticas, física, metafísica y política, preparando la gran síntesis de Avicena.' }
    ],
    works: [
      { title: 'Opiniones de los habitantes de la ciudad virtuosa', year: 'c. 940', summary: 'Su obra maestra: recorre desde la Causa Primera y la cosmología hasta la anatomía del cuerpo humano y la política de la comunidad justa.' },
      { title: 'Catálogo de las ciencias (Ihsa al-Ulum)', year: 'c. 935', summary: 'Enciclopedia fundamental muy traducida al latín en la Edad Media europea.' },
      { title: 'Gran libro de la música (Kitab al-Musiqa al-Kabir)', year: 'c. 940', summary: 'Tratado matemático y filosófico magistral sobre la armonía musical.' }
    ],
    concepts: [
      { term: 'Ciudad Virtuosa', def: 'Comunidad política organizada para la felicidad integral y la cooperación.' },
      { term: 'Intelecto Agente', def: 'Inteligencia cósmica que ilumina la mente humana para conocer y profetizar.' }
    ],
    influences: { from: ['platon', 'aristoteles', 'plotino', 'al-kindi'], to: ['avicena', 'maimonides', 'averroes', 'tomas-de-aquino'] },
    aquinasView: {
      summary: 'Santo Tomás cita a Al-Farabi en sus comentarios y valora su clasificación del saber y su teoría del bien común.',
      agreements: 'Comparte la visión de la ciudad virtuosa ordenada a la felicidad común y el aprecio por la lógica aristotélica.',
      critique: 'Tomás corrige dos puntos neoplatónicos de Al-Farabi: 1) la creación no es una emanación necesaria por inteligencias celestes; 2) el «intelecto agente» no es un ángel separado único para toda la humanidad, sino una facultad propia de cada alma humana individual.',
      principle: 'Intelecto agente propio en cada persona humana y creación directa por Dios.'
    },
    startReading: 'Lee «La ciudad ideal» (Al-Madina al-Fadila), capítulos sobre la comunidad y el buen gobierno.'
  },

  {
    id: 'avicena',
    name: 'Avicena (Ibn Sina)',
    dates: '980 – 1037',
    sortYear: 980,
    place: 'Bujará / Isfahán (Persia)',
    tradition: 'islam',
    era: 'Edad de Oro Oriental (Falsafa)',
    school: 'Avicenismo · Metafísica de la Esencia y la Existencia',
    quote: '«El conocimiento de cualquier cosa, puesto que todas tienen causas, no se adquiere sino conociendo sus causas.»',
    shortSummary: 'El genio más influyente de la filosofía islámica y la medicina medieval: distinguió esencia y existencia e ideó el «Hombre Volante» 600 años antes de Descartes.',
    portrait: { palette: 'islam', skin: 'olive', hairColor: '#292524', robe: '#0e7490', accent: '#d97706', beard: 'full', hat: 'turban', symbol: '⚕' },
    biography: 'Niño prodigio persa que a los 18 años ya dominaba la medicina, la lógica y la filosofía (tras leer la Metafísica de Aristóteles 40 veces hasta comprenderla gracias a un breve libro de Al-Farabi). Médico de príncipes, visir y escritor incansable que dictaba libros enteros a caballo durante campañas militares.',
    question: '¿Cómo se distingue lo que una cosa es (esencia) del hecho de que exista (existencia), y cómo sabemos que tenemos un alma?',
    pillars: [
      { title: 'Esencia y Existencia / El Ser Necesario', text: 'Puedes entender perfectamente qué es un triángulo o un ave fénix (su esencia) sin saber si existe. Por tanto, en toda criatura la existencia es distinta de la esencia y recibida de otro. Solo en Dios (Wajib al-Wujud, el Ser Necesario por sí mismo) esencia y existencia coinciden.' },
      { title: 'El Experimento del «Hombre Volante»', text: 'Seis siglos antes del Cogito de Descartes: imagina una persona creada de golpe flotando en el vacío sin ver, oír ni sentir su propio cuerpo. Aun así sabría con certeza absoluta que su «yo» (alma) existe.' },
      { title: 'Enciclopedismo Científico y Médico', text: 'Su «Canon de Medicina» fue el libro de texto médico de referencia en universidades de Oriente y Europa durante más de 500 años.' }
    ],
    works: [
      { title: 'El Libro de la Curación (Kitab al-Shifa)', year: '1020–1027', summary: 'Colosal enciclopedia filosófica (no médica, sino «curación de la ignorancia del alma») en cuatro partes: Lógica, Física, Matemáticas y Metafísica.' },
      { title: 'El Canon de Medicina (Al-Qanun fi al-Tibb)', year: '1025', summary: 'Cinco volúmenes que sistematizaron la medicina clínica, la farmacología y los ensayos empíricos.' },
      { title: 'Libro de las Orientaciones y Advertencias (Al-Isharat)', year: 'c. 1030–1034', summary: 'Su obra madura más original, culminando en el camino espiritual del «conocedor» (arif).' }
    ],
    concepts: [
      { term: 'Wajib al-Wujud', def: 'El Ser Necesario por sí mismo (Dios), frente a los seres posibles/contingentes.' },
      { term: 'Hombre Volante', def: 'Experimento mental que demuestra la autoconciencia inmediata e inmaterial del alma.' },
      { term: 'Esencia vs. Existencia', def: 'Distinción metafísica fundacional que transformó la filosofía medieval.' }
    ],
    influences: { from: ['aristoteles', 'plotino', 'al-farabi'], to: ['al-ghazali', 'tomas-de-aquino', 'mulla-sadra', 'descartes'] },
    aquinasView: {
      summary: '¡Avicena es uno de los mayores maestros filosóficos de Santo Tomás! Tomás lo cita más de 400 veces, especialmente en «El ente y la esencia».',
      agreements: 'Santo Tomás toma directamente de Avicena la distinción capital entre esencia y existencia, la prueba de Dios como Ser Necesario (Tercera Vía) y la inmaterialidad del alma.',
      critique: 'Tomás perfecciona a Avicena en dos puntos decisivos: 1) la existencia no es un mero «accidente» añadido a la esencia, sino el acto más íntimo y profundo (actus essendi); 2) corrige el emanacionismo necesario aviceniano afirmando la creación libre de Dios y el intelecto agente propio en cada ser humano.',
      principle: 'Transformación de la existencia como accidente (Avicena) en Acto de Ser (Tomás).'
    },
    startReading: 'Lee la selección de la «Metafísica del Shifa» (Libro I) y el experimento del Hombre Volante.'
  },

  {
    id: 'al-ghazali',
    name: 'Al-Ghazali (Algazel)',
    dates: '1058 – 1111',
    sortYear: 1058,
    place: 'Tus (Persia) / Bagdad / Damasco',
    tradition: 'islam',
    era: 'Edad de Oro Oriental (Falsafa)',
    school: 'Teología Asharí · Crítica Filosófica y Sufismo',
    quote: '«El algodón no arde por necesidad intrínseca al tocar el fuego, sino porque Dios así lo dispone en cada instante.»',
    shortSummary: 'Brillante crítico de la metafísica racionalista (anticipando a Hume sobre la causalidad) y gran sintetizador de la ética, el derecho y la mística sufí.',
    portrait: { palette: 'islam', skin: 'olive', hairColor: '#292524', robe: '#15803d', accent: '#f59e0b', beard: 'full', hat: 'turban', symbol: '☽' },
    biography: 'Profesor estrella de la universidad Nizamiyya de Bagdad con solo 33 años. Sufrió una profunda crisis espiritual y escéptica que le hizo perder incluso la capacidad de hablar; abandonó fama y cátedra durante diez años para vivir como peregrino sufí buscando una certeza viva del corazón antes de regresar brevemente a enseñar.',
    question: '¿Cuáles son los límites de la razón filosófica pura, y qué papel juega la experiencia interior del corazón?',
    pillars: [
      { title: 'Crítica a los Filósofos y Ocasionalismo', text: 'En «La incoherencia de los filósofos» demuestra con rigor lógico que Al-Farabi y Avicena no lograron probar realmente la eternidad del mundo ni la emanación necesaria. Sostiene (650 años antes de Hume) que solo vemos sucesión entre fuego y ceniza, no una necesidad que limite el poder de Dios.' },
      { title: 'Duda y Experiencia Espiritual (Dhawq)', text: 'Tras atravesar una duda radical parecida a la de Descartes, descubre que la certeza suprema une lógica (que defendió siempre como herramienta neutra) con el «gusto» espiritual directo del corazón purificado.' },
      { title: 'Renovación Ética (Sufismo Ortodoxo)', text: 'Reconcilió la espiritualidad interior sufí con la ética y la vida cotidiana del Islam.' }
    ],
    works: [
      { title: 'La incoherencia de los filósofos (Tahafut al-Falasifa)', year: '1095', summary: '20 discusiones demoledoras contra la metafísica de Avicena; provocó la famosa réplica de Averroes un siglo después.' },
      { title: 'El salvador del error (Al-Munqidh min al-Dalal)', year: 'c. 1108', summary: 'Autobiografía intelectual apasionante sobre su crisis escéptica y su búsqueda de la verdad.' },
      { title: 'La vivificación de las ciencias religiosas (Ihya Ulum al-Din)', year: '1097–1105', summary: 'Monumental tratado de 40 libros sobre ética, virtudes, amistad, introspección y amor a Dios.' }
    ],
    concepts: [
      { term: 'Ocasionalismo', def: 'Doctrina según la cual Dios es la única causa real de cada acontecimiento físico.' },
      { term: 'Dhawq', def: '«Sabor» o conocimiento experiencial directo del corazón, más allá de meros conceptos.' }
    ],
    influences: { from: ['avicena'], to: ['averroes', 'hume', 'descartes'] },
    aquinasView: {
      summary: 'Santo Tomás concuerda con Al-Ghazali al defender la creación libre frente a la emanación necesaria, pero rechaza su ocasionalismo sobre las causas naturales.',
      agreements: 'Aplaude que defienda la libertad creadora de Dios, el valor de la lógica como instrumento y la humildad de la experiencia espiritual.',
      critique: 'En la Suma contra los gentiles (III, 69), Tomás refuta el ocasionalismo: quitar a las criaturas su capacidad real de causar efectos (decir que el fuego no calienta realmente) no engrandece a Dios, sino que empequeñece su Sabiduría. Un Creador omnipotente da a sus criaturas no solo el ser, sino la dignidad de ser verdaderas «causas segundas».',
      principle: 'Causalidad real de las causas segundas sostenidas por la Causa Primera.'
    },
    startReading: 'Lee «El salvador del error»: es breve, humano y fascinante.'
  },

  {
    id: 'averroes',
    name: 'Averroes (Ibn Rushd)',
    dates: '1126 – 1198',
    sortYear: 1126,
    place: 'Córdoba (Al-Ándalus, España) / Marrakech',
    tradition: 'islam',
    era: 'Esplendor de Al-Ándalus',
    school: 'Aristotelismo Andalusí · Averroísmo',
    quote: '«La verdad no puede contradecir a la verdad, sino que concuerda con ella y da testimonio en su favor.»',
    shortSummary: '«El Comentador» de Aristóteles nacido en Córdoba: defendió la legitimidad de la filosofía frente a Al-Ghazali y sacudió las universidades de la Europa medieval.',
    portrait: { palette: 'islam', skin: 'olive', hairColor: '#44403c', robe: '#0e7490', accent: '#b45309', beard: 'full', hat: 'turban', symbol: '❖' },
    biography: 'Nacido en una ilustre familia de juristas de Córdoba, fue médico de corte, gran cadí (juez supremo) de Sevilla y Córdoba y el mayor comentador de Aristóteles de toda la historia. Sus obras traducidas al latín y al hebreo encendieron el renacimiento intelectual de París, Oxford y Padua en el siglo XIII.',
    question: '¿Cómo armonizar la demostración filosófica con los textos sagrados, y cómo piensa el intelecto humano?',
    pillars: [
      { title: 'Unidad de la Verdad (Filosofía y Religión)', text: 'En su célebre «Tratado decisivo» demuestra jurídicamente que estudiar filosofía es lícito e incluso obligatorio para quien tiene capacidad. Filosofía y revelación son «hermanas de leche»: cuando un texto sagrado parece chocar con una verdad demostrada, debe leerse simbólicamente.' },
      { title: 'Defensa de la Causalidad Natural', text: 'Responde a Al-Ghazali: negar que el fuego quema por su propia naturaleza destruye la ciencia y el conocimiento mismo.' },
      { title: 'Teoría del Intelecto Único (Monopsiquismo)', text: 'Interpretó a Aristóteles sosteniendo que el intelecto posible/agente es una sola inteligencia espiritual compartida por toda la humanidad (tesis que provocó el famoso duelo intelectual con Santo Tomás).' }
    ],
    works: [
      { title: 'Tratado decisivo sobre el acuerdo entre religión y filosofía (Fasl al-Maqal)', year: 'c. 1179', summary: 'Alegato magistral por la libertad de investigación racional y la hermenéutica simbólica.' },
      { title: 'La incoherencia de la incoherencia (Tahafut al-Tahafut)', year: 'c. 1180', summary: 'Réplica punto por punto a Al-Ghazali defendiendo la causalidad natural y la filosofía.' },
      { title: 'Grandes, Medios y Pequeños Comentarios a Aristóteles', year: '1169–1195', summary: 'Obra colosal que le valió en Europa el título de «El Comentador» (como Dante lo celebra en la Divina Comedia).' }
    ],
    concepts: [
      { term: 'Hermanas de leche', def: 'Metáfora de Averroes para la armonía entre filosofía y revelación.' },
      { term: 'Causalidad natural', def: 'Cada ser posee una naturaleza estable que explica sus efectos reales.' },
      { term: 'Monopsiquismo', def: 'Hipótesis de un único intelecto separado para toda la especie humana.' }
    ],
    influences: { from: ['aristoteles', 'al-farabi', 'al-ghazali'], to: ['tomas-de-aquino', 'spinoza'] },
    aquinasView: {
      summary: 'Santo Tomás tuvo con Averroes una relación intensa de admiración y combate intelectual: lo estudió como gran comentador, pero escribió un libro entero contra su teoría del intelecto.',
      agreements: 'Comparten palabra por palabra que «la verdad no puede contradecir a la verdad», la defensa de la causalidad real en la naturaleza y el amor por el rigor de Aristóteles.',
      critique: 'En «Sobre la unidad del intelecto contra los averroístas» (1270), Tomás demuele el monopsiquismo con un argumento fulminante: «Hic homo intelligit» (ESTE hombre concreto piensa). Si hubiera un solo intelecto para todos, tú y yo no pensaríamos realmente, ni habría responsabilidad moral ni inmortalidad personal.',
      principle: 'Hic homo intelligit: cada persona posee su propio intelecto espiritual e inmortal.'
    },
    startReading: 'Lee el «Tratado decisivo» (Fasl al-Maqal): es breve, claro y de una modernidad asombrosa.'
  },

  {
    id: 'maimonides',
    name: 'Maimónides (Moshé ben Maimón)',
    dates: '1138 – 1204',
    sortYear: 1138,
    place: 'Córdoba (España) / Fez / El Cairo',
    tradition: 'islam',
    era: 'Esplendor de Al-Ándalus',
    school: 'Filosofía Judía Medieval · Aristotelismo Racionalista',
    quote: '«Escucha la verdad de cualquiera que la diga.»',
    shortSummary: 'El mayor filósofo y jurista del judaísmo medieval, nacido en Córdoba: escribió la «Guía de perplejos» para reconciliar la Biblia con la ciencia y la filosofía.',
    portrait: { palette: 'islam', skin: 'olive', hairColor: '#292524', robe: '#1e3a8a', accent: '#f59e0b', beard: 'full', hat: 'turban', symbol: '✡' },
    biography: 'Nacido en Córdoba pocos años después de Averroes, tuvo que huir con su familia de la intolerancia almohade y acabó estableciéndose en El Cairo, donde fue médico personal del visir de Saladino y líder de la comunidad judía. Su genio unió el derecho talmúdico, la medicina y la filosofía aristotélica.',
    question: '¿Cómo puede una persona culta ser fiel tanto a la ciencia racional como a las Escrituras sin caer en el literalismo ingenuo?',
    pillars: [
      { title: 'Guía para los Perplejos', text: 'Dirigida al lector culto desgarrado entre la ciencia y las expresiones físicas de la Biblia (como «la mano de Dios»): enseña que el lenguaje bíblico usa metáforas pedagógicas, nunca antropomorfismos literales.' },
      { title: 'Teología Negativa Radical', text: 'Dado que Dios trasciende infinitamente lo creado, es más exacto decir lo que Dios NO es (no es cuerpo, no es ignorante, no es débil) que proyectar sobre Él límites humanos.' },
      { title: 'Ética de la Caridad y Justicia Social', text: 'Estableció los célebres «Ocho Grados de la Tzedaká» (caridad/justicia), situando en la cumbre ayudar a una persona a ser autosuficiente mediante trabajo o aprendizaje para que no necesite limosna.' }
    ],
    works: [
      { title: 'Guía de perplejos (Moreh Nevujim / Dalalat al-Ha\'irin)', year: 'c. 1190', summary: 'Obra cumbre de la filosofía judía escrita en judeoárabe: analiza el lenguaje sobre Dios, la creación, la profecía, el problema del mal y el sentido racional de los mandamientos.' },
      { title: 'Mishné Torá', year: '1170–1180', summary: 'Codificación sistemática y filosófica de toda la ley y ética judía en catorce libros.' },
      { title: 'Ocho Capítulos (Introducción ética a Pirkei Avot)', year: '1168', summary: 'Integra la ética aristotélica del término medio con la tradición judía.' }
    ],
    concepts: [
      { term: 'Teología negativa', def: 'Purificar nuestro concepto de Dios negando toda imperfección finita.' },
      { term: 'Perplejidad', def: 'Tensión fecunda entre fe heredada y razón científica que impulsa a una comprensión más madura.' },
      { term: 'Tzedaká', def: 'Justicia solidaria cuya forma más alta es empoderar la dignidad del otro.' }
    ],
    influences: { from: ['aristoteles', 'al-farabi', 'avicena'], to: ['tomas-de-aquino', 'spinoza', 'leibniz'] },
    aquinasView: {
      summary: 'Santo Tomás llama a Maimónides con inmenso respeto «Rabí Moisés» y lo utiliza constantemente en la Suma Teológica como aliado intelectual.',
      agreements: 'Tomás adopta directamente de Maimónides sus cinco razones de por qué conviene que la fe enseñe también verdades accesibles a la razón, su prudencia sobre la eternidad del mundo y su rechazo a todo antropomorfismo.',
      critique: 'Tomás matiza únicamente la teología negativa demasiado estricta de Maimónides: además de negar imperfecciones, podemos hablar positivamente de Dios por «vía de analogía» (cuando decimos que Dios es bueno o sabio, decimos algo verdadero y real, aunque de modo infinitamente superior al humano).',
      principle: 'Vía de analogía (afirmación, negación y eminencia) frente al puro silencio negativo.'
    },
    startReading: 'Lee los «Ocho Capítulos» (muy breves y claros) y la Parte I de la «Guía de perplejos».'
  },

  {
    id: 'ibn-arabi',
    name: 'Ibn Arabi',
    dates: '1165 – 1240',
    sortYear: 1165,
    place: 'Murcia (España) / Sevilla / Damasco',
    tradition: 'islam',
    era: 'Síntesis Mística y Safávida',
    school: 'Sufismo Filosófico · Unidad de la Existencia',
    quote: '«Mi corazón se ha vuelto capaz de toda forma: es pradera para gacelas, monasterio para monjes, templo de ídolos y Kaaba del peregrino. Sigo la religión del Amor.»',
    shortSummary: 'El «Maestro Máximo» (Al-Shaykh al-Akbar) nacido en Murcia: poeta y metafísico de la imaginación creadora, la misericordia universal y la Unidad del Ser.',
    portrait: { palette: 'islam', skin: 'olive', hairColor: '#57534e', robe: '#15803d', accent: '#d97706', beard: 'full', hat: 'turban', symbol: '♥' },
    biography: 'Nacido en Murcia y formado en Sevilla —donde de adolescente mantuvo un memorable encuentro filosófico con el anciano Averroes—, viajó por el Norte de África, La Meca, Anatolia y Damasco. Dejó más de 300 obras de vertiginosa imaginación metafísica que influyeron en toda la mística islámica y probablemente en Dante Alighieri.',
    question: '¿Cómo se refleja la Belleza y Misericordia de Dios en la diversidad infinita del universo y de las creencias humanas?',
    pillars: [
      { title: 'Wahdat al-Wujud (Unidad de la Existencia)', text: 'Solo Dios posee el Ser real pleno; las criaturas son como espejos o reflejos luminosos que manifiestan los Nombres Divinos (Misericordia, Belleza, Sabiduría).' },
      { title: 'La Imaginación Creadora (Barzakh)', text: 'Entre el mundo puramente espiritual y el mundo material existe un reino intermedio imaginativo donde los sentidos se espiritualizan y las ideas toman cuerpo simbólico.' },
      { title: 'La Religión del Amor y la Compasión', text: 'Cada tradición religiosa contempla un rostro parcial del Infinito; el sabio no desprecia a nadie porque reconoce la misericordia divina abrazando todas las cosas.' }
    ],
    works: [
      { title: 'Las Iluminaciones de La Meca (Al-Futuhat al-Makkiyya)', year: '1202–1238', summary: 'Enciclopedia místico-filosófica monumental de 560 capítulos sobre cosmología, amor, ética y experiencia interior.' },
      { title: 'Los Engarces de la Sabiduría (Fusus al-Hikam)', year: '1229', summary: '27 capítulos condensados que presentan la sabiduría espiritual a través de distintos profetas.' },
      { title: 'El Intérprete de los Deseos (Tarjuman al-Ashwaq)', year: '1215', summary: 'Poemas de amor místico donde aparece su célebre canto al corazón abierto a todas las formas.' }
    ],
    concepts: [
      { term: 'Wahdat al-Wujud', def: 'Unidad ontológica: todo lo existente es manifestación del único Ser real.' },
      { term: 'Insan Kamil', def: 'El Ser Humano Completo, espejo consciente de la compasión divina en el cosmos.' }
    ],
    influences: { from: ['plotino', 'avicena', 'al-ghazali'], to: ['mulla-sadra'] },
    aquinasView: {
      summary: 'Santo Tomás quedaría conmovido por la belleza poética de Ibn Arabi sobre el amor y la creación como espejo de los atributos divinos.',
      agreements: 'Comparte la idea de que las criaturas son «huellas y espejos» de la Sabiduría y Belleza de Dios, y que el amor es la cumbre de la vida espiritual.',
      critique: 'Tomás pondría un límite claro ante cualquier interpretación panteísta de «Wahdat al-Wujud»: las criaturas no son meros modos o reflejos sin consistencia propia, sino seres reales creados ex nihilo que mantienen su libertad y distinción personal frente a Dios.',
      principle: 'Analogía del ser y consistencia real de las criaturas frente al monismo místico.'
    },
    startReading: 'Lee «El Intérprete de los Deseos» y una antología comentada de los «Engarces de la Sabiduría».'
  },

  {
    id: 'ibn-jaldun',
    name: 'Ibn Jaldún',
    dates: '1332 – 1406',
    sortYear: 1332,
    place: 'Túnez / Granada / El Cairo',
    tradition: 'islam',
    era: 'Síntesis Mística y Safávida',
    school: 'Filosofía de la Historia · Padre de la Sociología',
    quote: '«La historia en su sentido profundo es reflexión, verificación de la verdad y explicación sutil de las causas de las cosas.»',
    shortSummary: 'Fundador de la sociología, la filosofía de la historia y la economía política cuatro siglos antes de la Ilustración europea.',
    portrait: { palette: 'islam', skin: 'tan', hairColor: '#44403c', robe: '#b45309', accent: '#0e7490', beard: 'full', hat: 'turban', symbol: '⏳' },
    biography: 'Descendiente de una familia sevillana exiliada en Túnez, fue embajador en Castilla ante Pedro el Cruel, juez supremo en El Cairo e incluso negoció frente a frente con el temible conquistador Tamerlán a las puertas de Damasco. Retirado en un castillo argelino escribió en cinco meses la «Muqaddima», una revolución absoluta en las ciencias sociales.',
    question: '¿Por qué nacen, alcanzan su apogeo y decaen inevitablemente las civilizaciones e imperios?',
    pillars: [
      { title: 'Asabiyya (Cohesión Social)', text: 'El motor de la historia es la solidaridad grupal (asabiyya). Los pueblos con fuerte cohesión y sobriedad fundan Estados vigorosos; pero con las generaciones, el lujo, el individualismo y la corrupción disuelven esa cohesión y provocan el declive.' },
      { title: 'Ciencia de la Civilización (Ilm al-Umran)', text: 'La historia no debe ser una lista ingenua de leyendas de reyes, sino una ciencia crítica que analiza geografía, clima, economía, impuestos, demografía y psicología colectiva.' },
      { title: 'Economía y Trabajo', text: 'Cuatro siglos antes de Adam Smith, explicó la división del trabajo, el valor creado por el esfuerzo humano y cómo impuestos excesivos destruyen la actividad productiva (anticipando la curva fiscal moderna).' }
    ],
    works: [
      { title: 'Muqaddima (Prolegómenos a la Historia Universal)', year: '1377', summary: 'Una de las obras más geniales de toda la Edad Media: funda la sociología, la historiografía crítica, la economía política y la filosofía de la educación.' },
      { title: 'Kitab al-Ibar (Libro de los Ejemplos)', year: '1377–1394', summary: 'Historia universal del mundo árabe, bereber y mediterráneo.' }
    ],
    concepts: [
      { term: 'Asabiyya', def: 'Solidaridad y espíritu de cuerpo que sostiene y renueva a una comunidad.' },
      { term: 'Ilm al-Umran', def: 'Ciencia de la cultura y la sociedad humana (sociología).' }
    ],
    influences: { from: ['aristoteles', 'averroes'], to: ['maquiavelo', 'marx'] },
    aquinasView: {
      summary: 'Santo Tomás celebraría el realismo empírico de Ibn Jaldún y su comprensión de que la sociedad humana florece gracias a la solidaridad y el bien común.',
      agreements: 'Coincide plenamente en que el ser humano es social por naturaleza, que el lujo corrupto y la injusticia fiscal arruinan a los Estados, y que la virtud cívica (asabiyya / amistad cívica) es el alma de la república.',
      critique: 'Tomás matizaría el determinismo cíclico rígido de los imperios: aunque existen tendencias sociológicas reales, la libertad humana y la renovación moral pueden romper los ciclos de decadencia.',
      principle: 'Amistad cívica (concordia) y libertad histórica frente al fatalismo cíclico.'
    },
    startReading: 'Lee una selección de la «Muqaddima» (Capítulos II y III sobre la asabiyya, el auge y la caída de las dinastías).'
  },

  {
    id: 'mulla-sadra',
    name: 'Mulla Sadra (Sadr al-Din Shirazi)',
    dates: 'c. 1571 – 1640',
    sortYear: 1571,
    place: 'Shiraz / Isfahán (Persia Safávida)',
    tradition: 'islam',
    era: 'Síntesis Mística y Safávida',
    school: 'Teosofía Trascendente (Al-Hikma al-Muta\'aliya)',
    quote: '«La existencia es una realidad única, dinámica y graduada, como la luz que va desde la vela más tenue hasta el sol.»',
    shortSummary: 'El mayor metafísico islámico de la Edad Moderna: revolucionó la ontología con la primacía dinámica de la existencia y el «movimiento sustancial».',
    portrait: { palette: 'islam', skin: 'olive', hairColor: '#292524', robe: '#1e3a8a', accent: '#0e7490', beard: 'full', hat: 'turban', symbol: '☀' },
    biography: 'Contemporáneo persa de Descartes, realizó la gran síntesis de tres corrientes durante siglos enfrentadas: el racionalismo aristotélico de Avicena, la filosofía de la iluminación de Suhrawardi y la mística de Ibn Arabi. Perseguido inicialmente por sectores ultraconservadores, se retiró quince años a meditar antes de fundar la escuela filosófica viva hasta hoy en Irán.',
    question: '¿Es la existencia algo estático o un proceso continuo de intensificación y evolución espiritual?',
    pillars: [
      { title: 'Primacía de la Existencia (Asalat al-Wujud)', text: 'Lo verdaderamente real no son las esencias mentales fijas, sino el acto vivo de existir. Las esencias son solo los contornos o límites con los que nuestra mente recorta distintos grados de intensidad del Ser.' },
      { title: 'Gradación del Ser (Tashkik)', text: 'Igual que la luz es una sola realidad pero admite infinitos grados de intensidad, la existencia es análoga y graduada desde la piedra hasta la conciencia espiritual y Dios.' },
      { title: 'Movimiento Sustancial (Haraka Jawhariyya)', text: 'Rompiendo con Aristóteles, demostró que el cambio no ocurre solo en la superficie (accidentes): la sustancia misma del universo y del alma humana evoluciona continuamente hacia grados más altos de ser.' }
    ],
    works: [
      { title: 'Los Cuatro Viajes Intelectuales (Al-Asfar al-Arba\'a)', year: '1628', summary: 'Monumental obra maestra en nueve volúmenes: describe el viaje del alma de las criaturas a Dios, en Dios, con Dios de vuelta a las criaturas y en las criaturas con Dios.' },
      { title: 'El Libro de las Penetraciones Metafísicas (Kitab al-Masha\'ir)', year: 'c. 1630', summary: 'Síntesis cristalina y accesible de su metafísica de la primacía de la existencia.' }
    ],
    concepts: [
      { term: 'Asalat al-Wujud', def: 'Primacía ontológica de la existencia sobre la esencia.' },
      { term: 'Movimiento sustancial', def: 'Transformación evolutiva continua en el núcleo mismo de las sustancias.' },
      { term: 'Tashkik', def: 'Gradación analógica de la existencia como grados de luz.' }
    ],
    influences: { from: ['avicena', 'ibn-arabi', 'aristoteles'], to: [] },
    aquinasView: {
      summary: '¡El parecido filosófico entre Mulla Sadra y Santo Tomás asombra a los especialistas modernos! Ambos descubrieron independientemente la primacía del «acto de ser» (esse / wujud).',
      agreements: 'Coinciden de modo extraordinario en la primacía de la existencia sobre la esencia, en la analogía/gradación del ser (como grados de luz) y en que el alma se perfecciona dinámicamente hacia Dios.',
      critique: 'Tomás matizaría el «movimiento sustancial» continuo recordando que, para que una persona sea responsable de sus actos a lo largo del tiempo, debe conservar una identidad sustancial estable en medio de su crecimiento moral y espiritual.',
      principle: 'Primacía del Actus Essendi + permanencia de la identidad sustancial de la persona.'
    },
    startReading: 'Lee «El Libro de las Penetraciones Metafísicas» (Kitab al-Masha\'ir).'
  }
);
