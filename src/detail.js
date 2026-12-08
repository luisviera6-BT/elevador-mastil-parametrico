import { icon } from './icons.js';

export function createDetail(viewer, stage) {
  const ui = document.createElement('div');
  ui.className = 'sheave-detail is-folded';
  ui.innerHTML = `
    <article class="sheave-card" aria-label="Detalle de la polea de cabeza">
      <div class="sheave-caption"><span>Polea de cabeza</span><button type="button" class="sheave-hide" title="Ocultar detalle" aria-label="Ocultar detalle">${icon('minus', 13)}</button></div>
      <button type="button" class="sheave-preview" aria-label="Ampliar detalle de la polea" title="Ampliar detalle de la polea">
        <img alt="Polea de cabeza y cable de izaje" width="720" height="420">
        <span class="sheave-expand">${icon('full', 12)}</span>
      </button>
    </article>
    <button type="button" class="sheave-toggle" aria-label="Ver detalle de la polea">${icon('plus', 12)} Detalle de polea</button>`;
  stage.append(ui);
  const modal = document.createElement('dialog');
  modal.className = 'sheave-dialog';
  modal.setAttribute('aria-label', 'Inspección de la polea de cabeza');
  modal.innerHTML = `
    <header class="dialog-head"><h2>Polea de cabeza</h2><button type="button" class="icon-btn" aria-label="Cerrar inspección">${icon('x')}</button></header>
    <img alt="Detalle ampliado de la polea y su soporte" width="720" height="420">
    <p class="sheave-spec"></p>`;
  document.body.append(modal);

  const small = ui.querySelector('img'),
    large = modal.querySelector('img');
  const preview = ui.querySelector('.sheave-preview');
  const toggle = ui.querySelector('.sheave-toggle');
  const mobile = matchMedia('(max-width: 760px)');
  let center,
    stale = false,
    timer;
  function refresh() {
    window.clearTimeout(timer);
    if (!center || !stale) return;
    small.src = large.src = viewer.captureDetail(center);
    stale = false;
  }
  function showIfVisible() {
    if (modal.open || (!mobile.matches && !ui.classList.contains('is-folded'))) refresh();
  }
  mobile.addEventListener('change', showIfVisible);
  const open = () => {
    refresh();
    modal.showModal();
  };
  preview.addEventListener('click', open);
  ui.querySelector('.sheave-hide').addEventListener('click', () => {
    ui.classList.add('is-folded');
    toggle.focus({ preventScroll: true });
  });
  toggle.addEventListener('click', () => {
    if (mobile.matches) {
      open();
      return;
    }
    ui.classList.remove('is-folded');
    refresh();
    preview.focus({ preventScroll: true });
  });
  modal.querySelector('button').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
  return {
    update(lift, params) {
      const pulley = lift.routes.at(-1).pulleys[1];
      center = pulley.center;
      stale = true;
      window.clearTimeout(timer);
      if (small.hasAttribute('src')) timer = window.setTimeout(showIfVisible, 100);
      else showIfVisible();
      modal.querySelector('.sheave-spec').textContent =
        `Garganta Ø ${Math.round(2000 * pulley.radius)} mm  ·  Cable Ø ${params.cableDiameter} mm  ·  Aparejo ${params.reeving}:1`;
    },
    dispose() {
      window.clearTimeout(timer);
      mobile.removeEventListener('change', showIfVisible);
      modal.close();
      modal.remove();
      ui.remove();
    },
  };
}
