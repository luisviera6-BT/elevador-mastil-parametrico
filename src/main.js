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
  renderHeights,
  currentState,
  showEngineering,
  showGuide,
  showQA,
  showShortcuts,
  toast,
} from './ui.js';
import { createDetail } from './detail.js';
import { refreshAnnotations } from './annotations.js';
import { createViewCube } from './viewcube.js';

const viewNames = {
  iso: 'Isométrica', front: 'Frente', side: 'Lateral', top: 'Planta', back: 'Posterior', left: 'Izquierda',
  deck: 'Plataforma', custom: 'Libre',
};
const shortcutViews = { 1: 'iso', 2: 'front', 3: 'side', 4: 'top' };
let params, lift, calc, report, viewer, detail, cube;
let preset = 'revj',
  basePreset = 'revj',
  direction = 1;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let drawerTrigger;
let onModelTab = true,
  playbackRate = Number($('playback-rate').value),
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
  // La altura actual alimenta la etiqueta del mástil y la columna «actual» del cálculo.
  calc.current = currentState(params, lift);
  renderHeights(params, calc, calc.current);
  $('call-mast-val').textContent = calc.telescopic
    ? fmt(lift.towerHeight, 1) + ' de ' + fmt(params.mastHeight, 1) + ' m · ' + calc.stageCount + ' etapas'
    : fmt(params.mastHeight, 1) + ' m · ' + calc.moduleCount + ' módulos';
}

function setPlaying(value) {
  playing = value;
  $('play').innerHTML = icon(playing ? 'pause' : 'play', 16);
  $('play').title = playing ? 'Pausar simulación' : 'Reproducir simulación';
  $('play').setAttribute('aria-label', $('play').title);
  $('play-state').textContent = playing ? 'En movimiento' : 'En pausa';
}

