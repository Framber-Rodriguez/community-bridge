'use strict';
/* ==========================================================================
   Community Bridge — front-end
   Sections: helpers · translations · QR encoder · catalog · state ·
             rendering · guided assessment · tools (calendar, print, share)
   NOTE: scripts/embed.mjs extracts the resource catalog array below (from its
   declaration to the first line that is exactly "];") for the AI backend.
   ========================================================================== */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const PUBLIC_URL = 'https://framber-rodriguez.github.io/community-bridge/';
const AI_ENDPOINT = location.origin === 'https://framber-rodriguez.github.io'
  ? 'https://community-bridge-huntsville.bframber12.chatgpt.site/api/assist'
  : '/api/assist';

/* ---------- Translations (static page text, keyed by data-i) ---------- */
const words = {
  en: {
    skip: 'Skip to content',
    urgentlabel: 'Need help right now?',
    u911: 'Emergency', u988: 'Crisis line · call or text', u211: 'Talk to a local specialist',
    brandline: 'Good neighbors. Clear next steps.',
    findhelp: 'Find support', myplan: 'My plan', give: 'Give back', textsize: 'Larger text', pitch: 'Our story',
    hero: 'A little help.<br>A way <em>forward.</em>',
    herotext: "Life gets complicated. Finding support shouldn't. Connect with trusted local resources in English or Spanish, and leave with a clear next step.",
    guide: 'Help me find my way', browse: 'Browse resources',
    free: 'Free to use', everyone: 'Open to everyone', noaccount: 'No account needed', bilingual: 'English & Español',
    stronger: 'Stronger, together.', arttext: 'Support starts with connection.',
    statres: 'trusted resources', statcats: 'categories of support', statlang: 'languages', statcost: 'cost to you',
    startwhere: 'Start where you are', need: 'What would make today easier?',
    searchph: 'Search food, a ride, a job, or describe what you need…', search: 'Search', reset: 'Reset',
    sourcenote: "Listings link to official sources. Review dates appear in each resource's details. Availability, hours, fees, and eligibility can change, so confirm with the provider before traveling. These organizations are independent of Community Bridge.",
    notsure: 'Not sure where to start?', oneat: 'One small step is a good start.',
    guidecopy: "Answer three quick questions and we'll suggest resources and build a checklist you can save, print, or scan to your phone.",
    buildplan: 'Build my plan →',
    how: 'A bridge, not another barrier', howtitle: 'From “where do I start?” to “I can do this.”',
    how1: 'Share what you need', how1p: 'Use your own words, in English or Spanish. No program names needed.',
    how2: 'Find a connection', how2p: 'See local services with official links, what to know, and how to reach them.',
    how3: 'Take your next step', how3p: 'Save a checklist, set a reminder, or print your plan with QR codes.',
    prepeyebrow: 'Be ready for your visit', preptitle: 'What to bring when you ask for help',
    prepintro: 'Every program is different, but many ask for the same few documents. Gathering them ahead of time can save you a second trip.',
    prepnote: 'Always ask the provider what they require. Not every item applies to every program.',
    shareeyebrow: 'Take it with you', sharetitle: 'Scan to open Community Bridge on any phone.',
    sharecopy: 'Share it with a neighbor, or print a bilingual flyer for a library, school, church, or front desk.',
    flyer: 'Print a flyer', copylink: 'Copy link', sharebtn: 'Share…',
    faqeyebrow: 'Questions', faqtitle: 'Good to know',
    yourpace: 'Your next step. Your own pace.', plantitle: 'Your way forward.',
    planintro: 'A little progress adds up. Keep your resources and next steps together.',
    progresshint: 'Check off steps as you go. Your progress is saved on this device.',
    remind: 'Set a reminder', print: 'Print with QR codes',
    privacy: "Your plan stays in this browser on this device. It isn't sent to any organization. Avoid saving sensitive information on a shared device.",
    clear: 'Clear my saved plan',
    giveeyebrow: 'A community grows when we show up', givetitle: "Be someone's <em>way forward.</em>",
    giveintro: 'Have a little time to give? Start with an organization already doing good nearby.',
    food: 'Food & groceries', volfood: 'Explore volunteer opportunities that support hunger relief in North Alabama.',
    volunteer: 'Explore volunteering ↗', community: 'Community connections', localknow: 'Know a helpful resource?',
    suggestcopy: 'Prepare a resource suggestion to share with the Community Bridge team. This pilot downloads your suggestion; it does not publish it.',
    suggest: 'Suggest a resource',
    spread: 'Spread the word', spreadtitle: 'Put a flyer where people look for help.',
    spreadcopy: 'A printed QR code at a library, clinic, school, or church front desk helps neighbors find support in seconds.',
    fnav: 'Explore', fhelp: 'Get help now',
    footermsg: 'Built for neighbors. Designed for a better tomorrow.',
    about: 'About this pilot', prototype: 'Community pilot · AI-assisted support',
    nopartner: 'Listed organizations are independent. No partnership is implied.'
  },
  es: {
    skip: 'Ir al contenido',
    urgentlabel: '¿Necesitas ayuda ahora?',
    u911: 'Emergencias', u988: 'Línea de crisis · llama o textea', u211: 'Habla con un especialista local',
    brandline: 'Buenos vecinos. Pasos claros.',
    findhelp: 'Buscar apoyo', myplan: 'Mi plan', give: 'Ayudar', textsize: 'Texto más grande', pitch: 'Nuestra idea',
    hero: 'Un poco de ayuda.<br>Un camino <em>adelante.</em>',
    herotext: 'La vida se complica. Encontrar apoyo no debería. Conecta con recursos locales confiables en inglés o español y sal con un próximo paso claro.',
    guide: 'Ayúdame a encontrar apoyo', browse: 'Ver recursos',
    free: 'Gratis', everyone: 'Para todos', noaccount: 'Sin crear cuenta', bilingual: 'English & Español',
    stronger: 'Más fuertes, juntos.', arttext: 'El apoyo empieza con una conexión.',
    statres: 'recursos confiables', statcats: 'categorías de apoyo', statlang: 'idiomas', statcost: 'costo para ti',
    startwhere: 'Empieza donde estás', need: '¿Qué haría tu día más fácil?',
    searchph: 'Busca comida, transporte, empleo o describe tu necesidad…', search: 'Buscar', reset: 'Restablecer',
    sourcenote: 'Las fichas enlazan a fuentes oficiales. Las fechas de revisión aparecen en cada recurso. La disponibilidad, horarios, tarifas y requisitos pueden cambiar; confirma con la organización antes de viajar. Son organizaciones independientes de Community Bridge.',
    notsure: '¿No sabes por dónde empezar?', oneat: 'Un pequeño paso es un buen comienzo.',
    guidecopy: 'Responde tres preguntas rápidas y te sugeriremos recursos y una lista de tareas que puedes guardar, imprimir o escanear con tu teléfono.',
    buildplan: 'Crear mi plan →',
    how: 'Un puente, no otra barrera', howtitle: 'De «¿por dónde empiezo?» a «yo puedo hacerlo».',
    how1: 'Cuéntanos qué necesitas', how1p: 'Usa tus propias palabras, en inglés o español. No necesitas nombres de programas.',
    how2: 'Encuentra una conexión', how2p: 'Ve servicios locales con enlaces oficiales, qué saber y cómo contactarlos.',
    how3: 'Da tu próximo paso', how3p: 'Guarda tareas, crea un recordatorio o imprime tu plan con códigos QR.',
    prepeyebrow: 'Prepárate para tu visita', preptitle: 'Qué llevar cuando pides ayuda',
    prepintro: 'Cada programa es diferente, pero muchos piden los mismos documentos. Reunirlos antes puede ahorrarte un segundo viaje.',
    prepnote: 'Pregunta siempre a la organización qué necesita. No todo aplica a cada programa.',
    shareeyebrow: 'Llévalo contigo', sharetitle: 'Escanea para abrir Community Bridge en cualquier teléfono.',
    sharecopy: 'Compártelo con un vecino o imprime un volante bilingüe para una biblioteca, escuela, iglesia o recepción.',
    flyer: 'Imprimir volante', copylink: 'Copiar enlace', sharebtn: 'Compartir…',
    faqeyebrow: 'Preguntas', faqtitle: 'Bueno saber',
    yourpace: 'Tu próximo paso. A tu ritmo.', plantitle: 'Tu camino adelante.',
    planintro: 'Cada paso cuenta. Mantén tus recursos y tareas en un solo lugar.',
    progresshint: 'Marca los pasos a medida que avanzas. Tu progreso se guarda en este dispositivo.',
    remind: 'Crear recordatorio', print: 'Imprimir con códigos QR',
    privacy: 'Tu plan se guarda en este navegador y dispositivo. No se envía a ninguna organización. Evita guardar información sensible en un dispositivo compartido.',
    clear: 'Borrar mi plan guardado',
    giveeyebrow: 'La comunidad crece cuando participamos', givetitle: 'Ayuda a alguien a <em>salir adelante.</em>',
    giveintro: '¿Tienes un poco de tiempo? Empieza con una organización que ya ayuda a nuestros vecinos.',
    food: 'Alimentos', volfood: 'Explora oportunidades de voluntariado para combatir el hambre en el norte de Alabama.',
    volunteer: 'Explorar voluntariado ↗', community: 'Conexiones comunitarias', localknow: '¿Conoces un recurso útil?',
    suggestcopy: 'Prepara una sugerencia para compartir con el equipo. Este piloto descarga tu sugerencia; no la publica.',
    suggest: 'Sugerir un recurso',
    spread: 'Corre la voz', spreadtitle: 'Pon un volante donde la gente busca ayuda.',
    spreadcopy: 'Un código QR impreso en una biblioteca, clínica, escuela o iglesia ayuda a los vecinos a encontrar apoyo en segundos.',
    fnav: 'Explorar', fhelp: 'Ayuda inmediata',
    footermsg: 'Hecho para nuestros vecinos. Diseñado para un mejor mañana.',
    about: 'Sobre este piloto', prototype: 'Piloto comunitario · Apoyo con IA',
    nopartner: 'Las organizaciones listadas son independientes. No implica ninguna alianza.'
  }
};
let lang = 'en';
const t = (en, es) => (lang === 'es' ? es : en);

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- QR code encoder (byte mode, ECC level M, versions 1–10) ----------
   Self-contained so the site works offline and never sends links to a third party.
   Based on the public ISO/IEC 18004 algorithm. Up to ~210 bytes of text. */
