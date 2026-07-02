/* ============================================================
   panel-video.js — Panel lateral de video
   Expone: PanelVideo.open(videoId), PanelVideo.close()
   ============================================================ */

window.PanelVideo = (function () {

  /* ── estado ──────────────────────────────────────────── */
  let _videos   = [];   // todos los videos del módulo activo
  let _current  = null; // objeto de video actualmente abierto

  /* ── helpers ─────────────────────────────────────────── */
  function icon(name) { return `<i class="ti ti-${name}"></i>`; }

  function thumbURL(youtubeId) {
    return `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`;
  }

  function durLabel(min) {
    return min < 60 ? `${min} min` : `${Math.floor(min/60)}h ${min%60}min`;
  }

  function nivelClass(nivel) {
    return `badge badge--${nivel}`;
  }

  function nivelLabel(nivel) {
    const map = { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' };
    return map[nivel] || nivel;
  }

  function rolLabel(rol) {
    const map = {
      secretaria: 'Secretaría', rector: 'Rector', docente: 'Docente',
      coordinador: 'Coordinador', administrador: 'Administrador',
      'coordinador-financiero': 'Coord. financiero'
    };
    return map[rol] || rol;
  }

  /* ── nodos del DOM ───────────────────────────────────── */
  function getOverlay() { return document.getElementById('panel-overlay'); }
  function getPanel()   { return document.getElementById('video-panel');   }

  /* ── construir HTML del panel ────────────────────────── */
  function buildPanel(video) {
    const subseccion = video.subseccion_titulo || video.subseccion;
    const moduloMeta = (window.SP_MODULOS?.modulos || []).find(m => m.id === video.modulo);
    const moduloNombre = moduloMeta ? moduloMeta.nombre : video.modulo;

    /* videos adyacentes en la misma subsección */
    const peers = _videos.filter(v => v.subseccion === video.subseccion);
    const idx   = peers.findIndex(v => v.id === video.id);
    const prev  = peers[idx - 1] || null;
    const next  = peers[idx + 1] || null;

    /* videos relacionados */
    const related = (video.relacionados || [])
      .map(rid => _videos.find(v => v.id === rid))
      .filter(Boolean)
      .slice(0, 3);

    /* badges de rol */
    const rolBadges = (video.rol || [])
      .map(r => `<span class="badge badge--rol">${rolLabel(r)}</span>`)
      .join('');

    /* puntos clave */
    const puntos = (video.puntos_clave || [])
      .map(p => `<li>${icon('check')}<span>${p}</span></li>`)
      .join('');

    /* videos relacionados */
    const relatedHTML = related.map(rv => `
      <div class="related-item" data-video-id="${rv.id}">
        <div class="related-thumb">
          <img src="${thumbURL(rv.youtube_id)}" alt="${rv.titulo}" loading="lazy"
               onerror="this.style.display='none'">
        </div>
        <div>
          <div class="related-item-title">${rv.titulo}</div>
          <div class="related-item-dur">${icon('clock')} ${durLabel(rv.duracion_min)}</div>
        </div>
      </div>`).join('');

    return `
      <!-- Encabezado -->
      <div class="panel-head">
        <div class="panel-crumb">
          <strong>${moduloNombre}</strong>
          ${subseccion ? `<span style="color:var(--border)"> · </span>${subseccion}` : ''}
        </div>
        <button class="panel-close" id="panel-close-btn" aria-label="Cerrar panel">
          ${icon('x')}
        </button>
      </div>

      <!-- Cuerpo scrollable -->
      <div class="panel-body">

        <!-- Reproductor -->
        <div class="panel-video-wrap">
          ${video.video_local
            ? `<video controls playsinline>
                <source src="../${video.video_local}" type="video/mp4">
               </video>`
            : `<iframe
                src="https://www.youtube.com/embed/${video.youtube_id}?rel=0&modestbranding=1"
                title="${video.titulo}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
               </iframe>`
          }
        </div>

        <!-- Contenido -->
        <div class="panel-content">

          <!-- Título y meta -->
          <div>
            <h2 class="panel-title">${video.titulo}</h2>
            <div class="panel-meta" style="margin-top:8px">
              <span class="badge badge--dur">${icon('clock')} ${durLabel(video.duracion_min)}</span>
              <span class="${nivelClass(video.nivel)}">${nivelLabel(video.nivel)}</span>
              ${rolBadges}
            </div>
          </div>

          <!-- Descripción -->
          ${video.descripcion ? `<p class="panel-desc">${video.descripcion}</p>` : ''}

          <!-- Puntos clave -->
          ${puntos ? `
          <div class="panel-keypoints">
            <div class="panel-keypoints-label">En este video</div>
            <ul>${puntos}</ul>
          </div>` : ''}

          <!-- Transcripción -->
          ${video.transcripcion ? `
          <div class="panel-transcript">
            <button class="panel-transcript-btn" id="transcript-toggle-btn">
              ${icon('text-caption')} Ver transcripción
            </button>
            <div class="panel-transcript-body" id="transcript-body" hidden>
              <p>${video.transcripcion.replace(/\n/g, '<br>')}</p>
            </div>
          </div>` : ''}

          <!-- Navegación anterior / siguiente -->
          <div class="panel-nav">
            <button class="panel-nav-btn prev" ${prev ? '' : 'disabled'}
              data-video-id="${prev?.id || ''}">
              ${icon('chevron-left')}
              <span>${prev ? prev.titulo : 'Sin anterior'}</span>
            </button>
            <button class="panel-nav-btn next" ${next ? '' : 'disabled'}
              data-video-id="${next?.id || ''}">
              <span>${next ? next.titulo : 'Sin siguiente'}</span>
              ${icon('chevron-right')}
            </button>
          </div>

          <!-- Videos relacionados -->
          ${relatedHTML ? `
          <div class="panel-related">
            <div class="panel-related-label">Videos relacionados</div>
            ${relatedHTML}
          </div>` : ''}

        </div>
      </div>`;
  }

  /* ── abrir ────────────────────────────────────────────── */
  function open(videoId) {
    const video = _videos.find(v => v.id === videoId);
    if (!video) { console.warn('PanelVideo: video no encontrado:', videoId); return; }

    _current = video;
    const overlay = getOverlay();
    const panel   = getPanel();

    panel.innerHTML = buildPanel(video);
    panel.scrollTop = 0;

    /* bind cierre */
    panel.querySelector('#panel-close-btn').addEventListener('click', close);
    overlay.addEventListener('click', close, { once: true });

    /* bind navegación */
    panel.querySelectorAll('.panel-nav-btn:not(:disabled)').forEach(btn => {
      btn.addEventListener('click', () => open(btn.dataset.videoId));
    });

    /* bind transcripción */
    const transcriptBtn = panel.querySelector('#transcript-toggle-btn');
    if (transcriptBtn) {
      transcriptBtn.addEventListener('click', () => {
        const body = panel.querySelector('#transcript-body');
        const open = !body.hidden;
        body.hidden = open;
        transcriptBtn.innerHTML = icon('text-caption') + (open ? ' Ver transcripción' : ' Ocultar transcripción');
      });
    }

    /* bind relacionados */
    panel.querySelectorAll('.related-item[data-video-id]').forEach(el => {
      el.addEventListener('click', () => open(el.dataset.videoId));
    });

    /* Escape para cerrar */
    document.addEventListener('keydown', _onKeydown);

    overlay.classList.add('is-open');
    panel.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  /* ── cerrar ───────────────────────────────────────────── */
  function close() {
    const overlay = getOverlay();
    const panel   = getPanel();
    overlay.classList.remove('is-open');
    panel.classList.remove('is-open');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', _onKeydown);
    /* limpiar iframe para detener reproducción */
    setTimeout(() => { panel.innerHTML = ''; }, 300);
    _current = null;
  }

  function _onKeydown(e) { if (e.key === 'Escape') close(); }

  /* ── setVideos (llamado por modulo.js) ───────────────── */
  function setVideos(arr) { _videos = arr || []; }

  /* ── API pública ─────────────────────────────────────── */
  return { open, close, setVideos };

})();
