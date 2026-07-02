/* ============================================================
   modulo.js — Página de módulo: carga datos y renderiza los 6 bloques
   ============================================================ */

(function () {

  /* ── helpers ─────────────────────────────────────────── */
  function icon(name) { return `<i class="ti ti-${name}"></i>`; }
  function qs(sel)    { return document.querySelector(sel); }

  function durLabel(min) {
    return min < 60 ? `${min} min` : `${Math.floor(min/60)}h ${min%60}min`;
  }

  function nivelLabel(n) {
    return { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' }[n] || n;
  }

  function rolLabel(r) {
    return {
      secretaria: 'Secretaría', rector: 'Rector', docente: 'Docente',
      coordinador: 'Coordinador', administrador: 'Administrador',
      'coordinador-financiero': 'Coord. financiero',
      'coordinador_financiero': 'Coord. financiero'
    }[r] || r;
  }

  function thumbURL(ytId) {
    return `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`;
  }

  function moduleURL(id) {
    return `modulo.html?id=${id}&v=3`;
  }

  /* ── leer query param ─────────────────────────────────── */
  const moduloId = new URLSearchParams(location.search).get('id');

  if (!moduloId) {
    document.body.innerHTML = '<p style="padding:40px">No se especificó un módulo. <a href="../index.html">Volver al inicio</a></p>';
    return;
  }

  /* ── cargar script de datos del módulo ────────────────── */
  function loadModuleData() {
    return new Promise((resolve, reject) => {
      if (window.SP_VIDEOS) { resolve(); return; }  // ya cargado
      const s = document.createElement('script');
      s.src = `../data/${moduloId}-data.js`;
      s.onload  = resolve;
      s.onerror = () => reject(new Error(`No se encontró data/${moduloId}-data.js`));
      document.head.appendChild(s);
    });
  }

  /* ── render Bloque 1: encabezado ─────────────────────── */
  function renderBloque1(mod) {
    qs('#mod-icon').innerHTML   = icon(mod.icono);
    qs('#mod-nombre').textContent   = mod.nombre;
    qs('#mod-intro').textContent    = mod.introduccion;
    document.title = `${mod.nombre} — Centro de Aprendizaje SchoolPack`;

    /* breadcrumb */
    qs('#bc-modulo').textContent = mod.nombre;
  }

  /* ── render Bloque 2: capacidades ────────────────────── */
  function renderBloque2(mod) {
    const grid = qs('#caps-grid');
    grid.innerHTML = (mod.capacidades || []).map(c => {
      const bulletsHTML = (c.bullets || []).map(b =>
        `<li class="cap-bullet">${icon(b.icono)}<span>${b.texto}</span></li>`
      ).join('');
      return `
      <div class="cap-card">
        <span class="cap-icon">${icon(c.icono)}</span>
        <div class="cap-text">
          <h4 class="cap-title">${c.titulo || c.texto || ''}</h4>
          ${bulletsHTML ? `<ul class="cap-bullets">${bulletsHTML}</ul>` : ''}
        </div>
      </div>`;
    }).join('');
  }

  /* ── render Bloque 3: mini-índice ─────────────────────── */
  function renderBloque3(subsecciones) {
    const wrap = qs('#mini-index');
    wrap.innerHTML = subsecciones.map(s => `
      <button class="mini-chip" data-target="#ss-${s.id}">
        ${icon('hash')} ${s.titulo}
      </button>`).join('');

    wrap.querySelectorAll('.mini-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const target = document.querySelector(chip.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        wrap.querySelectorAll('.mini-chip').forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');
      });
    });
  }

  /* ── render Bloque 4: video destacado ────────────────── */
  function renderBloque4(videos) {
    const featured = videos.find(v => v.destacado) || videos[0];
    if (!featured) { qs('#featured-section').style.display = 'none'; return; }

    qs('#featured-section').innerHTML = `
      <div class="block-eyebrow">Video destacado</div>
      <div class="featured-card" data-video-id="${featured.id}">
        <div class="featured-thumb">
          <img src="${thumbURL(featured.youtube_id)}" alt="${featured.titulo}"
               onerror="this.parentElement.style.background='var(--bg-gray-dark)'">
          <div class="featured-play-overlay">
            <div class="featured-play-btn">${icon('player-play-filled')}</div>
          </div>
          <span class="featured-badge-label">Más visto</span>
        </div>
        <div class="featured-info">
          <h3>${featured.titulo}</h3>
          <div class="panel-meta">
            <span class="badge badge--dur">${icon('clock')} ${durLabel(featured.duracion_min)}</span>
            <span class="badge badge--${featured.nivel}">${nivelLabel(featured.nivel)}</span>
            ${(featured.rol||[]).map(r=>`<span class="badge badge--rol">${rolLabel(r)}</span>`).join('')}
          </div>
          <p>${featured.descripcion || ''}</p>
        </div>
      </div>`;

    qs('#featured-section .featured-card').addEventListener('click', () => {
      PanelVideo.open(featured.id);
    });
  }

  /* ── render Bloque 5: lista de videos ────────────────── */
  function renderBloque5(videos, subsecciones) {
    const container = qs('#video-list-container');
    container.innerHTML = subsecciones.map(ss => {
      const ssVideos = videos.filter(v => v.subseccion === ss.id);
      if (!ssVideos.length) return '';

      const items = ssVideos.map(v => `
        <div class="video-item" data-video-id="${v.id}">
          <div class="vthumb">
            <img src="${thumbURL(v.youtube_id)}" alt="${v.titulo}" loading="lazy"
                 onerror="this.style.display='none'">
            <div class="vthumb-play">
              <div class="vthumb-play-icon">${icon('player-play-filled')}</div>
            </div>
          </div>
          <div class="vinfo">
            <div class="vtitle">${v.titulo}</div>
            <div class="vbadges">
              <span class="badge badge--${v.nivel}">${nivelLabel(v.nivel)}</span>
              ${(v.rol||[]).map(r=>`<span class="badge badge--rol">${rolLabel(r)}</span>`).join('')}
            </div>
          </div>
          <div class="vdur">${icon('clock')} ${durLabel(v.duracion_min)}</div>
        </div>`).join('');

      return `
        <div class="video-subsection" id="ss-${ss.id}">
          <h2 class="subsection-heading">${ss.titulo}</h2>
          <div class="video-list">${items}</div>
        </div>`;
    }).join('');

    /* bind clicks */
    container.querySelectorAll('.video-item[data-video-id]').forEach(el => {
      el.addEventListener('click', () => PanelVideo.open(el.dataset.videoId));
    });
  }

  /* ── render Bloque 6: módulos relacionados ───────────── */
  function renderBloque6(mod) {
    const allMods = window.SP_MODULOS?.modulos || [];
    const related = (mod.relacionados || [])
      .map(id => allMods.find(m => m.id === id))
      .filter(Boolean)
      .slice(0, 3);

    if (!related.length) { qs('#related-modules').style.display = 'none'; return; }

    qs('#related-modules-grid').innerHTML = related.map(rm => `
      <a class="rm-card" href="${moduleURL(rm.id)}">
        <div class="rm-icon">${icon(rm.icono)}</div>
        <div>
          <h4>${rm.nombre}</h4>
          <p>${rm.descripcion_corta}</p>
        </div>
      </a>`).join('');
  }

  /* ── inicializar panel overlay (DOM) ─────────────────── */
  function ensurePanelDOM() {
    if (document.getElementById('panel-overlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'panel-overlay';
    overlay.className = 'panel-overlay';
    const panel = document.createElement('div');
    panel.id = 'video-panel';
    panel.className = 'video-panel';
    document.body.appendChild(overlay);
    document.body.appendChild(panel);
  }

  /* ── main ─────────────────────────────────────────────── */
  async function init() {
    /* 1. obtener metadata del módulo */
    const allMods = window.SP_MODULOS?.modulos || [];
    const mod = allMods.find(m => m.id === moduloId);

    if (!mod) {
      qs('#page-content').innerHTML = `
        <div class="error-state">
          ${icon('alert-circle')}
          Módulo <strong>${moduloId}</strong> no encontrado.
          <br><a href="../index.html" style="color:var(--red)">Volver al inicio</a>
        </div>`;
      return;
    }

    /* 2. cargar videos del módulo */
    let videos = [];
    try {
      await loadModuleData();
      videos = window.SP_VIDEOS || [];
    } catch (e) {
      console.warn('Sin datos de video para este módulo:', e.message);
    }

    /* 3. derivar subsecciones (orden de aparición en los datos) */
    const seenSS = new Set();
    const subsecciones = [];
    videos.forEach(v => {
      if (!seenSS.has(v.subseccion)) {
        seenSS.add(v.subseccion);
        subsecciones.push({ id: v.subseccion, titulo: v.subseccion_titulo || v.subseccion });
      }
    });

    /* 4. inicializar panel */
    ensurePanelDOM();
    PanelVideo.setVideos(videos);

    /* 5. renderizar bloques */
    renderBloque1(mod);
    renderBloque2(mod);
    renderBloque3(subsecciones);
    renderBloque4(videos);
    renderBloque5(videos, subsecciones);
    renderBloque6(mod);

    /* 6. mostrar contenido */
    qs('#page-content').style.visibility = 'visible';
  }

  /* esperar a que SP_MODULOS esté disponible */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