const QR = (() => {
  const ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];  // EC codewords per block (level M)
  const BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];         // number of blocks (level M)
  const rawModules = v => {
    let r = (16 * v + 128) * v + 64;
    if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  };
  const dataCodewords = v => Math.floor(rawModules(v) / 8) - ECC[v] * BLOCKS[v];
  const gfMul = (x, y) => {
    let z = 0;
    for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; }
    return z;
  };
  function rsDivisor(deg) {
    const r = new Array(deg).fill(0); r[deg - 1] = 1;
    let root = 1;
    for (let i = 0; i < deg; i++) {
      for (let j = 0; j < deg; j++) { r[j] = gfMul(r[j], root); if (j + 1 < deg) r[j] ^= r[j + 1]; }
      root = gfMul(root, 2);
    }
    return r;
  }
  function rsRemainder(data, div) {
    const r = div.map(() => 0);
    for (const b of data) {
      const f = b ^ r.shift(); r.push(0);
      div.forEach((c, i) => { r[i] ^= gfMul(c, f); });
    }
    return r;
  }
  function alignPositions(v, size) {
    if (v === 1) return [];
    const n = Math.floor(v / 7) + 2, step = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, res = [6];
    for (let pos = size - 7; res.length < n; pos -= step) res.splice(1, 0, pos);
    return res;
  }
  const MASKS = [
    (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
    (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0
  ];
  function penalty(m, size) {
    let p = 0, dark = 0;
    const FA = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], FB = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    const scan = get => {
      let s = 0, run = 1;
      for (let i = 1; i < size; i++) {
        if (get(i) === get(i - 1)) run++; else { if (run >= 5) s += run - 2; run = 1; }
      }
      if (run >= 5) s += run - 2;
      const at = i => (i < 0 || i >= size ? 0 : get(i) ? 1 : 0);
      for (let i = -4; i < size; i++) {
        let a = true, b = true;
        for (let k = 0; k < 11 && (a || b); k++) { const v = at(i + k); if (v !== FA[k]) a = false; if (v !== FB[k]) b = false; }
        if (a) s += 40; if (b) s += 40;
      }
      return s;
    };
    for (let i = 0; i < size; i++) { p += scan(x => m[i][x]); p += scan(y => m[y][i]); }
    for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) {
      const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3;
    }
    for (const row of m) for (const v of row) if (v) dark++;
    const total = size * size;
    p += Math.max(0, Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10;
    return p;
  }
  function encode(text) {
    const bytes = [...new TextEncoder().encode(text)];
    let ver = 1;
    for (; ver <= 10; ver++) if (4 + (ver < 10 ? 8 : 16) + bytes.length * 8 <= dataCodewords(ver) * 8) break;
    if (ver > 10) throw new Error('QR text too long');
    const cap = dataCodewords(ver) * 8, bits = [];
    const push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    push(4, 4); push(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(b => push(b, 8));
    push(0, Math.min(4, cap - bits.length));
    push(0, (8 - (bits.length % 8)) % 8);
    for (let pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) push(pad, 8);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; data.push(b); }

    const nb = BLOCKS[ver], ecl = ECC[ver], raw = Math.floor(rawModules(ver) / 8);
    const nShort = nb - (raw % nb), shortLen = Math.floor(raw / nb), div = rsDivisor(ecl), blocks = [];
    for (let i = 0, k = 0; i < nb; i++) {
      const dat = data.slice(k, k + shortLen - ecl + (i < nShort ? 0 : 1)); k += dat.length;
      const ecc = rsRemainder(dat, div); if (i < nShort) dat.push(0);
      blocks.push(dat.concat(ecc));
    }
    const cw = [];
    for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== shortLen - ecl || j >= nShort) cw.push(b[i]); });

    const size = ver * 4 + 17;
    const mods = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x, y, d) => { mods[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const finder = (cx, cy) => {
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy;
        if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4);
      }
    };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    const al = alignPositions(ver, size), na = al.length;
    for (let i = 0; i < na; i++) for (let j = 0; j < na; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(al[i] + dx, al[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    const drawFormat = mask => {
      const d = mask; // ECC level M = 0b00
      let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = ((d << 10) | r) ^ 0x5412, bit = i => ((b >>> i) & 1) !== 0;
      for (let i = 0; i <= 5; i++) set(8, i, bit(i));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
      set(8, size - 8, true);
    };
    drawFormat(0);
    if (ver >= 7) {
      let r = ver; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
      const b = (ver << 12) | r;
      for (let i = 0; i < 18; i++) { const d = ((b >>> i) & 1) !== 0, a = size - 11 + (i % 3), c = Math.floor(i / 3); set(a, c, d); set(c, a, d); }
    }
    let n = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? size - 1 - vert : vert;
        if (!fn[y][x] && n < cw.length * 8) { mods[y][x] = ((cw[n >>> 3] >>> (7 - (n & 7))) & 1) !== 0; n++; }
      }
    }
    const applyMask = m => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[m](x, y)) mods[y][x] = !mods[y][x]; };
    let best = 0, bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      applyMask(m); drawFormat(m);
      const s = penalty(mods, size); if (s < bestScore) { bestScore = s; best = m; }
      applyMask(m);
    }
    applyMask(best); drawFormat(best);
    return { size, mods };
  }
  const cache = new Map();
  function toSVG(text, label) {
    const key = text + '|' + label;
    if (cache.has(key)) return cache.get(key);
    const { size, mods } = encode(text), q = 4, w = size + q * 2;
    let d = '';
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (mods[y][x]) d += `M${x + q} ${y + q}h1v1h-1z`;
    const out = `<svg viewBox="0 0 ${w} ${w}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHTML(label || 'QR code')}" shape-rendering="crispEdges"><rect width="${w}" height="${w}" fill="#fff"/><path d="${d}" fill="#08332f"/></svg>`;
    cache.set(key, out);
    return out;
  }
  return { encode, toSVG };
})();

const qrLabel = url => t('QR code linking to ', 'Código QR que enlaza a ') + url;
const qrFigure = (url, caption, cls = '') =>
  `<figure class="qrframe ${cls}">${QR.toSVG(url, qrLabel(url))}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
function siteURL() {
  const { protocol, hostname } = location;
  const base = protocol.startsWith('http') && !['localhost', '127.0.0.1', '[::1]'].includes(hostname)
    ? location.origin + location.pathname
    : PUBLIC_URL;
  return lang === 'es' ? base + '?lang=es' : base;
}

/* ---------- Icons & categories ---------- */
const iconPaths = {
  food: 'M4 3v6m3-6v6m3-6v6M4 6h6M7 9v12M17 3c-3 4-3 8 0 9h2V3h-2Zm2 9v9',
  transport: 'M4 16V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11M4 12h16M7 17h10M6 20v-3m12 3v-3M8 6h8M7 14h.01M17 14h.01',
  jobs: 'M8 7V4h8v3M3 7h18v13H3V7Zm0 5c6 4 12 4 18 0M10 12h4v4h-4Z',
  housing: 'm3 11 9-8 9 8M5 9v12h14V9M10 21v-7h4v7',
  family: 'M9 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 11v10M1 15l4-4 4 4M20 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-3 5v7m-4-3 4-4 4 4',
  learning: 'M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2V4Zm9 2v15',
  health: 'M12 21S2 15 2 8a5 5 0 0 1 10-3 5 5 0 0 1 10 3c0 7-10 13-10 13ZM7 11h3l2-4 2 8 2-4h3',
  legal: 'M12 3v18M5 21h14M4 7h16M6 7l-4 8h8L6 7Zm12 0-4 8h8l-4-8Z',
  seniors: 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 9h16M12 9v6m0 0-5 6m5-6 5 6',
  education: 'm2 9 10-5 10 5-10 5L2 9Zm4 3v6c4 3 8 3 12 0v-6M22 9v9',
  essentials: 'M4 7h16l-1 14H5L4 7Zm4 0V5a4 4 0 0 1 8 0v2M9 13h6M12 10v6',
  veterans: 'm12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z',
  id: 'M3 5h18v14H3zM7 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0M5.5 16c.8-1.6 2.1-2.3 3.5-2.3s2.7.7 3.5 2.3M15 10h3M15 14h3',
  money: 'M3 6h18v12H3zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M6.5 9.5h.01M17.5 14.5h.01',
  doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2'
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconPaths[k]}"/></svg>`;
const catColors = {
  food: '#c2410c', transport: '#1d4ed8', jobs: '#7c3aed', housing: '#0d6e66', family: '#be185d', learning: '#0369a1',
  health: '#be123c', legal: '#4338ca', seniors: '#a16207', education: '#15803d', essentials: '#9a3412', veterans: '#334155'
};
const cats = [
  ['food', 'Food & groceries', 'Alimentos'], ['transport', 'Transportation', 'Transporte'], ['jobs', 'Jobs & training', 'Empleo'],
  ['housing', 'Housing & bills', 'Vivienda'], ['family', 'Family support', 'Familia'], ['learning', 'Digital skills', 'Habilidades digitales'],
  ['health', 'Health & wellness', 'Salud y bienestar'], ['legal', 'Legal support', 'Apoyo legal'], ['seniors', 'Seniors & accessibility', 'Mayores y accesibilidad'],
  ['education', 'Tutoring & education', 'Tutorías y educación'], ['essentials', 'Everyday essentials', 'Necesidades básicas'], ['veterans', 'Veterans & military', 'Veteranos y militares']
];
const catName = id => { const c = cats.find(c => c[0] === id); return t(c[1], c[2]); };

/* ---------- Helpful content: what to bring & FAQ ---------- */
const prepItems = [
  ['id', 'Photo ID', 'Identificación con foto', "Driver's license, state ID, passport, or consular ID.", 'Licencia, identificación estatal, pasaporte o matrícula consular.'],
  ['housing', 'Proof of address', 'Comprobante de domicilio', 'A recent bill, lease, or official mail with your name.', 'Una factura reciente, contrato de alquiler o correo oficial con tu nombre.'],
  ['money', 'Proof of income', 'Comprobante de ingresos', 'Recent pay stubs, benefit letters, or a written statement.', 'Talones de pago recientes, cartas de beneficios o una declaración escrita.'],
  ['family', 'Household information', 'Información del hogar', 'Names and birth dates of the people who live with you.', 'Nombres y fechas de nacimiento de quienes viven contigo.'],
  ['doc', 'Bills or notices', 'Facturas o avisos', 'Utility bills, past-due notices, or court papers if you need housing help.', 'Facturas, avisos de pago vencido o documentos del tribunal si necesitas ayuda con vivienda.'],
  ['phone', 'Phone & notes', 'Teléfono y notas', 'A charged phone and somewhere to write names, dates, and next steps.', 'Un teléfono cargado y dónde anotar nombres, fechas y próximos pasos.']
];
const faqs = [
  ['Is Community Bridge free?', '¿Community Bridge es gratis?',
    'Yes. It is free to use and you do not need an account. Each listed organization sets its own fees, if any.',
    'Sí. Es gratis y no necesitas crear una cuenta. Cada organización define sus propias tarifas, si las hay.'],
  ['Is my information private?', '¿Mi información es privada?',
    'Your saved plan stays only in this browser. If you turn on live AI in the guided assessment, your description, ZIP code, schedule, and language are sent to OpenAI to suggest resources. Please leave out names and sensitive details.',
    'Tu plan se guarda solo en este navegador. Si activas la IA en la guía, tu descripción, código postal, horario e idioma se envían a OpenAI para sugerir recursos. No incluyas nombres ni datos sensibles.'],
  ['Does Community Bridge decide if I qualify?', '¿Community Bridge decide si califico?',
    'No. Each organization decides its own eligibility. We help you find the right place, prepare, and keep track of your next steps.',
    'No. Cada organización decide sus requisitos. Te ayudamos a encontrar el lugar correcto, prepararte y dar seguimiento a tus pasos.'],
  ["What if I can't find what I need?", '¿Qué hago si no encuentro lo que necesito?',
    'Call 211 to talk with a local specialist. In an emergency, call 911. For a mental health or emotional crisis, call or text 988.',
    'Llama al 211 para hablar con un especialista local. En una emergencia, llama al 911. Para una crisis emocional o de salud mental, llama o textea al 988.'],
  ['Does it work outside Alabama?', '¿Funciona fuera de Alabama?',
    'Yes. Enter your ZIP code and we show nationwide services that work anywhere in the U.S., and some links start the search at your ZIP. Our hand-reviewed local list covers Huntsville and North Alabama for now, and we plan to add more areas.',
    'Sí. Escribe tu código postal y te mostramos servicios nacionales que funcionan en todo EE. UU.; algunos enlaces buscan desde tu código postal. Por ahora, nuestra lista local revisada cubre Huntsville y el norte de Alabama, y planeamos agregar más zonas.'],
  ['How do the QR codes work?', '¿Cómo funcionan los códigos QR?',
    "Point your phone's camera at a code and tap the link that appears. Printed plans include a code for every resource, so you can keep your plan on paper and still open each official website on your phone.",
    'Apunta la cámara de tu teléfono al código y toca el enlace que aparece. Los planes impresos incluyen un código por recurso, así puedes llevar tu plan en papel y abrir cada página oficial en tu teléfono.'],
  ['Can I help keep the list up to date?', '¿Puedo ayudar a mantener la lista actualizada?',
    'Yes. Use “Suggest a resource” on the Give back page. Every suggestion is reviewed by a person before anything is added.',
    'Sí. Usa «Sugerir un recurso» en la página Ayudar. Una persona revisa cada sugerencia antes de añadir algo.']
];

