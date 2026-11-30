/* ============================================================
   ATLAS UNIVERSAL DE LA FILOSOFÍA — MOTOR INTERACTIVO
   ============================================================ */

(function () {
  const PHILOSOPHERS = window.PHILO_DATA || [];
  const TRADITIONS = window.PHILO_TRADITIONS || [];
  const GUIDE = window.PHILO_GUIDE || {};
  const { renderPortrait } = window.PHILO_PORTRAITS;

  const byId = {};
  PHILOSOPHERS.forEach(p => { byId[p.id] = p; });

  const tradById = {};
  TRADITIONS.forEach(t => { tradById[t.id] = t; });

  // Estado de la aplicación
  const state = {
    view: 'home', // 'home' | 'traditions' | 'tradition' | 'guide' | 'thomism'
    activeTradition: null,
    activeEra: 'all',
    activeGuideTab: 'branches',
    activeThomismFilter: 'all',
    activeDossierId: null,
    studied: loadStudied()
  };

  function loadStudied() {
    try {
      const raw = localStorage.getItem('atlas_filosofia_studied');
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveStudied() {
    try {
      localStorage.setItem('atlas_filosofia_studied', JSON.stringify([...state.studied]));
    } catch { /* sin almacenamiento */ }
  }

  function toggleStudied(id) {
    if (state.studied.has(id)) {
      state.studied.delete(id);
    } else {
      state.studied.add(id);
    }
    saveStudied();
    updateProgressUI();
  }

  function updateProgressUI() {
    const el = document.getElementById('header-progress-text');
    if (el) {
      el.textContent = `${state.studied.size} / ${PHILOSOPHERS.length} estudiados`;
    }
    const footerMeta = document.querySelector('.footer-meta span');
    if (footerMeta) {
      const totalWorks = PHILOSOPHERS.reduce((acc, p) => acc + (p.works ? p.works.length : 0), 0);
      footerMeta.textContent = `${PHILOSOPHERS.length} pensadores y escuelas · ${TRADITIONS.length} tradiciones mundiales · ${totalWorks}+ obras comentadas`;
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTraditionPhilosophers(tradId) {
    return PHILOSOPHERS
      .filter(p => p.tradition === tradId)
      .sort((a, b) => a.sortYear - b.sortYear);
  }

  // ==================== NAVEGACIÓN ====================
  function navigate(view, param = null) {
    state.view = view;
    if (view === 'tradition' && param) {
      state.activeTradition = param;
      state.activeEra = 'all';
    }
    updateNavActive();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateNavActive() {
    document.querySelectorAll('.nav-link').forEach(btn => {
      const v = btn.dataset.view;
      const isActive = v === state.view || (v === 'traditions' && state.view === 'tradition');
      btn.classList.toggle('active', isActive);
    });
  }

  // ==================== RENDERIZADO PRINCIPAL ====================
  function render() {
    const root = document.getElementById('app-root');
    if (!root) return;

    if (state.view === 'home') {
      root.innerHTML = renderHome();
    } else if (state.view === 'traditions') {
      root.innerHTML = renderTraditionsIndex();
    } else if (state.view === 'tradition') {
      root.innerHTML = renderTraditionTimeline(state.activeTradition);
    } else if (state.view === 'guide') {
      root.innerHTML = renderGuide();
    } else if (state.view === 'thomism') {
      root.innerHTML = renderThomismView();
    }

    bindDynamicEvents();
  }

  // ==================== VISTA: INICIO ====================
  function renderHome() {
    const totalWorks = PHILOSOPHERS.reduce((acc, p) => acc + (p.works ? p.works.length : 0), 0);
    const aquinas = byId['tomas-de-aquino'];

    return `
      <section class="hero">
        <div class="hero-grid">
          <div>
            <span class="hero-eyebrow">Enciclopedia Interactiva &amp; Guía Definitiva</span>
            <h1>Toda la Filosofía del Mundo en un Solo Viaje</h1>
            <p class="hero-lead">
              Explora las <strong>6 grandes tradiciones filosóficas de la humanidad</strong> —desde Grecia, Roma y Europa hasta China, Japón, India, el mundo Islámico, África y América Latina— a través de líneas temporales interactivas, obras completas comentadas y <strong>la mirada de Santo Tomás de Aquino</strong> en diálogo con cada pensador.
            </p>
            <div class="hero-cta-row">
              <button class="btn-primary" data-open-tradition="occidente">
                Explorar Línea Temporal de Occidente
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" width="18" height="18"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <button class="btn-secondary" data-nav="guide">
                Guía para Empezar desde Cero
              </button>
            </div>
          </div>

          <div class="hero-stats">
            <div class="stat-card stat-1">
              <strong>${PHILOSOPHERS.length}</strong>
              <span>Filósofos y escuelas con dossier completo</span>
            </div>
            <div class="stat-card stat-2">
              <strong>${TRADITIONS.length}</strong>
              <span>Grandes tradiciones de los 5 continentes</span>
            </div>
            <div class="stat-card stat-3">
              <strong>${totalWorks}+</strong>
              <span>Obras clave explicadas paso a paso</span>
            </div>
            <div class="stat-card stat-4">
              <strong>100%</strong>
              <span>Con análisis desde Santo Tomás de Aquino</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2>Las 6 Grandes Tradiciones Filosóficas</h2>
            <p>Elige una tradición para recorrer su línea temporal interactiva. Pasa el cursor sobre cualquier filósofo para ampliar su retrato y haz clic para abrir toda su filosofía y sus obras.</p>
          </div>
        </div>
        <div class="traditions-grid">
          ${TRADITIONS.map(renderTraditionCard).join('')}
        </div>
      </section>

      ${aquinas ? `
      <section class="thomism-spotlight">
        <div class="thomism-avatar">${renderPortrait(aquinas)}</div>
        <div>
          <span class="aquinas-ribbon">Hilo Conductor de este Atlas</span>
          <h3>Santo Tomás de Aquino en diálogo con toda la filosofía</h3>
          <p>
            Santo Tomás está anclado en su lugar histórico dentro de la <strong>Edad Media Occidental</strong>, pero además encontrarás su punto de vista riguroso en <strong>cada uno de los ${PHILOSOPHERS.length} pensadores y tradiciones</strong>: qué verdades compartiría, qué matizaría y qué principio tomista responde a cada corriente.
          </p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.6rem;">
          <button class="btn-primary" data-open-philosopher="tomas-de-aquino">Abrir ficha de Santo Tomás</button>
          <button class="btn-secondary" data-nav="thomism">Ver Lente Tomista Global</button>
        </div>
      </section>
      ` : ''}

      <section>
        <div class="section-header">
          <div>
            <h2>¿No sabes por dónde empezar? Elige una Ruta</h2>
            <p>Cuatro recorridos guiados pensados para aprender filosofía con orden y sin abrumarte.</p>
          </div>
          <button class="btn-secondary" data-nav="guide">Ver Guía Completa</button>
        </div>
        <div class="paths-grid">
          ${GUIDE.learningPaths.map(renderLearningPathCard).join('')}
        </div>
      </section>
    `;
  }

  function renderTraditionCard(t) {
    const list = getTraditionPhilosophers(t.id);
    const preview = list.slice(0, 5);
    const studiedCount = list.filter(p => state.studied.has(p.id)).length;

    return `
      <button class="tradition-card" data-open-tradition="${t.id}"
        style="--t-color:${t.color}; --t-soft:${t.softBg}; --t-gradient:${t.gradient};">
        <div>
          <div class="tradition-card-top">
            <span class="tradition-badge">${escapeHtml(t.span)}</span>
            <span class="tradition-count">${list.length} pensadores · ${studiedCount} vistos</span>
          </div>
          <h3>${escapeHtml(t.name)}</h3>
          <p>${escapeHtml(t.description)}</p>
        </div>

        <div>
          <div class="tradition-preview-faces">
            ${preview.map(p => `<div class="tradition-preview-face" title="${escapeHtml(p.name)}">${renderPortrait(p)}</div>`).join('')}
            ${list.length > 5 ? `<span class="tradition-more-pill">+${list.length - 5} más</span>` : ''}
          </div>
          <div class="tradition-footer" style="margin-top:1rem;">
            <span>Entrar en la línea temporal</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" width="18" height="18"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>
      </button>
    `;
  }

  function renderTraditionsIndex() {
    return `
      <div class="section-header">
        <div>
          <h1>Todas las Tradiciones Filosóficas del Planeta</h1>
          <p>Más allá de Grecia y Europa, la filosofía floreció con igual genio en China, Japón, India, Persia, Al-Ándalus, Etiopía, África Austral, Mesoamérica y los Andes.</p>
        </div>
      </div>
      <div class="traditions-grid">
        ${TRADITIONS.map(renderTraditionCard).join('')}
      </div>
    `;
  }

  // ==================== VISTA: LÍNEA TEMPORAL DE UNA TRADICIÓN ====================
  function renderTraditionTimeline(tradId) {
    const t = tradById[tradId] || TRADITIONS[0];
    const allList = getTraditionPhilosophers(t.id);
    const filtered = state.activeEra === 'all'
      ? allList
      : allList.filter(p => p.era === state.activeEra);

    // Agrupar por época preservando el orden cronológico
    const erasToShow = state.activeEra === 'all' ? t.eras : [state.activeEra];
    let globalIndex = 0;

    const timelineHtml = erasToShow.map(eraName => {
      const eraItems = filtered.filter(p => p.era === eraName);
      if (!eraItems.length) return '';
      return `
        <div class="timeline-era-divider">
          <span class="timeline-era-label">${escapeHtml(eraName)} (${eraItems.length})</span>
        </div>
        <div class="timeline-list">
          ${eraItems.map(p => {
            const side = (globalIndex++ % 2 === 0) ? 'left' : 'right';
            const isAquinas = p.id === 'tomas-de-aquino';
            const isStudied = state.studied.has(p.id);
            return `
              <div class="timeline-item ${side}">
                <div class="timeline-card ${isAquinas ? 'is-aquinas' : ''}" data-open-philosopher="${p.id}" role="button" tabindex="0">
                  <div class="philosopher-portrait-frame">
                    <div class="philosopher-portrait-inner">
                      ${renderPortrait(p)}
                    </div>
                  </div>
                  <div class="timeline-card-body">
                    ${isAquinas ? `<span class="aquinas-ribbon">★ Eje Tomista · Anclado en Occidente</span>` : ''}
                    <div class="timeline-card-meta">
                      <span class="school-tag">${escapeHtml(p.school)}</span>
                      ${isStudied ? `<span class="studied-badge">✓ Estudiado</span>` : ''}
                    </div>
                    <h3>${escapeHtml(p.name)}</h3>
                    <p class="timeline-quote">${escapeHtml(p.quote)}</p>
                    <p class="timeline-summary">${escapeHtml(p.shortSummary)}</p>
                    <span class="timeline-cta">
                      Leer filosofía completa y ${p.works.length} obra${p.works.length > 1 ? 's' : ''} →
                    </span>
                  </div>
                </div>
                <div class="timeline-node" aria-hidden="true"></div>
                <div class="timeline-date-side">
                  ${escapeHtml(p.dates)}
                  <small>${escapeHtml(p.place)}</small>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    return `
      <div style="--t-color:${t.color}; --t-color-2:${t.color2}; --t-soft:${t.softBg}; --t-hero-bg:${t.heroBg};">
        <section class="tradition-hero">
          <div class="tradition-hero-top">
            <button class="btn-back-inline" data-nav="home">
              ← Volver a todas las tradiciones
            </button>
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
              ${TRADITIONS.map(other => `
                <button class="era-pill ${other.id === t.id ? 'active' : ''}" data-open-tradition="${other.id}"
                  style="${other.id === t.id ? `background:${other.color};` : ''}">
                  ${escapeHtml(other.shortName)}
                </button>
              `).join('')}
            </div>
          </div>

          <h1>${escapeHtml(t.name)}</h1>
          <p class="tradition-hero-desc">${escapeHtml(t.description)}</p>

          <div class="tradition-thomism-note">
            <strong>☀ La mirada de Santo Tomás sobre ${escapeHtml(t.name)}</strong>
            <p>${escapeHtml(t.thomismOverview)}</p>
          </div>
        </section>

        <div class="era-filters" role="tablist" aria-label="Filtrar por época">
          <strong style="font-size:0.86rem; color:var(--ink-muted); margin-right:0.35rem;">Filtrar época:</strong>
          <button class="era-pill ${state.activeEra === 'all' ? 'active' : ''}" data-era="all">
            Todas las épocas (${allList.length})
          </button>
          ${t.eras.map(e => `
            <button class="era-pill ${state.activeEra === e ? 'active' : ''}" data-era="${escapeHtml(e)}">
              ${escapeHtml(e)}
            </button>
          `).join('')}
        </div>

        <section class="timeline-wrapper">
          <div class="timeline-spine" aria-hidden="true"></div>
          ${timelineHtml}
        </section>
      </div>
    `;
  }

  // ==================== VISTA: GUÍA DEL APRENDIZ ====================
  function renderGuide() {
    return `
      <section class="hero" style="padding:2.6rem 2.8rem; margin-bottom:2rem;">
        <span class="hero-eyebrow">Guía Definitiva para Principiantes</span>
        <h1>Guía del Aprendiz de Filósofo</h1>
        ${GUIDE.intro.paragraphs.map(p => `<p class="hero-lead" style="font-size:1.02rem; margin-bottom:0.85rem;">${escapeHtml(p)}</p>`).join('')}
      </section>

      <div class="guide-tabs">
        <button class="guide-tab ${state.activeGuideTab === 'branches' ? 'active' : ''}" data-guide-tab="branches">
          Las 8 Ramas de la Filosofía
        </button>
        <button class="guide-tab ${state.activeGuideTab === 'questions' ? 'active' : ''}" data-guide-tab="questions">
          Las 6 Grandes Preguntas
        </button>
        <button class="guide-tab ${state.activeGuideTab === 'paths' ? 'active' : ''}" data-guide-tab="paths">
          Rutas de Aprendizaje
        </button>
      </div>

      ${state.activeGuideTab === 'branches' ? `
        <div class="branches-grid">
          ${GUIDE.branches.map(b => `
            <article class="branch-card" style="--b-color:${b.color};">
              <h3>${escapeHtml(b.name)}</h3>
              <p class="branch-question">${escapeHtml(b.question)}</p>
              <p style="font-size:0.92rem; color:var(--ink-secondary); margin-bottom:0.75rem;">${escapeHtml(b.desc)}</p>
              <p style="font-size:0.84rem; color:var(--ink-muted); background:var(--bg-page); padding:0.75rem 0.9rem; border-radius:10px; margin-bottom:0.9rem;">
                <strong>Preguntas cotidianas:</strong> ${escapeHtml(b.examples)}
              </p>
              <div class="links-row">
                ${b.keyIds.filter(id => byId[id]).map(id => `
                  <button class="philosopher-link-btn" data-open-philosopher="${id}">${escapeHtml(byId[id].name)}</button>
                `).join('')}
              </div>
            </article>
          `).join('')}
        </div>
      ` : ''}

      ${state.activeGuideTab === 'questions' ? `
        <div class="questions-accordion">
          ${GUIDE.greatQuestions.map((item, idx) => `
            <article class="question-card">
              <div class="question-trigger" style="cursor:default;">
                <h3>${escapeHtml(item.q)}</h3>
                <span class="school-tag">Pregunta #${idx + 1}</span>
              </div>
              <div class="question-body">
                <p style="margin-top:0; color:var(--ink-secondary);">${escapeHtml(item.intro)}</p>
                <div class="answers-grid">
                  ${item.answers.map(a => `
                    <div class="answer-mini">
                      <strong>${escapeHtml(a.who)}</strong>
                      <p>${escapeHtml(a.text)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      ` : ''}

      ${state.activeGuideTab === 'paths' ? `
        <div class="paths-grid">
          ${GUIDE.learningPaths.map(renderLearningPathCard).join('')}
        </div>
      ` : ''}
    `;
  }

  function renderLearningPathCard(path) {
    return `
      <article class="path-card" style="border-top:5px solid ${path.color};">
        <h3 style="font-size:1.3rem; margin-bottom:0.35rem;">${escapeHtml(path.title)}</h3>
        <p style="font-size:0.89rem; color:var(--ink-muted); margin:0;">${escapeHtml(path.subtitle)}</p>
        <div class="path-steps">
          ${path.steps.map((id, i) => {
            const p = byId[id];
            if (!p) return '';
            const done = state.studied.has(id);
            return `
              <button class="path-step-btn" data-open-philosopher="${id}">
                <span><strong>${i + 1}.</strong> ${escapeHtml(p.name)} <small style="color:var(--ink-muted);">(${escapeHtml(p.school.split('·')[0].trim())})</small></span>
                <span>${done ? '✓' : '→'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </article>
    `;
  }

  // ==================== VISTA: LENTE TOMISTA GLOBAL ====================
  function renderThomismView() {
    const aquinas = byId['tomas-de-aquino'];
    const filteredPhilos = state.activeThomismFilter === 'all'
      ? PHILOSOPHERS.filter(p => p.id !== 'tomas-de-aquino')
      : PHILOSOPHERS.filter(p => p.tradition === state.activeThomismFilter && p.id !== 'tomas-de-aquino');

    return `
      <section class="thomism-spotlight" style="margin-bottom:2.2rem;">
        <div class="thomism-avatar">${aquinas ? renderPortrait(aquinas) : ''}</div>
        <div>
          <span class="aquinas-ribbon">Diálogo Universal desde el Tomismo</span>
          <h1 style="font-size:clamp(1.8rem, 3.2vw, 2.6rem); color:var(--c-tomismo); margin-bottom:0.5rem;">El Lente de Santo Tomás de Aquino</h1>
          <p>
            ¿Qué habría dicho Santo Tomás frente a Buda, Lao-Tsé, Kant, Nietzsche, Avicena, Ubuntu o Nezahualcóyotl? Fiel a su lema <em>«Toda verdad, dígala quien la diga, viene del Espíritu Santo»</em>, aquí tienes los cinco principios de su síntesis y su valoración comparada de todas las filosofías del mundo.
          </p>
        </div>
        <button class="btn-primary" data-open-philosopher="tomas-de-aquino">Ver Obras de Santo Tomás</button>
      </section>

      <section style="margin-bottom:2.6rem;">
        <h2 style="margin-bottom:1.1rem;">Los 5 Pilares del Criterio Tomista</h2>
        <div class="pillars-grid">
          ${GUIDE.thomismCorePrinciples.map(pr => `
            <div class="dossier-section" style="margin:0; padding:1.35rem 1.45rem; border-top:4px solid var(--c-tomismo-gold);">
              <h3 style="font-size:1.1rem; color:var(--c-tomismo); margin-bottom:0.45rem;">${escapeHtml(pr.title)}</h3>
              <p style="font-size:0.9rem; margin:0;">${escapeHtml(pr.desc)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section style="margin-bottom:2.8rem;">
        <h2 style="margin-bottom:1.1rem;">Diálogo Tomista con las 6 Tradiciones</h2>
        <div class="thomism-matrix">
          ${TRADITIONS.map(t => `
            <article class="thomism-trad-card">
              <span class="tradition-badge" style="background:${t.softBg}; color:${t.color}; margin-bottom:0.6rem;">${escapeHtml(t.shortName)}</span>
              <h3>${escapeHtml(t.name)}</h3>
              <p style="font-size:0.91rem; color:var(--ink-secondary); margin-bottom:1rem;">${escapeHtml(t.thomismOverview)}</p>
              <button class="philosopher-link-btn" data-open-tradition="${t.id}">Explorar línea temporal →</button>
            </article>
          `).join('')}
        </div>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2>Apuntes de Santo Tomás sobre cada Filósofo</h2>
            <p>Filtra por tradición y haz clic en cualquier tarjeta para abrir el dossier completo.</p>
          </div>
        </div>
        <div class="era-filters">
          <button class="era-pill ${state.activeThomismFilter === 'all' ? 'active' : ''}" data-thomism-filter="all" style="${state.activeThomismFilter === 'all' ? 'background:var(--c-tomismo);' : ''}">
            Todos (${PHILOSOPHERS.length - 1})
          </button>
          ${TRADITIONS.map(t => `
            <button class="era-pill ${state.activeThomismFilter === t.id ? 'active' : ''}" data-thomism-filter="${t.id}"
              style="${state.activeThomismFilter === t.id ? `background:${t.color};` : ''}">
              ${escapeHtml(t.shortName)}
            </button>
          `).join('')}
        </div>

        <div class="thomism-matrix">
          ${filteredPhilos.map(p => {
            const t = tradById[p.tradition];
            return `
              <article class="thomism-trad-card" style="cursor:pointer;" data-open-philosopher="${p.id}">
                <div style="display:flex; align-items:center; gap:0.85rem; margin-bottom:0.75rem;">
                  <div style="width:52px; height:52px; border-radius:14px; overflow:hidden; flex-shrink:0;">
                    ${renderPortrait(p)}
                  </div>
                  <div>
                    <strong style="font-family:var(--font-display); font-size:1.1rem; display:block;">${escapeHtml(p.name)}</strong>
                    <small style="color:${t ? t.color : 'var(--ink-muted)'}; font-weight:700;">${escapeHtml(t ? t.shortName : '')} · ${escapeHtml(p.dates)}</small>
                  </div>
                </div>
                <p style="font-size:0.89rem; color:var(--ink-secondary); margin:0 0 0.6rem;">${escapeHtml(p.aquinasView.summary)}</p>
                <p style="font-size:0.82rem; color:var(--c-tomismo); font-weight:700; margin:0;">
                  Principio tomista: ${escapeHtml(p.aquinasView.principle)}
                </p>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  // ==================== DOSSIER COMPLETO DEL FILÓSOFO ====================
  function openDossier(id) {
    const p = byId[id];
    if (!p) return;
    state.activeDossierId = id;

    const t = tradById[p.tradition] || TRADITIONS[0];
    const aquinas = byId['tomas-de-aquino'];
    const overlay = document.getElementById('dossier-overlay');
    const content = document.getElementById('dossier-content');
    const studyBtn = document.getElementById('dossier-study-btn');

    updateStudyButton(id);

    const fromLinks = (p.influences?.from || []).filter(fid => byId[fid]);
    const toLinks = (p.influences?.to || []).filter(tid => byId[tid]);

    content.innerHTML = `
      <div style="--t-color:${t.color}; --t-soft:${t.softBg};">
        <div class="dossier-hero">
          <div class="dossier-portrait">${renderPortrait(p)}</div>
          <div>
            <div class="dossier-hero-meta">
              <span class="school-tag">${escapeHtml(t.name)}</span>
              <span class="school-tag" style="background:var(--bg-subtle); color:var(--ink-secondary);">${escapeHtml(p.era)}</span>
              <span class="school-tag" style="background:var(--bg-subtle); color:var(--ink-secondary);">${escapeHtml(p.school)}</span>
            </div>
            <h1 id="dossier-title">${escapeHtml(p.name)}</h1>
            <div class="dossier-subtitle">${escapeHtml(p.dates)} · ${escapeHtml(p.place)}</div>
            <blockquote class="dossier-quote-box">${escapeHtml(p.quote)}</blockquote>
          </div>
        </div>

        <section class="dossier-section">
          <h2>📜 Biografía y Contexto Histórico</h2>
          <p>${escapeHtml(p.biography)}</p>
          <p style="background:var(--t-soft); padding:0.9rem 1.15rem; border-radius:12px; color:var(--ink-primary); font-weight:600; margin-top:1rem;">
            <strong style="color:var(--t-color);">Pregunta fundamental que intenta responder:</strong> ${escapeHtml(p.question)}
          </p>
        </section>

        <section class="dossier-section">
          <h2>🏛 Núcleo de su Filosofía</h2>
          <div class="pillars-grid">
            ${p.pillars.map(pil => `
              <div class="pillar-card">
                <h3>${escapeHtml(pil.title)}</h3>
                <p>${escapeHtml(pil.text)}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="dossier-section">
          <h2>📚 Obras Principales y Trabajo Completo</h2>
          <div class="works-list">
            ${p.works.map(w => `
              <div class="work-item">
                <div class="work-header">
                  <span class="work-title">${escapeHtml(w.title)}</span>
                  <span class="work-year">${escapeHtml(w.year)}</span>
                </div>
                <p class="work-desc">${escapeHtml(w.summary)}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="dossier-section">
          <h2>🔑 Conceptos Clave para Entenderlo</h2>
          <div class="concepts-grid">
            ${p.concepts.map(c => `
              <div class="concept-chip">
                <strong>${escapeHtml(c.term)}</strong>
                <span>${escapeHtml(c.def)}</span>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="aquinas-box">
          <div class="aquinas-box-header">
            <div class="aquinas-mini-avatar">${aquinas ? renderPortrait(aquinas) : ''}</div>
            <div>
              <h2>☀ La Mirada de Santo Tomás de Aquino</h2>
              <small>${p.id === 'tomas-de-aquino' ? 'Síntesis del propio Doctor Angélico' : `¿Qué habría dicho Santo Tomás sobre ${escapeHtml(p.name)}?`}</small>
            </div>
          </div>
          <p style="margin:0 0 0.85rem; color:var(--ink-primary); font-weight:500;">${escapeHtml(p.aquinasView.summary)}</p>
          <div class="aquinas-grid">
            <div class="aquinas-subcard">
              <h4>✓ Puntos de encuentro y semillas de verdad</h4>
              <p>${escapeHtml(p.aquinasView.agreements)}</p>
            </div>
            <div class="aquinas-subcard">
              <h4>⚖ Crítica y matices desde el tomismo</h4>
              <p>${escapeHtml(p.aquinasView.critique)}</p>
            </div>
          </div>
          <p style="margin:1rem 0 0; font-size:0.88rem; color:var(--c-tomismo); font-weight:700;">
            Principio tomista clave: ${escapeHtml(p.aquinasView.principle)}
          </p>
        </section>

        ${(fromLinks.length || toLinks.length) ? `
        <section class="dossier-section">
          <h2>🔗 Mapa de Influencias (Haz clic para saltar)</h2>
          ${fromLinks.length ? `
            <p style="font-size:0.86rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.45rem;">Bebió de:</p>
            <div class="links-row" style="margin-bottom:1rem;">
              ${fromLinks.map(fid => `<button class="philosopher-link-btn" data-open-philosopher="${fid}">← ${escapeHtml(byId[fid].name)}</button>`).join('')}
            </div>
          ` : ''}
          ${toLinks.length ? `
            <p style="font-size:0.86rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.45rem;">Influyó decisivamente en:</p>
            <div class="links-row">
              ${toLinks.map(tid => `<button class="philosopher-link-btn" data-open-philosopher="${tid}">${escapeHtml(byId[tid].name)} →</button>`).join('')}
            </div>
          ` : ''}
        </section>
        ` : ''}

        <div class="start-reading-banner">
          <span style="font-size:1.5rem;">📖</span>
          <div>
            <strong>Por dónde empezar a leer a ${escapeHtml(p.name)}:</strong><br>
            ${escapeHtml(p.startReading)}
          </div>
        </div>
      </div>
    `;

    overlay.hidden = false;
    overlay.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    // Vincular botones internos del dossier
    content.querySelectorAll('[data-open-philosopher]').forEach(btn => {
      btn.addEventListener('click', () => openDossier(btn.dataset.openPhilosopher));
    });

    studyBtn.onclick = () => {
      toggleStudied(id);
      updateStudyButton(id);
      render(); // actualizar insignias en la línea temporal
    };
  }

  function updateStudyButton(id) {
    const btn = document.getElementById('dossier-study-btn');
    if (!btn) return;
    const isStudied = state.studied.has(id);
    btn.classList.toggle('studied', isStudied);
    btn.innerHTML = isStudied
      ? `<span class="study-check">✓</span> Estudiado`
      : `<span class="study-check">○</span> Marcar como estudiado`;
  }

  function closeDossier() {
    const overlay = document.getElementById('dossier-overlay');
    if (overlay) overlay.hidden = true;
    state.activeDossierId = null;
    document.body.style.overflow = '';
  }

  // ==================== BUSCADOR GLOBAL ====================
  function setupSearch() {
    const input = document.getElementById('global-search');
    const box = document.getElementById('search-results');
    if (!input || !box) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        box.hidden = true;
        return;
      }

      const matches = PHILOSOPHERS.filter(p => {
        const hay = [
          p.name, p.school, p.era, p.place, p.shortSummary, p.quote,
          ...(p.works || []).map(w => w.title),
          ...(p.concepts || []).map(c => c.term)
        ].join(' ').toLowerCase();
        return hay.includes(q);
      }).slice(0, 10);

      if (!matches.length) {
        box.innerHTML = `<div style="padding:0.9rem; font-size:0.86rem; color:var(--ink-muted);">No se encontraron resultados para «${escapeHtml(q)}».</div>`;
      } else {
        box.innerHTML = matches.map(p => {
          const t = tradById[p.tradition];
          return `
            <button class="search-result-item" data-search-pick="${p.id}">
              <div class="search-result-thumb">${renderPortrait(p)}</div>
              <div class="search-result-info">
                <strong>${escapeHtml(p.name)}</strong>
                <small>${escapeHtml(t ? t.shortName : '')} · ${escapeHtml(p.school)}</small>
              </div>
            </button>
          `;
        }).join('');

        box.querySelectorAll('[data-search-pick]').forEach(btn => {
          btn.addEventListener('click', () => {
            box.hidden = true;
            input.value = '';
            openDossier(btn.dataset.searchPick);
          });
        });
      }
      box.hidden = false;
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) {
        box.hidden = true;
      }
    });
  }

  // ==================== EVENTOS DINÁMICOS ====================
  function bindDynamicEvents() {
    document.querySelectorAll('[data-open-tradition]').forEach(el => {
      el.addEventListener('click', () => navigate('tradition', el.dataset.openTradition));
    });

    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.nav));
    });

    document.querySelectorAll('[data-open-philosopher]').forEach(el => {
      el.addEventListener('click', () => openDossier(el.dataset.openPhilosopher));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDossier(el.dataset.openPhilosopher);
        }
      });
    });

    document.querySelectorAll('[data-era]').forEach(el => {
      el.addEventListener('click', () => {
        state.activeEra = el.dataset.era;
        render();
      });
    });

    document.querySelectorAll('[data-guide-tab]').forEach(el => {
      el.addEventListener('click', () => {
        state.activeGuideTab = el.dataset.guideTab;
        render();
      });
    });

    document.querySelectorAll('[data-thomism-filter]').forEach(el => {
      el.addEventListener('click', () => {
        state.activeThomismFilter = el.dataset.thomismFilter;
        render();
      });
    });
  }

  // ==================== INICIALIZACIÓN ====================
  function init() {
    document.getElementById('nav-home')?.addEventListener('click', () => navigate('home'));
    document.querySelectorAll('.main-nav .nav-link').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });
    document.getElementById('btn-progress-modal')?.addEventListener('click', () => {
      state.activeGuideTab = 'paths';
      navigate('guide');
    });

    document.getElementById('dossier-close')?.addEventListener('click', closeDossier);
    document.getElementById('dossier-x-close')?.addEventListener('click', closeDossier);
    document.getElementById('dossier-overlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'dossier-overlay') closeDossier();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.activeDossierId) closeDossier();
    });

    setupSearch();
    updateProgressUI();
    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
