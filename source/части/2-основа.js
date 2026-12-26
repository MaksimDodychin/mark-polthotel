
/* ═══════════ ⚙️ ОСНОВА ═══════════ */
const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.random()*(b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const renderer = new THREE.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, matchMedia('(pointer:coarse)').matches ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05060a);
scene.fog = new THREE.Fog(0x07070c, 14, 60);
let camera = new THREE.PerspectiveCamera(72, innerWidth/innerHeight, 0.05, 400);   // 👥 let: у двойника своя камера
scene.add(camera);
addEventListener('resize', () => { camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

/* 🎨 рисованные текстуры */
function холст(w, h, рис, повтор) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; рис(c.getContext('2d'), w, h);
  const т = new THREE.CanvasTexture(c); т.colorSpace = THREE.SRGBColorSpace; т.anisotropy = 8;
  if (повтор) { т.wrapS = т.wrapT = THREE.RepeatWrapping; т.repeat.set(повтор[0], повтор[1]); }
  return т;
}
function шум(g, w, h, n, цвета, р) { for (let i = 0; i < n; i++) { g.fillStyle = цвета[i % цвета.length]; g.fillRect(Math.random()*w, Math.random()*h, р || 2, р || 2); } }
function скругл(w, h, d, r, сглаж) {
  r = Math.max(0.005, Math.min(r, w/2 - 0.002, h/2 - 0.002, d/2 - 0.002));
  const s = new THREE.Shape(), e = 0.00001, rr = r - e;
  s.absarc(e, e, e, -Math.PI/2, -Math.PI, true); s.absarc(e, h - rr*2, e, Math.PI, Math.PI/2, true);
  s.absarc(w - rr*2, h - rr*2, e, Math.PI/2, 0, true); s.absarc(w - rr*2, e, e, 0, -Math.PI/2, true);
  const g = new THREE.ExtrudeGeometry(s, { depth:Math.max(0.001, d - r*2), bevelEnabled:true, bevelSegments:(сглаж || 2)*2, steps:1,
    bevelSize:rr, bevelThickness:r, curveSegments:сглаж || 2 });
  g.center(); return g;
}
const мат = {
  пластик:(c, r) => new THREE.MeshStandardMaterial({ color:c, roughness:r ?? 0.45, metalness:0.04 }),
  глянец:(c) => new THREE.MeshPhysicalMaterial({ color:c, roughness:0.25, metalness:0.05, clearcoat:0.8, clearcoatRoughness:0.2 }),
  металл:(c, r) => new THREE.MeshStandardMaterial({ color:c ?? 0xc9ced6, roughness:r ?? 0.3, metalness:0.72 }),
  латунь:(r) => new THREE.MeshStandardMaterial({ color:0xc9a24a, roughness:r ?? 0.3, metalness:0.75 }),
  резина:(c) => new THREE.MeshStandardMaterial({ color:c ?? 0x1c1d22, roughness:0.9 }),
  светит:(c, i) => new THREE.MeshStandardMaterial({ color:c, emissive:c, emissiveIntensity:i ?? 1.4, roughness:0.4 }),
  стекло:(c, o) => new THREE.MeshPhysicalMaterial({ color:c ?? 0xffffff, roughness:0.05, transparent:true, opacity:o ?? 0.25, clearcoat:1, depthWrite:false }),
  карта:(т, r, c) => new THREE.MeshStandardMaterial({ map:т, roughness:r ?? 0.8, color:c ?? 0xffffff }),
};
function сетка(geo, m, x, y, z, родитель) {
  const me = new THREE.Mesh(geo, m); me.position.set(x || 0, y || 0, z || 0); me.castShadow = true; me.receiveShadow = true;
  (родитель || scene).add(me); return me;
}
const деревоТ = (основа, тёмн, п) => холст(512, 512, (g, w, h) => {
  g.fillStyle = основа; g.fillRect(0, 0, w, h); g.globalAlpha = 0.35; g.strokeStyle = тёмн; g.lineWidth = 2;
  for (let y = 0; y < h; y += 7) { g.beginPath(); g.moveTo(0, y + rnd(-2, 2)); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x*0.02 + y*0.1)*3 + rnd(-1, 1)); g.stroke(); }
  g.globalAlpha = 1; }, п || [1, 1]);