/* ---------- Resource catalog (reviewed manually; see README) ---------- */
const resources=[
{id:'foodbank',cat:'food',name:'Food Bank of North Alabama',esname:'Food Bank of North Alabama',desc:'Find food assistance through a network of partner pantries across North Alabama.',esdesc:'Encuentra asistencia alimentaria a través de despensas asociadas en el norte de Alabama.',area:'North Alabama',esarea:'Norte de Alabama',url:'https://foodbanknorthal.org/',terms:'food groceries hungry pantry meals comida alimentos despensa hambre grocery',elig:'Pantry requirements and availability vary. Ask the selected pantry what to bring before visiting.',eselig:'Los requisitos y disponibilidad varían. Pregunta a la despensa qué necesitas llevar antes de visitar.',steps:['Open the official site and find a partner pantry near you.','Contact the pantry to confirm hours, availability, and any documents needed.','Plan transportation before your visit.'],essteps:['Abre la página oficial y busca una despensa cercana.','Confirma horarios, disponibilidad y documentos necesarios con la despensa.','Planifica el transporte antes de tu visita.']},
{id:'orbit',cat:'transport',name:'Orbit bus service',esname:'Autobuses Orbit',desc:'Explore Huntsville bus routes, schedules, and fares to plan your next trip.',esdesc:'Consulta rutas, horarios y tarifas de autobuses en Huntsville para planificar tu viaje.',area:'Huntsville',esarea:'Huntsville',url:'https://www.huntsvilleal.gov/residents/streets/public-transportation/orbit/',terms:'ride bus transport transportation car work morning commute transporte autobus carro temprano',elig:'Public fixed-route bus service. Check current fares and whether the route and schedule work for your trip.',eselig:'Servicio de rutas fijas. Consulta tarifas actuales y confirma si la ruta y horario funcionan para tu viaje.',steps:['Check the official route map for your starting point and destination.','Confirm the schedule and fare for the day you need to travel.','Identify your stop and leave time for walking and transfers.'],essteps:['Consulta el mapa oficial para tu punto de partida y destino.','Confirma el horario y tarifa para el día de tu viaje.','Ubica tu parada y deja tiempo para caminar y hacer transbordos.']},
{id:'aidt',cat:'jobs',name:'AIDT jobs & training',esname:'Empleo y capacitación AIDT',desc:'Browse Alabama job and training opportunities, including listings by location.',esdesc:'Explora oportunidades de empleo y formación en Alabama, con búsqueda por ubicación.',area:'Alabama',esarea:'Alabama',url:'https://careers.aidt.edu/jobs',terms:'job jobs employment work training resume career trabajo empleo capacitacion ingresos income',elig:'Qualifications, locations, and application requirements vary by opening. Read each listing before applying.',eselig:'Las calificaciones, ubicaciones y requisitos varían. Lee cada anuncio antes de solicitar.',steps:['Browse openings and filter by a location you can reach.','Read the qualifications and prepare your résumé or work history.','Apply through the official listing and record your follow-up date.'],essteps:['Busca vacantes y filtra por una ubicación accesible.','Lee los requisitos y prepara tu currículum o historial laboral.','Solicita a través del anuncio oficial y anota una fecha de seguimiento.']},
{id:'housing211',cat:'housing',name:'211 housing & utility referrals',esname:'211: vivienda y servicios',desc:'Connect with a specialist or search for shelter, rent, and utility assistance in Alabama.',esdesc:'Habla con un especialista o busca ayuda con refugio, alquiler y servicios en Alabama.',area:'Alabama · Call 211',esarea:'Alabama · Llama al 211',url:'https://www.211connectsalabama.org/get-help/',phone:'211',terms:'housing rent shelter homeless bill utility electricity water eviction vivienda renta alquiler luz agua facturas',elig:'211 provides referrals. The individual assistance program determines eligibility and available funding.',eselig:'211 ofrece referencias. Cada programa determina requisitos y disponibilidad de fondos.',steps:['Call 211 or open the official guided search.','Explain your housing or utility need and ask about available local programs.','Ask the recommended provider about eligibility, documents, and next steps.'],essteps:['Llama al 211 o abre la búsqueda guiada oficial.','Explica tu necesidad y pregunta por programas locales disponibles.','Pregunta a la organización por requisitos, documentos y próximos pasos.']},
{id:'family211',cat:'family',name:'211 children & family support',esname:'211: apoyo familiar',desc:'Find referrals for childcare, Head Start, and other family support services.',esdesc:'Encuentra referencias para cuidado infantil, Head Start y otros servicios familiares.',area:'Alabama · Call 211',esarea:'Alabama · Llama al 211',url:'https://www.211connectsalabama.org/get-help/',phone:'211',terms:'child children family daycare childcare parent baby school kids familia ninos hijos cuidado infantil guarderia',elig:'Each referred program has its own requirements. Ask about costs, age limits, and availability.',eselig:'Cada programa tiene sus propios requisitos. Pregunta por costos, edades y disponibilidad.',steps:['Contact 211 and describe the type of family support you need.','Ask for nearby options and confirm ages served and any fees.','Contact the provider to check enrollment steps and availability.'],essteps:['Contacta al 211 y describe el apoyo familiar que necesitas.','Pregunta por opciones cercanas, edades y tarifas.','Confirma con el proveedor la inscripción y disponibilidad.']},
{id:'library',cat:'learning',name:'Library workforce & computer skills',esname:'Biblioteca: habilidades y empleo',desc:'Explore local computer classes and workforce development resources through HMCPL.',esdesc:'Explora clases de computación y recursos de desarrollo laboral de HMCPL.',area:'Madison County',esarea:'Condado de Madison',url:'https://www.hmcpl.org/workforce',terms:'computer internet digital library skills learning resume education classes computadora biblioteca aprender internet curriculo',elig:'Check the current class calendar for locations, registration, and any prerequisites.',eselig:'Consulta el calendario actual para ubicaciones, inscripción y requisitos.',steps:['Open the library workforce page and browse current classes.','Check the location, date, and registration requirements.','Register for a class or contact the library for assistance.'],essteps:['Abre la página de la biblioteca y busca clases actuales.','Revisa ubicación, fecha y requisitos de inscripción.','Inscríbete o contacta la biblioteca para recibir ayuda.']},
{id:'access',cat:'transport',name:'Access paratransit',esname:'Transporte adaptado Access',desc:'Review Huntsville’s specialized transportation service and application requirements.',esdesc:'Consulta el servicio de transporte especializado de Huntsville y sus requisitos.',area:'Huntsville · Eligibility applies',esarea:'Huntsville · Con requisitos',url:'https://www.huntsvilleal.gov/residents/streets/public-transportation/access/',terms:'disability disabled senior wheelchair accessible elder accessibility discapacidad silla ruedas mayor accesible',elig:'Eligibility and service-area restrictions apply. Review the official requirements and certification process.',eselig:'Existen requisitos de elegibilidad y restricciones de área. Consulta el proceso oficial de certificación.',steps:['Review the official eligibility and service-area information.','Contact Access about certification or application requirements.','Confirm reservation procedures and fares before scheduling travel.'],essteps:['Consulta información oficial de elegibilidad y área de servicio.','Pregunta a Access sobre certificación y requisitos.','Confirma reservas y tarifas antes de programar un viaje.']},
{"id": "health211", "cat": "health", "name": "Health care connections", "esname": "Conexiones de atención médica", "desc": "Find referrals for health services and insurance support through Alabama 211.", "esdesc": "Encuentra referencias de servicios de salud y apoyo con seguros mediante Alabama 211.", "url": "https://www.211connectsalabama.org/get-help/", "terms": "health healthcare insurance clinic doctor medical salud medico clinica seguro", "area": "Alabama", "esarea": "Alabama", "reviewed": "2026-10-26", "elig": "This is a referral resource. Each program sets its own eligibility, fees, and availability. Confirm directly before applying or traveling.", "eselig": "Este recurso ofrece referencias. Cada programa define requisitos, tarifas y disponibilidad. Confirma directamente antes de solicitar o viajar.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "wellness211", "cat": "health", "name": "Counseling & mental wellness", "esname": "Consejería y bienestar emocional", "desc": "Explore counseling and mental health service referrals with a 211 specialist.", "esdesc": "Explora referencias de consejería y servicios de salud mental con un especialista del 211.", "url": "https://www.211connectsalabama.org/get-help/", "terms": "counseling therapy mental wellness stress anxiety depression therapist salud mental consejeria terapia ansiedad estres", "area": "Alabama", "esarea": "Alabama", "reviewed": "2026-10-26", "elig": "This is a referral resource. Each program sets its own eligibility, fees, and availability. Confirm directly before applying or traveling.", "eselig": "Este recurso ofrece referencias. Cada programa define requisitos, tarifas y disponibilidad. Confirma directamente antes de solicitar o viajar.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "madisonlegal", "cat": "legal", "name": "Madison County Volunteer Lawyers", "esname": "Abogados voluntarios de Madison", "desc": "Review civil legal assistance options and the program’s application process.", "esdesc": "Consulta opciones de asistencia legal civil y el proceso de solicitud del programa.", "url": "https://vlpmadisoncounty.com/get-help/", "terms": "legal lawyer eviction civil tenant attorney rights abogado legal desalojo derechos inquilino", "area": "Madison County", "esarea": "Condado de Madison", "reviewed": "2026-10-26", "elig": "Civil legal assistance is subject to the program’s service areas and eligibility screening. Representation is not guaranteed.", "eselig": "La ayuda civil depende de las áreas de servicio y evaluación de elegibilidad. No se garantiza representación.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "ageline", "cat": "seniors", "name": "One Door Alabama · Aging & disability", "esname": "One Door Alabama · Mayores y discapacidad", "desc": "Connect with aging and disability resource centers for information about available programs.", "esdesc": "Conecta con centros de recursos para mayores y personas con discapacidad.", "url": "https://alabamaageline.gov/adrc/", "terms": "senior older elderly aging disability accessible caregiver homebound mayor anciano discapacidad accesibilidad cuidador", "area": "Alabama", "esarea": "Alabama", "reviewed": "2026-10-26", "elig": "This is a referral resource. Each program sets its own eligibility, fees, and availability. Confirm directly before applying or traveling.", "eselig": "Este recurso ofrece referencias. Cada programa define requisitos, tarifas y disponibilidad. Confirma directamente antes de solicitar o viajar.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "homework", "cat": "education", "name": "Homework Alabama", "esname": "Homework Alabama · Tutorías", "desc": "Explore online homework help and tutoring for school, introductory college, and adult learning.", "esdesc": "Explora ayuda escolar y tutorías en línea para escuela, cursos universitarios iniciales y adultos.", "url": "https://hmcpl.org/databases/homework-alabama", "terms": "tutor tutoring homework math english science education school college exam study student tarea tutoria matematicas ingles ciencia examen estudiar", "area": "Online · Alabama", "esarea": "En línea · Alabama", "reviewed": "2026-10-26", "elig": "Check the library’s current resource page for access instructions, supported subjects, and tutoring availability.", "eselig": "Consulta la página de la biblioteca para instrucciones de acceso, materias y disponibilidad de tutorías.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "publiccomputers", "cat": "learning", "name": "Library computers & internet", "esname": "Computadoras e internet en bibliotecas", "desc": "Find public computer access and library technology resources in Madison County.", "esdesc": "Encuentra acceso a computadoras públicas y recursos tecnológicos en Madison.", "url": "https://www.hmcpl.org/amenities/public-computers", "terms": "wifi internet computer printer printing online application computadora imprimir impresora solicitud internet", "area": "Madison County", "esarea": "Condado de Madison", "reviewed": "2026-10-26", "elig": "This is a referral resource. Each program sets its own eligibility, fees, and availability. Confirm directly before applying or traveling.", "eselig": "Este recurso ofrece referencias. Cada programa define requisitos, tarifas y disponibilidad. Confirma directamente antes de solicitar o viajar.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "clothing", "cat": "essentials", "name": "Clothing & shoes directory", "esname": "Directorio de ropa y calzado", "desc": "Browse clothing and shoe assistance listings in the Huntsville community services directory.", "esdesc": "Explora fichas de ayuda con ropa y calzado en el directorio comunitario de Huntsville.", "url": "https://alhelp.org/", "terms": "clothes clothing shoes coat hygiene toiletries ropa zapatos abrigo higiene necesidades basicas", "area": "Huntsville area", "esarea": "Área de Huntsville", "reviewed": "2026-10-26", "elig": "This is a referral resource. Each program sets its own eligibility, fees, and availability. Confirm directly before applying or traveling.", "eselig": "Este recurso ofrece referencias. Cada programa define requisitos, tarifas y disponibilidad. Confirma directamente antes de solicitar o viajar.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "veterans211", "cat": "veterans", "name": "Veteran & military family referrals", "esname": "Referencias para veteranos y familias militares", "desc": "Use Alabama 211 to find referrals for veterans, service members, and military families.", "esdesc": "Busca referencias para veteranos, militares y sus familias a través del 211.", "url": "https://www.211connectsalabama.org/get-help/", "terms": "veteran veterans military service army navy benefits veterano militar ejercito familia militar", "area": "Alabama", "esarea": "Alabama", "reviewed": "2026-10-26", "elig": "This is a referral resource. Each program sets its own eligibility, fees, and availability. Confirm directly before applying or traveling.", "eselig": "Este recurso ofrece referencias. Cada programa define requisitos, tarifas y disponibilidad. Confirma directamente antes de solicitar o viajar.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "disaster211", "cat": "essentials", "name": "Disaster recovery referrals", "esname": "Referencias de recuperación por desastres", "desc": "Ask Alabama 211 about disaster relief and community recovery resources.", "esdesc": "Pregunta al 211 por recursos de ayuda y recuperación comunitaria tras desastres.", "url": "https://www.211connectsalabama.org/get-help/", "terms": "disaster storm tornado recovery flood relief emergency supplies desastre tormenta tornado inundacion emergencia", "area": "Alabama", "esarea": "Alabama", "reviewed": "2026-10-26", "elig": "This is a referral resource. Each program sets its own eligibility, fees, and availability. Confirm directly before applying or traveling.", "eselig": "Este recurso ofrece referencias. Cada programa define requisitos, tarifas y disponibilidad. Confirma directamente antes de solicitar o viajar.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]},
{"id": "caregiver211", "cat": "seniors", "name": "Caregiver & senior support referrals", "esname": "Referencias para cuidadores y mayores", "desc": "Explore referrals for home care, respite, and older-adult support through 211.", "esdesc": "Explora referencias de cuidado en casa, descanso del cuidador y apoyo para mayores mediante el 211.", "url": "https://www.211connectsalabama.org/get-help/", "terms": "caregiver senior care respite home care older adult elderly cuidador cuidado domicilio mayores descanso", "area": "Alabama", "esarea": "Alabama", "reviewed": "2026-10-26", "elig": "This is a referral resource. Each program sets its own eligibility, fees, and availability. Confirm directly before applying or traveling.", "eselig": "Este recurso ofrece referencias. Cada programa define requisitos, tarifas y disponibilidad. Confirma directamente antes de solicitar o viajar.", "steps": ["Open the official resource and find the service that fits your need.", "Contact the provider to confirm eligibility, fees, and current availability.", "Ask what documents or next steps are needed and save your follow-up date."], "essteps": ["Abre el recurso oficial y busca el servicio adecuado.", "Confirma requisitos, tarifas y disponibilidad con el proveedor.", "Pregunta por documentos y próximos pasos y anota una fecha de seguimiento."]}
];

/* ---------- Nationwide resources (anywhere in the U.S.) ----------
   `zipUrl` builds a link that starts the search at the visitor's ZIP code.
   Reviewed 2026-12-06. */
const NAT_STEPS = ['Open the official resource and search for your area.', 'Contact the program to confirm eligibility, fees, and availability.', 'Ask what documents to bring and save your follow-up date.'];
const NAT_ESSTEPS = ['Abre el recurso oficial y busca tu zona.', 'Confirma requisitos, tarifas y disponibilidad con el programa.', 'Pregunta qué documentos llevar y anota una fecha de seguimiento.'];
const NAT_ELIG = 'This nationwide service connects you with programs near you. Each program sets its own eligibility, fees, and availability.';
const NAT_ESELIG = 'Este servicio nacional te conecta con programas cerca de ti. Cada programa define requisitos, tarifas y disponibilidad.';
const nat = o => Object.assign({ national: true, reviewed: '2026-12-06', area: 'Nationwide', esarea: 'Todo EE. UU.', elig: NAT_ELIG, eselig: NAT_ESELIG, steps: NAT_STEPS, essteps: NAT_ESSTEPS }, o);
const nationalResources = [
  nat({ id: 'nat211', cat: 'housing', name: '211 · Local help line', esname: '211 · Línea de ayuda local', phone: '211', url: 'https://211.org/',
    desc: 'Call 211 or search online to reach a local specialist for rent, utilities, food, and other needs.', esdesc: 'Llama al 211 o busca en línea para hablar con un especialista local sobre alquiler, servicios, comida y más.',
    terms: 'housing rent shelter utility bill electricity water eviction help referral vivienda alquiler renta luz agua facturas desalojo ayuda' }),
  nat({ id: 'natfindhelp', cat: 'essentials', name: 'findhelp.org · Search by ZIP', esname: 'findhelp.org · Busca por código postal', url: 'https://www.findhelp.org/', zipUrl: z => `https://www.findhelp.org/search_results/${z}`,
    desc: 'Search free and reduced-cost programs near you: food, housing, health, money, work, and more.', esdesc: 'Busca programas gratuitos o de bajo costo cerca de ti: comida, vivienda, salud, dinero, empleo y más.',
    terms: 'food pantry clothing essentials housing health money transport search directory comida ropa vivienda salud dinero transporte directorio' }),
  nat({ id: 'natfood', cat: 'food', name: 'National Hunger Hotline', esname: 'Línea Nacional contra el Hambre', phone: '1-866-348-6479', esphone: '1-877-842-6273', url: 'https://www.hungerfreeamerica.org/en-us/national-hunger-hotline',
    desc: 'Call 1-866-3-HUNGRY (English) or 1-877-8-HAMBRE (Spanish) to find food assistance near you.', esdesc: 'Llama al 1-877-8-HAMBRE (español) o 1-866-3-HUNGRY (inglés) para encontrar ayuda con alimentos cerca de ti.',
    terms: 'food groceries hungry pantry meals snap comida alimentos despensa hambre' }),
  nat({ id: 'natjobs', cat: 'jobs', name: 'American Job Centers', esname: 'Centros de Empleo (American Job Centers)', url: 'https://www.careeronestop.org/LocalHelp/AmericanJobCenters/find-american-job-centers.aspx', zipUrl: z => `https://www.careeronestop.org/LocalHelp/AmericanJobCenters/find-american-job-centers.aspx?location=${z}`,
    desc: 'Find a free job center near you for job search help, training, and résumé support (U.S. Department of Labor).', esdesc: 'Encuentra un centro de empleo gratuito cerca de ti para buscar trabajo, capacitación y ayuda con tu currículum.',
    terms: 'job jobs employment work training resume career trabajo empleo capacitacion curriculum' }),
  nat({ id: 'nathealth', cat: 'health', name: 'Community health centers', esname: 'Centros de salud comunitarios', url: 'https://findahealthcenter.hrsa.gov/',
    desc: 'Find a federally funded health center. Many charge based on what you can pay.', esdesc: 'Encuentra un centro de salud con fondos federales. Muchos cobran según lo que puedes pagar.',
    terms: 'health healthcare clinic doctor medical dental insurance salud clinica medico dentista seguro' }),
  nat({ id: 'nat988', cat: 'health', name: '988 Suicide & Crisis Lifeline', esname: '988 Línea de Prevención del Suicidio y Crisis', phone: '988', url: 'https://988lifeline.org/',
    desc: 'Free, confidential support 24/7 by call, text, or chat. Spanish available.', esdesc: 'Apoyo gratuito y confidencial 24/7 por llamada, texto o chat. Disponible en español.',
    terms: 'crisis suicide mental wellness stress anxiety depression counseling crisis suicidio salud mental ansiedad estres depresion' }),
  nat({ id: 'natlegal', cat: 'legal', name: 'LawHelp.org · Free legal aid', esname: 'LawHelp.org · Ayuda legal gratuita', url: 'https://www.lawhelp.org/',
    desc: 'Find nonprofit legal aid and know-your-rights information for your state.', esdesc: 'Encuentra ayuda legal sin fines de lucro e información sobre tus derechos en tu estado.',
    terms: 'legal lawyer eviction tenant rights attorney court abogado legal desalojo inquilino derechos corte' }),
  nat({ id: 'natbenefits', cat: 'essentials', name: 'USA.gov Benefit Finder', esname: 'Buscador de beneficios de USA.gov', url: 'https://www.usa.gov/benefit-finder',
    desc: 'Answer a few questions to see government benefits you may qualify for.', esdesc: 'Responde algunas preguntas para ver beneficios del gobierno para los que podrías calificar.',
    terms: 'benefits snap medicaid assistance money financial government beneficios ayuda dinero gobierno' }),
  nat({ id: 'natseniors', cat: 'seniors', name: 'Eldercare Locator', esname: 'Localizador de cuidado para mayores', phone: '1-800-677-1116', url: 'https://eldercare.acl.gov/',
    desc: 'Connect older adults and caregivers with local aging services.', esdesc: 'Conecta a personas mayores y cuidadores con servicios locales para mayores.',
    terms: 'senior older elderly aging caregiver disability mayor anciano cuidador discapacidad' }),
  nat({ id: 'natchild', cat: 'family', name: 'Childcare.gov', esname: 'Childcare.gov · Cuidado infantil', url: 'https://childcare.gov/',
    desc: 'Find child care options and help paying for child care in your state.', esdesc: 'Encuentra opciones de cuidado infantil y ayuda para pagarlo en tu estado.',
    terms: 'child children family daycare childcare parent kids familia ninos hijos cuidado infantil guarderia' }),
  nat({ id: 'natvets', cat: 'veterans', name: 'VA locations', esname: 'Ubicaciones del VA', url: 'https://www.va.gov/find-locations/',
    desc: 'Find VA health care, benefits offices, and Vet Centers near you.', esdesc: 'Encuentra servicios de salud, oficinas de beneficios y Vet Centers del VA cerca de ti.',
    terms: 'veteran veterans military service benefits va veterano militar beneficios' })
];
const allResources = resources.concat(nationalResources);
const findResource = id => allResources.find(r => r.id === id);

/* ---------- Regions with a hand-reviewed local list ----------
   To add a region: add its resources, then an entry here with its ZIP prefixes
   (first 3 digits) and a center point/radius for "Use my location". */
const regions = [
  { id: 'huntsville', name: 'Huntsville & North Alabama', esname: 'Huntsville y norte de Alabama', place: 'Huntsville, Alabama',
    zipPrefixes: ['357', '358'], center: [34.7304, -86.5861], radiusKm: 130, ids: resources.map(r => r.id), ai: true }
];

/* ZIP prefix (first 3 digits) → state, for labels only. */
const ZIP_STATES = [[5, 5, 'NY'], [6, 7, 'PR'], [8, 8, 'VI'], [9, 9, 'PR'], [10, 27, 'MA'], [28, 29, 'RI'], [30, 38, 'NH'], [39, 49, 'ME'], [50, 54, 'VT'], [55, 55, 'MA'], [56, 59, 'VT'],
  [60, 69, 'CT'], [70, 89, 'NJ'], [100, 149, 'NY'], [150, 196, 'PA'], [197, 199, 'DE'], [200, 200, 'DC'], [201, 201, 'VA'], [202, 205, 'DC'], [206, 219, 'MD'], [220, 246, 'VA'],
  [247, 268, 'WV'], [270, 289, 'NC'], [290, 299, 'SC'], [300, 319, 'GA'], [320, 349, 'FL'], [350, 369, 'AL'], [370, 385, 'TN'], [386, 397, 'MS'], [398, 399, 'GA'], [400, 427, 'KY'],
  [430, 459, 'OH'], [460, 479, 'IN'], [480, 499, 'MI'], [500, 528, 'IA'], [530, 549, 'WI'], [550, 567, 'MN'], [569, 569, 'DC'], [570, 577, 'SD'], [580, 588, 'ND'], [590, 599, 'MT'],
  [600, 629, 'IL'], [630, 658, 'MO'], [660, 679, 'KS'], [680, 693, 'NE'], [700, 714, 'LA'], [716, 729, 'AR'], [730, 732, 'OK'], [733, 733, 'TX'], [734, 749, 'OK'], [750, 799, 'TX'],
  [800, 816, 'CO'], [820, 831, 'WY'], [832, 838, 'ID'], [840, 847, 'UT'], [850, 865, 'AZ'], [870, 884, 'NM'], [885, 885, 'TX'], [889, 898, 'NV'], [900, 961, 'CA'], [967, 968, 'HI'],
  [969, 969, 'GU'], [970, 979, 'OR'], [980, 994, 'WA'], [995, 999, 'AK']];
const stateForZip = zip => { const p = Number(String(zip).slice(0, 3)); return (ZIP_STATES.find(([a, b]) => p >= a && p <= b) || [])[2] || ''; };
const regionForZip = zip => regions.find(r => r.zipPrefixes.some(p => String(zip).startsWith(p))) || null;
const distanceKm = ([a, b], [c, d]) => {
  const rad = x => x * Math.PI / 180, dLat = rad(c - a), dLon = rad(d - b);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

/* ---------- State & storage ---------- */
let plan = {}, category = '', query = '', view = 'discover', largeText = false;
let loc = null; // { zip, regionId, source: 'zip' | 'gps' | 'skip' } — stays on this device
let guideState = { step: 0, need: '', zip: '', schedule: 'any', selected: [] };
try {
  lang = localStorage.getItem('cb-lang') === 'es' ? 'es' : 'en';
  largeText = localStorage.getItem('cb-large') === '1';
  loc = JSON.parse(localStorage.getItem('cb-loc') || 'null');
  const saved = JSON.parse(localStorage.getItem('cb-plan') || '{}');
  for (const r of allResources) if (Array.isArray(saved[r.id])) plan[r.id] = r.steps.map((_, i) => Boolean(saved[r.id][i]));
} catch { /* storage unavailable: the app still works for this visit */ }
const urlParams = new URLSearchParams(location.search);
const urlLang = urlParams.get('lang');
if (urlLang === 'es' || urlLang === 'en') lang = urlLang;
if (/^\d{5}$/.test(urlParams.get('zip') || '')) loc = { zip: urlParams.get('zip'), regionId: regionForZip(urlParams.get('zip'))?.id || null, source: 'zip' };

const activeRegion = () => (loc && regions.find(r => r.id === loc.regionId)) || null;
const visibleResources = () => {
  const region = activeRegion();
  return region ? resources.filter(r => region.ids.includes(r.id)).concat(nationalResources) : nationalResources;
};
const resUrl = r => (r.zipUrl && loc?.zip ? r.zipUrl(loc.zip) : r.url);
const resPhone = r => (lang === 'es' && r.esphone) || r.phone;
const telHref = p => 'tel:' + p.replace(/\D/g, '');

function persist() {
  try {
    localStorage.setItem('cb-plan', JSON.stringify(plan));
    localStorage.setItem('cb-lang', lang);
    localStorage.setItem('cb-large', largeText ? '1' : '0');
    localStorage.setItem('cb-loc', JSON.stringify(loc));
  } catch {
    toast(t('Storage is unavailable. Keep this page open or print your plan.', 'No hay almacenamiento. Mantén la página abierta o imprime tu plan.'));
  }
}

/* ---------- Search ---------- */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const STOP = ['need', 'help', 'with', 'have', 'that', 'the', 'and', 'for', 'can', 'get', 'not', 'dont', 'some', 'want', 'necesito', 'ayuda', 'para', 'tengo', 'con', 'una', 'los', 'las', 'que', 'pero', 'sin'];
const searchAliases = {
  groceries: 'food pantry', ride: 'transport bus', wifi: 'internet computer', resume: 'job career', rent: 'housing tenant',
  doctor: 'health clinic', anxiety: 'mental counseling', tutor: 'homework education', ropa: 'clothing clothes', abogado: 'legal lawyer',
  tarea: 'homework tutoring', comida: 'food pantry', trabajo: 'job career', mayores: 'senior aging', alquiler: 'housing rent', tutorias: 'tutoring homework'
};
function matchScore(r, q) {
  let tokens = norm(q).split(/\W+/).filter(x => x.length > 2 && !STOP.includes(x));
  tokens = [...new Set(tokens.flatMap(x => [x, ...(searchAliases[x] || '').split(' ')]).filter(Boolean))];
  const name = norm(r.name + ' ' + r.esname), terms = norm(r.terms), desc = norm(r.desc + ' ' + r.esdesc);
  return tokens.reduce((a, x) => a + (name.includes(x) ? 4 : terms.includes(x) ? 3 : desc.includes(x) ? 1 : 0), 0);
}
const matches = (r, q) => matchScore(r, q) > 0;

/* ---------- Rendering ---------- */
function renderLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle('large-text', largeText);
  $$('[data-i]').forEach(e => { e.innerHTML = words[lang][e.dataset.i]; });
  $$('[data-ph]').forEach(e => { e.placeholder = words[lang][e.dataset.ph]; });
  $('#language').innerHTML = lang === 'es' ? 'EN / <strong>ES</strong>' : '<strong>EN</strong> / ES';
  $('#language').setAttribute('aria-label', t('Switch to Spanish', 'Cambiar a inglés'));
  $('#textsize').setAttribute('aria-pressed', String(largeText));
  $('#textsize').title = words[lang].textsize;
  $('#sort-label').textContent = t('Sort by', 'Ordenar por');
  $('#sort option[value=relevance]').textContent = t('Recommended', 'Recomendados');
  $('#sort option[value=name]').textContent = t('Name A–Z', 'Nombre A–Z');
  $('#saved-label').textContent = t('Saved only', 'Solo guardados');
  $('#try-label').textContent = t('Popular:', 'Populares:');
  $('#stat-cats').textContent = cats.length;
  $('#preplist').innerHTML = prepItems.map(([icon, en, es, den, des]) =>
    `<li><span class="icon">${svg(icon)}</span><div><strong>${t(en, es)}</strong><span>${t(den, des)}</span></div></li>`).join('');
  $('#faq-list').innerHTML = faqs.map(([qen, qes, aen, aes]) =>
    `<details><summary>${t(qen, qes)}</summary><p>${t(aen, aes)}</p></details>`).join('');
  $('#site-qr').outerHTML = `<figure class="qrframe" id="site-qr">${QR.toSVG(siteURL(), qrLabel(siteURL()))}<figcaption>${t('Point your camera here', 'Apunta tu cámara aquí')}</figcaption></figure>`;
  $$('[data-qr]').forEach(f => { f.innerHTML = QR.toSVG(f.dataset.qr, qrLabel(f.dataset.qr)) + `<figcaption>${t('Scan me', 'Escanéame')}</figcaption>`; });
  $('#sharebtn').hidden = !navigator.share;
  renderLocation(); renderCategories(); renderResources(); renderPlan();
}

/* ---------- Location: header chip, coverage notice, hero label ---------- */
function locationLabel() {
  const region = activeRegion();
  if (loc?.zip) return `${loc.zip}${stateForZip(loc.zip) ? ' · ' + stateForZip(loc.zip) : ''}`;
  if (region) return t(region.name, region.esname);
  return t('Set location', 'Tu ubicación');
}
function renderLocation() {
  const region = activeRegion();
  $('#loctext').textContent = locationLabel();
  $('#locbtn').setAttribute('aria-label', t('Location: ', 'Ubicación: ') + locationLabel() + '. ' + t('Change location', 'Cambiar ubicación'));
  $('#pilot').textContent = region ? `${region.place} · ${t('Community pilot', 'Piloto comunitario')}` : t('Nationwide services · Local pilot in Huntsville, AL', 'Servicios en todo EE. UU. · Piloto local en Huntsville, AL');
  $('#localtag').textContent = region ? t(region.name, region.esname) : loc?.zip ? t(`Nationwide · near ${loc.zip}`, `Todo EE. UU. · cerca de ${loc.zip}`) : t('Nationwide', 'Todo EE. UU.');
  $('#stat-resources').textContent = visibleResources().length;
  let notice = '';
  if (!loc || loc.source === 'skip') {
    notice = `<p><strong>${t('Add your ZIP code to see help near you.', 'Agrega tu código postal para ver ayuda cerca de ti.')}</strong> ${t('We show a local list where we have one, and nationwide services everywhere in the U.S.', 'Mostramos una lista local donde la tenemos y servicios nacionales en todo EE. UU.')}</p>
      <button class="btn primary small" data-loc>${t('Add my ZIP', 'Agregar mi código postal')}</button>`;
  } else if (!region) {
    const where = loc.zip ? `${loc.zip}${stateForZip(loc.zip) ? ' (' + stateForZip(loc.zip) + ')' : ''}` : t('your area', 'tu zona');
    notice = `<p><strong>${t(`We don't have a local list for ${where} yet.`, `Aún no tenemos una lista local para ${where}.`)}</strong> ${t('These nationwide services can connect you with help near you' + (loc.zip ? ', and some links start the search at your ZIP.' : '.'), 'Estos servicios nacionales pueden conectarte con ayuda cerca de ti' + (loc.zip ? ', y algunos enlaces buscan desde tu código postal.' : '.'))}</p>
      <div class="coverage-actions"><button class="btn outline small" data-loc>${t('Change location', 'Cambiar ubicación')}</button><button class="btn text small" data-view="give">${t('Help add your area →', 'Ayuda a agregar tu zona →')}</button></div>`;
  }
  $('#coverage').innerHTML = notice;
  $('#coverage').hidden = !notice;
}

function setLocation(next, { quiet = false } = {}) {
  loc = next;
  if (category && !visibleResources().some(r => r.cat === category)) category = '';
  persist(); renderLanguage();
  if (quiet || next.source === 'skip') return;
  const region = activeRegion();
  toast(region ? t(`Showing local help for ${region.name}.`, `Mostrando ayuda local para ${region.esname}.`)
    : t('Showing nationwide services near you.', 'Mostrando servicios nacionales cerca de ti.'));
}

function locationPrompt(first = false) {
  modal(`<span class="modaleyebrow">${first ? t('WELCOME · BIENVENIDO', 'BIENVENIDO · WELCOME') : t('YOUR LOCATION', 'TU UBICACIÓN')}</span>
    <h2 class="modal-title">${t('Where are you looking for help?', '¿Dónde buscas ayuda?')}</h2>
    <p class="modalcopy">${t('Enter your ZIP code. We’ll show local resources where we have them, and nationwide services anywhere in the U.S.', 'Escribe tu código postal. Te mostraremos recursos locales donde los tenemos y servicios nacionales en todo EE. UU.')}</p>
    <form id="locform">
      <label class="field">${t('ZIP code', 'Código postal')}
        <input id="loczip" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{5}" maxlength="5" placeholder="35801" value="${escapeHTML(loc?.zip || '')}" required></label>
      <p id="locstatus" class="hint" role="status"></p>
      <div class="modalactions">
        <button type="button" class="btn outline" id="usegps">📍 ${t('Use my location', 'Usar mi ubicación')}</button>
        <button class="btn primary" type="submit">${t('Show help near me →', 'Ver ayuda cerca de mí →')}</button>
      </div>
    </form>
    <p class="hint loc-privacy">🔒 ${t('Your ZIP and location stay on this device. Your location is compared on your device and is never sent anywhere.', 'Tu código postal y ubicación se quedan en este dispositivo. Tu ubicación se compara en tu dispositivo y nunca se envía.')}</p>
    <div class="loc-skip">
      <button class="btn text small" id="skiploc">${t('Explore without a ZIP', 'Explorar sin código postal')}</button>
      ${first ? `<button class="btn text small" id="loclang">${lang === 'en' ? 'Ver en español' : 'View in English'}</button>` : ''}
    </div>`);
  const status = msg => { $('#locstatus').textContent = msg; };
  $('#locform').onsubmit = e => {
    e.preventDefault();
    const zip = $('#loczip').value.trim();
    if (!/^\d{5}$/.test(zip)) { status(t('Please enter a 5-digit ZIP code.', 'Escribe un código postal de 5 dígitos.')); return; }
    close();
    setLocation({ zip, regionId: regionForZip(zip)?.id || null, source: 'zip' });
  };
  $('#skiploc').onclick = () => { close(); setLocation({ zip: '', regionId: null, source: 'skip' }); };
  if ($('#loclang')) $('#loclang').onclick = () => { lang = lang === 'en' ? 'es' : 'en'; persist(); renderLanguage(); locationPrompt(true); };
  $('#usegps').onclick = () => {
    if (!navigator.geolocation) { status(t('Location is not available on this device. Please enter your ZIP.', 'La ubicación no está disponible en este dispositivo. Escribe tu código postal.')); return; }
    status(t('Finding your location…', 'Buscando tu ubicación…'));
    navigator.geolocation.getCurrentPosition(pos => {
      const here = [pos.coords.latitude, pos.coords.longitude];
      const region = regions.find(r => distanceKm(here, r.center) <= r.radiusKm);
      if (region) {
        close();
        setLocation({ zip: $('#loczip')?.value.match(/^\d{5}$/) ? $('#loczip').value : '', regionId: region.id, source: 'gps' });
      } else {
        status(t('We don’t have a local list for your area yet. Enter your ZIP so nationwide links can search near you.', 'Aún no tenemos una lista local para tu zona. Escribe tu código postal para que los enlaces nacionales busquen cerca de ti.'));
        $('#loczip').focus();
      }
    }, () => status(t('We couldn’t get your location. Please enter your ZIP instead.', 'No pudimos obtener tu ubicación. Escribe tu código postal.')),
    { timeout: 10000, maximumAge: 600000 });
  };
}

function renderCategories() {
  $('#categories').innerHTML = cats.map(([id, en, es]) => {
    const n = visibleResources().filter(r => r.cat === id).length;
    if (!n) return '';
    return `<button class="category ${category === id ? 'active' : ''}" style="--c:${catColors[id]}" data-cat="${id}" aria-pressed="${category === id}">
      <span class="icon" style="--c:${catColors[id]}">${svg(id)}</span>
      <span>${t(en, es)}<small>${n} ${n === 1 ? t('resource', 'recurso') : t('resources', 'recursos')}</small></span></button>`;
  }).join('');
}

function resourceCard(r) {
  const saved = !!plan[r.id];
  return `<article class="resource" style="--c:${catColors[r.cat]}">
    <div class="cardtop"><span class="icon" style="--c:${catColors[r.cat]}">${svg(r.cat)}</span>
      <button class="save ${saved ? 'saved' : ''}" data-save="${r.id}" aria-pressed="${saved}"
        aria-label="${escapeHTML(t(saved ? 'Remove from plan' : 'Save to plan', saved ? 'Quitar del plan' : 'Guardar en el plan'))}: ${escapeHTML(t(r.name, r.esname))}">${saved ? '♥' : '♡'}</button></div>
    <span class="tag">${catName(r.cat)}${r.national ? ` <span class="natbadge">${t('Nationwide', 'Nacional')}</span>` : ''}</span>
    <h3>${t(r.name, r.esname)}</h3>
    <p>${t(r.desc, r.esdesc)}</p>
    <div class="cardfoot"><small>⌖ ${t(r.area, r.esarea)}</small>
      ${r.phone ? `<a class="badge-phone" href="${telHref(resPhone(r))}">☎ ${resPhone(r)}</a>` : ''}
      <button data-detail="${r.id}">${t('Next steps →', 'Próximos pasos →')}</button></div>
  </article>`;
}

function renderResources() {
  let list = visibleResources().filter(r => (!category || r.cat === category) && (!query || matches(r, query)) && (!$('#saved-only').checked || plan[r.id]));
  if ($('#sort').value === 'name') list.sort((a, b) => t(a.name, a.esname).localeCompare(t(b.name, b.esname)));
  else if (query) list.sort((a, b) => matchScore(b, query) - matchScore(a, query));
  $('#results-title').textContent = query ? t('Support for your search', 'Apoyo para tu búsqueda')
    : category ? catName(category) : t('A few good places to start', 'Buenos lugares para empezar');
  $('#result-count').textContent = `${list.length} ${list.length === 1 ? t('resource', 'recurso') : t('resources', 'recursos')}`;
  $('#resource-grid').innerHTML = list.length ? list.map(resourceCard).join('') : `<div class="empty">
    <h2>${t('Let’s find another path.', 'Busquemos otro camino.')}</h2>
    <p>${t('This pilot has a small resource list. Try a category, use the guided assessment, or reach a person at 211.', 'Este piloto tiene una lista pequeña. Prueba una categoría, usa la guía o contacta al 211.')}</p>
    <button class="btn primary" data-guide>${t('Get guided support →', 'Buscar apoyo guiado →')}</button>
    <a class="btn outline" href="tel:211">${t('Call 211', 'Llamar al 211')}</a></div>`;
  $('#plan-count').textContent = Object.keys(plan).length;
}

function renderPlan() {
  const saved = allResources.filter(r => plan[r.id]);
  const total = saved.reduce((a, r) => a + plan[r.id].length, 0);
  const done = saved.reduce((a, r) => a + plan[r.id].filter(Boolean).length, 0);
  const pct = total ? Math.round(done / total * 100) : 0;
  $('#progress-text').textContent = t(`${done} of ${total} steps complete`, `${done} de ${total} pasos completados`);
  $('#ring').style.setProperty('--p', pct);
  $('#ring-text').textContent = pct + '%';
  $('#plan-list').innerHTML = saved.length ? saved.map(r => `<article class="planresource" style="--c:${catColors[r.cat]}">
      <div class="planhead"><span class="icon" style="--c:${catColors[r.cat]}">${svg(r.cat)}</span>
        <div style="flex:1"><span class="tag">${catName(r.cat)}</span><h3>${t(r.name, r.esname)}</h3></div>
        <button class="btn text small" data-save="${r.id}">${t('Remove', 'Quitar')}</button></div>
      <div class="tasks">${t(r.steps, r.essteps).map((s, i) => `<label class="${plan[r.id][i] ? 'done' : ''}"><input type="checkbox" data-task="${r.id}:${i}" ${plan[r.id][i] ? 'checked' : ''}><span>${s}</span></label>`).join('')}</div>
      <div class="planbottom">
        <div style="display:flex;flex-direction:column;gap:.5rem;align-items:flex-start">
          <a class="btn outline small" href="${resUrl(r)}" target="_blank" rel="noopener">${t('Official website ↗', 'Página oficial ↗')}</a>
          ${r.phone ? `<a class="btn text small" href="${telHref(resPhone(r))}">☎ ${t('Call', 'Llamar al')} ${resPhone(r)}</a>` : ''}
        </div>
        ${qrFigure(resUrl(r), t('Scan to open', 'Escanea para abrir'), 'small')}
      </div></article>`).join('')
    : `<div class="empty"><h2>${t('Your next chapter starts here.', 'Tu nueva etapa empieza aquí.')}</h2>
      <p>${t('Save a resource with the heart button, or build a plan with the guided assessment.', 'Guarda un recurso con el corazón o crea un plan con la guía.')}</p>
      <button class="btn primary" data-guide>${t('Build my plan →', 'Crear mi plan →')}</button></div>`;
  $('#calendar').disabled = !saved.length;
  $('#print').disabled = !saved.length;
  $('#clearplan').hidden = !saved.length;
}

function setView(v) {
  view = v;
  $$('.page').forEach(e => e.classList.toggle('hidden', e.id !== v));
  $$('.navitem').forEach(e => e.classList.toggle('active', e.dataset.view === v));
  renderPlan();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

let toastTimer;
function toast(msg) {
  $('#toast').textContent = msg;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 3200);
}

function toggleSave(id) {
  if (plan[id]) delete plan[id]; else plan[id] = findResource(id).steps.map(() => false);
  persist(); renderResources(); renderPlan();
  toast(t(plan[id] ? 'Added to your plan' : 'Removed from your plan', plan[id] ? 'Añadido a tu plan' : 'Eliminado de tu plan'));
}

/* ---------- Modal ---------- */
function modal(content) {
  $('#modalcontent').innerHTML = content;
  if (!$('#modal').open) $('#modal').showModal();
  $('#modalcontent').scrollTop = 0;
}
const close = () => $('#modal').close();

function detail(id) {
  const r = findResource(id);
  const reviewed = r.reviewed || '2026-10-14';
  modal(`<span class="modaleyebrow">${catName(r.cat).toUpperCase()} · ${t('OFFICIAL SOURCE', 'FUENTE OFICIAL')}</span>
    <h2 class="modal-title">${t(r.name, r.esname)}</h2>
    <div class="detail-grid">
      <div>
        <p class="modalcopy">${t(r.desc, r.esdesc)}</p>
        <p class="hint">⌖ ${t(r.area, r.esarea)}</p>
      </div>
      <div class="detail-qr">${qrFigure(resUrl(r), '', '')}<p>${t('Scan to open the official site on your phone', 'Escanea para abrir la página oficial en tu teléfono')}</p></div>
    </div>
    <h3>${t('What to know', 'Qué debes saber')}</h3>
    <p class="modalcopy">${t(r.elig, r.eselig)}</p>
    <h3>${t('Your next steps', 'Tus próximos pasos')}</h3>
    <ol class="modalcopy">${t(r.steps, r.essteps).map(s => `<li>${s}</li>`).join('')}</ol>
    <p class="hint">${t('Official source reviewed ' + reviewed + '. Confirm details directly with the provider.', 'Fuente oficial revisada el ' + reviewed + '. Confirma los detalles con el proveedor.')}</p>
    <div class="modalactions">
      <button class="btn outline" id="detail-save">${t(plan[id] ? 'Saved to plan ✓' : 'Save to my plan', plan[id] ? 'Guardado ✓' : 'Guardar en mi plan')}</button>
      <div style="display:flex;gap:.5rem;flex-wrap:wrap">
        ${r.phone ? `<a class="btn outline" href="${telHref(resPhone(r))}">☎ ${t('Call', 'Llamar al')} ${resPhone(r)}</a>` : ''}
        <a class="btn primary" href="${resUrl(r)}" target="_blank" rel="noopener">${t('Official website ↗', 'Página oficial ↗')}</a>
      </div>
    </div>`);
  $('#detail-save').onclick = () => { if (!plan[id]) toggleSave(id); $('#detail-save').textContent = t('Saved to plan ✓', 'Guardado ✓'); };
}

/* ---------- Guided assessment (3 steps) ---------- */
function startGuide() {
  guideState = { step: 0, need: '', zip: loc?.zip || '', schedule: 'any', selected: [] };
  guide();
}
function guide() {
  const s = guideState;
  const stepbar = `<div class="steps">${[0, 1, 2].map(i => `<i class="${i <= s.step ? 'on' : ''}"></i>`).join('')}</div>`;
  if (s.step === 0) return guideStepNeed(s, stepbar);
  if (s.step === 1) return guideStepContext(s, stepbar);
  return guideStepResults(s, stepbar);
}
function guideStepNeed(s, stepbar) {
  modal(`${stepbar}<span class="modaleyebrow">${t('STEP 1 OF 3 · TELL US A LITTLE', 'PASO 1 DE 3 · CUÉNTANOS UN POCO')}</span>
    <h2 class="modal-title">${t('What’s on your mind?', '¿Qué necesitas?')}</h2>
    <p class="modalcopy">${t('You don’t need to know a program name. Describe what would help you right now.', 'No necesitas saber el nombre de un programa. Describe qué te ayudaría ahora.')}</p>
    <form id="guide-form">
      <label class="field">${t('I could use help with…', 'Me vendría bien ayuda con…')}
        <textarea id="need-input" required maxlength="800" placeholder="${t('Example: I need groceries and a ride to work.', 'Ejemplo: Necesito comida y transporte al trabajo.')}">${escapeHTML(s.need)}</textarea></label>
      <div class="chips">
        <button type="button" class="chip" data-sample="food">${t('Food & a ride', 'Comida y transporte')}</button>
        <button type="button" class="chip" data-sample="jobs">${t('Work & skills', 'Empleo y habilidades')}</button>
        <button type="button" class="chip" data-sample="housing">${t('Rent & bills', 'Alquiler y facturas')}</button>
      </div>
      <p class="hint">${t('You can use live AI in the next step. Please leave out names, account numbers, and sensitive details.', 'Puedes usar IA en vivo en el próximo paso. No incluyas nombres, números de cuenta ni datos sensibles.')}</p>
      <div class="modalactions">
        <button type="button" class="btn text" id="example">${t('Try a sample story', 'Probar un ejemplo')}</button>
        <button class="btn primary" type="submit">${t('Continue →', 'Continuar →')}</button>
      </div>
    </form>`);
  const samples = {
    food: t('I need affordable groceries and transportation to work.', 'Necesito comida económica y transporte al trabajo.'),
    jobs: t('I need a job and computer skills to improve my résumé.', 'Necesito empleo y habilidades de computación para mejorar mi currículum.'),
    housing: t('I need help with rent and electricity bills.', 'Necesito ayuda con el alquiler y las facturas de luz.')
  };
  $$('[data-sample]').forEach(b => { b.onclick = () => { $('#need-input').value = samples[b.dataset.sample]; }; });
  $('#example').onclick = () => { $('#need-input').value = t('I work early mornings, don’t have a car, and need affordable groceries.', 'Trabajo temprano, no tengo carro y necesito comida económica.'); };
  $('#guide-form').onsubmit = e => {
    e.preventDefault();
    s.need = $('#need-input').value.trim();
    if (!s.need) return;
    s.step = 1; guide();
  };
}
function guideStepContext(s, stepbar) {
  modal(`${stepbar}<span class="modaleyebrow">${t('STEP 2 OF 3 · MAKE IT PRACTICAL', 'PASO 2 DE 3 · HAGÁMOSLO PRÁCTICO')}</span>
    <h2 class="modal-title">${t('Let’s fit this to your day.', 'Adaptemos esto a tu día.')}</h2>
    <form id="context-form">
      <label class="field">${t('ZIP code', 'Código postal')}<input id="zip" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" value="${escapeHTML(s.zip)}" required></label>
      <label class="field">${t('When is it easiest to take your next step?', '¿Cuándo puedes dar tu próximo paso?')}
        <select id="schedule">
          <option value="any">${t('My schedule is flexible', 'Mi horario es flexible')}</option>
          <option value="morning">${t('Before work / early mornings', 'Antes del trabajo / temprano')}</option>
          <option value="afternoon">${t('Afternoons', 'Por la tarde')}</option>
          <option value="weekend">${t('Weekends', 'Fines de semana')}</option>
        </select></label>
      ${!loc?.zip || activeRegion()?.ai ? `<label class="ai-choice"><input id="use-ai" type="checkbox" checked><span>${t('Use live AI to understand my needs', 'Usar IA en vivo para entender mis necesidades')}
        <small>${t('Your description, ZIP, schedule, and language will be sent to OpenAI when you continue. You can uncheck this for matching on your device.', 'Tu descripción, código postal, horario e idioma se enviarán a OpenAI al continuar. Desmarca para buscar en tu dispositivo.')}</small></span></label>` : ''}
      <p class="hint">${t('Our local list covers Huntsville and North Alabama, and live AI works there. Everywhere else we suggest nationwide services. Results are not distance-ranked, and we cannot confirm hours or availability.', 'Nuestra lista local cubre Huntsville y el norte de Alabama, y la IA funciona ahí. En otras zonas sugerimos servicios nacionales. No ordenamos por distancia ni confirmamos horarios o disponibilidad.')}</p>
      <div class="modalactions">
        <button type="button" class="btn text" id="back">${t('← Back', '← Atrás')}</button>
        <button class="btn primary" type="submit">${t('Find my next steps →', 'Buscar mis próximos pasos →')}</button>
      </div>
    </form>`);
  $('#schedule').value = s.schedule;
  $('#back').onclick = () => { s.step = 0; guide(); };
  $('#context-form').onsubmit = async e => {
    e.preventDefault();
    s.zip = $('#zip').value;
    s.schedule = $('#schedule').value;
    if (s.zip !== loc?.zip) setLocation({ zip: s.zip, regionId: regionForZip(s.zip)?.id || null, source: 'zip' }, { quiet: true });
    const region = activeRegion();
    s.selected = visibleResources().filter(r => matches(r, s.need)).map(r => r.id);
    if (!s.selected.length) s.selected = region ? ['housing211', 'family211'] : ['nat211', 'natfindhelp'];
    s.ai = null; s.aiError = '';
    if ($('#use-ai')?.checked && region?.ai) {
      const submit = $('#context-form button[type=submit]');
      submit.disabled = true;
      submit.textContent = t('Finding your next steps…', 'Buscando tus próximos pasos…');
      try {
        const response = await fetch(AI_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ need: s.need, zip: s.zip, schedule: s.schedule, language: lang }),
          signal: AbortSignal.timeout(30000)
        });
        const data = await response.json();
        if (!response.ok) throw Error(data.code || 'ai_unavailable');
        if (data.mode !== 'live-ai' || !Array.isArray(data.recommendations)) throw Error('ai_unavailable');
        s.ai = data;
        s.selected = data.recommendations.map(r => r.id).filter(id => allResources.some(r => r.id === id));
        if (!s.selected.length) s.selected = ['housing211'];
      } catch (error) {
        s.aiError = error.message;
      }
    }
    if (!$('#modal').open) return;
    s.step = 2; guide();
  };
}
function guideStepResults(s, stepbar) {
  const rec = allResources.filter(r => s.selected.includes(r.id));
  const source = s.ai
    ? `<div class="ai-result"><strong>✳ ${t('Live AI · Based on reviewed resources', 'IA en vivo · Basada en recursos revisados')}</strong><p>${escapeHTML(s.ai.summary)}</p></div>`
    : s.aiError
      ? `<div class="warning">${s.aiError === 'ai_billing_required'
        ? t('Live AI is connected but the service needs API credits. These suggestions use keyword matching on this device.', 'La IA está conectada, pero el servicio necesita créditos de API. Estas sugerencias usan palabras clave en este dispositivo.')
        : t('Live AI is temporarily unavailable. These suggestions use keyword matching on this device.', 'La IA no está disponible temporalmente. Estas sugerencias usan palabras clave en este dispositivo.')}</div>`
      : `<p class="hint">${t('On-device keyword matching', 'Búsqueda por palabras clave en tu dispositivo')}</p>`;
  modal(`${stepbar}<span class="modaleyebrow">${t('STEP 3 OF 3 · A WAY FORWARD', 'PASO 3 DE 3 · UN CAMINO ADELANTE')}</span>${source}
    <h2 class="modal-title">${t('Here’s a place to start.', 'Aquí puedes empezar.')}</h2>
    <p class="modalcopy">${t('These resources may help with the needs you described. Select the ones to include in your plan.', 'Estos recursos podrían ayudarte. Selecciona los que quieres incluir en tu plan.')}</p>
    ${s.schedule !== 'any' ? `<div class="warning">${t('Your schedule matters. Contact each provider to confirm a time that works for you. Early-morning transit may not cover your start time.', 'Tu horario importa. Confirma una hora conveniente con cada organización. El transporte temprano podría no cubrir tu entrada al trabajo.')}</div>` : ''}
    ${!activeRegion() ? `<p class="warning">${t('We don’t have a local list for your ZIP yet, so these are nationwide services that can connect you with help near you. You can also call 211.', 'Aún no tenemos una lista local para tu código postal, así que estos son servicios nacionales que pueden conectarte con ayuda cerca de ti. También puedes llamar al 211.')}</p>` : ''}
    ${rec.map(r => `<div class="matchcard"><label><input type="checkbox" data-choose="${r.id}" checked><span><strong>${t(r.name, r.esname)}</strong><small>${t(r.area, r.esarea)}</small>${s.ai ? `<p class="match-reason">${escapeHTML(s.ai.recommendations.find(x => x.id === r.id)?.reason || '')}</p>` : ''}</span></label></div>`).join('')}
    ${s.ai?.caution ? `<p class="warning">${escapeHTML(s.ai.caution)}</p>` : ''}
    <p class="hint">${t('Matches are suggestions, not eligibility decisions. Your story is not saved. Checklist items stay on this device.', 'Son sugerencias, no decisiones de elegibilidad. Tu descripción no se guarda. Las tareas se guardan en este dispositivo.')}</p>
    <div class="modalactions">
      <button class="btn text" id="back">${t('← Back', '← Atrás')}</button>
      <button class="btn primary" id="finish">${t('Save my action plan →', 'Guardar mi plan →')}</button>
    </div>`);
  $('#back').onclick = () => { s.step = 1; guide(); };
  $('#finish').onclick = () => {
    const ids = $$('[data-choose]:checked').map(e => e.dataset.choose);
    if (!ids.length) { toast(t('Select at least one resource.', 'Selecciona al menos un recurso.')); return; }
    ids.forEach(id => { if (!plan[id]) plan[id] = findResource(id).steps.map(() => false); });
    persist(); renderResources(); close(); setView('plan');
    toast(t('Your next steps are ready.', 'Tus próximos pasos están listos.'));
    guideState.need = '';
  };
}

/* ---------- Tools: download, calendar, suggestion ---------- */
function download(text, name, type) {
  const u = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = u; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}
const ymd = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');

function calendar() {
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const iso = ymd(tomorrow).replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3');
  modal(`<span class="modaleyebrow">${t('ONE SMALL STEP', 'UN PEQUEÑO PASO')}</span>
    <h2 class="modal-title">${t('Make time for your next step.', 'Haz tiempo para tu próximo paso.')}</h2>
    <form id="reminderform">
      <label class="field">${t('Reminder date', 'Fecha')}<input type="date" id="reminderdate" required value="${iso}"></label>
      <p class="hint">${t('Download a calendar event and import it into your calendar. A reminder is only active after you add it. No messages are sent by this pilot.', 'Descarga e importa el evento en tu calendario. El recordatorio se activa después de añadirlo. Este piloto no envía mensajes.')}</p>
      <div class="modalactions"><span></span><button class="btn primary" type="submit">${t('Download calendar reminder', 'Descargar recordatorio')}</button></div>
    </form>`);
  $('#reminderform').onsubmit = e => {
    e.preventDefault();
    const start = new Date($('#reminderdate').value + 'T12:00:00');
    const end = new Date(start); end.setDate(end.getDate() + 1);
    const txt = allResources.filter(r => plan[r.id]).map(r => t(r.name, r.esname) + " - " + resUrl(r)).join('\n');
    const esc = s => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
    download([
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Community Bridge//Action Plan//EN', 'BEGIN:VEVENT',
      'UID:' + Date.now() + '@communitybridge',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z/, 'Z'),
      'DTSTART;VALUE=DATE:' + ymd(start), 'DTEND;VALUE=DATE:' + ymd(end),
      'SUMMARY:' + t('Community Bridge: take your next step', 'Community Bridge: da tu próximo paso'),
      'DESCRIPTION:' + esc(txt),
      'BEGIN:VALARM', 'TRIGGER:-PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:Community Bridge', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n'), 'community-bridge-reminder.ics', 'text/calendar');
    close();
    toast(t('Downloaded. Import it into your calendar.', 'Descargado. Impórtalo en tu calendario.'));
  };
}

function suggestion() {
  modal(`<span class="modaleyebrow">${t('HELP THE BRIDGE GROW', 'AYUDA A CRECER')}</span>
    <h2 class="modal-title">${t('Share a helpful resource.', 'Comparte un recurso útil.')}</h2>
    <form id="suggestform">
      <label class="field">${t('Organization name', 'Nombre de organización')}<input id="org" required maxlength="120"></label>
      <label class="field">${t('Official website', 'Página oficial')}<input id="orgurl" type="url" required placeholder="https://"></label>
      <label class="field">${t('What does it help with?', '¿Con qué ayuda?')}<textarea id="orgnotes" required maxlength="700"></textarea></label>
      <p class="hint">${t('This downloads a suggestion file you can share with the team. Nothing is submitted or added to the directory automatically.', 'Descarga un archivo para compartir con el equipo. No se envía ni publica automáticamente.')}</p>
      <div class="modalactions"><span></span><button class="btn primary" type="submit">${t('Download suggestion', 'Descargar sugerencia')}</button></div>
    </form>`);
  $('#suggestform').onsubmit = e => {
    e.preventDefault();
    download(JSON.stringify({ organization: $('#org').value, website: $('#orgurl').value, description: $('#orgnotes').value, status: 'unreviewed suggestion' }, null, 2),
      'community-bridge-resource-suggestion.json', 'application/json');
    close();
    toast(t('Suggestion downloaded.', 'Sugerencia descargada.'));
  };
}

/* ---------- Printing: plan with QR codes, and a bilingual flyer ---------- */
const brandSVG = '<span class="brandmark"><svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="13" fill="currentColor"/><path d="M10 32h28M13 31V17m22 14V17M13 19c6 0 7 10 11 10s5-10 11-10M19 26v6m10-6v6M24 28v4" stroke="white" stroke-width="2.5" stroke-linecap="round"/><circle cx="24" cy="13" r="3" fill="#f0a23b"/></svg></span>';
let printMode = '';

function renderPrintPlan() {
  const saved = allResources.filter(r => plan[r.id]);
  const date = new Date().toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  $('#printarea').innerHTML = `<div class="p-head">
      <div><h1>${t('My Community Bridge plan', 'Mi plan de Community Bridge')}</h1>
        <p>${t('Printed', 'Impreso el')} ${date} · ${t('Scan each code with your phone camera to open the official website.', 'Escanea cada código con la cámara de tu teléfono para abrir la página oficial.')}</p></div>
      <div class="p-qr">${QR.toSVG(siteURL(), qrLabel(siteURL()))}${t('Community Bridge online', 'Community Bridge en línea')}</div>
    </div>
    ${saved.map(r => `<section class="p-item"><div>
        <h2>${t(r.name, r.esname)}</h2>
        <div class="p-meta">${catName(r.cat)} · ${t(r.area, r.esarea)}${r.phone ? ' · ☎ ' + resPhone(r) : ''}<br>${resUrl(r)}</div>
        <ul>${t(r.steps, r.essteps).map((s, i) => `<li>${plan[r.id][i] ? '☑' : '☐'} ${s}</li>`).join('')}</ul>
      </div><div class="p-qrcell">${QR.toSVG(resUrl(r), qrLabel(resUrl(r)))}${t('Official website', 'Página oficial')}</div></section>`).join('')}
    <p class="p-foot">${t('Emergency: 911 · Crisis line (call or text): 988 · Local referrals: 211. Confirm hours, fees, and eligibility with each provider. Listed organizations are independent of Community Bridge.', 'Emergencias: 911 · Línea de crisis (llama o textea): 988 · Referencias locales: 211. Confirma horarios, tarifas y requisitos con cada organización. Las organizaciones son independientes de Community Bridge.')}</p>`;
}

function renderFlyer() {
  const url = siteURL().replace('?lang=es', '');
  $('#printarea').innerHTML = `<div class="flyer">${brandSVG}
    <h1>Community Bridge</h1>
    <h2>Find local support · Encuentra apoyo local</h2>
    <div class="flyer-qr">${QR.toSVG(url, qrLabel(url))}</div>
    <div class="flyer-url">${url}</div>
    <div class="flyer-cols">
      <div><h3>Scan with your phone camera</h3>Food, rides, jobs, housing, family, health, legal help and more. Local help in Huntsville &amp; North Alabama, plus nationwide services anywhere in the U.S. Free. No account needed.</div>
      <div><h3>Escanea con la cámara de tu teléfono</h3>Comida, transporte, empleo, vivienda, familia, salud, ayuda legal y más. Ayuda local en Huntsville y el norte de Alabama, y servicios nacionales en todo EE. UU. Gratis. Sin crear cuenta.</div>
    </div>
    <div class="flyer-help"><b>911</b> Emergency / Emergencias · <b>988</b> Crisis line, call or text / Línea de crisis · <b>211</b> Local referrals / Referencias locales</div>
  </div>`;
}

function printWith(mode) {
  printMode = mode;
  if (mode === 'plan') renderPrintPlan(); else renderFlyer();
  window.print();
}
window.addEventListener('beforeprint', () => {
  // Ctrl+P without a button: print the plan if there is one, otherwise the flyer.
  if (!printMode) Object.keys(plan).length ? renderPrintPlan() : renderFlyer();
});
window.addEventListener('afterprint', () => { printMode = ''; });

async function copyLink() {
  try {
    await navigator.clipboard.writeText(siteURL());
    toast(t('Link copied.', 'Enlace copiado.'));
  } catch {
    modal(`<h2 class="modal-title">${t('Share this link', 'Comparte este enlace')}</h2><div class="share-modal">${qrFigure(siteURL(), '')}<p class="modalcopy" style="word-break:break-all"><a href="${siteURL()}">${siteURL()}</a></p></div>`);
  }
}

/* ---------- Story & about ---------- */
let slide = 0;
const slides = [
  { en: ['A little help. A way forward.', 'Community Bridge makes local support easier to find and easier to act on.', 'For students, staff, families, seniors, and every neighbor.'], es: ['Un poco de ayuda. Un camino adelante.', 'Community Bridge facilita encontrar apoyo local y dar el próximo paso.', 'Para estudiantes, empleados, familias, mayores y cada vecino.'] },
  { en: ['The barrier is the next step.', 'Support can be scattered across websites, forms, and unfamiliar program names.', 'Our goal: turn a need into a clear, practical plan.'], es: ['La barrera es el próximo paso.', 'El apoyo puede estar disperso entre páginas, formularios y nombres desconocidos.', 'Nuestra meta: convertir una necesidad en un plan claro.'] },
  { en: ['Meet a neighbor.', '“I work early mornings, don’t have a car, and need affordable groceries.”', 'Watch the live demo: describe → find support → save a checklist.'], es: ['Conoce a un vecino.', '«Trabajo temprano, no tengo carro y necesito comida económica».', 'Mira la demo: describir → encontrar apoyo → guardar tareas.'] },
  { en: ['A practical first version.', 'Official resource links • English & Spanish • Optional live AI', 'Saved checklists • Printable plans with QR codes • Volunteer connections'], es: ['Una primera versión práctica.', 'Fuentes oficiales • Inglés y español • IA opcional', 'Tareas guardadas • Planes imprimibles con QR • Voluntariado'] },
  { en: ['Start local. Grow responsibly.', 'Next: provider-maintained listings and wider coverage.', 'Proposed impact measures: completed next steps, successful referrals, and time saved. No impact results claimed yet.'], es: ['Empieza local. Crece con responsabilidad.', 'Próximamente: fichas actualizadas por proveedores y más cobertura.', 'Métricas propuestas: pasos completados, referencias útiles y tiempo ahorrado. Aún no hay resultados de impacto.'] }
];
function pitch() {
  const a = slides[slide][lang];
  modal(`<span class="modaleyebrow">COMMUNITY BRIDGE · ${t('OUR STORY', 'NUESTRA IDEA')}</span>
    <div class="pitch-number">0${slide + 1}</div>
    <h2 class="modal-title">${a[0]}</h2>
    <div class="pitchpoints"><div>${a[1]}</div><div>${a[2]}</div></div>
    <div class="modalactions">
      <button class="btn text" id="prev" ${slide === 0 ? 'disabled' : ''}>${t('← Previous', '← Anterior')}</button>
      <span class="hint">${slide + 1} / ${slides.length}</span>
      <button class="btn primary" id="next">${t(slide === 2 ? 'Try the demo →' : slide === 4 ? 'Explore the app →' : 'Next →', slide === 2 ? 'Probar demo →' : slide === 4 ? 'Explorar →' : 'Siguiente →')}</button>
    </div>
    ${slide === 2 ? `<button class="btn text" id="skipdemo">${t('Continue the story →', 'Continuar la idea →')}</button>` : ''}`);
  $('#prev').onclick = () => { slide--; pitch(); };
  $('#next').onclick = () => {
    if (slide === 2) { close(); startGuide(); $('#example').click(); }
    else if (slide === 4) { close(); setView('discover'); }
    else { slide++; pitch(); }
  };
  if ($('#skipdemo')) $('#skipdemo').onclick = () => { slide++; pitch(); };
}
function about() {
  modal(`<span class="modaleyebrow">${t('TRANSPARENT BY DESIGN', 'TRANSPARENCIA DESDE EL INICIO')}</span>
    <h2 class="modal-title">${t('A working community pilot.', 'Un piloto comunitario funcional.')}</h2>
    <p class="modalcopy">${t('Community Bridge brings official resource links, bilingual navigation, and personal checklists into one place. Optional live AI interprets your description using our reviewed resource list. If AI is unavailable, the app clearly switches to on-device keyword matching.', 'Community Bridge reúne fuentes oficiales, navegación bilingüe y tareas personales. La IA opcional interpreta tu descripción con nuestra lista revisada. Si no está disponible, la aplicación lo indica y usa palabras clave en tu dispositivo.')}</p>
    <p class="modalcopy">${t('Resource information is reviewed manually. We do not confirm program eligibility, make applications, book rides, or send reminders. Saved plans stay on your device. Calendar files must be imported. Resource suggestions must be shared manually.', 'La información se revisa manualmente. No confirmamos elegibilidad, solicitamos programas, reservamos transporte ni enviamos recordatorios. Los planes se guardan en tu dispositivo. Debes importar los eventos y compartir sugerencias manualmente.')}</p>
    <p class="modalcopy">${t('With live AI enabled, your description, ZIP, schedule, and language are sent to OpenAI. The app does not save your description and requests no stored model response. Provider data-handling policies still apply. QR codes are generated on your device; no link is sent to a QR service.', 'Con IA activada, tu descripción, código postal, horario e idioma se envían a OpenAI. La aplicación no guarda tu descripción y solicita no almacenar la respuesta. Aplican las políticas de datos del proveedor. Los códigos QR se generan en tu dispositivo; ningún enlace se envía a un servicio externo.')}</p>
    <div class="modalactions"><span></span><a class="btn primary" href="https://www.211connectsalabama.org/get-help/" target="_blank" rel="noopener">${t('Talk to a person through 211 ↗', 'Hablar con una persona en 211 ↗')}</a></div>`);
}

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.view) setView(b.dataset.view);
  if (b.dataset.cat) { category = category === b.dataset.cat ? '' : b.dataset.cat; renderCategories(); renderResources(); }
  if (b.dataset.save) toggleSave(b.dataset.save);
  if (b.dataset.detail) detail(b.dataset.detail);
  if (b.hasAttribute('data-guide')) startGuide();
  if (b.hasAttribute('data-loc')) locationPrompt();
  if (b.dataset.query !== undefined) {
    category = '';
    query = t(b.dataset.query, b.dataset.esquery);
    $('#search').value = query;
    renderCategories(); renderResources();
    $('#resources').scrollIntoView({ behavior: 'smooth' });
  }
});
document.addEventListener('change', e => {
  if (!e.target.dataset.task) return;
  const [id, index] = e.target.dataset.task.split(':');
  plan[id][Number(index)] = e.target.checked;
  persist(); renderPlan();
});
$('#searchform').onsubmit = e => {
  e.preventDefault();
  query = $('#search').value.trim(); renderResources();
  $('#results-title').scrollIntoView({ behavior: 'smooth', block: 'start' });
};
$('#search').addEventListener('input', () => { query = $('#search').value.trim(); renderResources(); });
$('#sort').onchange = renderResources;
$('#saved-only').onchange = renderResources;
$('#reset').onclick = () => {
  category = ''; query = ''; $('#search').value = ''; $('#saved-only').checked = false; $('#sort').value = 'relevance';
  renderCategories(); renderResources();
};
$('#language').onclick = () => {
  lang = lang === 'en' ? 'es' : 'en';
  if (urlLang) history.replaceState(null, '', location.pathname);
  persist(); close(); renderLanguage();
};
$('#locbtn').onclick = () => locationPrompt();
$('#textsize').onclick = () => { largeText = !largeText; persist(); renderLanguage(); };
$('#start').onclick = startGuide;
$('#guided-bottom').onclick = startGuide;
$('#browse').onclick = () => $('#resources').scrollIntoView({ behavior: 'smooth' });
$('#close-modal').onclick = close;
$('#modal').addEventListener('click', e => {
  if (e.target !== $('#modal')) return;
  const r = $('#modal').getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
});
$('#print').onclick = () => printWith('plan');
$('#flyer').onclick = () => printWith('flyer');
$('#flyer2').onclick = () => printWith('flyer');
$('#copylink').onclick = copyLink;
$('#sharebtn').onclick = () => navigator.share({ title: 'Community Bridge', text: t('Find local support in Huntsville & North Alabama.', 'Encuentra apoyo local en Huntsville y el norte de Alabama.'), url: siteURL() }).catch(() => {});
$('#calendar').onclick = calendar;
$('#suggest').onclick = suggestion;
$('#pitch').onclick = () => { slide = 0; pitch(); };
$('#about').onclick = about;
$$('.brand,.footerbrand').forEach(a => { a.onclick = e => { e.preventDefault(); setView('discover'); }; });
$('#clearplan').onclick = () => {
  modal(`<h2 class="modal-title">${t('Clear your saved plan?', '¿Borrar tu plan?')}</h2>
    <p class="modalcopy">${t('This removes saved resources and completed tasks from this device.', 'Se eliminarán los recursos y tareas de este dispositivo.')}</p>
    <div class="modalactions"><button class="btn outline" id="cancelclear">${t('Keep my plan', 'Conservar mi plan')}</button><button class="btn primary" id="confirmclear">${t('Clear plan', 'Borrar plan')}</button></div>`);
  $('#cancelclear').onclick = close;
  $('#confirmclear').onclick = () => { plan = {}; persist(); renderResources(); renderPlan(); close(); };
};

renderLanguage();
// First visit: ask where the visitor is (skippable; never blocks the page).
if (!loc) setTimeout(() => { if (!$('#modal').open) locationPrompt(true); }, 400);
