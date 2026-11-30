/* ============================================================
   FILOSOFÍA OCCIDENTAL — PARTE 2: EDAD MODERNA Y CONTEMPORÁNEA
   ============================================================ */

window.PHILO_DATA = window.PHILO_DATA || [];

window.PHILO_DATA.push(
  {
    id: 'maquiavelo',
    name: 'Nicolás Maquiavelo',
    dates: '1469 – 1527',
    sortYear: 1469,
    place: 'Florencia (Italia)',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Renacimiento · Realismo Político',
    quote: '«Quien deja lo que se hace por lo que debería hacerse aprende antes su ruina que su preservación.»',
    shortSummary: 'Fundador de la ciencia política moderna: separó la política de la moral idealista y analizó el poder tal como funciona realmente.',
    portrait: { palette: 'occidente_moderna', skin: 'olive', hairColor: '#292524', robe: '#991b1b', accent: '#1e293b', beard: 'none', hat: 'beret', symbol: '♛' },
    biography: 'Diplomático y secretario de la República de Florencia en la turbulenta Italia del Renacimiento. Al caer la república y regresar los Médici, fue destituido, encarcelado y exiliado a su finca rural, donde escribió sus obras políticas estudiando la historia de Roma y los juegos de poder de su tiempo.',
    question: '¿Cómo se conquista, conserva y estabiliza el poder político en un mundo imperfecto?',
    pillars: [
      { title: 'Realismo Político (Verità Effettuale)', text: 'Frente a las repúblicas imaginarias de Platón o los tratados moralizantes, analiza la «verdad efectiva» del poder: cómo actúan realmente los hombres y los Estados.' },
      { title: 'Virtù y Fortuna', text: 'La historia está marcada por el azar (Fortuna), pero el gobernante hábil (dotado de virtù: audacia, astucia y adaptabilidad) puede encauzarla como se construyen diques ante un río.' },
      { title: 'Republicanismo Cívico', text: 'Más allá de «El Príncipe», en sus «Discursos» defiende la república libre basada en leyes, participación ciudadana y equilibrio de conflictos sociales.' }
    ],
    works: [
      { title: 'El Príncipe (Il Principe)', year: '1513 (publ. 1532)', summary: 'Manual realista sobre cómo fundar y conservar principados nuevos, donde distingue entre ser amado y ser temido y analiza la «razón de Estado».' },
      { title: 'Discursos sobre la primera década de Tito Livio', year: '1513–1519', summary: 'Su gran obra republicana: explica cómo la libertad romana se sostuvo gracias a buenas instituciones, leyes y virtud cívica.' },
      { title: 'Del arte de la guerra e Historia de Florencia', year: '1521–1525', summary: 'Defiende las milicias ciudadanas frente a mercenarios y narra la dinámica de las facciones políticas florentinas.' }
    ],
    concepts: [
      { term: 'Virtù', def: 'No es virtud cristiana, sino energía política, astucia y capacidad de decisión.' },
      { term: 'Fortuna', def: 'El azar y las circunstancias cambiantes que ponen a prueba al estadista.' },
      { term: 'Razón de Estado', def: 'Prioridad de la supervivencia y estabilidad del Estado sobre consideraciones morales privadas.' }
    ],
    influences: { from: ['aristoteles'], to: ['spinoza', 'rousseau', 'marx', 'foucault'] },
    aquinasView: {
      summary: 'Santo Tomás, autor de «De Regno» (Sobre el gobierno de los príncipes), valoraría la lucidez práctica de Maquiavelo pero rechazaría frontalmente la ruptura entre política y ética.',
      agreements: 'Reconoce que la prudencia política exige conocer la realidad concreta y la fragilidad humana, y coincide en valorar los regímenes mixtos con participación ciudadana.',
      critique: 'Para Tomás, la política está subordinada a la ética y al bien común: «un fin bueno nunca justifica un medio intrínsecamente malo». Un Estado que abandona la justicia deja de ser república y se convierte en una banda de ladrones organizada.',
      principle: 'La política es una rama de la ética ordenada al bien común y sujeta a la ley natural.'
    },
    startReading: 'Lee «El Príncipe» (es cortísimo y electrizante) y después el Libro I de los «Discursos» para ver su cara republicana.'
  },

  {
    id: 'descartes',
    name: 'René Descartes',
    dates: '1596 – 1650',
    sortYear: 1596,
    place: 'La Haye (Francia) / Países Bajos / Estocolmo',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Racionalismo · Padre de la Filosofía Moderna',
    quote: '«Pienso, luego existo (Cogito, ergo sum).»',
    shortSummary: 'Inauguró la modernidad desplazando el centro de la filosofía del ser al sujeto pensante, la duda metódica y el dualismo mente-cuerpo.',
    portrait: { palette: 'occidente_moderna', skin: 'light', hairColor: '#292524', robe: '#1e293b', accent: '#e2e8f0', beard: 'goatee', hat: 'none', symbol: 'xy' },
    biography: 'Educado por los jesuitas en La Flèche, matemático genial (creador de la geometría analítica y los ejes cartesianos), soldado viajero y pensador solitario en Holanda. Deseoso de dar a la filosofía la misma certeza indudable que las matemáticas, decidió demoler todas sus opiniones heredadas para reconstruir el saber desde un cimiento inquebrantable.',
    question: '¿Existe alguna verdad absolutamente indudable sobre la que pueda reconstruirse todo el conocimiento humano?',
    pillars: [
      { title: 'La Duda Metódica y el Cogito', text: 'Duda de los sentidos, del sueño e incluso imagina un «genio maligno» engañador. Pero descubre algo imposible de dudar: si dudo, pienso; y si pienso, existo (Cogito, ergo sum).' },
      { title: 'El Método y las Ideas Claras y Distintas', text: 'Establece cuatro reglas (evidencia, análisis, síntesis y enumeración) y afirma que todo lo que concebimos clara y distintamente es verdadero, garantizado por la veracidad de Dios.' },
      { title: 'Dualismo Sustancial', text: 'Divide la realidad en dos sustancias radicalmente distintas: res cogitans (la mente pensante, libre e inextensa) y res extensa (la materia física, mecánica y medible matemáticamente).' }
    ],
    works: [
      { title: 'Discurso del método', year: '1637', summary: 'Autobiografía intelectual en francés que presenta las cuatro reglas del método, la moral provisional y el célebre «Pienso, luego existo».' },
      { title: 'Meditaciones metafísicas', year: '1641', summary: 'Su obra filosófica más profunda: recorre en seis jornadas la duda radical, el Cogito, la existencia de Dios, el error humano y la distinción mente-cuerpo.' },
      { title: 'Principios de la filosofía', year: '1644', summary: 'Exposición sistemática de su metafísica y su física mecanicista del universo.' },
      { title: 'Las pasiones del alma', year: '1649', summary: 'Investiga cómo interactúan el alma y el cuerpo (a través de la glándula pineal) y cómo la generosidad gobierna las emociones.' }
    ],
    concepts: [
      { term: 'Cogito, ergo sum', def: 'Primera certeza indudable de la modernidad: el sujeto pensante.' },
      { term: 'Res cogitans / Res extensa', def: 'Sustancia pensante (espíritu) y sustancia extensa (materia física).' },
      { term: 'Duda metódica', def: 'Estrategia filosófica para buscar una certeza inmune a todo escepticismo.' }
    ],
    influences: { from: ['san-agustin', 'san-anselmo', 'tomas-de-aquino'], to: ['spinoza', 'leibniz', 'locke', 'kant', 'husserl', 'sartre'] },
    aquinasView: {
      summary: 'Santo Tomás vería en Descartes el momento en que Occidente dio el «giro hacia el sujeto», ganando rigor matemático pero rompiendo el puente realista con el mundo.',
      agreements: 'Aprecia su defensa de la espiritualidad del alma humana, la existencia de Dios y el anhelo de claridad racional.',
      critique: 'Tomás criticaría dos pilares cartesianos: 1) Empezar encerrado en la propia conciencia (el Cogito) hace casi imposible volver a demostrar el mundo exterior; el conocimiento humano empieza conociendo el ser real de las cosas sensibles, no sus propias ideas. 2) El dualismo extremo convierte al ser humano en un «ángel conduciendo una máquina», destruyendo la unidad sustancial de cuerpo y alma.',
      principle: 'Realismo gnoseológico y unidad hilemórfica de cuerpo y alma.'
    },
    startReading: 'Lee el «Discurso del método» o las dos primeras «Meditaciones metafísicas».'
  },

  {
    id: 'spinoza',
    name: 'Baruch Spinoza',
    dates: '1632 – 1677',
    sortYear: 1632,
    place: 'Ámsterdam / La Haya (Países Bajos)',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Racionalismo · Panteísmo / Monismo',
    quote: '«No reír, no llorar, no odiar, sino comprender.»',
    shortSummary: 'El filósofo más audaz del siglo XVII: identificó a Dios con la Naturaleza (Deus sive Natura), defendió la libertad de pensamiento y demostró la ética como geometría.',
    portrait: { palette: 'occidente_moderna', skin: 'olive', hairColor: '#292524', robe: '#1c1917', accent: '#d97706', beard: 'none', hat: 'none', symbol: '∞' },
    biography: 'Nacido en Ámsterdam en una familia judía sefardí de origen portugués, fue excomulgado de la sinagoga a los 23 años por sus ideas heterodoxas. Rechazó una cátedra universitaria para conservar su independencia intelectual y vivió humildemente puliendo lentes ópticas. Fue pionero de la democracia moderna, la crítica bíblica y la libertad de expresión.',
    question: '¿Cómo superar la división entre Dios, mente y materia, y alcanzar la alegría duradera mediante la razón?',
    pillars: [
      { title: 'Deus sive Natura (Dios o la Naturaleza)', text: 'Solo existe UNA sustancia infinita con infinitos atributos (de los que conocemos pensamiento y extensión). Dios no está fuera del universo: Dios ES la totalidad infinita de la Naturaleza.' },
      { title: 'Conatus y Geometría de los Afectos', text: 'Cada ser se esfuerza por perseverar en su ser (conatus). La alegría es el paso a una mayor potencia de obrar; la tristeza, a una menor. Somos esclavos cuando sufrimos pasiones pasivas y libres cuando comprendemos sus causas.' },
      { title: 'Democracia y Libertad de Conciencia', text: 'El fin verdadero del Estado no es dominar por el miedo, sino garantizar la libertad de pensar y expresarse.' }
    ],
    works: [
      { title: 'Ética demostrada según el orden geométrico', year: '1677 (póstuma)', summary: 'Obra cumbre estructurada en definiciones, axiomas y proposiciones como Euclides: recorre Dios, la mente, los afectos, la servidumbre humana y la libertad por el «amor intelectual a Dios».' },
      { title: 'Tratado teológico-político', year: '1670', summary: 'Defensa pionera de la tolerancia religiosa, la democracia y la lectura histórico-crítica de las Escrituras.' },
      { title: 'Tratado de la reforma del entendimiento y Tratado político', year: '1661 / 1677', summary: 'Reflexiona sobre el método para alcanzar el bien supremo y diseña instituciones políticas estables.' }
    ],
    concepts: [
      { term: 'Deus sive Natura', def: 'Identidad radical entre Dios y la Naturaleza como única sustancia infinita.' },
      { term: 'Conatus', def: 'Impulso fundamental de cada ser por perseverar y potenciar su propia existencia.' },
      { term: 'Amor Dei Intellectualis', def: 'Alegría serena que brota de comprender racionalmente nuestro lugar en el todo.' }
    ],
    influences: { from: ['descartes', 'maimonides', 'marco-aurelio'], to: ['hegel', 'nietzsche', 'foucault'] },
    aquinasView: {
      summary: 'Santo Tomás valoraría la exigencia lógica y la serenidad moral de Spinoza, pero combatiría su monismo panteísta y su determinismo.',
      agreements: 'Comparte la tesis de que Dios es causa de sí mismo en el sentido de Ser necesario, y que el conocimiento racional ordena nuestras pasiones hacia la paz.',
      critique: 'Para Tomás, identificar a Dios con el universo (panteísmo) anula la trascendencia divina y la libertad real de las criaturas. Si todo ocurre por necesidad geométrica, desaparecen el libre albedrío, la responsabilidad moral y el amor personal creador.',
      principle: 'Distinción real entre el Creador trascendente y la creación contingente; libertad humana.'
    },
    startReading: 'Empieza por el prefacio y las partes III y IV de la «Ética» (sobre las emociones humanas), o el «Tratado teológico-político».'
  },

  {
    id: 'leibniz',
    name: 'Gottfried Wilhelm Leibniz',
    dates: '1646 – 1716',
    sortYear: 1646,
    place: 'Leipzig / Hannover (Alemania)',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Racionalismo · Polímata Universal',
    quote: '«¿Por qué hay algo en lugar de nada? Porque nada sucede sin una razón suficiente.»',
    shortSummary: 'Último gran genio universal: inventó el cálculo infinitesimal, el sistema binario, la teoría de las mónadas y el «mejor de los mundos posibles».',
    portrait: { palette: 'occidente_moderna', skin: 'light', hairColor: '#d6d3d1', robe: '#1d4ed8', accent: '#f59e0b', beard: 'none', hat: 'wig', symbol: '∫' },
    biography: 'Matemático, lógico, diplomático, jurista, historiador y filósofo alemán. Inventó el cálculo infinitesimal independientemente de Newton, diseñó calculadoras mecánicas y sentó las bases del código binario (0 y 1) de la informática actual. Buscó toda su vida reconciliar la ciencia moderna con la metafísica clásica y dialogó con interés apasionado con la filosofía china.',
    question: '¿Por qué existe este universo y no otro, y cómo se concilia la existencia del mal con un Dios bueno?',
    pillars: [
      { title: 'Principio de Razón Suficiente', text: 'Nada existe ni ocurre sin una razón suficiente que explique por qué es así y no de otro modo. Este principio lleva a distinguir verdades de razón (necesarias) y verdades de hecho (contingentes).' },
      { title: 'La Monadología', text: 'Los bloques últimos de la realidad no son átomos muertos, sino «mónadas»: centros simples e indivisibles de fuerza y percepción que reflejan todo el universo como espejos vivos en «armonía preestablecida».' },
      { title: 'Teodicea y el Mejor de los Mundos Posibles', text: 'Acuñó el término «teodicea»: entre infinitos mundos posibles, Dios eligió crear el que logra la máxima riqueza y perfección con las leyes más simples.' }
    ],
    works: [
      { title: 'Discurso de metafísica', year: '1686', summary: 'Síntesis brillante de su filosofía sobre la sustancia individual, la providencia, la libertad y la fuerza en la física.' },
      { title: 'Ensayos de Teodicea', year: '1710', summary: 'Analiza el mal metafísico, físico y moral, defendiendo la justicia de Dios y la libertad humana.' },
      { title: 'Monadología', year: '1714', summary: '90 párrafos condensados que resumen toda su visión del cosmos como sinfonía de mónadas.' },
      { title: 'Nuevos ensayos sobre el entendimiento humano', year: '1704 (publ. 1765)', summary: 'Respuesta capítulo a capítulo a John Locke: «Nada hay en el intelecto que no haya estado en los sentidos... ¡excepto el intelecto mismo!».' }
    ],
    concepts: [
      { term: 'Mónada', def: 'Sustancia simple, inmaterial y dinámica que constituye la unidad última de lo real.' },
      { term: 'Razón Suficiente', def: 'Todo hecho tiene una explicación inteligible de por qué es así.' },
      { term: 'Armonía Preestablecida', def: 'Sincronización perfecta dispuesta por Dios entre mente y cuerpo.' }
    ],
    influences: { from: ['aristoteles', 'tomas-de-aquino', 'descartes'], to: ['kant', 'hegel', 'wittgenstein'] },
    aquinasView: {
      summary: 'Leibniz admiraba explícitamente a los escolásticos y a Santo Tomás; el diálogo entre ambos es de gran afinidad racional.',
      agreements: 'Coinciden en el principio de razón suficiente/causalidad, la racionalidad del universo, la finalidad en la naturaleza y la existencia de Dios como Razón última.',
      critique: 'Santo Tomás rechaza dos tesis leibnizianas: 1) No existe un único «mejor mundo posible» que obligue moralmente a Dios a crearlo (la bondad divina es infinita y siempre podría crear mundos mejores); 2) la «armonía preestablecida» niega la causalidad real entre las criaturas y la unión real cuerpo-alma.',
      principle: 'Libertad absoluta de Dios al crear y causalidad real de las causas segundas.'
    },
    startReading: 'Lee la «Monadología» (son solo 15 páginas) o el «Discurso de metafísica».'
  },

  {
    id: 'locke',
    name: 'John Locke',
    dates: '1632 – 1704',
    sortYear: 1632,
    place: 'Wrington / Oxford (Inglaterra)',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Empirismo Británico · Liberalismo Político',
    quote: '«Ningún conocimiento humano puede ir más allá de su experiencia.»',
    shortSummary: 'Padre del empirismo moderno y del liberalismo constitucional: defendió la mente como «tábula rasa», los derechos naturales y la tolerancia.',
    portrait: { palette: 'occidente_moderna', skin: 'light', hairColor: '#a8a29e', robe: '#0f766e', accent: '#f59e0b', beard: 'none', hat: 'none', symbol: '⚖' },
    biography: 'Médico, filósofo y asesor político inglés, vivió las guerras civiles inglesas y la Revolución Gloriosa de 1688. Sus ideas sobre la separación de poderes, el consentimiento de los gobernados y los derechos inalienables inspiraron directamente la Constitución de los Estados Unidos y las democracias modernas.',
    question: '¿De dónde proceden nuestras ideas y qué límites legítimos tiene el poder del Estado?',
    pillars: [
      { title: 'Empirismo y Tábula Rasa', text: 'Al nacer nuestra mente es una «hoja en blanco» (tabula rasa) sin ideas innatas. Todo conocimiento proviene de la experiencia externa (sensación) e interna (reflexión).' },
      { title: 'Derechos Naturales y Contrato Social', text: 'Antes del Estado, todo ser humano posee derechos naturales a la vida, la libertad y la propiedad. El gobierno solo es legítimo por consentimiento para proteger esos derechos; si se vuelve tiránico, el pueblo tiene derecho a resistir.' },
      { title: 'Tolerancia Religiosa', text: 'El Estado debe ocuparse de los bienes civiles y nunca imponer creencias religiosas por la fuerza, porque la fe auténtica solo nace de la persuasión interior.' }
    ],
    works: [
      { title: 'Ensayo sobre el entendimiento humano', year: '1689', summary: 'Estudio monumental sobre el origen, certeza y límites del conocimiento humano; distingue cualidades primarias y secundarias y analiza la identidad personal basada en la memoria.' },
      { title: 'Dos tratados sobre el gobierno civil', year: '1689', summary: 'Refuta el absolutismo real y fundamenta el gobierno representativo, la propiedad fruto del trabajo y la división de poderes.' },
      { title: 'Carta sobre la tolerancia', year: '1689', summary: 'Alegato clásico por la libertad de conciencia y la separación entre Iglesia y Estado.' }
    ],
    concepts: [
      { term: 'Tabula rasa', def: 'La mente nace vacía y se llena a través de la experiencia.' },
      { term: 'Derechos naturales', def: 'Vida, libertad y propiedad inherentes a cada persona antes de cualquier ley estatal.' },
      { term: 'Consentimiento', def: 'Única fuente legítima de autoridad política.' }
    ],
    influences: { from: ['aristoteles', 'tomas-de-aquino', 'descartes'], to: ['hume', 'rousseau', 'kant', 'rawls'] },
    aquinasView: {
      summary: 'Sorprendentemente, Locke bebe de la tradición de ley natural medieval (a través de Richard Hooker, heredero directo de Santo Tomás).',
      agreements: 'Tomás comparte la metáfora aristotélica de la tabula rasa (todo conocimiento comienza en los sentidos), el rechazo a la tiranía, la limitación del poder político y la libertad del acto de fe.',
      critique: 'Tomás matiza que el intelecto humano no es solo un receptor pasivo de sensaciones, sino capaz de abstraer esencias reales; y en política advierte contra un individualismo excesivo de la propiedad, recordando el «destino universal de los bienes» y el bien común por encima del mero contrato egoísta.',
      principle: 'Bien común y función social de la propiedad; abstracción intelectual.'
    },
    startReading: 'Lee el «Segundo Tratado sobre el Gobierno Civil» (capítulos 1–5) y la «Carta sobre la tolerancia».'
  },

  {
    id: 'hume',
    name: 'David Hume',
    dates: '1711 – 1776',
    sortYear: 1711,
    place: 'Edimburgo (Escocia)',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Empirismo Escéptico · Ilustración Escocesa',
    quote: '«La razón es, y solo debe ser, esclava de las pasiones.»',
    shortSummary: 'El crítico más agudo de la causalidad, el yo y las pruebas tradicionales: despertó a Kant de su «sueño dogmático».',
    portrait: { palette: 'occidente_moderna', skin: 'light', hairColor: '#d6d3d1', robe: '#b91c1c', accent: '#f59e0b', beard: 'none', hat: 'wig', symbol: '⚡' },
    biography: 'Nacido en Edimburgo, redactó su obra más ambiciosa con solo 26 años. Aunque sus ideas escépticas le cerraron cátedras universitarias, fue admirado en toda Europa como ensayista, historiador y hombre afable (amigo íntimo de Adam Smith). Su crítica implacable a la metafísica transformó para siempre la epistemología y la filosofía de la ciencia.',
    question: '¿Se basa realmente nuestra ciencia en la lógica o en el hábito? ¿Y nace la moral de la razón o del sentimiento?',
    pillars: [
      { title: 'Impresiones e Ideas', text: 'Toda idea válida debe derivar de una impresión sensible previa. Si un término metafísico (como «sustancia» o «yo eterno») no remite a ninguna impresión, carece de base empírica.' },
      { title: 'Crítica a la Causalidad y la Inducción', text: 'Nunca observamos una «conexión necesaria» entre causa y efecto, solo conjunción constante (vemos el fuego y luego el calor). Esperar que el futuro se parezca al pasado nace del hábito o la costumbre, no de una demostración lógica.' },
      { title: 'Emotivismo Moral y Ley de Hume', text: 'De un hecho («es») no se deduce lógicamente un deber («debe»). La moral no nace de cálculos fríos de la razón, sino del sentimiento natural de simpatía hacia el bienestar ajeno.' }
    ],
    works: [
      { title: 'Tratado de la naturaleza humana', year: '1739–1740', summary: 'Obra colosal en tres libros (Entendimiento, Pasiones, Moral) que intenta aplicar el método experimental de Newton a la mente humana.' },
      { title: 'Investigación sobre el entendimiento humano', year: '1748', summary: 'Versión más clara y accesible de su epistemología, su crítica a la causalidad y su ensayo sobre los milagros.' },
      { title: 'Investigación sobre los principios de la moral', year: '1751', summary: 'Desarrolla su ética de la simpatía, la utilidad y las virtudes sociales.' },
      { title: 'Diálogos sobre la religión natural', year: '1779 (póstuma)', summary: 'Brillante examen crítico de los argumentos sobre el diseño del universo y el problema del mal.' }
    ],
    concepts: [
      { term: 'Problema de la inducción', def: 'No hay garantía lógica absoluta de que las regularidades pasadas se repitan mañana.' },
      { term: 'Guillotina de Hume', def: 'Imposibilidad de saltar directamente de hechos descriptivos («es») a normas morales («debe»).' },
      { term: 'Haz de percepciones', def: 'El «yo» no es una sustancia fija, sino un flujo cambiante de percepciones.' }
    ],
    influences: { from: ['locke', 'epicuro'], to: ['kant', 'nietzsche', 'wittgenstein'] },
    aquinasView: {
      summary: 'Hume representa el desafío empirista más radical a toda la metafísica y las Cinco Vías de Santo Tomás.',
      agreements: 'Tomás coincide en que todo conocimiento comienza en la experiencia sensible y en valorar la simpatía natural (misericordia y amistad) en la vida moral.',
      critique: 'Santo Tomás respondería que Hume reduce el conocimiento humano a la mera imaginación sensible, negando la capacidad propia del intelecto para captar la inteligibilidad real de la causalidad (principio de no contradicción y razón suficiente) y la unidad sustancial del yo que unifica las percepciones. Sin causalidad real, la ciencia misma se disolvería en pura costumbre psicológica.',
      principle: 'El intelecto capta el ser y la causalidad real más allá de la mera sucesión de imágenes.'
    },
    startReading: 'Lee la «Investigación sobre el entendimiento humano» (secciones 4 y 5 sobre la causalidad y el hábito).'
  },

  {
    id: 'rousseau',
    name: 'Jean-Jacques Rousseau',
    dates: '1712 – 1778',
    sortYear: 1712,
    place: 'Ginebra (Suiza) / París',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Ilustración · Contractualismo · Prerromanticismo',
    quote: '«El hombre nace libre, y en todas partes se encuentra encadenado.»',
    shortSummary: 'Crítico apasionado de la desigualdad y la hipocresía social: padre de la soberanía popular, la pedagogía moderna y la sensibilidad romántica.',
    portrait: { palette: 'occidente_moderna', skin: 'light', hairColor: '#78716c', robe: '#15803d', accent: '#f59e0b', beard: 'none', hat: 'none', symbol: '🌱' },
    biography: 'Nacido en Ginebra, autodidacta, músico y escritor rebelde que chocó con los demás ilustrados franceses. Mientras otros celebraban el progreso científico y el lujo, Rousseau denunció que la civilización mal construida corrompe la bondad natural del ser humano. Sus libros inspiraron la Revolución Francesa, la ética de Kant y la educación centrada en el niño.',
    question: '¿Cómo recuperar la libertad y la igualdad auténticas dentro de la sociedad sin destruir la naturaleza humana?',
    pillars: [
      { title: 'Bondad Natural y Origen de la Desigualdad', text: 'El ser humano nace dotado de amor propio sano y compasión (pitié). La desigualdad injusta nació con la propiedad privada acumulativa y la vanidad social (amour-propre).' },
      { title: 'El Contrato Social y la Voluntad General', text: 'La solución no es volver a la selva, sino crear una república donde cada ciudadano obedezca únicamente las leyes que el pueblo entero se da a sí mismo pensando en el bien común (voluntad general).' },
      { title: 'Educación Natural', text: 'El niño no es un adulto en miniatura: la educación debe respetar sus etapas de desarrollo, despertar su curiosidad y formar un ciudadano libre y compasivo.' }
    ],
    works: [
      { title: 'Discurso sobre el origen y los fundamentos de la desigualdad entre los hombres', year: '1755', summary: 'Crítica demoledora a las desigualdades artificiales creadas por la propiedad y el poder.' },
      { title: 'El contrato social', year: '1762', summary: 'Piedra angular de la democracia moderna: define la soberanía popular inalienable y la voluntad general.' },
      { title: 'Emilio, o De la educación', year: '1762', summary: 'Tratado pedagógico revolucionario que incluye la célebre «Profesión de fe del vicario saboyano».' },
      { title: 'Las Confesiones y Ensoñaciones del paseante solitario', year: '1782 (póstumas)', summary: 'Inauguran la autobiografía moderna centrada en la autenticidad sentimental y la comunión con la naturaleza.' }
    ],
    concepts: [
      { term: 'Voluntad General', def: 'Voluntad colectiva orientada al interés común, distinta de la mera suma de egoísmos.' },
      { term: 'Soberanía Popular', def: 'El poder político pertenece inalienablemente al pueblo.' },
      { term: 'Pitié (Compasión)', def: 'Repugnancia natural a ver sufrir a cualquier ser sensible.' }
    ],
    influences: { from: ['platon', 'locke'], to: ['kant', 'hegel', 'marx', 'rawls'] },
    aquinasView: {
      summary: 'Santo Tomás compartiría el anhelo rousseauniano de bien común y dignidad igualitaria, pero corregiría su antropología y los riesgos de la «voluntad general».',
      agreements: 'Coincide en que la ley legítima debe apuntar al bien común de todo el pueblo y en que el lujo desmedido y la injusticia social corrompen la convivencia.',
      critique: 'Tomás discrepa de que el ser humano sea originalmente asocial y solo se corrompa por la sociedad: somos seres sociales por naturaleza, pero heridos por inclinaciones desordenadas internas (no solo externas). Además, advierte que la «voluntad general» no puede ser absoluta: si la mayoría aprueba una ley contra la ley natural, sigue siendo injusta.',
      principle: 'Sociabilidad natural del hombre y primacía de la ley natural sobre la mera voluntad mayoritaria.'
    },
    startReading: 'Lee el «Discurso sobre la desigualdad» (Segunda parte) y los Libros I y II de «El contrato social».'
  },

  {
    id: 'kant',
    name: 'Immanuel Kant',
    dates: '1724 – 1804',
    sortYear: 1724,
    place: 'Königsberg (Prusia)',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Idealismo Trascendental · Cumbre de la Ilustración',
    quote: '«Dos cosas llenan el ánimo de admiración: el cielo estrellado sobre mí y la ley moral dentro de mí.»',
    shortSummary: 'El gran punto de inflexión de la filosofía moderna: sintetizó racionalismo y empirismo, fijó los límites de la razón y fundó la ética de la dignidad humana.',
    portrait: { palette: 'occidente_moderna', skin: 'light', hairColor: '#e7e5e4', robe: '#1e3a8a', accent: '#d97706', beard: 'none', hat: 'wig', symbol: '★' },
    biography: 'Jamás salió de su ciudad natal de Königsberg, pero su mente revolucionó toda la filosofía occidental. Tras leer a Hume, despertó de su «sueño dogmático» y dedicó una década en silencio a escribir la «Crítica de la razón pura». Su lema de la Ilustración —«Sapere aude! ¡Atrévete a pensar por ti mismo!»— sigue definiendo la autonomía intelectual moderna.',
    question: '¿Qué puedo saber? ¿Qué debo hacer? ¿Qué me cabe esperar? ¿Qué es el ser humano?',
    pillars: [
      { title: 'El Giro Copernicano en el Conocimiento', text: 'No es nuestra mente la que se adapta pasivamente a los objetos, sino que los objetos se nos aparecen moldeados por las estructuras de nuestra mente (espacio, tiempo y categorías como la causalidad). Conocemos el «fenómeno», nunca la «cosa en sí» (noúmeno).' },
      { title: 'El Imperativo Categórico y la Dignidad', text: 'La ética no depende de premios ni consecuencias, sino del deber racional universal: «Obra de tal modo que trates a la humanidad, tanto en tu persona como en la de cualquier otro, siempre como un fin en sí mismo y nunca solamente como un medio».' },
      { title: 'Límites de la Metafísica y Postulados Prácticos', text: 'La razón teórica no puede demostrar científicamente a Dios, el alma ni la libertad; pero la razón práctica (la moral) los exige como postulados razonables de esperanza.' },
      { title: 'Paz Perpetua y Cosmopolitismo', text: 'Propuso una federación mundial de repúblicas libres basada en el derecho internacional para abolir la guerra.' }
    ],
    works: [
      { title: 'Crítica de la razón pura', year: '1781 / 1787', summary: 'Una de las obras más influyentes de la historia: analiza cómo es posible la ciencia (juicios sintéticos a priori) y por qué la metafísica tradicional cae en ilusiones al rebasar la experiencia.' },
      { title: 'Fundamentación de la metafísica de las costumbres y Crítica de la razón práctica', year: '1785 / 1788', summary: 'Construye la ética deontológica de la autonomía, la buena voluntad y el imperativo categórico.' },
      { title: 'Crítica del juicio', year: '1790', summary: 'Explora la estética (lo bello y lo sublime) y la finalidad en los organismos vivos.' },
      { title: '¿Qué es la Ilustración? y Sobre la paz perpetua', year: '1784 / 1795', summary: 'Ensayos luminosos sobre la mayoría de edad intelectual, los derechos humanos y la paz internacional.' }
    ],
    concepts: [
      { term: 'Fenómeno / Noúmeno', def: 'Lo que se nos aparece estructurado por la mente frente a la cosa en sí incognoscible.' },
      { term: 'Imperativo Categórico', def: 'Ley moral universal e incondicional basada en la dignidad racional de la persona.' },
      { term: 'Autonomía', def: 'Capacidad de la razón para darse a sí misma la ley moral libremente.' }
    ],
    influences: { from: ['hume', 'leibniz', 'rousseau', 'platon'], to: ['hegel', 'schopenhauer', 'nietzsche', 'rawls', 'arendt'] },
    aquinasView: {
      summary: 'El encuentro entre Kant y Santo Tomás es el duelo filosófico más profundo entre la modernidad crítica y el realismo clásico.',
      agreements: 'Tomás aplaudiría con entusiasmo la defensa kantiana de la dignidad inviolable de la persona (nunca usarla como mero medio) y la universalidad de la ley moral.',
      critique: 'Tomás rechaza la muralla entre fenómeno y noúmeno: nuestra mente no deforma la realidad con gafas cerradas, sino que está abierta al ser real de las cosas. Asimismo, en ética señala que oponer «deber» y «felicidad/virtud» empobrece la vida moral: el virtuoso no hace el bien a regañadientes solo por deber, sino con alegría porque ama el bien.',
      principle: 'Realismo metafísico (la mente conoce el ser real) y ética de la virtud integrada con el deber.'
    },
    startReading: 'Empieza por el ensayo «¿Qué es la Ilustración?» y luego la «Fundamentación de la metafísica de las costumbres».'
  },

  {
    id: 'hegel',
    name: 'Georg Wilhelm Friedrich Hegel',
    dates: '1770 – 1831',
    sortYear: 1770,
    place: 'Stuttgart / Jena / Berlín (Alemania)',
    tradition: 'occidente',
    era: 'Edad Moderna',
    school: 'Idealismo Alemán · Dialéctica Histórica',
    quote: '«Lo verdadero es el todo; el búho de Minerva solo levanta el vuelo al caer el crepúsculo.»',
    shortSummary: 'El gran pensador de la historia y la dialéctica: concibió la realidad como el despliegue dinámico del Espíritu hacia la libertad y la autoconciencia.',
    portrait: { palette: 'occidente_moderna', skin: 'light', hairColor: '#a8a29e', robe: '#1e293b', accent: '#b45309', beard: 'none', hat: 'none', symbol: '⟳' },
    biography: 'Compañero de habitación del poeta Hölderlin y del filósofo Schelling en Tubinga, testigo fascinado de la Revolución Francesa y de Napoleón entrando en Jena («el espíritu del mundo a caballo»). Profesor célebre en la Universidad de Berlín, creó un sistema gigantesco que unificó lógica, historia, arte, derecho y religión, y del que nacieron tanto el marxismo como el existencialismo.',
    question: '¿Tiene sentido racional la historia humana y cómo avanza la conciencia a través de los conflictos?',
    pillars: [
      { title: 'La Dialéctica (Aufhebung)', text: 'La realidad no es estática: avanza mediante contradicciones que se superan integrando lo valioso de etapas previas (negación y elevación). El conflicto es el motor del desarrollo histórico.' },
      { title: 'La Dialéctica del Amo y el Esclavo', text: 'La autoconciencia necesita el reconocimiento de otro ser libre. En la lucha por el reconocimiento, el amo depende del trabajo del esclavo, mientras el esclavo, al transformar la naturaleza, descubre su propia libertad.' },
      { title: 'El Espíritu y la Libertad en la Historia', text: 'La historia universal es el progreso en la conciencia de la libertad: de uno solo libre (imperios antiguos), a algunos (Grecia/Roma), hasta la libertad de todos en el Estado de derecho moderno.' }
    ],
    works: [
      { title: 'Fenomenología del espíritu', year: '1807', summary: 'Épica filosófica que narra el viaje de la conciencia humana desde la certeza sensible hasta el saber absoluto, pasando por el Amo y el Esclavo y la conciencia desdichada.' },
      { title: 'Ciencia de la lógica', year: '1812–1816', summary: 'Reconstrucción dialéctica de las categorías fundamentales del ser, la esencia y el concepto.' },
      { title: 'Enciclopedia de las ciencias filosóficas', year: '1817', summary: 'Síntesis completa de su sistema: Lógica, Filosofía de la Naturaleza y Filosofía del Espíritu.' },
      { title: 'Principios de la filosofía del derecho', year: '1820', summary: 'Desarrolla la eticidad concreta (familia, sociedad civil y Estado) frente a la moral abstracta.' }
    ],
    concepts: [
      { term: 'Aufhebung (Superación)', def: 'Proceso dialéctico que niega, conserva y eleva un momento anterior.' },
      { term: 'Espíritu (Geist)', def: 'La vida racional, cultural e histórica de la humanidad tomando conciencia de sí.' },
      { term: 'Eticidad (Sittlichkeit)', def: 'La moral encarnada en instituciones concretas (familia, comunidad, leyes).' }
    ],
    influences: { from: ['heraclito', 'aristoteles', 'spinoza', 'kant'], to: ['marx', 'kierkegaard', 'sartre', 'dussel'] },
    aquinasView: {
      summary: 'Santo Tomás valoraría la ambición sistemática de Hegel y su superación del subjetivismo kantiano, pero rechazaría que Dios evolucione en la historia.',
      agreements: 'Coincide en que la realidad es inteligible, en que el ser humano necesita instituciones éticas concretas (no solo moral abstracta) y en que el conflicto puede conducir a mayor comprensión.',
      critique: 'Para Tomás, Dios es Acto Puro e inmutable en su plenitud eterna: no «necesita» la historia humana ni el sufrimiento del mal para llegar a ser autoconsciente. Además, sacralizar el Estado histórico o absorber al individuo en el Espíritu colectivo amenaza la dignidad irrepetible de la persona.',
      principle: 'Trascendencia e inmutabilidad del Acto Puro; irreductibilidad de la persona humana.'
    },
    startReading: 'Empieza por la «Introducción a las Lecciones sobre la filosofía de la historia universal» antes de lanzarte a la «Fenomenología».'
  },

  {
    id: 'schopenhauer',
    name: 'Arthur Schopenhauer',
    dates: '1788 – 1860',
    sortYear: 1788,
    place: 'Danzig / Fráncfort (Alemania)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Pesimismo Filosófico · Puente con Oriente',
    quote: '«La vida oscila como un péndulo, hacia atrás y hacia adelante, entre el dolor y el aburrimiento.»',
    shortSummary: 'El primer gran filósofo europeo en dialogar seriamente con las Upanishads y el budismo: vio el fondo del mundo como una Voluntad ciega y la compasión como salvación.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#e7e5e4', robe: '#1c1917', accent: '#991b1b', beard: 'none', hat: 'none', symbol: '♫' },
    biography: 'Enemigo acérrimo de Hegel (programaba sus clases en Berlín exactamente a la misma hora que él, con el aula vacía), vivió de su herencia en Fráncfort acompañado de su perro caniche. En sus últimos años alcanzó fama europea e influyó decisivamente en Nietzsche, Wagner, Freud, Borges y Wittgenstein.',
    question: '¿Por qué es tan persistente el sufrimiento en el mundo y cómo podemos apaciguarlo?',
    pillars: [
      { title: 'El Mundo como Voluntad y Representación', text: 'El mundo exterior es nuestra representación (como dijo Kant), pero por dentro descubrimos cuál es la «cosa en sí»: una Voluntad de vivir ciega, insaciable e irracional que impulsa todo.' },
      { title: 'El Arte y la Música como Consuelo', text: 'La contemplación estética —especialmente la música, espejo directo de la Voluntad— nos libera temporalmente de la esclavitud del deseo egoísta.' },
      { title: 'Ética de la Compasión', text: 'La verdadera base de la moral no son leyes frías sino la compasión (Mitleid): reconocer que el sufrimiento del otro ser (humano o animal) es el mismo que el mío.' }
    ],
    works: [
      { title: 'El mundo como voluntad y representación', year: '1818 / 1844', summary: 'Su obra maestra: expone su epistemología, metafísica de la Voluntad, filosofía del arte y ética ascética de la compasión.' },
      { title: 'Sobre los dos problemas fundamentales de la ética', year: '1841', summary: 'Analiza la libertad de la voluntad y funda la moral en la compasión universal.' },
      { title: 'Parerga y Paralipómena (incluye «Aforismos sobre la sabiduría de la vida»)', year: '1851', summary: 'Ensayos brillantísimos y accesibles sobre el arte de ser feliz, la lectura, la soledad y la dialéctica erística.' }
    ],
    concepts: [
      { term: 'Voluntad de vivir', def: 'Impulso cósmico ciego e insaciable que subyace a toda la naturaleza.' },
      { term: 'Velo de Māyā', def: 'Término tomado de la filosofía india para la ilusión de separación egoísta.' },
      { term: 'Compasión (Mitleid)', def: 'Sentimiento moral que derrumba las barreras del egoísmo.' }
    ],
    influences: { from: ['kant', 'platon', 'upanishads', 'buda'], to: ['nietzsche', 'wittgenstein'] },
    aquinasView: {
      summary: 'Santo Tomás reconocería la lucidez psicológica de Schopenhauer sobre el deseo desordenado y su belleza al hablar de la compasión, pero rechazaría su pesimismo metafísico.',
      agreements: 'Comparte que ningún bien finito satisface el anhelo infinito del corazón humano y celebra la compasión (misericordia) como una virtud excelente.',
      critique: 'El fondo último de la realidad no es una Voluntad ciega e irracional, sino el Logos (Sabiduría y Amor). Por eso la existencia creada es fundamentalmente buena (ens et bonum convertuntur): la respuesta al dolor no es negar la voluntad de vivir hacia la nada, sino ordenar el amor hacia el Bien verdadero.',
      principle: 'El ser y el bien son convertibles: la creación es fundamentalmente buena, no un error cósmico.'
    },
    startReading: 'Empieza por «El arte de ser feliz» o los «Aforismos sobre la sabiduría de la vida».'
  },

  {
    id: 'kierkegaard',
    name: 'Søren Kierkegaard',
    dates: '1813 – 1855',
    sortYear: 1813,
    place: 'Copenhague (Dinamarca)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Padre del Existencialismo · Existencialismo Cristiano',
    quote: '«La vida solo puede ser comprendida mirando hacia atrás, pero ha de ser vivida mirando hacia adelante.»',
    shortSummary: 'Rebelde contra el sistema de Hegel: devolvió el protagonismo al individuo concreto, la angustia de la libertad y los estadios de la existencia.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#78716c', robe: '#1e3a8a', accent: '#f59e0b', beard: 'none', hat: 'none', symbol: '⚓' },
    biography: 'Pensador danés apasionado, irónico y melancólico que publicó gran parte de su obra bajo pseudónimos literarios para representar distintos puntos de vista vitales. Rompió su compromiso matrimonial con Regine Olsen y dedicó su corta e intensa vida a preguntar: «¿Qué significa existir realmente como un individuo singular ante Dios?».',
    question: '¿Cómo elegir una vida auténtica frente a la masa, la angustia y el vacío?',
    pillars: [
      { title: 'Los Tres Estadios de la Existencia', text: '1) Estadio estético (buscar placer y novedad constante, que acaba en tedio); 2) Estadio ético (asumir compromisos duraderos y responsabilidad); 3) Estadio religioso (el salto de fe personal ante lo Absoluto).' },
      { title: 'La Angustia como Vértigo de la Libertad', text: 'A diferencia del miedo (que tiene un objeto concreto), la angustia es el vértigo que sentimos al darnos cuenta de que somos libres y responsables de lo que elegimos ser.' },
      { title: 'La Verdad como Subjetividad', text: 'Frente a sistemas fríos que olvidan al sujeto real, las verdades decisivas sobre cómo vivir exigen apropiación personal y pasión.' }
    ],
    works: [
      { title: 'O lo uno o lo otro (Enten-Eller)', year: '1843', summary: 'Contrasta la vida estética (el seductor, la música de Mozart) con la vida ética del compromiso y la fidelidad.' },
      { title: 'Temor y temblor', year: '1843', summary: 'Meditación inolvidable sobre el sacrificio de Abraham, el salto de fe y la tensión entre lo ético universal y la relación singular con Dios.' },
      { title: 'El concepto de la angustia y La enfermedad mortal', year: '1844 / 1849', summary: 'Análisis psicológico y filosófico magistral de la angustia, la libertad y la desesperación (no querer ser uno mismo).' },
      { title: 'Postscriptum no científico y definitivo', year: '1846', summary: 'Crítica demoledora al sistema abstracto de Hegel en defensa del individuo existente.' }
    ],
    concepts: [
      { term: 'Salto de fe', def: 'Decisión existencial apasionada que trasciende la mera seguridad del cálculo lógico.' },
      { term: 'Angustia', def: 'Vértigo ante las posibilidades infinitas de la propia libertad.' },
      { term: 'Individuo singular', def: 'La persona concreta irreductible a la masa o a un sistema abstracto.' }
    ],
    influences: { from: ['socrates', 'san-agustin', 'hegel'], to: ['heidegger', 'sartre', 'wittgenstein'] },
    aquinasView: {
      summary: 'Santo Tomás celebraría la defensa apasionada de la persona concreta y la vida espiritual de Kierkegaard, pero moderaría su desconfianza hacia la razón.',
      agreements: 'Coincide en la irreductible dignidad de cada individuo, la necesidad de pasar del placer fugaz a la virtud y la fe, y en que la fe trasciende el mero cálculo.',
      critique: 'Tomás rechazaría presentar la fe como un «salto ciego en el absurdo» opuesto a la razón. La fe supera la razón, pero no la contradice: es un asentimiento libre y razonable iluminado por la gracia.',
      principle: 'La fe es suprarracional, no irracional ni absurda.'
    },
    startReading: 'Lee «Temor y temblor» o el «Diario de un seductor» en «O lo uno o lo otro».'
  },

  {
    id: 'marx',
    name: 'Karl Marx',
    dates: '1818 – 1883',
    sortYear: 1818,
    place: 'Tréveris (Alemania) / París / Londres',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Materialismo Histórico · Marxismo',
    quote: '«Los filósofos no han hecho más que interpretar de diversos modos el mundo, pero de lo que se trata es de transformarlo.»',
    shortSummary: 'Filósofo, economista y crítico radical del capitalismo: analizó la alienación del trabajo, la lucha de clases y las bases materiales de la historia.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#78716c', robe: '#991b1b', accent: '#1c1917', beard: 'long', hat: 'none', symbol: '⚙' },
    biography: 'Nacido en Tréveris, doctor en filosofía con una tesis sobre Demócrito y Epicuro. Exiliado en París, Bruselas y finalmente Londres junto a su colaborador Friedrich Engels, vivió en la pobreza investigando durante décadas en la biblioteca del Museo Británico las entrañas económicas de la Revolución Industrial.',
    question: '¿Cómo moldean las condiciones económicas nuestras ideas y cómo superar la alienación y la explotación?',
    pillars: [
      { title: 'Materialismo Histórico', text: 'No es la conciencia de los hombres la que determina su ser, sino su ser social y económico (modos de producción) el que condiciona su política, leyes e ideología.' },
      { title: 'Alienación del Trabajo', text: 'El trabajo debería ser la expresión creativa de nuestra humanidad; pero en el capitalismo industrial el trabajador queda enajenado del producto, del proceso, de sí mismo y de los demás.' },
      { title: 'Plusvalía y Lucha de Clases', text: 'La historia de las sociedades es la historia de las tensiones entre clases sociales. En «El Capital» analiza cómo el beneficio capitalista brota del trabajo no remunerado (plusvalía) y las crisis internas del sistema.' }
    ],
    works: [
      { title: 'Manuscritos económicos y filosóficos de 1844', year: '1844 (publ. 1932)', summary: 'Texto clave del joven Marx donde desarrolla su famosa teoría filosófica de la alienación humana.' },
      { title: 'La ideología alemana y Tesis sobre Feuerbach', year: '1845–1846', summary: 'Formula el materialismo histórico y la filosofía como praxis transformadora.' },
      { title: 'Manifiesto del Partido Comunista (con F. Engels)', year: '1848', summary: 'Síntesis política histórica sobre el ascenso de la burguesía, la globalización industrial y la emancipación del proletariado.' },
      { title: 'El Capital (Das Kapital, Libro I)', year: '1867', summary: 'Análisis monumental de la mercancía, el fetichismo del dinero, la plusvalía y la acumulación capitalista.' }
    ],
    concepts: [
      { term: 'Alienación', def: 'Desposesión del ser humano respecto al fruto y sentido de su propio trabajo.' },
      { term: 'Infraestructura / Superestructura', def: 'Base económica frente a instituciones políticas, jurídicas e ideológicas.' },
      { term: 'Praxis', def: 'Unidad entre pensamiento crítico y acción transformadora de la realidad.' }
    ],
    influences: { from: ['hegel', 'epicuro', 'rousseau'], to: ['sartre', 'foucault', 'dussel'] },
    aquinasView: {
      summary: 'Santo Tomás —cuyos textos sobre la justicia económica y el destino universal de los bienes inspiraron la Doctrina Social moderna— dialogaría críticamente con Marx.',
      agreements: 'Comparte la denuncia de la avaricia, la explotación del trabajador, la usura y el desorden de subordinar la persona humana al mero afán de lucro.',
      critique: 'Tomás rechaza radicalmente el materialismo ateo (que reduce el espíritu, el arte y la religión a meros reflejos económicos), la lucha de clases violenta como motor ético y la abolición total de la propiedad privada (que Tomás defiende como medio práctico de responsabilidad, siempre subordinada al bien común).',
      principle: 'Propiedad privada con función social + irreductibilidad espiritual de la persona humana.'
    },
    startReading: 'Lee las breves «Tesis sobre Feuerbach» y los «Manuscritos de 1844» (sección sobre el trabajo enajenado).'
  },

  {
    id: 'nietzsche',
    name: 'Friedrich Nietzsche',
    dates: '1844 – 1900',
    sortYear: 1844,
    place: 'Röcken (Alemania) / Basilea / Sils-Maria',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Vitalismo · Filosofía de la Sospecha',
    quote: '«Quien tiene un porqué para vivir puede soportar casi cualquier cómo.»',
    shortSummary: 'El «filósofo del martillo»: diagnosticó el nihilismo moderno, criticó la moral tradicional y llamó a crear valores afirmativos de la vida.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#57534e', robe: '#1c1917', accent: '#ea580c', beard: 'mustache', hat: 'none', symbol: '⚡' },
    biography: 'Brillante filólogo clásico nombrado catedrático en Basilea a los 24 años. Obligado a retirarse por una salud quebradiza, llevó una vida errante por los Alpes suizos e Italia escribiendo aforismos incandescentes hasta sufrir un colapso mental en Turín en 1889. Ningún pensador contemporáneo ha sacudido tan profundamente la ética, el arte y la cultura occidental.',
    question: '¿Cómo afirmar la vida con grandeza y creatividad cuando los valores tradicionales han perdido su fuerza?',
    pillars: [
      { title: 'La Muerte de Dios y el Nihilismo', text: 'No es un simple eslogan ateo, sino un diagnóstico cultural: Occidente ha perdido sus fundamentos absolutos tradicionales y corre el riesgo de caer en el vacío (nihilismo) y el conformismo del «último hombre».' },
      { title: 'Genealogía de la Moral', text: 'Investiga el origen histórico y psicológico de nuestros valores, distinguiendo entre una moral creativa y afirmativa de la vida y una «moral del resentimiento» que reprime la vitalidad.' },
      { title: 'Voluntad de Poder, Superhombre y Eterno Retorno', text: 'La vida busca superarse a sí misma (voluntad de poder). El «Superhombre» (Übermensch) es quien crea sentido propio y supera la prueba del «Eterno Retorno»: vivir cada instante tan plenamente que desearías repetirlo eternamente.' }
    ],
    works: [
      { title: 'El nacimiento de la tragedia', year: '1872', summary: 'Contrasta lo apolíneo (forma, medida, claridad) y lo dionisíaco (embriaguez vital, música, caos creador) en la cultura griega.' },
      { title: 'La gaya ciencia', year: '1882', summary: 'Aforismos luminosos donde aparecen por primera vez el anuncio del «loco» sobre la muerte de Dios, el amor fati y el eterno retorno.' },
      { title: 'Así habló Zaratustra', year: '1883–1885', summary: 'Poema filosófico visionario sobre las tres transformaciones del espíritu (camello, león y niño), el Superhombre y la afirmación terrenal.' },
      { title: 'Más allá del bien y del mal y La genealogía de la moral', year: '1886–1887', summary: 'Crítica genealógica de la filosofía tradicional, la culpa, el resentimiento y la verdad.' },
      { title: 'El crepúsculo de los ídolos y Ecce Homo', year: '1888', summary: 'Resumen vibrante y provocador de toda su filosofía con el subtítulo «Cómo se filosofa con el martillo».' }
    ],
    concepts: [
      { term: 'Nihilismo', def: 'Desvalorización de los valores supremos y pérdida de sentido.' },
      { term: 'Eterno Retorno', def: 'Prueba ética existencial: ¿amarías tu vida hasta desear vivirla infinitas veces igual?' },
      { term: 'Amor Fati', def: 'Amar apasionadamente el propio destino, incluso sus dolores.' }
    ],
    influences: { from: ['heraclito', 'schopenhauer'], to: ['heidegger', 'sartre', 'foucault'] },
    aquinasView: {
      summary: 'Nietzsche y Santo Tomás representan dos visiones opuestas de la grandeza humana, aunque comparten una sorprendente pasión por la afirmación de la vida y el rechazo a la mediocridad.',
      agreements: 'Tomás coincidiría en desenmascarar las falsas morales hipócritas o basadas en el resentimiento: en su ética, la verdadera virtud —especialmente la «magnanimidad»— es fuerza, nobleza y alegría de vivir, jamás debilidad cobarde.',
      critique: 'Tomás señalaría que al negar la verdad objetiva y el Bien trascendente, la «voluntad de poder» deja al débil sin defensa frente al fuerte. La verdadera plenitud humana no nace de auto-crearse desde la nada, sino de acoger la verdad y el amor.',
      principle: 'La virtud de la magnanimidad: la verdadera grandeza del alma une fortaleza y humildad en la verdad.'
    },
    startReading: 'Empieza por «El crepúsculo de los ídolos» o «La gaya ciencia» antes de leer «Así habló Zaratustra».'
  },

  {
    id: 'husserl',
    name: 'Edmund Husserl',
    dates: '1859 – 1938',
    sortYear: 1859,
    place: 'Prostějov (Moravia) / Gotinga / Friburgo',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Fenomenología',
    quote: '«¡A las cosas mismas!»',
    shortSummary: 'Fundador de la fenomenología: enseñó a describir rigurosamente cómo se manifiesta el mundo en la conciencia humana antes de cualquier prejuicio.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#a8a29e', robe: '#1e3a8a', accent: '#d97706', beard: 'full', hat: 'none', glasses: true, symbol: '◎' },
    biography: 'Matemático de formación convertido a la filosofía bajo la influencia de Franz Brentano. Enseñó en Gotinga y Friburgo, formando una generación legendaria de pensadores (Heidegger, Edith Stein, Lévinas, Merleau-Ponty). Su método renovó por completo la filosofía continental del siglo XX.',
    question: '¿Cómo podemos estudiar la conciencia y la experiencia vivida con el máximo rigor científico?',
    pillars: [
      { title: 'Intencionalidad de la Conciencia', text: 'Toda conciencia es siempre «conciencia DE algo» (ver un árbol, recordar una melodía, amar a alguien). La mente no es una caja cerrada, sino apertura directa al mundo.' },
      { title: 'Epojé (Poner entre paréntesis)', text: 'Para describir fielmente los fenómenos debemos suspender temporalmente nuestros prejuicios teóricos y hábitos cotidianos, mirando cómo se nos dan las cosas en la experiencia pura.' },
      { title: 'El Mundo de la Vida (Lebenswelt)', text: 'La ciencia abstracta olvida a menudo que toda fórmula matemática se apoya en el «mundo de la vida»: nuestra experiencia cotidiana compartida y cargada de sentido.' }
    ],
    works: [
      { title: 'Investigaciones lógicas', year: '1900–1901', summary: 'Refuta el psicologismo (reducir la lógica a meros hechos cerebrales) e inaugura el método fenomenológico.' },
      { title: 'Ideas relativas a una fenomenología pura', year: '1913', summary: 'Expone la reducción fenomenológica (epojé), la noesis y el noema.' },
      { title: 'Meditaciones cartesianas', year: '1931', summary: 'Aborda el problema de la intersubjetividad: cómo experimentamos la existencia real de otras personas.' },
      { title: 'La crisis de las ciencias europeas y la fenomenología trascendental', year: '1936', summary: 'Diagnóstico lúcido sobre cómo el cientificismo tecnocrático perdió el vínculo con el sentido humano y el Lebenswelt.' }
    ],
    concepts: [
      { term: 'Intencionalidad', def: 'Estructura esencial de la conciencia por la cual siempre se dirige hacia un objeto.' },
      { term: 'Epojé', def: 'Suspensión metódica de prejuicios para describir la experiencia pura.' },
      { term: 'Lebenswelt', def: '«Mundo de la vida»: horizonte cotidiano de experiencia sobre el que se construye la ciencia.' }
    ],
    influences: { from: ['descartes', 'kant'], to: ['heidegger', 'sartre', 'beauvoir', 'dussel'] },
    aquinasView: {
      summary: 'La fenomenología de Husserl tiene un parentesco histórico directo con Santo Tomás a través de Brentano (que recuperó el concepto escolástico de «intencionalidad»).',
      agreements: 'Tomás celebraría el lema «¡A las cosas mismas!», el rechazo al relativismo psicologista y la recuperación de la intencionalidad: conocer es abrirse realmente al objeto, no encerrarse en impresiones.',
      critique: 'Tomás advertiría contra el giro idealista tardío de Husserl (la fenomenología trascendental que intenta constituir el mundo desde el ego puro): el ser de las cosas reales no depende de que nuestra conciencia las constituya.',
      principle: 'Intencionalidad realista: la conciencia se mide por el ser, no el ser por la conciencia.'
    },
    startReading: 'Lee «La idea de la fenomenología» (cinco breves lecciones) o «La crisis de las ciencias europeas».'
  },

  {
    id: 'wittgenstein',
    name: 'Ludwig Wittgenstein',
    dates: '1889 – 1951',
    sortYear: 1889,
    place: 'Viena (Austria) / Cambridge (Reino Unido)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Filosofía Analítica · Filosofía del Lenguaje',
    quote: '«Los límites de mi lenguaje significan los límites de mi mundo.»',
    shortSummary: 'El genio más singular del siglo XX: creó dos filosofías revolucionarias opuestas sobre cómo el lenguaje refleja el mundo y cómo nos enredamos con las palabras.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#57534e', robe: '#44403c', accent: '#0f766e', beard: 'none', hat: 'none', symbol: '⊢' },
    biography: 'Nacido en una de las familias más ricas de Viena, renunció a su inmensa fortuna, fue ingeniero aeronáutico, soldado en la Primera Guerra Mundial, maestro de escuela rural en Austria, jardinero de monasterio y profesor mítico en Cambridge. Su intensidad ética e intelectual transformó la filosofía del lenguaje y la lógica contemporánea.',
    question: '¿Cómo funciona el lenguaje humano y cuántos problemas filosóficos son en realidad trampas de nuestras propias palabras?',
    pillars: [
      { title: 'El Primer Wittgenstein (Tractatus)', text: 'El lenguaje es una figura lógica de los hechos del mundo. Lo que puede decirse con claridad pertenece a la ciencia; lo más importante de la vida (ética, estética, sentido) no puede decirse en proposiciones científicas, solo «mostrarse».' },
      { title: 'El Segundo Wittgenstein (Juegos de Lenguaje)', text: 'Corrigió su propia teoría anterior: el significado de una palabra no es una foto fija, sino su USO dentro de «juegos de lenguaje» arraigados en formas de vida comunitarias (pedir, rezar, bromear, medir).' },
      { title: 'Filosofía como Terapia', text: 'La filosofía no inventa teorías raras: su misión es «mostrarle a la mosca la salida de la botella cazamoscas», disolviendo los embrujos del lenguaje mal usado.' }
    ],
    works: [
      { title: 'Tractatus Logico-Philosophicus', year: '1921', summary: 'Escrito en las trincheras en 7 proposiciones numeradas de precisión cristalina. Termina con la célebre frase: «De lo que no se puede hablar, hay que callar».' },
      { title: 'Investigaciones filosóficas', year: '1953 (póstuma)', summary: 'Obra maestra del siglo XX que introduce los juegos de lenguaje, el «parecido de familia» y el argumento contra la posibilidad de un «lenguaje privado».' },
      { title: 'Sobre la certeza y Conferencia sobre ética', year: '1929 / 1969', summary: 'Reflexiones profundas sobre las certezas básicas de nuestra vida y el asombro ético ante la existencia del mundo.' }
    ],
    concepts: [
      { term: 'Juegos de lenguaje', def: 'Usos diversos y prácticos de las palabras entrelazados con nuestras actividades cotidianas.' },
      { term: 'Parecido de familia', def: 'Muchos conceptos (como «juego») no tienen una única esencia rígida, sino rasgos solapados.' },
      { term: 'Lo místico', def: 'El asombro de que el mundo exista, más allá de cómo sea científicamente.' }
    ],
    influences: { from: ['schopenhauer', 'kierkegaard', 'ockham'], to: [] },
    aquinasView: {
      summary: 'Sorprendentemente, varios de los mayores discípulos de Wittgenstein (como Elizabeth Anscombe y Peter Geach) dieron origen al «tomismo analítico», uniendo ambos mundos.',
      agreements: 'Tomás celebraría su rigor lógico, su defensa de la riqueza de los usos del lenguaje (muy próxima a la «analogía» tomista frente a la univocidad) y su asombro ante «el hecho de que el mundo exista».',
      critique: 'Tomás discreparía de reducir toda la metafísica a «confusiones gramaticales»: aunque muchas falsas disputas nacen del mal uso del lenguaje, las preguntas por el ser, la causa primera y el bien son preguntas reales, no meros enredos verbales.',
      principle: 'El lenguaje analógico expresa verdaderamente la realidad del ser.'
    },
    startReading: 'Lee la brevísima «Conferencia sobre ética» y los primeros 80 parágrafos de las «Investigaciones filosóficas».'
  },

  {
    id: 'heidegger',
    name: 'Martin Heidegger',
    dates: '1889 – 1976',
    sortYear: 1889,
    place: 'Messkirch / Friburgo (Alemania)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Fenomenología Hermenéutica · Ontología',
    quote: '«El lenguaje es la casa del Ser; en su morada habita el hombre.»',
    shortSummary: 'El pensador que volvió a plantear la «pregunta por el Ser»: analizó la existencia humana (Dasein), el tiempo, la muerte y la técnica moderna.',
    portrait: { palette: 'occidente_contemp', skin: 'olive', hairColor: '#44403c', robe: '#15803d', accent: '#78350f', beard: 'mustache', hat: 'none', symbol: '⌂' },
    biography: 'Nacido en la Selva Negra alemana, discípulo de Husserl y profesor en Marburgo y Friburgo. Su obra «Ser y Tiempo» (1927) es uno de los libros más influyentes y debatidos del siglo XX. Su biografía quedó gravemente manchada por su adhesión temporal al nazismo en 1933, un episodio oscuro que él nunca condenó con claridad, lo que hace aún más importante leerlo con sentido crítico.',
    question: '¿Qué significa propiamente «ser» y cómo vivir una existencia auténtica frente a la banalidad y el dominio tecnológico?',
    pillars: [
      { title: 'El Dasein (Ser-en-el-mundo)', text: 'El ser humano no es un sujeto aislado mirando objetos, sino Dasein («ser-ahí»): estamos ya siempre inmersos en un mundo de relaciones, herramientas, cuidados y tiempo.' },
      { title: 'Autenticidad y Ser-para-la-muerte', text: 'Solemos vivir perdidos en lo que «se dice» y «se hace» (el impersonal Das Man). Asumir lúcidamente nuestra propia finitud y mortalidad nos despierta para apropiarnos de nuestra vida.' },
      { title: 'Crítica de la Técnica Moderna', text: 'La técnica moderna no es solo una herramienta neutra: impone una mirada que reduce la naturaleza entera —y al ser humano mismo— a mero «recurso disponible» para explotar.' }
    ],
    works: [
      { title: 'Ser y Tiempo (Sein und Zeit)', year: '1927', summary: 'Obra maestra inconclusa que replantea la pregunta por el Ser a través del análisis existencial del Dasein, la angustia, el cuidado (Sorge) y la temporalidad.' },
      { title: 'Carta sobre el humanismo', year: '1947', summary: 'Responde a Sartre y define al ser humano como «pastor del Ser» que habita en el lenguaje.' },
      { title: 'La pregunta por la técnica y Caminos de bosque', year: '1950–1954', summary: 'Reflexiones decisivas sobre el arte, la poesía y el peligro de la mentalidad tecnocrática.' }
    ],
    concepts: [
      { term: 'Dasein', def: 'El ser humano entendido como existencia abierta al mundo y a la pregunta por el Ser.' },
      { term: 'Das Man (El Uno impersonal)', def: 'La vida inauténtica guiada por el conformismo anónimo.' },
      { term: 'Alétheia', def: 'La verdad entendida originariamente como «desvelamiento».' }
    ],
    influences: { from: ['parmenides', 'heraclito', 'aristoteles', 'kierkegaard', 'husserl'], to: ['sartre', 'arendt', 'foucault'] },
    aquinasView: {
      summary: 'Heidegger se formó inicialmente en la escolástica y acusó a la metafísica occidental de «olvido del Ser»; pero el tomismo contemporáneo (Gilson, Fabro) mostró que Santo Tomás escapa a esa crítica.',
      agreements: 'Tomás comparte la centralidad absoluta del Ser (esse) frente a los meros entes, el asombro ante la existencia y la crítica a reducir la realidad a mero objeto manipulable.',
      critique: 'Santo Tomás nunca redujo a Dios a un «ente más» dentro de la cadena física (ontoteología), sino que lo entendió como el Acto de Ser subsistente. Además, la ética tomista exige principios morales universales que impiden caer en el relativismo histórico en que tropezó Heidegger políticamente.',
      principle: 'La metafísica del Acto de Ser (esse) supera el olvido del ser sin perder el fundamento ético.'
    },
    startReading: 'Empieza por sus ensayos breves «¿Qué es metafísica?» y «La pregunta por la técnica» antes de abordar «Ser y Tiempo».'
  },

  {
    id: 'sartre',
    name: 'Jean-Paul Sartre',
    dates: '1905 – 1980',
    sortYear: 1905,
    place: 'París (Francia)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Existencialismo Ateo',
    quote: '«La existencia precede a la esencia; estamos condenados a ser libres.»',
    shortSummary: 'El rostro más célebre del existencialismo: dramaturgo, novelista y filósofo de la libertad radical, la responsabilidad y el compromiso.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#57534e', robe: '#1c1917', accent: '#c2410c', beard: 'none', hat: 'none', glasses: true, symbol: '✦' },
    biography: 'Figura emblemática de los cafés parisinos de posguerra junto a Simone de Beauvoir, rechazó el Premio Nobel de Literatura en 1964 para no ser institucionalizado. Llevó la filosofía al teatro, la novela y el debate político, defendiendo que ningún ser humano tiene excusas para renunciar a su libertad.',
    question: 'Si no tenemos un destino ni una esencia prefijada, ¿cómo nos construimos a nosotros mismos?',
    pillars: [
      { title: 'La Existencia Precede a la Esencia', text: 'Un cortapapeles se fabrica siguiendo un diseño previo (su esencia); el ser humano, en cambio, primero existe, se encuentra en el mundo y luego se define a sí mismo mediante sus elecciones.' },
      { title: 'Condenados a Ser Libres y Mala Fe', text: 'Incluso no elegir es una elección. La «mala fe» consiste en engañarnos a nosotros mismos fingiendo que somos objetos sin salida («es que soy así», «solo cumplía órdenes»).' },
      { title: 'La Mirada del Otro', text: 'El otro nos descubre nuestra dimensión externa y a menudo genera conflicto («el infierno son los otros» en su obra teatral), pero al mismo tiempo al elegirnos elegimos una imagen del ser humano entero.' }
    ],
    works: [
      { title: 'La náusea', year: '1938', summary: 'Novela filosófica sobre el vértigo ante la contingencia cruda de existir sin justificación previa.' },
      { title: 'El ser y la nada', year: '1943', summary: 'Su tratado ontológico fundamental: distingue el «ser-en-sí» (las cosas inertes) del «ser-para-sí» (la conciencia humana libre que introduce la nada y el proyecto).' },
      { title: 'El existencialismo es un humanismo', year: '1946', summary: 'Conferencia celebérrima y muy clara que resume su ética de la libertad, la angustia y la responsabilidad total.' },
      { title: 'Crítica de la razón dialéctica', year: '1960', summary: 'Intenta sintetizar la libertad existencial con el análisis histórico marxista.' }
    ],
    concepts: [
      { term: 'Mala fe', def: 'Autoengaño con el que huimos de nuestra libertad y responsabilidad.' },
      { term: 'Ser-en-sí / Ser-para-sí', def: 'La realidad fija de las cosas frente a la conciencia humana abierta al futuro.' },
      { term: 'Compromiso', def: 'Deber del intelectual y de toda persona de implicarse en su tiempo.' }
    ],
    influences: { from: ['descartes', 'kierkegaard', 'husserl', 'heidegger', 'marx'], to: ['beauvoir'] },
    aquinasView: {
      summary: 'Santo Tomás valoraría la energía con que Sartre defiende la libertad y la responsabilidad personal, pero refutaría la idea de una libertad sin naturaleza ni bien objetivo.',
      agreements: 'Coincide en rechazar cualquier determinismo que excuse nuestros actos y en que el ser humano se va forjando a sí mismo mediante sus elecciones libres.',
      critique: 'Para Tomás, la libertad no es «crearse desde la nada absoluta» (lo cual la vuelve arbitraria y angustiosa), sino la capacidad de elegir los medios hacia nuestra plenitud real. Tenemos una naturaleza humana real (racional, relacional) que orienta y da sentido a nuestra libertad.',
      principle: 'La libertad se perfecciona en la verdad y el bien, no en el vacío absoluto.'
    },
    startReading: 'Lee «El existencialismo es un humanismo»: en menos de 60 páginas entenderás todo el corazón del existencialismo.'
  },

  {
    id: 'beauvoir',
    name: 'Simone de Beauvoir',
    dates: '1908 – 1986',
    sortYear: 1908,
    place: 'París (Francia)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Existencialismo · Filosofía Feminista',
    quote: '«No se nace mujer: se llega a serlo.»',
    shortSummary: 'Pionera de la filosofía feminista contemporánea y pensadora original de la ética de la ambigüedad, la reciprocidad y la libertad situada.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#44403c', robe: '#0f766e', accent: '#f59e0b', gender: 'f', beard: 'none', hat: 'none', symbol: '♀' },
    biography: 'Profesora de filosofía, novelista y ensayista francesa. Superando la visión individualista del primer Sartre, mostró que la libertad humana siempre está «situada» en un cuerpo, una historia y estructuras sociales que pueden oprimirla o potenciarla. Su obra «El segundo sexo» transformó para siempre el pensamiento sobre el género, la igualdad y la dignidad.',
    question: '¿Cómo se construye culturalmente la subordinación de la mujer y qué significa una libertad recíproca?',
    pillars: [
      { title: 'La Mujer como «El Otro»', text: 'Históricamente el varón se ha definido como el Sujeto universal y la mujer como «lo Otro» relativo a él. La subordinación no es un destino biológico, sino una construcción histórica y cultural.' },
      { title: 'Libertad Situada y Reciprocidad', text: 'Nadie es verdaderamente libre mientras oprime a otro: querer mi propia libertad exige querer también la libertad de los demás.' },
      { title: 'Ética de la Ambigüedad', text: 'El ser humano es ambiguo: a la vez conciencia libre y cuerpo vulnerable. Asumir esa tensión con responsabilidad funda una ética solidaria.' }
    ],
    works: [
      { title: 'Para una moral de la ambigüedad', year: '1947', summary: 'La ética existencialista más coherente: analiza las actitudes frente a la libertad y defiende el compromiso con la liberación ajena.' },
      { title: 'El segundo sexo (Le Deuxième Sexe)', year: '1949', summary: 'Estudio enciclopédico (biología, psicoanálisis, historia, mitos y experiencia vivida) que funda el feminismo filosófico moderno.' },
      { title: 'La vejez y Memorias de una joven formal', year: '1958 / 1970', summary: 'Denuncia cómo la sociedad moderna margina a los ancianos y narra su propio despertar filosófico.' }
    ],
    concepts: [
      { term: 'Alteridad (El Otro)', def: 'Posición subordinada asignada a un grupo frente al sujeto dominante.' },
      { term: 'Libertad situada', def: 'La libertad real depende de condiciones materiales, educativas y sociales.' },
      { term: 'Inmanencia vs. Trascendencia', def: 'Repetición pasiva impuesta frente a la proyección creadora hacia el futuro.' }
    ],
    influences: { from: ['hegel', 'husserl', 'sartre'], to: ['nussbaum'] },
    aquinasView: {
      summary: 'El diálogo entre Beauvoir y Santo Tomás exige honestidad histórica: Tomás heredó la biología defectuosa de Aristóteles sobre la mujer, pero sus principios metafísicos de fondo afirman la igual dignidad del alma y la persona.',
      agreements: 'El tomismo actual coincide plenamente en rechazar toda opresión cultural de la mujer, en afirmar que la libertad es siempre «situada» en la comunidad y en defender la igual dignidad intelectual y moral de varón y mujer.',
      critique: 'Tomás discreparía del existencialismo que disuelve la naturaleza humana o ve la maternidad y el cuerpo primordialmente como lastre de «inmanencia»; para el tomismo, la diferencia corporal complementaria es parte buena de la dignidad personal.',
      principle: 'Igual dignidad ontológica de toda persona humana (varón y mujer) en unidad cuerpo-alma.'
    },
    startReading: 'Lee la «Introducción» de «El segundo sexo» y «Para una moral de la ambigüedad».'
  },

  {
    id: 'arendt',
    name: 'Hannah Arendt',
    dates: '1906 – 1975',
    sortYear: 1906,
    place: 'Hannover (Alemania) / Nueva York',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Teoría Política · Fenomenología Política',
    quote: '«El mal puede ser extremo, pero nunca es radical: solo el bien es profundo y puede ser radical.»',
    shortSummary: 'La gran pensadora política del siglo XX: analizó el totalitarismo, la «banalidad del mal», el derecho a tener derechos y la acción ciudadana.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#44403c', robe: '#1d4ed8', accent: '#f59e0b', gender: 'f', beard: 'none', hat: 'none', symbol: '❖' },
    biography: 'Filósofa judía alemana alumna de Heidegger y Karl Jaspers (hizo su tesis doctoral sobre el concepto de amor en San Agustín). Huyó del nazismo en 1933, pasó por un campo de internamiento en Francia y logró exiliarse en Estados Unidos. Pensadora profundamente independiente, se negó a encasillarse en ideologías de partido.',
    question: '¿Cómo pudo ocurrir el totalitarismo y qué hace falta para defender un espacio público verdaderamente humano?',
    pillars: [
      { title: 'La Banalidad del Mal', text: 'Al cubrir el juicio al jerarca nazi Adolf Eichmann en Jerusalén, descubrió con horror que no era un monstruo demoníaco, sino un burócrata mediocre que había renunciado a PENSAR por sí mismo y a ponerse en el lugar del otro.' },
      { title: 'Vita Activa: Labor, Trabajo y Acción', text: 'Distingue tres actividades humanas: la labor (supervivencia biológica), el trabajo (fabricar un mundo duradero) y la acción política (hablar y actuar juntos entre iguales iniciando algo nuevo).' },
      { title: 'Natalidad y Pluralidad', text: 'Frente a Heidegger (centrado en la muerte), Arendt funda la esperanza en la «natalidad»: cada ser humano que nace trae la capacidad de un nuevo comienzo en un mundo plural.' }
    ],
    works: [
      { title: 'Los orígenes del totalitarismo', year: '1951', summary: 'Análisis magistral del antisemitismo, el imperialismo y cómo nazismo y estalinismo destruyeron la esfera política mediante el terror y la ideología.' },
      { title: 'La condición humana', year: '1958', summary: 'Su gran obra teórica sobre la Vita Activa, la esfera pública y privada, el perdón y la promesa como remedios de la fragilidad política.' },
      { title: 'Eichmann en Jerusalén: un estudio sobre la banalidad del mal', year: '1963', summary: 'Crónica filosófica que redefinió la comprensión contemporánea de la obediencia ciega y la responsabilidad moral.' },
      { title: 'La vida del espíritu', year: '1978 (póstuma)', summary: 'Explora las tres facultades interiores —pensar, querer y juzgar— como antídoto contra el mal.' }
    ],
    concepts: [
      { term: 'Banalidad del mal', def: 'Mal atroz cometido por ausencia de pensamiento crítico y obediencia burocrática.' },
      { term: 'Natalidad', def: 'Capacidad humana de iniciar algo inesperadamente nuevo en la historia.' },
      { term: 'Derecho a tener derechos', def: 'Necesidad de pertenecer a una comunidad política que garantice la dignidad humana.' }
    ],
    influences: { from: ['aristoteles', 'san-agustin', 'kant', 'heidegger'], to: ['nussbaum'] },
    aquinasView: {
      summary: 'Arendt conoce y respeta profundamente la tradición clásica y agustiniana; su sintonía con Santo Tomás es notablemente rica.',
      agreements: 'Tomás aplaudiría su defensa del pensamiento crítico y la prudencia (juicio moral) contra la obediencia ciega: en la Suma Teológica enseña que nadie debe obedecer una orden injusta. También coincide en la dignidad de la acción política, el perdón y la pluralidad.',
      critique: 'Tomás añadiría que para que el «derecho a tener derechos» no quede a merced de los Estados, necesita fundarse en la ley natural y la dignidad ontológica de toda persona, no solo en la ciudadanía política.',
      principle: 'La conciencia bien formada y la prudencia obligan a desobedecer leyes injustas.'
    },
    startReading: 'Lee «Eichmann en Jerusalén» o la conferencia «Responsabilidad personal bajo una dictadura».'
  },

  {
    id: 'foucault',
    name: 'Michel Foucault',
    dates: '1926 – 1984',
    sortYear: 1926,
    place: 'Poitiers / París (Francia)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Postestructuralismo · Arqueología y Genealogía del Poder',
    quote: '«Donde hay poder, hay resistencia.»',
    shortSummary: 'Historiador crítico de los sistemas de pensamiento: reveló cómo el saber, las instituciones y las normas cotidianas moldean nuestra subjetividad.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#e7e5e4', robe: '#1c1917', accent: '#0e7490', beard: 'none', hat: 'monk', glasses: true, symbol: '◎' },
    biography: 'Profesor en el prestigioso Collège de France, combinó filosofía e investigación de archivos históricos para estudiar lo que la filosofía clásica había ignorado: manicomios, cárceles, hospitales, sexualidad y vigilancia. En sus últimos años dio un giro luminoso hacia la ética antigua del «cuidado de sí» (Sócrates y los estoicos).',
    question: '¿Cómo se entrelazan el poder y el conocimiento para definir qué es «normal», «loco» o «verdadero» en cada época?',
    pillars: [
      { title: 'Saber-Poder', text: 'El conocimiento no flota neutralmente sobre la sociedad: cada época produce «regímenes de verdad» entrelazados con instituciones de poder (medicina, psiquiatría, derecho).' },
      { title: 'Sociedad Disciplinaria y Panoptismo', text: 'El poder moderno no solo castiga con violencia pública; vigila, clasifica y normaliza los cuerpos en escuelas, fábricas y prisiones (como el Panóptico de Bentham) hasta que nos vigilamos a nosotros mismos.' },
      { title: 'Biopolítica y Cuidado de Sí', text: 'Los Estados modernos administran la vida biológica de poblaciones enteras (biopoder). Frente a ello, el último Foucault propone el «cuidado de sí» (epimeleia heautou): hacer de la propia vida una obra de arte libre.' }
    ],
    works: [
      { title: 'Historia de la locura en la época clásica', year: '1961', summary: 'Muestra cómo la modernidad excluyó y medicalizó la locura para definir la razón.' },
      { title: 'Las palabras y las cosas', year: '1966', summary: 'Arqueología de las ciencias humanas y de las «epistemes» que organizan el saber de cada época.' },
      { title: 'Vigilar y castigar: nacimiento de la prisión', year: '1975', summary: 'Su libro más influyente: analiza el paso del suplicio público al control disciplinario y el Panóptico.' },
      { title: 'Historia de la sexualidad (vols. I–IV)', year: '1976–2018', summary: 'Explora la biopolítica y concluye rescatando la ética grecorromana del cuidado de sí.' }
    ],
    concepts: [
      { term: 'Panoptismo', def: 'Mecanismo de vigilancia invisible que induce la autodisciplina constante.' },
      { term: 'Biopoder', def: 'Gestión política de la salud, natalidad y vida biológica de las poblaciones.' },
      { term: 'Cuidado de sí', def: 'Práctica ética antigua de transformación libre del propio sujeto.' }
    ],
    influences: { from: ['nietzsche', 'marx', 'heidegger'], to: ['mbembe'] },
    aquinasView: {
      summary: 'Santo Tomás agradecería la agudeza de Foucault para desenmascarar abusos de poder disfrazados de ciencia o moral, pero rechazaría reducir toda verdad a poder.',
      agreements: 'Coincide en que las instituciones humanas a menudo corrompen la justicia bajo apariencia de orden, y celebra el giro final de Foucault hacia el «cuidado de sí» y la formación del carácter (muy cercano a la ética de la virtud).',
      critique: 'Si toda «verdad» fuera únicamente un efecto del poder, entonces la propia denuncia de Foucault contra la injusticia perdería todo fundamento objetivo. Necesitamos una verdad real y una dignidad humana objetiva para distinguir la autoridad justa de la manipulación.',
      principle: 'La verdad es irreductible al poder: precisamente la verdad nos hace libres frente a la manipulación.'
    },
    startReading: 'Lee «Vigilar y castigar» (la sección sobre el Panoptismo es inolvidable) o sus entrevistas sobre el «Cuidado de sí».'
  },

  {
    id: 'rawls',
    name: 'John Rawls',
    dates: '1921 – 2002',
    sortYear: 1921,
    place: 'Baltimore / Harvard (Estados Unidos)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Filosofía Política Liberal · Teoría de la Justicia',
    quote: '«La justicia es la primera virtud de las instituciones sociales, como la verdad lo es de los sistemas de pensamiento.»',
    shortSummary: 'Revivió la filosofía política contemporánea con su experimento mental del «Velo de Ignorancia» para diseñar una sociedad verdaderamente justa.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#d6d3d1', robe: '#1d4ed8', accent: '#15803d', beard: 'none', hat: 'none', symbol: '⚖' },
    biography: 'Profesor de Harvard durante cuatro décadas, marcado en su juventud por haber combatido en la Segunda Guerra Mundial y presenciado la devastación de Hiroshima. Con su «Teoría de la justicia» (1971) transformó el debate mundial sobre derechos, desigualdad económica y democracia pluralista.',
    question: '¿Qué principios de justicia elegiríamos si no supiéramos qué lugar nos tocará ocupar en la sociedad?',
    pillars: [
      { title: 'Posición Original y Velo de Ignorancia', text: 'Imagina acordar las reglas de la sociedad tras un velo que te oculta si serás rico o pobre, hombre o mujer, sano o enfermo, talentoso o vulnerable. Sin sesgos egoístas, elegirías reglas justas para todos.' },
      { title: 'Los Dos Principios de Justicia', text: '1) Principio de igual libertad básica para todos; 2) Las desigualdades económicas solo son justas si existen igualdad de oportunidades y benefician al máximo a los miembros menos aventajados (Principio de Diferencia).' },
      { title: 'Consenso Entrecruzado', text: 'En sociedades plurales con diversas religiones y filosofías, podemos acordar una justicia política común respetando nuestras convicciones profundas.' }
    ],
    works: [
      { title: 'Teoría de la justicia (A Theory of Justice)', year: '1971', summary: 'Obra monumental que refuta el utilitarismo (sacrificar a una minoría por la mayoría) y funda la «justicia como equidad».' },
      { title: 'Liberalismo político', year: '1993', summary: 'Explica cómo pueden convivir en paz y justicia ciudadanos con doctrinas religiosas y filosóficas diferentes.' },
      { title: 'El derecho de gentes', year: '1999', summary: 'Extiende sus principios de justicia a las relaciones internacionales y los derechos humanos.' }
    ],
    concepts: [
      { term: 'Velo de ignorancia', def: 'Experimento mental de imparcialidad radical para evaluar la justicia de una sociedad.' },
      { term: 'Principio de diferencia', def: 'Las desigualdades solo se justifican si mejoran la situación de los más desfavorecidos.' },
      { term: 'Consenso entrecruzado', def: 'Acuerdo cívico compartido desde distintas cosmovisiones.' }
    ],
    influences: { from: ['locke', 'rousseau', 'kant'], to: ['nussbaum'] },
    aquinasView: {
      summary: 'Santo Tomás encontraría en Rawls un interlocutor serio y respetuoso, con notables convergencias en la protección de los vulnerables y el bien común.',
      agreements: 'Aplaude su rechazo al utilitarismo (nunca sacrificar la dignidad de una persona por el cálculo de la mayoría) y el «principio de diferencia», muy afín a la justicia distributiva y la atención preferente a los pobres en el tomismo.',
      critique: 'Tomás señalaría que la justicia no puede ser puramente «procedimental» (vacía de toda noción del bien humano): para saber qué derechos básicos proteger, ya presupone una verdad sobre la naturaleza y dignidad de la persona.',
      principle: 'Justicia distributiva y legal fundadas en la dignidad objetiva de la persona.'
    },
    startReading: 'Lee «La justicia como equidad: una reformulación» (versión resumida que el propio Rawls preparó para sus alumnos).'
  },

  {
    id: 'nussbaum',
    name: 'Martha Nussbaum',
    dates: '1947 – presente',
    sortYear: 1947,
    place: 'Nueva York / Chicago (Estados Unidos)',
    tradition: 'occidente',
    era: 'Edad Contemporánea',
    school: 'Neoaristotelismo · Enfoque de las Capacidades',
    quote: '«Las emociones no son fuerzas ciegas, sino juicios de valor llenos de inteligencia sobre lo que nos importa.»',
    shortSummary: 'Una de las grandes filósofas vivas: unió a Aristóteles con la justicia global, el enfoque de las capacidades humanas, las emociones y las humanidades.',
    portrait: { palette: 'occidente_contemp', skin: 'light', hairColor: '#b45309', robe: '#0f766e', accent: '#d97706', gender: 'f', beard: 'none', hat: 'none', symbol: '♥' },
    biography: 'Catedrática de Derecho y Ética en la Universidad de Chicago, Premio Príncipe de Asturias de Ciencias Sociales (2012). Junto al economista indio Amartya Sen desarrolló el Enfoque de las Capacidades, usado hoy por la ONU para medir el desarrollo humano más allá del PIB. Defiende apasionadamente el papel de la filosofía y las artes en la democracia.',
    question: '¿Qué necesita realmente cada ser humano para llevar una vida digna y floreciente?',
    pillars: [
      { title: 'Enfoque de las Capacidades', text: 'La justicia no se mide solo por el dinero de un país, sino por lo que cada persona es realmente capaz de ser y hacer: salud, integridad, imaginación, educación, afecto, participación política y relación con la naturaleza.' },
      { title: 'Inteligencia de las Emociones', text: 'La compasión, el duelo, la gratitud y el amor son formas de conocimiento evaluativo esenciales para la vida ética y cívica.' },
      { title: 'Defensa de las Humanidades', text: 'Una educación centrada solo en el lucro produce técnicos dóciles; las democracias necesitan filosofía, literatura e historia para cultivar el pensamiento crítico y la empatía.' }
    ],
    works: [
      { title: 'La fragilidad del bien', year: '1986', summary: 'Estudio brillante sobre la fortuna, la vulnerabilidad y la ética en la tragedia griega, Platón y Aristóteles.' },
      { title: 'Paisajes del pensamiento: la inteligencia de las emociones', year: '2001', summary: 'Demuestra filosóficamente el papel cognitivo y moral de las emociones humanas.' },
      { title: 'Las fronteras de la justicia y Crear capacidades', year: '2006 / 2011', summary: 'Extiende la justicia a personas con discapacidad, justicia global y bienestar animal.' },
      { title: 'Sin fines de lucro: por qué la democracia necesita de las humanidades', year: '2010', summary: 'Manifiesto imprescindible a favor de la educación humanística.' }
    ],
    concepts: [
      { term: 'Capacidades centrales', def: 'Diez libertades sustanciales indispensables para una vida acorde a la dignidad humana.' },
      { term: 'Fragilidad del bien', def: 'Reconocimiento de que la buena vida humana es vulnerable y necesita comunidad.' }
    ],
    influences: { from: ['aristoteles', 'rawls', 'beauvoir', 'arendt'], to: [] },
    aquinasView: {
      summary: 'Como neoaristotélica contemporánea, Martha Nussbaum es una de las pensadoras actuales con mayor afinidad natural hacia la ética de Santo Tomás.',
      agreements: 'Tomás coincidiría entusiastamente en el Enfoque de las Capacidades (florecimiento humano integral), en la inteligencia de las emociones ordenadas por la razón y en la inclusión de los más vulnerables (personas con discapacidad) en la justicia.',
      critique: 'Tomás añadiría que el florecimiento humano completo incluye también la apertura trascendente hacia Dios como Bien último, sin el cual la lista de capacidades queda incompleta ante el anhelo más profundo del corazón humano.',
      principle: 'Florecimiento humano integral abierto a la trascendencia y a la comunidad.'
    },
    startReading: 'Lee «Sin fines de lucro» o «Crear capacidades»: son libros claros, apasionantes y muy actuales.'
  }
);
