import { DEFAULT_PARAMS, PRESETS, validateParams } from './params.js';
import { calculate } from './calc.js';
import { runDiagnostics } from './qa.js';
import { buildLift } from './model/lift.js';
import { createViewer } from './viewer.js';
import { exportBOM, exportGLB, exportParameters, importParameters } from './export.js';
import { hydrateIcons, icon } from './icons.js';
import {
  $,
  fmt,
  buildControls,
  syncControls,
  renderResults,
  showEngineering,
  showGuide,
  showQA,
  toast,
} from './ui.js';
import { createDetail } from './detail.js';
import { refreshAnnotations } from './annotations.js';

const viewNames = { iso: 'Isométrica', front: 'Frente', side: 'Lateral', top: 'Planta', custom: 'Libre' };
let params, lift, calc, report, viewer, detail;
let preset = 'revj',
  basePreset = 'revj',
  direction = 1;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let onModelTab = true,
  overlayStamp = '',
  playbackStamp = '';
const menus = [
  ['export', 'export-menu'],
  ['views', 'view-menu'],
];
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));

function syncPlayback() {
  const step = Math.round(lift.travel * 1000),
    height = fmt(lift.deckHeight, 2) + ' m';
  if (playbackStamp === step + height) return;
  playbackStamp = step + height;
  $('travel').value = step;
  $('travel').style.setProperty('--progress', step / 10 + '%');
  $('travel-height').textContent = height;
  $('travel').setAttribute('aria-valuetext', height);
}

function setPlaying(value) {
  playing = value;
  $('play').innerHTML = icon(playing ? 'pause' : 'play', 16);
  $('play').title = playing ? 'Pausar simulación' : 'Reproducir simulación';
  $('play').setAttribute('aria-label', $('play').title);
  $('play-state').textContent = playing ? 'En movimiento' : 'En pausa';
}

function frame(dt) {
  if (!lift || !onModelTab) return false;
  const moving = playing && !document.hidden;
  if (moving) {
    const stroke = lift.metrics.travelMax - lift.metrics.travelMin;
    const value = lift.travel + (direction * dt * calc.speedMMin) / (60 * stroke);
    if (value >= 1 || value <= 0) direction = value >= 1 ? -1 : 1;
    lift.setTravel(clamp(value, 0, 1));
    syncPlayback();
  }
  const camera = viewer.camera,
    host = $('canvas-host');
  const stamp = [
    ...camera.matrixWorld.elements,
    ...camera.projectionMatrix.elements,
    lift.deckHeight,
    host.offsetWidth,
    host.offsetHeight,
  ].join(',');
  if (stamp !== overlayStamp) {
    refreshAnnotations(viewer, lift, params);
    overlayStamp = stamp;
  }
  return moving;
}

function apply(raw, { fit = false, id = 'custom', keepTravel = true } = {}) {
  const next = validateParams(raw);
  const nextLift = buildLift(next);
  let nextCalc, nextReport;
  try {
    if (keepTravel && lift) nextLift.setTravel(lift.travel);
    nextCalc = calculate(next, nextLift);
    nextReport = runDiagnostics(next, nextLift, nextCalc);
  } catch (error) {
    nextLift.dispose();
    throw error;
  }
  const previous = lift;
  viewer.setModel(nextLift.group, { fit: fit || !previous });
  lift = nextLift;
  params = next;
  calc = nextCalc;
  report = nextReport;
  preset = id;
  if (PRESETS[id]) basePreset = id;
  previous?.dispose();
  overlayStamp = '';
  syncControls(params, preset);
  renderResults(params, calc);
  $('mat-name').textContent =
    id === 'revj' ? 'REV J' : id === 'custom' ? 'PERSONALIZADO' : PRESETS[id].label.toLocaleUpperCase('es');
  $('call-mast-val').textContent = fmt(params.mastHeight, 1) + ' m · ' + calc.moduleCount + ' módulos';
  $('call-deck-val').textContent = fmt(params.platformWidth) + ' × ' + fmt(params.platformDepth) + ' mm';
  updateQA();
  syncPlayback();
  detail?.update(lift, params);
}

function updateQA() {
  $('qa-status').dataset.passed = report.passed;
  const passed = report.results.filter((x) => x.passed).length;
  $('qa-line').textContent = passed + '/' + report.results.length + ' comprobaciones correctas';
}

function changeParam(key, value, editing = false) {
  if (String(params[key]) === String(value)) return;
  try {
    apply({ ...params, [key]: value }, { fit: key === 'mastHeight' });
  } catch (error) {
    if (!editing) {
      toast(error.message);
      syncControls(params, preset);
    }
  }
}

function selectPreset(id) {
  if (!PRESETS[id]) return;
  apply(PRESETS[id].params, { fit: true, id, keepTravel: false });
  viewer.setView('iso');
  direction = 1;
}

function closeMenus() {
  for (const [button, menu] of menus) {
    $(menu).hidden = true;
    $(button).setAttribute('aria-expanded', 'false');
  }
}

function openDrawer(open) {
  $('config').classList.toggle('is-open', open);
  $('scrim').hidden = !open;
  $('open-config').setAttribute('aria-expanded', String(open));
  if (open) {
    $('config').setAttribute('role', 'dialog');
    $('config').setAttribute('aria-modal', 'true');
    document.body.style.overflow = 'hidden';
    $('close-config').focus();
  } else {
    $('config').removeAttribute('role');
    $('config').removeAttribute('aria-modal');
    document.body.style.overflow = '';
    $('open-config').focus({ preventScroll: true });
  }
}

