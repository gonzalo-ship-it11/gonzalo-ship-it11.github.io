/* ============================================================
   RETRATOS ILUSTRADOS ARTÍSTICOS EN SVG PARA CADA FILÓSOFO
   Genera retratos editoriales coloridos, únicos e icónicos
   ============================================================ */

window.PHILO_PORTRAITS = (function () {
  // Configuración visual por perfil histórico/cultural
  const PALETTES = {
    occidente_antigua: ['#e07a5f', '#f2cc8f', '#3d405b', '#c2410c'],
    occidente_medieval: ['#b45309', '#fde68a', '#1e3a8a', '#9a3412'],
    occidente_moderna: ['#1d4ed8', '#bfdbfe', '#9a3412', '#d97706'],
    occidente_contemp: ['#c2410c', '#fed7aa', '#0f766e', '#1e293b'],
    oriente: ['#b91c1c', '#fecaca', '#0f766e', '#d97706'],
    india: ['#d97706', '#fde68a', '#9333ea', '#be185d'],
    islam: ['#0e7490', '#a5f3fc', '#b45309', '#1e3a8a'],
    africa: ['#15803d', '#bbf7d0', '#ca8a04', '#b45309'],
    america: ['#047857', '#a7f3d0', '#c2410c', '#d97706'],
    tomismo: ['#b45309', '#fef08a', '#1e293b', '#9a3412']
  };

  const SKINS = {
    light: '#f4d3b8',
    med: '#e6b894',
    olive: '#d8a47f',
    tan: '#c68b59',
    brown: '#9c623e',
    deep: '#73442a'
  };

  function hashStr(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  }

  function renderPortrait(p) {
    const style = p.portrait || {};
    const h = hashStr(p.id || p.name);
    const palKey = p.id === 'tomas-de-aquino'
      ? 'tomismo'
      : (style.palette || (p.tradition === 'occidente' ? 'occidente_antigua' : p.tradition));
    const [c1, c2, c3, c4] = PALETTES[palKey] || PALETTES.occidente_antigua;
    const skin = SKINS[style.skin || 'med'];
    const hair = style.hairColor || (h % 3 === 0 ? '#2b2522' : h % 3 === 1 ? '#574c45' : '#d6d3d1');
    const robe = style.robe || c3;
    const accent = style.accent || c4;
    const bgId = 'bg-' + (p.id || h);
    const gender = style.gender || 'm';
    const beard = style.beard || 'none'; // none, short, full, long, goatee, mustache
    const hat = style.hat || 'none'; // none, laurel, turban, tonsure, confucian, monk, crown, wig, beret, veil, feather, pharaoh
    const glasses = Boolean(style.glasses);
    const symbol = style.symbol || 'Φ';

    // Elementos de fondo decorativos
    const bgShapes = `
      <defs>
        <linearGradient id="${bgId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c1}"/>
        </linearGradient>
      </defs>
      <rect width="160" height="160" fill="url(#${bgId})"/>
      <circle cx="80" cy="76" r="58" fill="#ffffff" opacity="0.24"/>
      <circle cx="80" cy="76" r="44" fill="#ffffff" opacity="0.22"/>
      ${p.id === 'tomas-de-aquino'
        ? `<g opacity="0.35" stroke="#ffffff" stroke-width="2">
             <line x1="80" y1="8" x2="80" y2="28"/>
             <line x1="80" y1="124" x2="80" y2="144"/>
             <line x1="12" y1="76" x2="32" y2="76"/>
             <line x1="128" y1="76" x2="148" y2="76"/>
             <line x1="30" y1="26" x2="44" y2="40"/>
             <line x1="130" y1="26" x2="116" y2="40"/>
           </g>`
        : `<path d="M0 132 Q40 116 80 128 T160 122 L160 160 L0 160 Z" fill="${c3}" opacity="0.16"/>`
      }
      <text x="142" y="28" text-anchor="end" font-family="Fraunces, Georgia, serif" font-size="20" font-weight="700" fill="#ffffff" opacity="0.55">${symbol}</text>
    `;

    // Hombros y túnica/vestimenta
    const bodySvg = `
      <path d="M22 162 C26 122, 48 112, 80 112 C112 112, 134 122, 138 162 Z" fill="${robe}"/>
      <path d="M56 113 L80 138 L104 113 L95 162 L65 162 Z" fill="${accent}" opacity="0.88"/>
      ${p.id === 'tomas-de-aquino'
        ? `<path d="M32 162 C36 125, 52 115, 80 115 C108 115, 124 125, 128 162 Z" fill="#1c1917"/>
           <path d="M56 115 L80 156 L104 115 L96 162 L64 162 Z" fill="#faf6ee"/>
           <circle cx="80" cy="136" r="10" fill="#f59e0b"/>
           <circle cx="80" cy="136" r="5" fill="#fef08a"/>`
        : ''
      }
      <rect x="69" y="96" width="22" height="22" rx="8" fill="${skin}"/>
    `;

    // Pelo trasero (para mujeres o melenas)
    let backHair = '';
    if (gender === 'f') {
      backHair = `<ellipse cx="80" cy="74" rx="35" ry="42" fill="${hair}"/>`;
    } else if (hat === 'wig') {
      backHair = `
        <circle cx="48" cy="78" r="16" fill="#e7e5e4"/>
        <circle cx="112" cy="78" r="16" fill="#e7e5e4"/>
        <circle cx="46" cy="94" r="14" fill="#d6d3d1"/>
        <circle cx="114" cy="94" r="14" fill="#d6d3d1"/>
      `;
    } else if (hat === 'veil') {
      backHair = `<path d="M36 142 C36 62, 50 32, 80 32 C110 32, 124 62, 124 142 Z" fill="#1e293b"/>`;
    } else if (hat === 'pharaoh') {
      backHair = `
        <path d="M34 122 L44 42 Q80 28 116 42 L126 122 L106 116 L102 68 L58 68 L54 116 Z" fill="#1d4ed8"/>
        <path d="M40 84 L120 84 M38 98 L122 98 M44 68 L116 68" stroke="#f59e0b" stroke-width="4"/>
      `;
    }

    // Cabeza y orejas
    const headSvg = `
      <circle cx="51" cy="74" r="7" fill="${skin}"/>
      <circle cx="109" cy="74" r="7" fill="${skin}"/>
      <ellipse cx="80" cy="72" rx="28" ry="34" fill="${skin}"/>
      <!-- Ojos -->
      <circle cx="69" cy="70" r="3.1" fill="#1c1917"/>
      <circle cx="91" cy="70" r="3.1" fill="#1c1917"/>
      <circle cx="70" cy="69" r="1" fill="#ffffff"/>
      <circle cx="92" cy="69" r="1" fill="#ffffff"/>
      <!-- Cejas -->
      <path d="M62 62 Q69 59 75 62" fill="none" stroke="${hair}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M85 62 Q91 59 98 62" fill="none" stroke="${hair}" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Nariz -->
      <path d="M80 69 L78 81 Q80 83 83 81" fill="none" stroke="rgba(28,25,23,0.3)" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Sonrisa serena -->
      <path d="M72 90 Q80 95 88 90" fill="none" stroke="#6b3a2e" stroke-width="2.1" stroke-linecap="round"/>
    `;

    // Gafas
    const glassesSvg = glasses ? `
      <g stroke="#1c1917" stroke-width="2.2" fill="rgba(255,255,255,0.22)">
        <circle cx="69" cy="70" r="8.5"/>
        <circle cx="91" cy="70" r="8.5"/>
        <line x1="77.5" y1="70" x2="82.5" y2="70"/>
      </g>
    ` : '';

    // Barbas / bigotes
    let beardSvg = '';
    if (beard === 'full') {
      beardSvg = `
        <path d="M52 78 C52 104, 64 114, 80 114 C96 114, 108 104, 108 78 C102 88, 94 94, 80 94 C66 94, 58 88, 52 78 Z" fill="${hair}"/>
        <path d="M68 87 Q80 83 92 87 Q88 92 80 91 Q72 92 68 87 Z" fill="${hair}"/>
      `;
    } else if (beard === 'long') {
      beardSvg = `
        <path d="M53 78 C53 110, 64 128, 80 130 C96 128, 107 110, 107 78 C100 88, 92 94, 80 94 C68 94, 60 88, 53 78 Z" fill="${hair}"/>
        <path d="M66 86 Q80 82 94 86 Q90 93 80 91 Q70 93 66 86 Z" fill="${hair}"/>
      `;
    } else if (beard === 'short') {
      beardSvg = `
        <path d="M55 82 C57 100, 67 107, 80 107 C93 107, 103 100, 105 82 C98 92, 91 96, 80 96 C69 96, 62 92, 55 82 Z" fill="${hair}" opacity="0.92"/>
      `;
    } else if (beard === 'goatee') {
      beardSvg = `
        <path d="M68 86 Q80 83 92 86" fill="none" stroke="${hair}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M72 97 Q80 113 88 97 Z" fill="${hair}"/>
      `;
    } else if (beard === 'mustache') {
      beardSvg = `
        <path d="M62 88 Q71 80 80 85 Q89 80 98 88 Q91 95 80 90 Q69 95 62 88 Z" fill="${hair}"/>
      `;
    }

    // Pelo superior y tocados históricos
    let topHair = `<path d="M52 64 C52 40, 66 34, 80 34 C94 34, 108 40, 108 64 C100 52, 92 48, 80 48 C68 48, 60 52, 52 64 Z" fill="${hair}"/>`;
    if (hat === 'tonsure') {
      topHair = `
        <path d="M51 64 C51 52, 58 46, 66 47 C60 54, 57 60, 56 66 Z" fill="${hair}"/>
        <path d="M109 64 C109 52, 102 46, 94 47 C100 54, 103 60, 104 66 Z" fill="${hair}"/>
      `;
    } else if (hat === 'monk') {
      topHair = style.ushnisha
        ? `<circle cx="80" cy="34" r="10" fill="${hair}"/><path d="M53 60 C53 40, 66 36, 80 36 C94 36, 107 40, 107 60 C98 50, 90 48, 80 48 C70 48, 62 50, 53 60 Z" fill="${hair}"/>`
        : '';
    } else if (hat === 'turban') {
      topHair = `
        <ellipse cx="80" cy="44" rx="34" ry="18" fill="#ffffff"/>
        <path d="M47 46 Q80 32 113 46" fill="none" stroke="${accent}" stroke-width="4"/>
        <path d="M52 38 Q80 26 108 38" fill="none" stroke="${c3}" stroke-width="3" opacity="0.55"/>
        <circle cx="80" cy="40" r="4.5" fill="${accent}"/>
      `;
    } else if (hat === 'confucian') {
      topHair = `
        <rect x="52" y="34" width="56" height="16" rx="6" fill="#1e293b"/>
        <rect x="64" y="24" width="32" height="14" rx="4" fill="#334155"/>
        <line x1="40" y1="42" x2="120" y2="42" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      `;
    } else if (hat === 'laurel') {
      topHair = `
        <path d="M52 64 C52 40, 66 34, 80 34 C94 34, 108 40, 108 64 C100 52, 92 48, 80 48 C68 48, 60 52, 52 64 Z" fill="${hair}"/>
        <path d="M52 52 Q64 38 80 42 Q96 38 108 52" fill="none" stroke="#15803d" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="62" cy="44" r="3" fill="#22c55e"/>
        <circle cx="72" cy="41" r="3" fill="#22c55e"/>
        <circle cx="88" cy="41" r="3" fill="#22c55e"/>
        <circle cx="98" cy="44" r="3" fill="#22c55e"/>
      `;
    } else if (hat === 'wig') {
      topHair = `<path d="M48 64 C48 34, 65 30, 80 34 C95 30, 112 34, 112 64 C102 50, 92 48, 80 48 C68 48, 58 50, 48 64 Z" fill="#e7e5e4"/>`;
    } else if (hat === 'veil') {
      topHair = `<path d="M50 56 Q80 38 110 56 Q96 44 80 44 Q64 44 50 56 Z" fill="#ffffff"/>`;
    } else if (hat === 'feather') {
      topHair = `
        <path d="M52 60 C52 40, 66 36, 80 36 C94 36, 108 40, 108 60 Z" fill="${hair}"/>
        <path d="M52 46 Q80 36 108 46" fill="none" stroke="#f59e0b" stroke-width="5"/>
        <path d="M62 40 L54 16 M74 37 L72 12 M86 37 L88 12 M98 40 L106 16" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
      `;
    } else if (hat === 'crown') {
      topHair = `
        <path d="M54 52 L58 30 L70 42 L80 26 L90 42 L102 30 L106 52 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
      `;
    } else if (hat === 'beret') {
      topHair = `
        <ellipse cx="78" cy="40" rx="34" ry="13" fill="#991b1b" transform="rotate(-6 78 40)"/>
      `;
    }

    // Tilak indio opcional
    const tilak = style.tilak ? `<circle cx="80" cy="58" r="2.6" fill="#dc2626"/>` : '';

    return `
      <svg viewBox="0 0 160 160" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Retrato ilustrado de ${p.name}">
        ${bgShapes}
        ${backHair}
        ${bodySvg}
        ${headSvg}
        ${tilak}
        ${beardSvg}
        ${glassesSvg}
        ${topHair}
      </svg>
    `;
  }

  return { renderPortrait };
})();