/* ═══════════ 🧱 СТОЛКНОВЕНИЯ: всё твёрдое — коробки с высотой (стоять сверху можно) ═══════════ */
const кирпичи = [];
function кирпич(x0, x1, z0, z1, y0, y1, имя) { const к = { x0:Math.min(x0, x1), x1:Math.max(x0, x1), z0:Math.min(z0, z1), z1:Math.max(z0, z1), y0, y1, имя }; кирпичи.push(к); return к; }
const R = 0.32, РОСТ = 1.75, ГЛАЗА = 1.62, ШАГ = 0.38;
function опора(x, z, y) { let пол = -50, где = null;
  for (const к of кирпичи) { if (к.решётка && к.горизонтальная && typeof И !== 'undefined' && И.зелёный) continue; if (x < к.x0 - 0.1 || x > к.x1 + 0.1 || z < к.z0 - 0.1 || z > к.z1 + 0.1) continue;
    if (к.y1 <= y + ШАГ && к.y1 > пол) { пол = к.y1; где = к; } }
  return { y:пол, где }; }
function вытолкнуть(p) {
  for (const к of кирпичи) {
    if (к.y1 <= p.y + ШАГ || к.y0 >= p.y + РОСТ) continue;
    if (к.решётка && typeof И !== 'undefined' && И.зелёный) continue;      // 🟢 двойник просачивается сквозь решётки
    const cx = clamp(p.x, к.x0, к.x1), cz = clamp(p.z, к.z0, к.z1); let dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz);
    if (d >= R) continue;
    if (d > 1e-5) { p.x = cx + dx/d*R; p.z = cz + dz/d*R; }
    else { const в = [[p.x - к.x0, -1, 0], [к.x1 - p.x, 1, 0], [p.z - к.z0, 0, -1], [к.z1 - p.z, 0, 1]].sort((a, b) => a[0] - b[0])[0];
      if (в[1]) p.x = в[1] < 0 ? к.x0 - R : к.x1 + R; else p.z = в[2] < 0 ? к.z0 - R : к.z1 + R; }
  }
}
function потолокНад(x, z, y) { let низ = Infinity; for (const к of кирпичи) { if (x < к.x0 || x > к.x1 || z < к.z0 || z > к.z1) continue; if (к.y0 >= y + РОСТ - 0.2 && к.y0 < низ) низ = к.y0; } return низ; }
/* луч сквозь стены: есть ли кирпич между двумя точками (для луча пылесоса и «видит ли Морф») */
function преграда(ax, ay, az, bx, by, bz, крометого) {
  for (const к of кирпичи) { if (к === крометого || к.прозрачный) continue;
    let t0 = 0, t1 = 1, ok = true;
    for (const [a, b, lo, hi] of [[ax, bx, к.x0, к.x1], [ay, by, к.y0, к.y1], [az, bz, к.z0, к.z1]]) { const d = b - a;
      if (Math.abs(d) < 1e-6) { if (a < lo || a > hi) { ok = false; break; } continue; }
      let ta = (lo - a)/d, tb = (hi - a)/d; if (ta > tb) [ta, tb] = [tb, ta]; t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t0 > t1) { ok = false; break; } }
    if (ok && t0 > 0.001 && t0 < 0.999) return к; }
  return null;
}