function frame(dt, sceneChanged) {
  if (!lift || !onModelTab) return false;
  const moving = playing && !document.hidden;
  if (moving) {
    const stroke = lift.metrics.travelMax - lift.metrics.travelMin;
    const value = lift.travel + (direction * dt * playbackRate * calc.speedMMin) / (60 * stroke);
    if (value >= 1 || value <= 0) direction = value >= 1 ? -1 : 1;
    lift.setTravel(clamp(value, 0, 1));
    syncPlayback();
  }
  if (sceneChanged) cube.update(viewer.orientation());
  if (moving || sceneChanged) {
    viewer.followPlatform(lift.deckHeight + params.guardHeight / 2000);
    refreshAnnotations(viewer, lift, params);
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
  // El encuadre reserva sitio para la torre extendida aunque el modelo se muestre retraído.
  const telescopic = next.mastMode === 'telescopic';
  const extendedTop = Math.max(
    nextLift.metrics.mastBaseHeight + next.mastHeight,
    nextLift.metrics.travelMax + next.guardHeight / 1000 + (next.showPeople ? 0.75 : 0)
  );
  const envelope = telescopic ? [
    [-next.baseWidth / 2000, extendedTop, -next.baseDepth / 2000],
    [-next.baseWidth / 2000, extendedTop, next.baseDepth / 2000],
    [next.baseWidth / 2000, extendedTop, -next.baseDepth / 2000],
    [next.baseWidth / 2000, extendedTop, next.baseDepth / 2000],
  ] : [];
  viewer.setModel(nextLift.group, { fit: fit || !previous, envelope });
  lift = nextLift;
  params = next;
  calc = nextCalc;
  report = nextReport;
  preset = id;
  if (PRESETS[id]) basePreset = id;
  previous?.dispose();
  syncControls(params, preset);
  renderResults(params, calc);
  $('mat-name').textContent =
    id === 'revj' ? 'REV J' : id === 'custom' ? 'PERSONALIZADO' : PRESETS[id].label.toLocaleUpperCase('es');
  $('call-mast-title').textContent = telescopic ? 'Mástil telescópico' : 'Mástil modular';
  playbackStamp = '';
  $('call-deck-val').textContent = fmt(params.platformWidth) + ' × ' + fmt(params.platformDepth) + ' mm';
  updateQA();
  syncPlayback();
  detail?.update(lift, params);
}

function updateQA() {
  $('qa-status').dataset.passed = report.passed;
  const passed = report.results.filter((x) => x.passed).length;
  $('qa-line').textContent = passed + '/' + report.results.length + ' controles de integridad';
}

function changeParam(key, value, editing = false) {
  if (String(params[key]) === String(value)) return;
  try {
    apply({ ...params, [key]: value }, { fit: ['mastHeight', 'mastMode', 'stageCount', 'retractedHeight'].includes(key) });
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

function openDrawer(open, trigger = $('open-config')) {
  $('config').classList.toggle('is-open', open);
  $('scrim').hidden = !open;
  $('open-config').setAttribute('aria-expanded', String(open));
  if (open) {
    drawerTrigger = trigger;
    $('config').setAttribute('role', 'dialog');
    $('config').setAttribute('aria-modal', 'true');
    document.body.style.overflow = 'hidden';
    $('close-config').focus();
  } else {
    $('config').removeAttribute('role');
    $('config').removeAttribute('aria-modal');
    document.body.style.overflow = '';
    drawerTrigger?.focus({ preventScroll: true });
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
  $('edit-criteria').onclick = (event) => {
    if (matchMedia('(max-width: 900px)').matches) openDrawer(true, event.currentTarget);
    const field = $('param-minCableFS');
    field.closest('details').open = true;
    field.focus();
  };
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
      viewer.clearSelection();
      closeMenus();
      if ($('config').classList.contains('is-open')) openDrawer(false);
      if ($('view-panel').classList.contains('expanded')) $('view-panel').classList.remove('expanded');
    }
    if (e.key === 'Tab' && $('config').classList.contains('is-open')) {
      const focusable = [...$('config').querySelectorAll('button, input, select, summary')]
        .filter((node) => !node.disabled && node.checkVisibility());
      const first = focusable[0], last = focusable.at(-1);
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
    if (action === 'plus' || action === 'minus') viewer.zoomBy(action === 'plus' ? 1.35 : 1 / 1.35);
    else if (action === 'fit') viewer.fit();
    else if (action === 'projection') viewer.setProjection(viewer.projection === 'persp' ? 'ortho' : 'persp');
    else if (action === 'section') setSection(!viewer.section.enabled);
    else if (action === 'help') showShortcuts();
    else {
      const active = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(active));
      if (action === 'grid') viewer.setGridVisible(active);
      if (action === 'tag') {
        $('annotations').hidden = !active;
        viewer.render();
      }
    }
  };
  $('pick-close').onclick = () => viewer.clearSelection();
  $('section-panel').onclick = (e) => {
    const axis = e.target.closest('[data-axis]')?.dataset.axis;
    if (axis) setSection(true, { axis });
  };
  $('section-position').oninput = (e) => setSection(true, { position: Number(e.target.value) / 100 });
  $('section-flip').onclick = () => setSection(true, { flip: !viewer.section.flip });
  $('section-close').onclick = () => {
    setSection(false);
    document.querySelector('[data-tool="section"]').focus({ preventScroll: true });
  };
  $('section-position').style.setProperty('--progress', '50%');
  document.addEventListener('keydown', viewerShortcut);
  $('play').onclick = () => setPlaying(!playing);
  $('playback-rate').onchange = (e) => {
    playbackRate = Number(e.target.value);
  };
  $('touch-orbit').onclick = (event) => {
    const button = event.currentTarget;
    const enabled = button.getAttribute('aria-pressed') === 'false';
    button.setAttribute('aria-pressed', String(enabled));
    button.querySelector('span:last-child').textContent = enabled ? 'Terminar giro' : 'Girar modelo';
    viewer.setTouchOrbit(enabled);
  };
  $('travel').oninput = (e) => {
    setPlaying(false);
    lift.setTravel(Number(e.target.value) / 1000);
    syncPlayback();
    viewer.render();
  };
}

function setSection(enabled, options = {}) {
  viewer.setSection({ ...options, enabled });
  const section = viewer.section;
  $('section-panel').hidden = !section.enabled;
  document.querySelector('[data-tool="section"]').setAttribute('aria-pressed', String(section.enabled));
  for (const button of $('section-panel').querySelectorAll('[data-axis]'))
    button.setAttribute('aria-checked', String(button.dataset.axis === section.axis));
  $('section-flip').setAttribute('aria-pressed', String(section.flip));
  const percent = Math.round(section.position * 100);
  $('section-position').value = percent;
  $('section-position').style.setProperty('--progress', percent + '%');
}

function syncProjection(mode) {
  const button = document.querySelector('[data-tool="projection"]');
  const perspective = mode === 'persp';
  button.setAttribute('aria-pressed', String(perspective));
  button.setAttribute('aria-label', perspective ? 'Cámara en perspectiva activa. Cambiar a ortográfica' : 'Cámara ortográfica activa. Cambiar a perspectiva');
}

const pieceKinds = {
  perfil: 'Perfil tubular', chapa: 'Chapa o pletina', redondo: 'Redondo macizo', equipo: 'Equipo comercial',
  cable: 'Cable de acero', figura: 'Referencia de escala', detalle: 'Detalle del modelo',
};
// Ficha de la pieza seleccionada, con su partida de la lista de materiales.
function renderPick(item) {
  $('pick-card').hidden = !item;
  if (!item) return;
  const cable = item.kind === 'cable';
  const cascade = cable && item.name.startsWith('Cable de cascada');
  const match = cable ? (cascade ? /^Cable de cascada/ : /^Cable de izaje/) : item.bomMatch;
  const row = calc.bom.find((entry) => (match ? match.test(entry.name) : entry.name === item.name));
  const rows = [['Tipo', pieceKinds[item.kind] || pieceKinds.detalle]];
  const profile = cable ? `Ø ${fmt(params.cableDiameter)} mm nominal` : item.profile;
  if (profile) rows.push([item.kind === 'equipo' || cable ? 'Dimensión' : 'Perfil', profile]);
  if (item.lengthM) rows.push(['Longitud', fmt(item.lengthM * 1000) + ' mm']);
  if (item.massKg) rows.push(['Masa', fmt(item.massKg, 2) + ' kg']);
  rows.push(['Acabado', item.materialName]);
  if (row) {
    const totals = [row.quantity + ' ud.'];
    if (row.lengthM) totals.push(fmt(row.lengthM, 2) + ' m');
    if (row.massKg) totals.push(fmt(row.massKg, 1) + ' kg');
    rows.push(['En materiales', totals.join(' · ')]);
  }
  $('pick-group').textContent = item.assembly;
  $('pick-name').textContent = cable && !cascade ? item.name.replace('Cable', 'Cable de izaje') : item.name || 'Pieza de detalle';
  $('pick-data').replaceChildren(
    ...rows.flatMap(([label, value]) => {
      const dt = document.createElement('dt'),
        dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      dd.dataset.key = label;
      return [dt, dd];
    })
  );
  const note = item.note || (row ? '' : 'Sin partida propia en la lista de materiales.');
  $('pick-note').hidden = !note;
  $('pick-note').textContent = note;
}

// Atajos del visor. No actúan mientras se escribe en un campo ni con un diálogo abierto.
function viewerShortcut(e) {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !onModelTab) return;
  if (document.querySelector('dialog[open]') || $('config').classList.contains('is-open')) return;
  const target = e.target;
  if (target.closest?.('input, select, textarea, [contenteditable="true"]')) return;
  const onControl = Boolean(target.closest?.('button, summary, a, [role="tab"]'));
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const turn = Math.PI / 12;
  const arrows = { ArrowLeft: [-turn, 0], ArrowRight: [turn, 0], ArrowUp: [0, -turn], ArrowDown: [0, turn] };
  if (key === 'f') viewer.fit();
  else if (shortcutViews[key]) viewer.setView(shortcutViews[key]);
  else if (key === 'o') viewer.setProjection('ortho');
  else if (key === 'p') viewer.setProjection('persp');
  else if (key === 's') setSection(!viewer.section.enabled);
  else if (key === '+' || key === '=') viewer.zoomBy(1.35);
  else if (key === '-') viewer.zoomBy(1 / 1.35);
  else if (key === '?' || key === 'h') showShortcuts();
  else if (key === ' ' && !onControl) setPlaying(!playing);
  else if (arrows[key] && target === viewer.canvas) viewer.rotateBy(...arrows[key]);
  else return;
  e.preventDefault();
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
    },
    onSelect: renderPick,
    onProjection: syncProjection,
  });
  cube = createViewCube($('view-cube'), (id) => viewer.setView(id));
  // Estado de cámara, selección y sección para inspección y pruebas automáticas.
  window.mastilViewer = viewer;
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