function setTab(model) {
  onModelTab = model;
  $('tab-model').setAttribute('aria-selected', String(model));
  $('tab-bom').setAttribute('aria-selected', String(!model));
  $('model-content').hidden = !model;
  $('bom-content').hidden = model;
  $('views').disabled = $('fullscreen').disabled = !model;
  closeMenus();
  if (model) {
    overlayStamp = '';
    viewer.render();
  }
}

function attachParameterControls() {
  buildControls(changeParam);
  $('preset').addEventListener('change', (e) => selectPreset(e.target.value));
  $('reset').onclick = () => {
    selectPreset(basePreset);
    toast('Preset restablecido.');
  };
  $('guide').onclick = showGuide;
  $('details').onclick = () => showEngineering(calc, params);
  $('qa-status').onclick = () => showQA(window.runQA());
  $('close-dialog').onclick = () => $('dialog').close();
  $('dialog').onclick = (event) => {
    if (event.target !== $('dialog')) return;
    const box = $('dialog').getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (!inside) $('dialog').close();
  };
  $('open-config').onclick = () => openDrawer(true);
  $('close-config').onclick = $('scrim').onclick = () => openDrawer(false);
  matchMedia('(min-width:901px)').addEventListener('change', (e) => {
    if (e.matches && $('config').classList.contains('is-open')) openDrawer(false);
  });
}

function attachNavigation() {
  $('tab-model').onclick = () => setTab(true);
  $('tab-bom').onclick = () => setTab(false);
  for (const tab of [$('tab-model'), $('tab-bom')])
    tab.onkeydown = (e) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        setTab(e.key === 'Home' || (e.key !== 'End' && !onModelTab));
        $(onModelTab ? 'tab-model' : 'tab-bom').focus();
      }
    };
  for (const [button, menu] of menus)
    $(button).onclick = () => {
      const open = $(menu).hidden;
      closeMenus();
      $(menu).hidden = !open;
      $(button).setAttribute('aria-expanded', String(open));
    };
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-wrap')) closeMenus();
  });
  document.addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') {
      closeMenus();
      if ($('config').classList.contains('is-open')) openDrawer(false);
      if ($('view-panel').classList.contains('expanded')) $('view-panel').classList.remove('expanded');
    }
    if (e.key === 'Tab' && $('config').classList.contains('is-open')) {
      const first = $('close-config'),
        last = $('qa-status');
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

function attachViewerControls() {
  $('view-menu').onclick = (e) => {
    const id = e.target.closest('[data-view]')?.dataset.view;
    if (id) {
      viewer.setView(id);
      closeMenus();
      $('views').focus();
    }
  };
  $('fullscreen').onclick = async () => {
    const panel = $('view-panel');
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    if (panel.classList.contains('expanded')) {
      panel.classList.remove('expanded');
      return;
    }
    try {
      if (panel.requestFullscreen) await panel.requestFullscreen();
      else panel.classList.add('expanded');
    } catch {
      panel.classList.add('expanded');
    }
  };
  document.querySelector('.canvas-tools').onclick = (e) => {
    const b = e.target.closest('[data-tool]');
    if (!b) return;
    const action = b.dataset.tool;
    if (action === 'plus' || action === 'minus') viewer.zoomBy(action === 'plus' ? 1.24 : 1 / 1.24);
    else if (action === 'fit') viewer.fit();
    else {
      const active = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(active));
      if (action === 'grid') viewer.setGridVisible(active);
      if (action === 'tag') {
        $('annotations').hidden = !active;
        overlayStamp = '';
      }
    }
  };
  $('play').onclick = () => setPlaying(!playing);
  $('travel').oninput = (e) => {
    setPlaying(false);
    lift.setTravel(Number(e.target.value) / 1000);
    syncPlayback();
    viewer.render();
  };
}

function attachFileControls() {
  $('import').onclick = () => $('import-file').click();
  $('import-file').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const imported = validateParams(await importParameters(file));
      const match = Object.entries(PRESETS).find(([, item]) =>
        Object.keys(imported).every((k) => item.params[k] === imported[k])
      );
      apply(imported, { fit: true, id: match?.[0] || 'custom' });
      toast('Parámetros importados.');
    } catch (error) {
      toast(error.message);
    }
    e.target.value = '';
  };
  $('export-menu').onclick = async (e) => {
    const type = e.target.closest('[data-export]')?.dataset.export;
    if (!type) return;
    closeMenus();
    try {
      if (type === 'json') exportParameters(params);
      if (type === 'csv') exportBOM(calc.bom);
      if (type === 'glb') {
        toast('Preparando el modelo GLB…');
        await exportGLB(lift.group);
        toast('Modelo GLB exportado.');
      }
    } catch (error) {
      toast('Error al exportar. ' + error.message);
    }
  };
}

hydrateIcons();
try {
  viewer = createViewer($('canvas-host'), {
    onFrame: frame,
    onViewChange: (id) => {
      $('view-name').textContent = viewNames[id];
      overlayStamp = '';
    },
  });
  detail = createDetail(viewer, document.querySelector('.stage'));
  attachParameterControls();
  attachNavigation();
  attachViewerControls();
  attachFileControls();
  apply(DEFAULT_PARAMS, { id: 'revj', fit: true });
  setPlaying(playing);
  window.runQA = () => {
    report = runDiagnostics(params, lift, calc);
    updateQA();
    viewer.render();
    return report;
  };
} catch (error) {
  $('startup').hidden = false;
  $('startup').textContent =
    'No se pudo iniciar el visor 3D. Comprueba que WebGL 2 esté disponible. ' + error.message;
  console.error(error);
}