/* ═══════════ 🔊 ЗВУК — синтез ═══════════ */
const Snd = {
  ctx:null, общий:null,
  старт() { if (this.ctx) { this.ctx.resume && this.ctx.resume(); return; } try { this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.общий = this.ctx.createGain(); this.общий.gain.value = 0.85; this.общий.connect(this.ctx.destination);
    const n = this.ctx.sampleRate*2, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random()*2 - 1; this.шумБуф = b; this.фон(); } catch (_) {} },
  тон(f, д, тип, v, до, задерж) { if (!this.ctx) return; const t = this.ctx.currentTime + (задерж || 0), o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = тип || 'sine'; o.frequency.setValueAtTime(f, t); if (до) o.frequency.exponentialRampToValueAtTime(до, t + д);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v ?? 0.1, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + д);
    o.connect(g); g.connect(this.общий); o.start(t); o.stop(t + д + 0.05); },
  шумок(д, v, частота, q, задерж) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + (задерж || 0), s = c.createBufferSource(); s.buffer = this.шумБуф;
    const ф = c.createBiquadFilter(); ф.type = 'bandpass'; ф.frequency.value = частота || 1000; ф.Q.value = q || 1; const g = c.createGain();
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + д); s.connect(ф); ф.connect(g); g.connect(this.общий); s.start(t, Math.random()); s.stop(t + д + 0.05); },
  /* 🌃 ночной гул отеля: низкий дрон + редкий скрип */
  фон() { const c = this.ctx, g = c.createGain(); g.gain.value = 0.05; g.connect(this.общий);
    for (const f of [55, 82.4, 110.3]) { const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f; const м = c.createOscillator(); м.frequency.value = rnd(0.05, 0.12);
      const мг = c.createGain(); мг.gain.value = 1.5; м.connect(мг); мг.connect(o.frequency); o.connect(g); o.start(); м.start(); }
    this.фонГ = g; },
  шаг(бег) { this.шумок(0.07, бег ? 0.05 : 0.03, rnd(300, 500), 1.2); this.тон(rnd(70, 95), 0.08, 'sine', бег ? 0.05 : 0.03); },
  скрип() { this.тон(rnd(300, 420), 0.9, 'sawtooth', 0.025, rnd(200, 260)); this.шумок(0.6, 0.02, 1800, 6); },
  дверь() { this.тон(180, 0.5, 'sawtooth', 0.03, 120); this.шумок(0.25, 0.05, 600, 1); },
  дзынь() { this.тон(1320, 1.4, 'sine', 0.12); this.тон(1760, 1.2, 'sine', 0.06, null, 0.02); },
  /* 😱 крик друга: голосовой формант + дрожь */
  крик() { if (!this.ctx) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(), ф1 = c.createBiquadFilter(), ф2 = c.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(880, t + 0.3); o.frequency.linearRampToValueAtTime(760, t + 1.4); o.frequency.exponentialRampToValueAtTime(300, t + 1.9);
    const д = c.createOscillator(); д.frequency.value = 7; const дг = c.createGain(); дг.gain.value = 22; д.connect(дг); дг.connect(o.frequency);
    ф1.type = 'bandpass'; ф1.frequency.value = 900; ф1.Q.value = 5; ф2.type = 'bandpass'; ф2.frequency.value = 2600; ф2.Q.value = 6;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.32, t + 0.08); g.gain.setValueAtTime(0.3, t + 1.3); g.gain.exponentialRampToValueAtTime(0.0001, t + 2);
    o.connect(ф1); o.connect(ф2); ф1.connect(g); ф2.connect(g); g.connect(this.общий); o.start(t); д.start(t); o.stop(t + 2.1); д.stop(t + 2.1);
    this.шумок(1.5, 0.05, 3000, 2); },
  /* 👤 Морф появляется: низкий вой + шипение */
  морф() { this.тон(90, 2.5, 'sawtooth', 0.12, 45); this.тон(140, 2.2, 'triangle', 0.08, 70); this.шумок(2, 0.12, 400, 0.7); },
  удар() { this.тон(70, 0.5, 'sine', 0.3, 35); this.шумок(0.4, 0.2, 200, 0.6); },
  вспышка() { this.шумок(0.35, 0.25, 5000, 0.8); this.тон(2400, 0.3, 'square', 0.05, 600); },
  прыжок() { this.шумок(0.5, 0.18, 700, 0.6); this.тон(160, 0.4, 'sawtooth', 0.05, 420); },
  поймал() { [523, 659, 784, 1047, 1319].forEach((f, i) => this.тон(f, 0.25, 'triangle', 0.1, null, i*0.08)); },
  победа() { [392, 523, 659, 784, 1047].forEach((f, i) => this.тон(f, 0.4, 'triangle', 0.12, null, i*0.12)); },
  стон() { this.тон(rnd(300, 380), 1.2, 'sine', 0.06, rnd(180, 220)); this.тон(rnd(310, 390), 1.2, 'sine', 0.04, rnd(160, 200), 0.05); },
  /* 🌀 пылесос РАКЕТА-3000: мотор + воздух; режим «всас»/«выдув» */
  пылесос(режим) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    if (!this.пыл) { const г = c.createGain(); г.gain.value = 0; г.connect(this.общий);
      const м = c.createOscillator(); м.type = 'sawtooth'; м.frequency.value = 40; const нч = c.createBiquadFilter(); нч.type = 'lowpass'; нч.frequency.value = 700;
      const мг = c.createGain(); мг.gain.value = 0.18; м.connect(нч); нч.connect(мг); мг.connect(г);
      const в = c.createOscillator(); в.type = 'sine'; в.frequency.value = 300; const вг = c.createGain(); вг.gain.value = 0.03; в.connect(вг); вг.connect(г);
      const ш = c.createBufferSource(); ш.buffer = this.шумБуф; ш.loop = true; const пф = c.createBiquadFilter(); пф.type = 'bandpass'; пф.frequency.value = 1200; пф.Q.value = 0.6;
      const шг = c.createGain(); шг.gain.value = 0.6; ш.connect(пф); пф.connect(шг); шг.connect(г); м.start(); в.start(); ш.start();
      this.пыл = { г, м, в, пф }; }
    const п = this.пыл;
    if (режим) { п.г.gain.setTargetAtTime(0.5, t, 0.08); п.м.frequency.setTargetAtTime(режим === 'всас' ? 170 : 130, t, 0.3); п.в.frequency.setTargetAtTime(режим === 'всас' ? 2600 : 1700, t, 0.4);
      п.пф.frequency.setTargetAtTime(режим === 'всас' ? 1200 : 700, t, 0.1); }
    else { п.г.gain.setTargetAtTime(0, t, 0.12); п.м.frequency.setTargetAtTime(40, t, 0.4); п.в.frequency.setTargetAtTime(300, t, 0.4); } },
};

