import * as THREE from 'three';
import { buildWorld, pickKinds } from './world.js';
import { createChefMouse } from './mouse.js';
import { onChange as onViewChange } from './view.js';

// Seitenansicht: Die Maus laeuft automatisch nach rechts. Jede Station ist ein Hindernis.
// Vor dem Hindernis bleibt sie stehen, die Fragekarte oeffnet sich (main.js / ui-card.js).
// Richtig -> passende Bewegung ueber das Hindernis, falsch -> leichter Stups und Kopfkratzen.

const RUN_SPEED = 4.6;
const MOUSE_YAW = Math.PI / 2 - 0.55;
const $ = (id) => document.getElementById(id);

export function createGame({ renderer, run, data, design, cheese, settings, audio, hooks }) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#bfe3ff', 60, 140);
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 400);
  const seed = (run.startedAt % 100000) + 7;
  const kinds = run.kinds || pickKinds(run.stations.length, seed, run.mode === 'story');
  run.kinds = kinds;
  const final = run.mode === 'story' && run.level === 5;
  const world = buildWorld(scene, {
    worldId: run.worldId,
    level: run.level,
    final,
    practice: run.mode === 'practice',
    seed,
    cheese,
    stations: run.stations.map((s, i) => ({ area: s.area, kind: kinds[i] })),
  });

  let mouse = createChefMouse(design);
  mouse.root.rotation.y = MOUSE_YAW;
  scene.add(mouse.root);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.55, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  scene.add(shadow);

  const obstacles = world.obstacles;
  const total = obstacles.length;
  // bei fortgesetztem Level: vor der aktuellen Station starten
  let idx = run.index;
  let mx = idx > 0 && obstacles[idx] ? obstacles[idx].x - 9 : 4;
  let my = 0;
  let pose = null;
  let speed = 0;
  let phase = idx > 0 ? 'run' : 'intro';
  let introT = 0;
  let script = null; // laufende Bewegungsfolge
  let waitFor = null; // { test(), then() }
  let ending = null;
  let paused = false;
  let destroyed = false;
  let raf = 0;
  let lastTick = performance.now();
  let cardOpen = false;
  let viewShift = 0;

  // ---------- Kamera und Groesse ----------
  const canvas = renderer.domElement;
  const camPos = new THREE.Vector3(world.cheeseX, 3.4, 12);
  const camLook = new THREE.Vector3(world.cheeseX, 1.6, 0);
  camera.position.copy(camPos);
  let W = 1;
  let H = 1;
  function resize() {
    W = canvas.clientWidth || 1;
    H = canvas.clientHeight || 1;
    camera.aspect = W / H;
    camera.fov = camera.aspect < 1 ? 60 : camera.aspect < 1.2 ? 55 : 42;
    camera.updateProjectionMatrix();
    renderer.setSize(W, H, false);
  }
  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  const offView = onViewChange(() => requestAnimationFrame(resize));
  resize();
  function distanceFor(width) {
    const hf = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect);
    return width / (2 * Math.tan(hf / 2));
  }

  // ---------- Bewegungsskripte ----------
  // Segment: { dur, x0, x1, y0, y1, lift (Bogenhoehe), pose, start() , end() }
  function play(segments, done) {
    script = { segs: segments, i: 0, t: 0, done };
    segments[0]?.start?.();
  }
  function runTo(x, spd = RUN_SPEED, p = null) {
    return { dur: Math.max(0.05, Math.abs(x - mx) / spd), x1: x, pose: p, runSpeed: spd };
  }
  function arc(x1, y1, lift, dur, extra = {}) {
    return { dur, x1, y1, lift, ...extra };
  }
  function stepScript(dt) {
    const s = script.segs[script.i];
    if (s.x0 == null) {
      s.x0 = mx;
      s.y0 = my;
    }
    script.t += dt;
    const k = Math.min(1, script.t / s.dur);
    mx = s.x0 + ((s.x1 ?? s.x0) - s.x0) * k;
    const yEnd = s.y1 ?? s.y0;
    my = s.y0 + (yEnd - s.y0) * k + (s.lift || 0) * 4 * k * (1 - k);
    pose = s.pose || null;
    speed = s.runSpeed ? s.runSpeed / RUN_SPEED : s.lift ? 0.6 : 0;
    if (s.pose === 'slide' && Math.random() < 0.3) world.speedLines(mx, 0.2);
    if (k >= 1) {
      s.end?.();
      if (s.lift && yEnd === 0) {
        world.dust(mx);
        audio.play('land');
      }
      script.i++;
      script.t = 0;
      if (script.i >= script.segs.length) {
        const done = script.done;
        script = null;
        pose = null;
        done?.();
      } else script.segs[script.i].start?.();
    }
  }

  function stopXFor(o) {
    if (o.kind === 'moving' || o.kind === 'boss') return o.x - o.halfW - 1.7;
    return o.x - o.halfW - 1.3;
  }

  // Bewegung ueber das Hindernis nach richtiger Antwort
  function traverse(o, done) {
    const after = o.x + o.halfW + 1.0;
    const h = o.height;
    const jumpSfx = () => audio.play('jump');
    switch (o.kind) {
      case 'jump':
        return play([runTo(stopXFor(o) + 0.5), arc(after, 0, h + 0.7, 0.75, { start: jumpSfx })], done);
      case 'double':
        return play(
          [
            runTo(stopXFor(o) + 0.4),
            arc(o.x - 0.1, h * 0.7, 0.6, 0.45, { start: jumpSfx }),
            arc(after + 0.3, 0, h * 0.3 + 0.9, 0.6, { start: () => (mouse.play('flip'), jumpSfx()) }),
          ],
          done
        );
      case 'duck':
        return play([runTo(o.x - o.halfW - 0.7), runTo(o.x + o.halfW + 0.7, 6, 'slide'), runTo(after + 0.4)], done);
      case 'climb': {
        const [a, b] = o.top || [-o.halfW + 0.3, o.halfW - 0.3];
        return play(
          [
            runTo(stopXFor(o) + 0.4),
            arc(o.x + a, h, 0.6, 0.5, { start: jumpSfx, end: () => world.dust(mx, 3) }),
            { dur: Math.max(0.2, (b - a) / RUN_SPEED), x1: o.x + b, y1: h, runSpeed: RUN_SPEED },
            arc(after + 0.3, 0, 0.5, 0.5, { start: jumpSfx }),
          ],
          done
        );
      }
      case 'gap':
        return play([runTo(o.x - o.halfW - 0.45), arc(o.x + o.halfW + 0.7, 0, 1.0, 0.6, { start: jumpSfx })], done);
      case 'moving':
        waitFor = {
          t: 0,
          test: () => o.isOpen?.(performance.now() / 1000) ?? true,
          then: () => play([runTo(after + 0.6, 9)], done),
        };
        return;
      case 'boss':
        o.open();
        audio.play('gate');
        waitFor = { t: 0, min: 1.3, test: () => true, then: () => play([runTo(after + 0.8, 6)], done) };
        return;
      default:
        return play([runTo(after)], done);
    }
  }

  // ---------- Steuerung von aussen (Fragekarte) ----------
  function arriveAt(i) {
    phase = 'question';
    speed = 0;
    obstacles[i].setActive(true);
    audio.play('ding');
    updateHud();
    hooks.onArrive(i);
  }

  function passObstacle() {
    const o = obstacles[idx];
    o.setDone();
    mouse.play('cheer');
    audio.play('correct');
    const go = () => {
      phase = 'traverse';
      traverse(o, () => {
        idx++;
        phase = 'run';
        updateHud();
      });
    };
    setTimeout(go, 450);
  }

  function bump() {
    if (script) return;
    const o = obstacles[idx];
    audio.play('wrong');
    const x0 = mx;
    play([{ dur: 0.18, x1: x0 + 0.45, runSpeed: 3 }, { dur: 0.3, x1: x0, start: () => mouse.play('bump') }], () => mouse.play('scratch'));
    o.setActive(true);
  }

  // ---------- Ende des Levels ----------
  function startEnding() {
    phase = 'ending';
    const res = hooks.onFinish();
    ending = { res, t: 0, stage: 'go' };
    const target = final ? world.gateX - 2.2 : world.cheeseX - 1.8;
    play([runTo(target)], () => {
      if (run.mode === 'practice') {
        mouse.play('cheer');
        my = 0;
        audio.play('fanfare');
        world.confetti(mx + 2, 60);
        ending.stage = 'wait';
        ending.t = 0;
      } else if (final && !res.passed) {
        mouse.setMood('sad');
        audio.play('sad');
        ending.stage = 'wait';
        ending.t = -0.8;
      } else {
        if (final) world.gate.open();
        audio.play(final ? 'gate' : 'cheese');
        play([{ dur: final ? 1.4 : 0.05, x1: mx }, runTo(world.cheeseX - 1.8, RUN_SPEED * 1.2)], () => {
          mouse.play('cheer');
          play([arc(mx, 0, 1.4, 0.7)], () => {
            mouse.setMood('eat');
            if (res.stars > 0 || final) world.confetti(world.cheeseX, final ? 200 : 90);
            audio.play('fanfare');
            showBadge(res);
            ending.stage = 'eat';
            ending.t = 0;
          });
        });
      }
    });
  }

  function showBadge(res) {
    const b = $('badge');
    const st = '★'.repeat(res.stars) + '☆'.repeat(3 - res.stars);
    b.innerHTML = `<div class="badge-title">${final ? 'Prüfung bestanden' : res.stars ? 'Käse geschafft!' : 'Angeknabbert'}</div><div class="badge-stars" aria-label="${res.stars} von 3 Sternen">${st}</div><div class="badge-note">Note ${res.grade.note}</div>`;
    b.hidden = false;
  }

  function updateEnding(dt) {
    ending.t += dt;
    if (ending.stage === 'eat') {
      const w = world.cheese?.userData.wedge;
      if (w) w.scale.setScalar(Math.max(0.75, 1 - ending.t * 0.06));
      if (ending.t > 3.2) done();
    } else if (ending.stage === 'wait' && ending.t > 2.2) done();
  }
  function done() {
    if (ending.done) return;
    ending.done = true;
    hooks.onEnd(ending.res);
  }

  // ---------- HUD ----------
  function updateHud() {
    hooks.onHud?.({ index: Math.min(idx, total - 1), done: idx, total, area: world.areas.find((a) => mx >= a.x0 && mx < a.x1)?.name || '' });
    const frac = Math.min(1, Math.max(0, mx / (world.cheeseX - 2)));
    const fill = $('hud-progress-fill');
    if (fill) fill.style.width = `${frac * 100}%`;
    const mi = $('hud-mouse-icon');
    if (mi) mi.style.left = `${frac * 100}%`;
  }

  // ---------- Hauptschleife ----------
  const tmp = new THREE.Vector3();
  function frame() {
    if (destroyed) return;
    raf = requestAnimationFrame(frame);
    const now = performance.now();
    const dt = Math.min(0.05, (now - lastTick) / 1000);
    lastTick = now;
    if (document.hidden) return; // im Hintergrund nichts berechnen
    if (!paused) step(dt, now / 1000);
    renderer.render(scene, camera);
  }

  function step(dt, t) {
    if (phase === 'intro') {
      introT += dt;
      if (introT > 3) phase = 'run';
    } else if (script) stepScript(dt);
    else if (waitFor) {
      waitFor.t += dt;
      if (waitFor.t >= (waitFor.min || 0) && (waitFor.test() || waitFor.t > 4)) {
        const w = waitFor;
        waitFor = null;
        w.then();
      }
    } else if (phase === 'run') {
      const o = obstacles[idx];
      const target = o ? stopXFor(o) : null;
      if (o && mx >= target - 0.01) {
        mx = target;
        arriveAt(idx);
      } else if (!o) {
        startEnding();
      } else {
        mx = Math.min(target, mx + RUN_SPEED * dt);
        speed = 1;
      }
    } else if (phase === 'ending') {
      if (!script) updateEnding(dt);
    }
    if (phase === 'question' && !script) speed = 0;

    mouse.root.position.set(mx, my, 0);
    mouse.update(dt, t, phase === 'question' && !script ? 0 : speed, my > 0.05 && pose !== 'slide', pose);
    shadow.position.x = mx;
    const groundY = groundAt(mx);
    shadow.position.y = groundY + 0.02;
    const s = Math.max(0.35, 1 - (my - groundY) * 0.35);
    shadow.scale.setScalar(s);
    shadow.material.opacity = 0.25 * s;

    world.update(t, dt, mx);

    // Kamera: Hochformat weiter weg; Karte offen -> Szene verschieben, damit die Maus sichtbar bleibt
    const portrait = camera.aspect < 1;
    const lead = portrait ? 2.3 : 2.8;
    let cx = mx + lead;
    let cy = (portrait ? 4.4 : 3.3) + my * 0.25;
    let cz = portrait ? Math.max(11, distanceFor(8.5)) : 11;
    let lx = mx + lead;
    const ly = portrait ? 2.9 : 2.35;
    if (phase === 'intro') {
      const k = Math.min(1, introT / 2.6);
      const e = k * k * (3 - 2 * k);
      cx = lx = world.cheeseX + (mx + lead - world.cheeseX) * e;
    } else if (phase === 'ending' || idx >= total) {
      const goal = final ? world.gateX : world.cheeseX - 3;
      if (mx > goal - 8) {
        cx = lx = (Math.min(mx, goal) + world.cheeseX + 1) / 2;
        cz = portrait ? Math.max(15, distanceFor(14.5)) : 15;
        cy = portrait ? 5 : 3.9;
      }
    }
    tmp.set(cx, cy, cz);
    camPos.lerp(tmp, phase === 'intro' ? 1 : Math.min(1, dt * 4));
    tmp.set(lx, ly, 0);
    camLook.lerp(tmp, phase === 'intro' ? 1 : Math.min(1, dt * 4));
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    const want = cardOpen ? 1 : 0;
    viewShift += (want - viewShift) * Math.min(1, dt * 6);
    if (viewShift > 0.001) {
      if (portrait) camera.setViewOffset(W, H, 0, viewShift * H * 0.42, W, H);
      else camera.setViewOffset(W, H, viewShift * W * 0.15, 0, W, H);
    } else camera.clearViewOffset();

    // Namensschild ueber der Maus
    tmp.set(mx, my + (pose === 'slide' ? 1.3 : 2.55), 0).project(camera);
    const tag = $('name-tag');
    tag.style.transform = `translate(${((tmp.x + 1) / 2) * W}px, ${((1 - tmp.y) / 2) * H}px) translate(-50%, -100%)`;
    tag.style.opacity = cardOpen ? 0 : 1;
    if (phase !== 'question') updateHud();
  }

  // Bodenhoehe fuer den Schatten (auf Kletter-Hindernissen)
  function groundAt(x) {
    for (const o of obstacles) if (o.kind === 'climb' && o.top && x > o.x + o.top[0] - 0.2 && x < o.x + o.top[1] + 0.2) return my >= o.height - 0.05 ? o.height : 0;
    return 0;
  }

  // ---------- Start ----------
  $('name-tag').textContent = design.name || 'Chefmaus';
  $('name-tag').hidden = false;
  $('badge').hidden = true;
  updateHud();
  frame();

  return {
    passObstacle,
    bump,
    setCardOpen(v) {
      cardOpen = v;
    },
    pause() {
      paused = true;
    },
    resume() {
      paused = false;
      lastTick = performance.now();
    },
    get paused() {
      return paused;
    },
    get index() {
      return idx;
    },
    kindAt: (i) => kinds[i],
    setDesign(d) {
      scene.remove(mouse.root);
      mouse.dispose();
      mouse = createChefMouse(d);
      mouse.root.rotation.y = MOUSE_YAW;
      scene.add(mouse.root);
      $('name-tag').textContent = d.name || 'Chefmaus';
    },
    // nur zum Testen
    _state: () => ({ mx, my, idx, phase, total, script: !!script, cheeseX: world.cheeseX, gateX: world.gateX, kinds }),
    _advance(seconds, until = null) {
      const t0 = performance.now() / 1000;
      for (let k = 0; k < seconds / 0.033; k++) {
        step(0.033, t0 + k * 0.033);
        if (until && until()) break;
      }
      renderer.render(scene, camera);
    },
    _jump(i) {
      idx = i;
      mx = obstacles[i] ? stopXFor(obstacles[i]) - 6 : world.cheeseX - 12;
      phase = 'run';
      script = null;
      waitFor = null;
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      offView();
      world.dispose();
      mouse.dispose();
      $('name-tag').hidden = true;
      $('badge').hidden = true;
      renderer.clear();
    },
  };
}
