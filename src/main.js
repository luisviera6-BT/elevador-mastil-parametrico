import { DEFAULT_PARAMS, PRESETS, validateParams } from './params.js';
import { calculate } from './calc.js';
import { runDiagnostics } from './qa.js';
import { buildLift } from './model/lift.js';
import { createViewer } from './viewer.js';
import { download, exportBOM, exportGLB, exportParameters, importParameters } from './export.js';
import { HEIGHT_MAX, HEIGHT_MIN, sizeMastForHeight } from './height.js';
import { PHASES, createSequence } from './sequence.js';
import { buildPlans, despieceCSV, sheetToSVG } from './plans.js';
import { sheetsToPDF } from './pdf.js';
import { hydrateIcons, icon } from './icons.js';
import {
  $,
  fmt,
  buildControls,
  syncControls,
  renderResults,
  renderHeights,
  syncHeight,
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
let configTrigger;
const viewPanel = $('view-panel');
const configHome = $('config').parentElement;
let tab = 'model',
  onModelTab = true,
  playbackRate = Number($('playback-rate').value),
  playbackStamp = '';
const menus = [
  ['export', 'export-menu'],
  ['views', 'view-menu'],
];
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
// Altura retraída del diseño base: límite con el que el selector de altura dimensiona las etapas.
let retractedLimit = DEFAULT_PARAMS.retractedHeight;
// Secuencia con personas: «idle» fuera de ella; «playing», «paused» o «done» mientras se muestra.
const seq = { state: 'idle', time: 0, stamp: '' };
let envelopeBase = [];
let plans = null,
  plansStale = true,
  planSheet = 0;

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
  const sequencing = seq.state === 'playing' && !document.hidden;
  if (sequencing) {
    // Las personas caminan a velocidad real; el izaje usa el multiplicador de la simulación.
    const rate = lift.sequence.stateAt(seq.time).scaled ? playbackRate : 1;
    seq.time = Math.min(lift.sequence.duration, seq.time + dt * rate);
    const state = lift.sequence.apply(seq.time);
    frameSequence(state.phase.id);
    if (state.done) seq.state = 'done';
    syncPlayback();
    renderSequence(state);
  }
  const moving = sequencing || (playing && !document.hidden);
  if (moving && !sequencing) {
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
    nextLift.sequence = createSequence(nextLift, { tripSeconds: nextCalc.tripSeconds });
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
  envelopeBase = envelope;
  framedFor = '';
  seq.state = 'idle';
  seq.time = 0;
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
  const base = PRESETS[basePreset];
  syncHeight(params, calc, { current: preset === basePreset, label: base.label, heightM: base.params.mastHeight });
  seq.stamp = '';
  renderSequence(null);
  plansStale = true;
  if (tab === 'plans') renderPlans();
}

// Preset cuyos parámetros coinciden uno a uno con los dados, o «custom».
const presetOf = (candidate) =>
  Object.entries(PRESETS).find(([, item]) => Object.keys(candidate).every((k) => item.params[k] === candidate[k]))?.[0] || 'custom';

// Selector de altura: dimensiona las etapas para la altura pedida y actualiza modelo, cálculo y planos.
function changeHeight(value, editing = false) {
  const height = Number(value);
  if (!Number.isFinite(height) || height < HEIGHT_MIN || height > HEIGHT_MAX) {
    if (!editing) {
      toast(`La altura de elevación debe estar entre ${HEIGHT_MIN} y ${HEIGHT_MAX} m.`);
      syncHeight(params, calc, { current: preset === basePreset, label: PRESETS[basePreset].label, heightM: PRESETS[basePreset].params.mastHeight });
    }
    return;
  }
  if (height === params.mastHeight) return;
  try {
    const sized = sizeMastForHeight(params, height, retractedLimit);
    apply(sized, { fit: true, id: presetOf(sized) });
  } catch (error) {
    if (!editing) toast(error.message);
  }
}

// ——— Secuencia con personas ———
const boardingEnvelope = () => {
  const x = lift.access.stepOuter + lift.access.side * 2.2;
  return [[x, 0, -0.9], [x, 0, 0.9], [x, 1.8, -0.9], [x, 1.8, 0.9]];
};
// Encuadre de la secuencia: cerca de la base mientras las personas suben o bajan (torre recogida)
// y con la torre extendida completa durante el izaje. Solo actúa si el usuario no ha movido la vista.
let framedFor = '';
function frameSequence(phaseId) {
  const riding = phaseId === 'raise' || phaseId === 'lower';
  const key = lift.group.uuid + (riding ? 'riding' : 'ground');
  if (framedFor === key) return;
  framedFor = key;
  viewer.setEnvelope(riding ? [...envelopeBase, ...boardingEnvelope()] : boardingEnvelope());
}

function renderSequence(state) {
  const sequence = lift.sequence;
  const active = seq.state !== 'idle';
  const label = { idle: 'Reproducir secuencia', playing: 'Pausar secuencia', done: 'Repetir secuencia' }[seq.state] ||
    (seq.time > 0 ? 'Continuar secuencia' : 'Reproducir secuencia');
  let status;
  if (!sequence.available) status = sequence.reason;
  else if (!active) status = 'Lista para reproducir';
  else if (seq.state === 'done') status = 'Secuencia completada · personas en el suelo';
  else {
    state ||= sequence.stateAt(seq.time);
    const riding = state.phase.id === 'raise' || state.phase.id === 'lower';
    status = `${seq.state === 'paused' ? 'En pausa · ' : ''}Fase ${state.phaseIndex + 1} de ${PHASES.length} · ${state.phase.label}` +
      (riding ? ` · piso a ${fmt(lift.deckHeight, 2)} m` : '');
  }
  const index = !active ? -1 : seq.state === 'done' ? PHASES.length : (state || sequence.stateAt(seq.time)).phaseIndex;
  const stamp = [seq.state, label, status, index].join('|');
  if (stamp === seq.stamp) return;
  seq.stamp = stamp;
  $('sequence').dataset.available = String(sequence.available);
  $('sequence').dataset.state = seq.state;
  $('sequence').dataset.phase = index >= 0 && index < PHASES.length ? PHASES[index].id : '';
  $('seq-play').disabled = !sequence.available;
  $('seq-play-text').textContent = label;
  $('seq-play').setAttribute('aria-label',
    seq.state === 'playing' ? 'Pausar secuencia' : label + ': subir personas → elevar → bajar → descender personas');
  $('seq-reset').disabled = !active;
  $('seq-status').textContent = status;
  [...$('seq-phases').children].forEach((item, i) => {
    item.dataset.state = i < index ? 'done' : i === index ? 'current' : 'pending';
    if (i === index) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
  });
}

function playSequence() {
  if (!lift.sequence.available) {
    toast(lift.sequence.reason);
    return;
  }
  if (seq.state === 'playing') {
    seq.state = 'paused';
    renderSequence();
    return;
  }
  setPlaying(false);
  if (seq.state === 'idle' || seq.state === 'done') seq.time = 0;
  seq.state = 'playing';
  const state = lift.sequence.apply(seq.time);
  frameSequence(state.phase.id);
  renderSequence(state);
  syncPlayback();
  viewer.render();
}

// Vuelve al estado de reposo: piso abajo, portillo cerrado y figuras de pie sobre la plataforma
// (si «Figuras de escala» está activo). La siguiente reproducción empieza otra vez desde el suelo.
function restartSequence() {
  if (seq.state === 'idle') return;
  lift.sequence.apply(0);
  leaveSequence();
  syncPlayback();
  refreshAnnotations(viewer, lift, params);
  viewer.render();
}

// Sale de la secuencia: portillo cerrado y figuras según «Figuras de escala».
function leaveSequence() {
  if (seq.state === 'idle') return;
  seq.state = 'idle';
  seq.time = 0;
  lift.sequence.release();
  framedFor = '';
  viewer.setEnvelope(envelopeBase);
  renderSequence(null);
  viewer.render();
}

// ——— Planos ———
const fileHeight = () => 'H' + params.mastHeight.toFixed(2) + 'm';
function planMeta() {
  const base = basePreset === 'revj' ? 'Rev J' : PRESETS[basePreset].label;
  return {
    heightM: params.mastHeight,
    date: new Date().toLocaleDateString('es-EC', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    revision: preset === basePreset ? base : base + ' · variante',
    author: 'Luis Viera',
    initials: 'LV',
  };
}

function renderPlans() {
  if (plansStale || !plans) {
    plans = buildPlans(lift, params, calc, planMeta());
    plansStale = false;
    planSheet = Math.min(planSheet, plans.sheets.length - 1);
    syncPlayback();
  }
  $('plans-sheets').replaceChildren(...plans.sheets.map((sheet, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', String(i === planSheet));
    button.dataset.sheet = i;
    button.textContent = `${sheet.number} · ${sheet.title}`;
    return button;
  }));
  const sheet = plans.sheets[planSheet];
  $('plans-sheet').innerHTML = sheetToSVG(sheet, { standalone: false });
  $('plans-sheet').dataset.height = params.mastHeight;
  $('plans-note').innerHTML =
    `Altura elegida <b style="color:inherit">${fmt(params.mastHeight, 2)} m</b> (extendida del mástil) · lámina ${sheet.number} de ${sheet.count} · A3 apaisado · escala ${sheet.scaleLabel}. ` +
    '<b>Plano preliminar — no apto para fabricación sin revisión de ingeniería.</b> Lo que el modelo no define se rotula «PENDIENTE».';
}

function attachPlans() {
  $('plans-sheets').onclick = (event) => {
    const index = event.target.closest('[data-sheet]')?.dataset.sheet;
    if (index === undefined) return;
    planSheet = Number(index);
    renderPlans();
  };
  $('plans-svg').onclick = () => {
    const sheet = plans.sheets[planSheet];
    download(new Blob([sheetToSVG(sheet)], { type: 'image/svg+xml' }), `mastil-lab-lamina-${sheet.number}-${sheet.id}-${fileHeight()}.svg`);
  };
  $('plans-pdf').onclick = () => {
    const pdf = sheetsToPDF(plans.sheets, { title: `Mástil Lab — Elevador de mástil · ${fmt(params.mastHeight, 2)} m`, author: 'Luis Viera' });
    download(new Blob([pdf], { type: 'application/pdf' }), `mastil-lab-planos-${fileHeight()}.pdf`);
  };
  $('plans-csv').onclick = () => {
    download(new Blob(['\uFEFF', despieceCSV(plans.rows, plans.meta)], { type: 'text/csv;charset=utf-8' }), `mastil-lab-despiece-${fileHeight()}.csv`);
  };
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
    // Una altura retraída fijada a mano pasa a ser el límite del selector de altura.
    if (key === 'retractedHeight') retractedLimit = params.retractedHeight;
  } catch (error) {
    if (!editing) {
      toast(error.message);
      syncControls(params, preset);
    }
  }
}

function selectPreset(id) {
  if (!PRESETS[id]) return;
  retractedLimit = PRESETS[id].params.retractedHeight;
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

function syncViewMode() {
  const expanded = viewPanel.matches('.expanded, :fullscreen');
  // La Fullscreen API solo muestra los descendientes del elemento ampliado.
  const home = expanded ? viewPanel : configHome;
  if ($('config').parentElement !== home) home.prepend($('config'));
  document.querySelector('.site-nav').inert = expanded;
  const button = $('fullscreen');
  button.title = expanded ? 'Salir de la vista ampliada' : 'Ampliar visor';
  button.setAttribute('aria-label', button.title);
  button.innerHTML = icon(expanded ? 'minimize' : 'full', 17);
}

function setExpanded(expanded) {
  viewPanel.classList.toggle('expanded', expanded);
  syncViewMode();
}

function setConfigOpen(open, trigger) {
  $('config').hidden = !open;
  for (const button of [$('open-config'), $('view-config')]) button.setAttribute('aria-expanded', String(open));
  if (open) {
    configTrigger = trigger;
    $('close-config').focus();
  } else {
    const fallback = viewPanel.matches('.expanded, :fullscreen') ? $('view-config') : $('open-config');
    (configTrigger?.checkVisibility() && !configTrigger.closest('[inert]') ? configTrigger : fallback).focus();
  }
}

const tabNames = ['model', 'bom', 'plans'];
function setTab(name) {
  tab = name;
  const model = name === 'model';
  onModelTab = model;
  for (const id of tabNames) {
    $('tab-' + id).setAttribute('aria-selected', String(id === name));
    $(id + '-content').hidden = id !== name;
  }
  $('views').disabled = !model;
  $('toggle-simulation').hidden = !model;
  $('simulation-controls').hidden = !model || $('toggle-simulation').getAttribute('aria-expanded') !== 'true';
  closeMenus();
  if (model) viewer.render();
  if (name === 'plans') renderPlans();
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
  for (const button of [$('open-config'), $('view-config')]) {
    button.onclick = () => setConfigOpen($('config').hidden, button);
  }
  $('edit-criteria').onclick = (event) => {
    setConfigOpen(true, event.currentTarget);
    const field = $('param-minCableFS');
    field.closest('details').open = true;
    field.focus();
  };
  $('close-config').onclick = () => setConfigOpen(false);
  for (const button of document.querySelectorAll('.control-strip button')) {
    const panel = $(button.getAttribute('aria-controls'));
    button.onclick = () => {
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    };
  }
}

function attachNavigation() {
  for (const id of tabNames) {
    $('tab-' + id).onclick = () => setTab(id);
    $('tab-' + id).onkeydown = (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const at = tabNames.indexOf(tab);
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabNames.length - 1
        : (at + (e.key === 'ArrowRight' ? 1 : tabNames.length - 1)) % tabNames.length;
      setTab(tabNames[next]);
      $('tab-' + tabNames[next]).focus();
    };
  }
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
      if (!$('config').hidden && $('config').contains(e.target)) setConfigOpen(false);
      else if (menus.some(([, menu]) => !$(menu).hidden)) closeMenus();
      else if (viewer.selected) viewer.clearSelection();
      else if (viewPanel.classList.contains('expanded')) setExpanded(false);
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
  document.addEventListener('fullscreenchange', syncViewMode);
  $('fullscreen').onclick = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    if (viewPanel.classList.contains('expanded')) {
      setExpanded(false);
      return;
    }
    try {
      await viewPanel.requestFullscreen();
    } catch {
      setExpanded(true);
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
  $('play').onclick = () => {
    leaveSequence();
    setPlaying(!playing);
  };
  $('seq-phases').innerHTML = PHASES.map(({ id, short }, i) => `<li data-phase="${id}" data-state="pending"><b>${i + 1}</b>${short}</li>`).join('');
  $('seq-play').onclick = playSequence;
  $('seq-reset').onclick = restartSequence;
  // El deslizador responde de inmediato; el modelo se reconstruye una vez por fotograma.
  let pendingHeight = null;
  $('height-range').oninput = (e) => {
    $('height-number').value = e.target.value;
    e.target.style.setProperty('--progress', ((e.target.value - HEIGHT_MIN) / (HEIGHT_MAX - HEIGHT_MIN)) * 100 + '%');
    if (pendingHeight === null) {
      requestAnimationFrame(() => {
        const value = pendingHeight;
        pendingHeight = null;
        changeHeight(value);
      });
    }
    pendingHeight = e.target.value;
  };
  $('height-number').oninput = (e) => {
    if (e.target.value !== '' && e.target.validity.valid) changeHeight(e.target.value, true);
  };
  $('height-number').onchange = (e) => changeHeight(e.target.value);
  document.querySelector('.height-quick').onclick = (e) => {
    const height = e.target.closest('[data-height]')?.dataset.height;
    if (height) changeHeight(height);
  };
  $('height-restore').onclick = () => {
    selectPreset(basePreset);
    toast('Diseño base restaurado: ' + PRESETS[basePreset].label + '.');
  };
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
    leaveSequence();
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
  if (document.querySelector('dialog[open]') || $('config').contains(e.target)) return;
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
  else if (key === ' ' && !onControl) {
    if (seq.state === 'playing' || seq.state === 'paused') playSequence();
    else setPlaying(!playing);
  }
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
      retractedLimit = imported.retractedHeight;
      apply(imported, { fit: true, id: presetOf(imported) });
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
  // Estado de la secuencia y de los planos para las pruebas automáticas.
  window.mastilLab = {
    sequence: () => ({
      state: seq.state, time: seq.time, duration: lift.sequence.duration ?? 0, available: lift.sequence.available,
      travel: lift.travel, deckHeight: lift.deckHeight, gate: lift.gateOpen, peopleVisible: lift.peopleVisible,
      phase: seq.state === 'idle' ? null : lift.sequence.stateAt(seq.time).phase.id,
      phases: lift.sequence.phases?.map(({ id, start, end }) => ({ id, start, end })) ?? [],
      segments: lift.sequence.segments?.map(({ kind, start, end }) => ({ kind, start, end })) ?? [],
      people: lift.people.map((figure) => ({ ...figure.pose, footY: figure.footY() })),
    }),
    // Lleva la secuencia a un instante concreto y la deja en pausa.
    seekSequence(time) {
      if (!lift.sequence.available) return false;
      seq.state = 'paused';
      seq.time = Math.max(0, Math.min(lift.sequence.duration, time));
      setPlaying(false);
      const state = lift.sequence.apply(seq.time);
      frameSequence(state.phase.id);
      renderSequence(state);
      syncPlayback();
      viewer.render();
      return true;
    },
    params: () => ({ ...params }),
    plans: () => plans && { sheets: plans.sheets.map(({ id, title, number, scaleLabel }) => ({ id, title, number, scaleLabel })), rows: plans.rows.length },
  };
  detail = createDetail(viewer, document.querySelector('.stage'));
  attachParameterControls();
  attachNavigation();
  attachViewerControls();
  attachFileControls();
  attachPlans();
  apply(DEFAULT_PARAMS, { id: 'revj', fit: true });
  setPlaying(playing);
  window.runQA = () => {
    report = runDiagnostics(params, lift, calc);
    updateQA();
    viewer.render();
    return report;
  };
  syncViewMode();
} catch (error) {
  setExpanded(false);
  $('startup').hidden = false;
  $('startup').textContent =
    'No se pudo iniciar el visor 3D. Comprueba que WebGL 2 esté disponible. ' + error.message;
  console.error(error);
}