/* ═══════════ 💬 СООБЩЕНИЯ ═══════════ */
let bigT = 0, субT = 0, подсказкаT = 0;
function big(т, сек, цвет) { const м = $('big'); м.textContent = т; м.style.color = цвет || '#f5ecd9'; м.style.opacity = 1; bigT = сек || 1.8; }
/* речь персонажа: «КТО: текст» — общий голос игр Марка читает вслух только такие строки */
const очередьРечи = [];
function сказать(кто, текст, сек, морф, кадр) { очередьРечи.push({ кто, текст, сек:сек || clamp(1.6 + текст.length*0.055, 2.5, 9), морф, кадр }); if (очередьРечи.length === 1) следующаяРечь(); }
function следующаяРечь() { const р = очередьРечи[0]; воспоминание(р?.кадр); if (!р) { $('субтитры').style.display = 'none'; return; }
  $('кто').textContent = р.кто + ':'; $('что').textContent = ' ' + р.текст; $('субтитры').className = р.морф ? 'морф' : ''; $('субтитры').style.display = 'block'; субT = р.сек; }
function молчать() { воспоминание(); очередьРечи.length = 0; $('субтитры').style.display = 'none'; субT = 0; }
function задача(т) { $('задача').textContent = т; }
function подсказка(т, сек) { const п = $('подсказка'); if (!т) { п.style.display = 'none'; return; } п.textContent = т; п.style.display = 'block'; подсказкаT = сек || 4; }
function место(т) { $('место').textContent = т; }
