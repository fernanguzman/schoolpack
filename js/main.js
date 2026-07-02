/* ============================================================
   main.js — Home: lee window.SP_MODULOS y renderiza las 4 zonas
   ============================================================ */

(function () {

  function icon(name) { return `<i class="ti ti-${name}"></i>`; }
  function moduleURL(id) { return `modulos/modulo.html?id=${id}&v=3`; }

  /* ── Zona 1: pasos secuenciales ───────────────────────── */
  function renderZona1(modulos) {
    const items = modulos.filter(m => m.zona === 'ciclo-escolar')
                         .sort((a, b) => a.orden - b.orden);

    const inner = items.map((m, i) => {
      const card = `
        <a class="step-card" href="${moduleURL(m.id)}">
          <div class="step-icon-wrap">${icon(m.icono)}</div>
          <div class="step-card-text">
            <span class="step-num">Paso ${m.orden}</span>
            <h3>${m.nombre}</h3>
            <p>${m.descripcion_home || m.descripcion_corta}</p>
          </div>
        </a>`;
      return i < items.length - 1
        ? card + `<div class="step-arrow">${icon('chevron-right')}</div>`
        : card;
    }).join('');

    return `
      <section class="zone">
        <div class="container">
          <div class="zone-header">
            <div class="zone-eyebrow">Proceso anual</div>
            <h2 class="zone-title">El ciclo escolar</h2>
            <p class="zone-desc">Estos cuatro procesos se realizan en secuencia al inicio de cada año académico.</p>
          </div>
          <div class="steps-grid">${inner}</div>
        </div>
      </section>`;
  }

  /* ── Zona 2: procesos diarios ─────────────────────────── */
  function renderZona2(modulos) {
    const items = modulos.filter(m => m.zona === 'todos-los-dias')
                         .sort((a, b) => a.orden - b.orden);

    const cards = items.map(m => `
      <a class="daily-card" href="${moduleURL(m.id)}">
        <div class="daily-icon-circle">${icon(m.icono)}</div>
        <div class="daily-card-text">
          <h3>${m.nombre}</h3>
          <p>${m.descripcion_home || m.descripcion_corta}</p>
        </div>
      </a>`).join('');

    return `
      <section class="zone zone--red">
        <div class="container">
          <div class="zone-header">
            <div class="zone-eyebrow">Gestión continua</div>
            <h2 class="zone-title">Todos los días</h2>
            <p class="zone-desc">Módulos de uso recurrente durante el año escolar, sin un orden fijo entre ellos.</p>
          </div>
          <div class="daily-grid">${cards}</div>
        </div>
      </section>`;
  }

  /* ── Zona 3: servicios adicionales ───────────────────── */
  function renderZona3(modulos) {
    const items = modulos.filter(m => m.zona === 'servicios-adicionales')
                         .sort((a, b) => a.orden - b.orden);

    const cards = items.map(m => `
      <a class="service-card" href="${moduleURL(m.id)}">
        <div class="service-icon">${icon(m.icono)}</div>
        <span class="service-card-name">${m.nombre}</span>
      </a>`).join('');

    return `
      <section class="zone">
        <div class="container">
          <div class="zone-header">
            <div class="zone-eyebrow">Módulos opcionales</div>
            <h2 class="zone-title">Servicios adicionales</h2>
            <p class="zone-desc">Funcionalidades que complementan el sistema según las necesidades de cada institución.</p>
          </div>
          <div class="services-grid">${cards}</div>
        </div>
      </section>`;
  }

  /* ── Zona 4: configuración ────────────────────────────── */
  function renderZona4(modulos) {
    const items = modulos.filter(m => m.zona === 'configuracion')
                         .sort((a, b) => a.orden - b.orden);

    const cards = items.map(m => `
      <a class="config-card" href="${moduleURL(m.id)}">
        <div class="config-icon">${icon(m.icono)}</div>
        <div class="config-card-text">
          <h3>${m.nombre}</h3>
          <p>${m.descripcion_home || m.descripcion_corta}</p>
        </div>
      </a>`).join('');

    return `
      <section class="zone zone--gray">
        <div class="container">
          <div class="zone-header">
            <div class="zone-eyebrow">Administración</div>
            <h2 class="zone-title">Configuración y administración</h2>
            <p class="zone-desc">Ajustes que se realizan esporádicamente por perfiles con permisos de administración.</p>
          </div>
          <div class="config-grid">${cards}</div>
        </div>
      </section>`;
  }

  /* ── main ─────────────────────────────────────────────── */
  function render() {
    const container = document.getElementById('home-content');
    const data = window.SP_MODULOS;

    if (!data || !data.modulos) {
      container.innerHTML = `
        <div class="error-state">
          <i class="ti ti-alert-circle" style="font-size:2rem;display:block;margin-bottom:12px;color:var(--red)"></i>
          No se encontraron datos de módulos.
        </div>`;
      return;
    }

    const modulos = data.modulos;
    container.innerHTML =
      renderZona1(modulos) +
      renderZona2(modulos) +
      renderZona3(modulos) +
      renderZona4(modulos);
  }

  render();
})();
