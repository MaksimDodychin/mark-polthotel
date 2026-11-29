
/* ═══════════ 🌍 ЗОНЫ: пятый этаж (у нуля), подвал (x≈300), первый этаж с лобби (x≈-300) ═══════════
   У каждой зоны свои лампы: горят только в той, где ты сейчас (иначе шейдеры тяжелеют). */
const ЗОНЫ = { этаж:{ свет:[], туман:[0x07070c, 14, 60], фон:0x05060a, небо:0.32 }, подвал:{ свет:[], туман:[0x0a0806, 10, 46], фон:0x050403, небо:0.18 },
  лобби:{ свет:[], туман:[0x0a0810, 16, 70], фон:0x06050a, небо:0.3 } };
let зона = 'этаж';
const небо = new THREE.HemisphereLight(0x8fa3c8, 0x1a1410, 0.32); scene.add(небо);
const луна = new THREE.DirectionalLight(0xaec3ff, 0.9); луна.castShadow = true; луна.shadow.mapSize.set(2048, 2048);
Object.assign(луна.shadow.camera, { left:-50, right:50, top:30, bottom:-30, near:1, far:120 }); луна.shadow.bias = -0.0005; луна.shadow.normalBias = 0.04;
луна.position.set(-10, 40, 50); луна.target.position.set(0, 0, 0); scene.add(луна, луна.target);
function лампа(зн, x, y, z, цвет, сила, даль) { const L = new THREE.PointLight(цвет, сила, даль, 1.6); L.position.set(x, y, z); L.visible = false; scene.add(L); ЗОНЫ[зн].свет.push(L); L.база = сила; return L; }
function войтиВЗону(зн) {
  for (const [имя, з] of Object.entries(ЗОНЫ)) з.свет.forEach(L => L.visible = имя === зн);
  const з = ЗОНЫ[зн]; зона = зн; место(з.имя || { этаж:'🏨 5-й этаж', подвал:'🧱 0-й этаж · подвал', лобби:'🛎 1-й этаж' }[зн]); scene.fog.color.setHex(з.туман[0]); scene.fog.near = з.туман[1]; scene.fog.far = з.туман[2];
  scene.background.setHex(з.фон); небо.intensity = з.небо;
  луна.intensity = зн === 'подвал' ? 0 : 0.9;
  const ц = з.центр || (зн === 'подвал' ? [300, 0] : зн === 'лобби' ? [-300, 0] : [0, 0]);
  луна.position.set(ц[0] - 10, 40, ц[1] + 50); луна.target.position.set(ц[0], 0, ц[1]); луна.target.updateMatrixWorld();
}

/* 🧶 общие текстуры отеля */
const ковёрТ = холст(512, 512, (g, w, h) => { g.fillStyle = '#5e1420'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c99a3a'; g.lineWidth = 6; g.strokeRect(20, 0, w - 40, h);
  g.fillStyle = '#7a1c2a'; for (let y = 32; y < h; y += 96) for (let x = 64; x < w - 40; x += 96) { g.save(); g.translate(x, y); g.rotate(Math.PI/4); g.fillRect(-20, -20, 40, 40); g.restore(); }
  g.fillStyle = '#c99a3a'; for (let y = 32; y < h; y += 96) for (let x = 64; x < w - 40; x += 96) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
  шум(g, w, h, 9000, ['rgba(0,0,0,.12)', 'rgba(255,200,200,.04)'], 2); }, [1, 8]);
const обоиТ = холст(512, 512, (g, w, h) => { g.fillStyle = '#3d4a3a'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(214,190,120,.12)'; g.fillRect(x, 0, 18, h); }
  g.strokeStyle = 'rgba(214,190,120,.28)'; g.lineWidth = 2;
  for (let y = 0; y < h + 64; y += 128) for (let x = 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 22, y + 30, x - 22, y + 60, x, y + 90);
    g.bezierCurveTo(x + 22, y + 100, x + 10, y + 120, x, y + 128); g.stroke(); g.beginPath(); g.ellipse(x, y + 64, 8, 14, 0, 0, 7); g.stroke(); }
  шум(g, w, h, 4000, ['rgba(0,0,0,.1)'], 2); }, [1, 1]);
const панельТ = деревоТ('#4a2c18', '#24140a', [1, 1]);
const бетонТ = холст(512, 512, (g, w, h) => { g.fillStyle = '#55524c'; g.fillRect(0, 0, w, h); шум(g, w, h, 16000, ['rgba(255,255,255,.05)', 'rgba(0,0,0,.12)', 'rgba(120,100,70,.08)'], 3);
  for (let i = 0; i < 18; i++) { g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; g.beginPath(); let x = rnd(0, w), y = rnd(0, h); g.moveTo(x, y);
    for (let k = 0; k < 6; k++) { x += rnd(-30, 30); y += rnd(-30, 30); g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 10; i++) { g.fillStyle = 'rgba(40,30,20,.18)'; g.beginPath(); g.ellipse(rnd(0, w), rnd(0, h), rnd(20, 90), rnd(10, 50), 0, 0, 7); g.fill(); } }, [1, 1]);
const плиткаТ = холст(512, 512, (g, w, h) => { for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.fillStyle = (x + y) % 128 ? '#e9e2d0' : '#1d1a18'; g.fillRect(x, y, 64, 64); }
  шум(g, w, h, 6000, ['rgba(0,0,0,.06)', 'rgba(255,255,255,.04)'], 2); }, [1, 1]);
function плоскость(w, h, т, повт, x, y, z, rx, ry, rough) { const tt = т.clone(); tt.needsUpdate = true; tt.repeat.set(повт[0], повт[1]);
  const m = сетка(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map:tt, roughness:rough ?? 0.85 }), x, y, z); m.rotation.set(rx || 0, ry || 0, 0); m.castShadow = false; return m; }
/* стена по оси с проёмами: ось 'x' — стена вдоль x на z=c; ось 'z' — вдоль z на x=c */
function стена(ось, c, a, b, h, проёмы, т, сторона) {
  проёмы = (проёмы || []).slice().sort((p, q) => p[0] - q[0]); const куски = []; let s = a;
  for (const [центр, ш, верх] of проёмы) { куски.push([s, центр - ш/2, 0, h]); if (верх < h) куски.push([центр - ш/2, центр + ш/2, верх, h]); s = центр + ш/2; }
  куски.push([s, b, 0, h]);
  for (const [u0, u1, y0, y1] of куски) { if (u1 - u0 < 0.01) continue; const дл = u1 - u0, вс = y1 - y0, cu = (u0 + u1)/2, cy = (y0 + y1)/2;
    const т2 = т || обоиТ, повт = [дл/2.2, вс/2.2];
    for (const s2 of сторона === 1 ? [1] : сторона === -1 ? [-1] : [1, -1]) {
      const m = ось === 'x' ? плоскость(дл, вс, т2, повт, cu, cy, c + s2*0.06, 0, s2 > 0 ? 0 : Math.PI) : плоскость(дл, вс, т2, повт, c + s2*0.06, cy, cu, 0, s2 > 0 ? Math.PI/2 : -Math.PI/2);
      m.receiveShadow = true; }
    if (ось === 'x') кирпич(u0, u1, c - 0.06, c + 0.06, y0, y1, 'стена'); else кирпич(c - 0.06, c + 0.06, u0, u1, y0, y1, 'стена'); }
}
const латуньМ = мат.латунь(0.35);
/* 🚪 дверь номера: полотно на петле, номер-табличка, ручка, глазок. Открывается ✋ */
const ДВЕРИ = [];
function дверь(x, z, ось, номер, закрыта, т) {
  const g = new THREE.Group(); g.position.set(x, 0, z); if (ось === 'z') g.rotation.y = Math.PI/2; scene.add(g);
  const петля = new THREE.Group(); петля.position.set(-0.55, 0, 0); g.add(петля);
  const полотно = сетка(скругл(1.1, 2.15, 0.07, 0.02), мат.карта(т || деревоТ('#5c3317', '#2e170a'), 0.55), 0.55, 1.075, 0, петля);
  for (const s of [-1, 1]) { сетка(скругл(0.86, 0.85, 0.02, 0.01), мат.карта(деревоТ('#6a3c1c', '#2e170a'), 0.5), 0.55, s > 0 ? 1.55 : 0.6, s*0.04, петля); }
  for (const s of [-1, 1]) { сетка(new THREE.SphereGeometry(0.04, 12, 10), латуньМ, 0.98, 1.0, s*0.07, петля); сетка(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 8), латуньМ, 0.93, 1.0, s*0.07, петля).rotation.z = Math.PI/2; }
  if (номер) { const нТ = холст(128, 64, (gg, w, h) => { gg.fillStyle = '#b8903c'; gg.fillRect(0, 0, w, h); gg.strokeStyle = '#5a3d10'; gg.lineWidth = 4; gg.strokeRect(4, 4, w - 8, h - 8);
      gg.fillStyle = '#2a1a05'; gg.font = 'bold 40px Georgia'; gg.textAlign = 'center'; gg.fillText(номер, w/2, 47); });
    for (const s of [-1, 1]) { const п = сетка(new THREE.PlaneGeometry(0.26, 0.13), new THREE.MeshStandardMaterial({ map:нТ, metalness:0.6, roughness:0.35 }), 0.55, 1.78, s*0.045, петля); if (s < 0) п.rotation.y = Math.PI; } }
  сетка(new THREE.CylinderGeometry(0.015, 0.015, 0.09, 10), латуньМ, 0.55, 1.5, 0, петля).rotation.x = Math.PI/2;
  for (const [w, h, x2, y] of [[0.1, 2.3, -0.6, 1.15], [0.1, 2.3, 0.6, 1.15], [1.3, 0.1, 0, 2.3]]) сетка(скругл(w, h, 0.18, 0.02), мат.карта(деревоТ('#3a2010', '#1a0c04'), 0.5), x2, y, 0, g);
  const к = ось === 'z' ? кирпич(x - 0.05, x + 0.05, z - 0.55, z + 0.55, 0, 2.2, 'дверь') : кирпич(x - 0.55, x + 0.55, z - 0.05, z + 0.05, 0, 2.2, 'дверь');
  const д = { g, петля, к, x, z, номер, открыта:false, закрыта:!!закрыта, угол:0 }; ДВЕРИ.push(д); return д;
}
function открытьДверь(д, тихо) { if (д.открыта) return; д.открыта = true; д.к.y0 = -50; д.к.y1 = -49; if (!тихо) Snd.дверь(); }
function дверьТик(dt) { for (const д of ДВЕРИ) { const цель = д.открыта ? -1.75 : 0; д.угол += (цель - д.угол)*Math.min(1, dt*3); д.петля.rotation.y = д.угол; } }

/* 🪞 ЗЕРКАЛО с другом внутри (Марк: «не картины, а зеркала»). Холст живой: друг стучит в стекло */
const ЗЕРКАЛА = [];
function зеркало(x, y, z, поворот, кто, зн) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = поворот; scene.add(g);
  const рама = new THREE.Shape(); рама.absellipse(0, 0, 0.62, 0.86, 0, Math.PI*2); const дыр = new THREE.Path(); дыр.absellipse(0, 0, 0.5, 0.74, 0, Math.PI*2, true); рама.holes.push(дыр);
  const рамаМ = new THREE.Mesh(new THREE.ExtrudeGeometry(рама, { depth:0.06, bevelEnabled:true, bevelSize:0.03, bevelThickness:0.03, bevelSegments:3, curveSegments:40 }), латуньМ);
  рамаМ.castShadow = true; g.add(рамаМ);
  for (let i = 0; i < 14; i++) { const a = i/14*Math.PI*2, з = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), латуньМ); з.position.set(Math.cos(a)*0.6, Math.sin(a)*0.84, 0.08); g.add(з); }
  const верх = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.03, 8, 20, Math.PI), латуньМ); верх.position.set(0, 0.92, 0.04); g.add(верх);
  const c = document.createElement('canvas'); c.width = 256; c.height = 384; const т = new THREE.CanvasTexture(c); т.colorSpace = THREE.SRGBColorSpace;
  const стекло = new THREE.Mesh(new THREE.CircleGeometry(0.5, 48), new THREE.MeshStandardMaterial({ map:т, emissive:0xffffff, emissiveMap:т, emissiveIntensity:0.55, roughness:0.08, metalness:0.4 }));
  стекло.scale.y = 1.48; стекло.position.z = 0.035; g.add(стекло);
  // 🕳 след на обоях: если зеркало унесли — видно светлый овал и гвоздь (Марк: «Морф их всех похитил»)
  const след = new THREE.Group(); след.position.copy(g.position); след.rotation.copy(g.rotation); след.visible = false; scene.add(след);
  const ов = new THREE.Mesh(new THREE.CircleGeometry(0.6, 40), new THREE.MeshStandardMaterial({ color:0xf2e6c8, roughness:0.95, transparent:true, opacity:0.55 })); ов.scale.y = 1.42; ов.position.z = 0.01; след.add(ов);
  const гв = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.06, 8), мат.металл(0x555555)); гв.rotation.x = Math.PI/2; гв.position.set(0, 0.95, 0.03); след.add(гв);
  const з = { g, c, т, стекло, кто, x, y, z, поворот, зн, свобода:0, свободен:false, t:rnd(0, 5), след }; ЗЕРКАЛА.push(з); рисоватьЗеркало(з, 0); return з;
}
function рисоватьЗеркало(з, t) {
  const g = з.c.getContext('2d'), w = 256, h = 384;
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#5e6b78'); gr.addColorStop(0.5, '#2a3138'); gr.addColorStop(1, '#4a5560'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(160,190,220,.15)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(90, 0); g.lineTo(20, h); g.lineTo(0, h); g.fill();
  if (з.кто && !з.свободен) {
    const к = з.кто, удар = Math.max(0, Math.sin(t*5 + з.t)), ох = Math.sin(t*1.3 + з.t)*6;
    g.save(); g.translate(w/2 + ох, h*0.5); g.globalAlpha = 0.85 - з.свобода*0.5;
    // туловище в куртке (у профессора — белый халат с галстуком)
    g.fillStyle = к.куртка; g.beginPath(); g.ellipse(0, 120, 70, 80, 0, Math.PI, 0); g.fill();
    if (к.профессор) { g.fillStyle = '#7f1d1d'; g.beginPath(); g.moveTo(-8, 52); g.lineTo(8, 52); g.lineTo(4, 110); g.lineTo(-4, 110); g.fill();
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 3; g.beginPath(); g.moveTo(-30, 50); g.lineTo(-10, 120); g.moveTo(30, 50); g.lineTo(10, 120); g.stroke(); }
    // голова
    g.fillStyle = '#f2c79f'; g.beginPath(); g.ellipse(0, 10, 52, 58, 0, 0, 7); g.fill();
    if (к.профессор) { g.fillStyle = '#e5e7eb'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx*48, -10, 22, 30, sx*0.4, 0, 7); g.fill(); }
      g.beginPath(); g.ellipse(0, -48, 30, 10, 0, 0, 7); g.fill();
      g.fillStyle = '#e5e7eb'; g.beginPath(); g.ellipse(0, 30, 22, 7, 0, 0, 7); g.fill(); }
    else if (к.имя === 'Лиза') { // те же два хвостика, что у освобождённой Лизы
      g.fillStyle = '#743c27'; g.beginPath(); g.ellipse(0, -22, 54, 32, 0, Math.PI, 0); g.fill();
      for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx*56, 17, 16, 45, -sx*.16, 0, 7); g.fill(); }
      g.fillStyle = '#a78bfa'; for (const sx of [-1, 1]) { for (const b of [-1, 1]) { g.beginPath(); g.ellipse(sx*49+b*8, -13, 10, 7, b*.4, 0, 7); g.fill(); } }
    }
    else { g.fillStyle = к.кепка; g.beginPath(); g.ellipse(0, -22, 56, 34, 0, Math.PI, 0); g.fill(); g.fillRect(-10, -26, 70, 12); }
    // испуганные глаза и рот «О»
    g.fillStyle = '#fff'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx*20, 8, 12, 15, 0, 0, 7); g.fill(); }
    g.fillStyle = '#111'; for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx*20, 10, 6, 0, 7); g.fill(); }
    g.beginPath(); g.ellipse(0, 40, 9, 13 + удар*3, 0, 0, 7); g.fill();
    if (к.профессор) { g.strokeStyle = '#111'; g.lineWidth = 3; for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx*20, 9, 17, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(-3, 9); g.lineTo(3, 9); g.stroke(); }
    // ладони на стекле (стучит)
    g.fillStyle = '#f2c79f'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx*(76 + удар*4), -6 - удар*10, 20, 24, 0, 0, 7); g.fill();
      for (let f = 0; f < 4; f++) { g.beginPath(); g.ellipse(sx*(66 + удар*4) + sx*f*7, -32 - удар*10, 5, 11, 0, 0, 7); g.fill(); } }
    g.restore();
    g.fillStyle = 'rgba(200,215,230,.25)'; g.fillRect(0, 0, w, h);
    if (з.свобода > 0) { g.fillStyle = `rgba(134,239,172,${з.свобода*0.6})`; g.fillRect(0, 0, w, h); }
  }
  з.т.needsUpdate = true;
}

/* ═══════════ 🏨 ПЯТЫЙ ЭТАЖ ═══════════
   Коридор x −46…42, z −3…3. Номера на севере: 501 (−18), 502 (−2), 503 (14), твой 505 (30).
   На юге: лифт (x 29), лестница «РЕМОНТ» (−3), бельевая. В западном торце — люк МУСОРОПРОВОДА. */
const ЭТ = { номера:{}, лифт:null, люк:null };
const ДРУЗЬЯ = [{ имя:'Тёма', номер:'501', куртка:'#2563eb', кепка:'#f59e0b' }, { имя:'Лиза', номер:'502', куртка:'#db2777', кепка:'#7c3aed' },
  { имя:'Гоша', номер:'503', куртка:'#16a34a', кепка:'#f472b6' }];
function построитьЭтаж() {
  // пол-ковёр, потолок с карнизом
  const пол = плоскость(6, 88, ковёрТ, [1, 11], -2, 0, 0, -Math.PI/2, 0, 0.95); пол.rotation.z = Math.PI/2;   // дорожка вдоль коридора
  кирпич(-46, 42, -3, 3, -1, 0, 'пол');
  const потолок = сетка(new THREE.PlaneGeometry(88, 6), мат.пластик(0xe8e0cc, 0.9), -2, 3.1, 0); потолок.rotation.x = Math.PI/2; потолок.castShadow = false;
  for (const s of [-1, 1]) сетка(new THREE.BoxGeometry(88, 0.14, 0.14), мат.пластик(0xf4ecd8, 0.6), -2, 3.03, s*2.93);
  // стены коридора: внизу деревянная панель, сверху обои
  const проёмыС = [[-18, 1.2, 2.3], [-2, 1.2, 2.3], [14, 1.2, 2.3], [30, 1.2, 2.3]];
  стена('x', 3, -46, 42, 3.1, проёмыС, обоиТ, -1); стена('x', -3, -46, 42, 3.1, [[29, 1.6, 2.4], [-3, 1.2, 2.3], [-30, 1.2, 2.3], [16, 1.2, 2.3], [-14, 1.2, 2.3]], обоиТ, 1);
  for (const [z, s] of [[2.92, -1], [-2.92, 1]]) { сетка(new THREE.BoxGeometry(88, 1, 0.04), мат.карта(деревоТ('#4a2c18', '#24140a', [20, 1]), 0.6), -2, 0.5, z);
    сетка(new THREE.BoxGeometry(88, 0.06, 0.07), латуньМ, -2, 1.02, z); }
  стена('z', -46, -3, 3, 3.1, [], обоиТ, 1); стена('z', 42, -3, 3, 3.1, [[0, 1.6, 2.6]], обоиТ, -1);
  // 🪟 окно в восточном торце: луна и ночной город
  const ночьТ = холст(512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1230'); gr.addColorStop(1, '#2b2a4a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; for (let i = 0; i < 120; i++) g.fillRect(rnd(0, w), rnd(0, h*0.6), 1.5, 1.5);
    g.fillStyle = '#f5f0d8'; g.beginPath(); g.arc(360, 120, 46, 0, 7); g.fill(); g.fillStyle = '#0b1230'; g.beginPath(); g.arc(380, 108, 40, 0, 7); g.fill();
    for (let x = 0; x < w; x += rnd(30, 60)) { const вы = rnd(60, 200); g.fillStyle = '#0a0a14'; g.fillRect(x, h - вы, rnd(26, 50), вы);
      g.fillStyle = '#e9c46a'; for (let k = 0; k < 6; k++) if (Math.random() < 0.4) g.fillRect(x + rnd(4, 20), h - вы + rnd(10, вы - 10), 5, 7); } });
  const окно = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), new THREE.MeshBasicMaterial({ map:ночьТ, fog:false })); окно.position.set(42.1, 1.3, 0); окно.rotation.y = -Math.PI/2; scene.add(окно);
  for (const [w, h, y, zz] of [[0.08, 2.7, 1.3, -0.84], [0.08, 2.7, 1.3, 0.84], [0.08, 0.08, 2.62, 0], [0.08, 0.08, 1.4, 0]]) сетка(new THREE.BoxGeometry(w, h, zz ? 0.08 : 1.7), мат.пластик(0xf4ecd8, 0.5), 41.95, y, zz);
  // 💡 люстры на потолке и бра на стенах
  for (const x of [-38, -22, -6, 10, 26, 38]) {
    сетка(new THREE.CylinderGeometry(0.22, 0.32, 0.12, 24), латуньМ, x, 3.02, 0);
    const плафон = сетка(new THREE.SphereGeometry(0.26, 24, 16, 0, Math.PI*2, 0, Math.PI/2), мат.светит(0xfff0c8, 1.6), x, 2.96, 0); плафон.rotation.x = Math.PI; плафон.castShadow = false; ЭТ.плафоны = ЭТ.плафоны || []; ЭТ.плафоны.push(плафон);
  }
  for (const x of [-30, -10, 6, 22, 36]) for (const s of [-1, 1]) {
    сетка(new THREE.CylinderGeometry(0.03, 0.03, 0.25, 8), латуньМ, x, 1.9, s*2.82).rotation.x = Math.PI/2;
    const аб = сетка(new THREE.CylinderGeometry(0.08, 0.14, 0.2, 18, 1, true), new THREE.MeshStandardMaterial({ color:0xf3d9a4, emissive:0xffc876, emissiveIntensity:1.2, side:THREE.DoubleSide }), x, 2.0, s*2.72);
    аб.castShadow = false; ЭТ.плафоны.push(аб); }
  for (const x of [-38, -18, 2, 22, 38]) лампа('этаж', x, 2.7, 0, 0xffd9a0, 9, 13);
  // 🪴 пальма в кадке, кресло, огнетушитель, картина-указатель
  кадка(-44.3, -2.2); кадка(40.5, 2.2); кадка(10, -2.3);
  const огнТ = холст(128, 256, (gg, w, h) => { gg.fillStyle = '#c81e1e'; gg.fillRect(0, 0, w, h); gg.fillStyle = '#fff'; gg.fillRect(20, 90, 88, 60); gg.fillStyle = '#c81e1e'; gg.font = 'bold 22px system-ui'; gg.fillText('ОП-4', 34, 128); });
  сетка(new THREE.CylinderGeometry(0.1, 0.1, 0.55, 20), мат.карта(огнТ, 0.35), -8, 0.6, -2.82);
  const укТ = холст(512, 128, (gg, w, h) => { gg.fillStyle = '#1b1712'; gg.fillRect(0, 0, w, h); gg.strokeStyle = '#c9a24a'; gg.lineWidth = 6; gg.strokeRect(6, 6, w - 12, h - 12);
    gg.fillStyle = '#e9d9a6'; gg.font = 'bold 40px Georgia'; gg.textAlign = 'center'; gg.fillText('← 501–503 · 505 →', w/2, 80); });
  сетка(new THREE.PlaneGeometry(1.4, 0.35), new THREE.MeshStandardMaterial({ map:укТ, roughness:0.5 }), 20, 1.8, -2.93);
  // номера друзей и твой
  for (const [x, номер] of [[-18, '501'], [-2, '502'], [14, '503'], [30, '505']]) номер_(x, номер);
  // лестница (закрыта на ремонт), бельевая
  дверь(-3, -3, 'x', 'ЛЕСТНИЦА', true).сообщ = '🚧 Лестница на ремонте — заколочено'; лента(-3, -3.05);
  дверь(-30, -3, 'x', 'БЕЛЬЁ', true).сообщ = '🔒 Бельевая заперта';
  const д504 = дверь(16, -3, 'x', '504', true); д504.сообщ = '🚪 «Не беспокоить». Тут никого.';
  лифт(29, -3);
  мусоропровод();
}
function кадка(x, z) {
  сетка(new THREE.CylinderGeometry(0.32, 0.26, 0.6, 20), мат.карта(деревоТ('#5c3317', '#2e170a'), 0.6), x, 0.3, z);
  const лист = new THREE.MeshStandardMaterial({ color:0x2f6b33, roughness:0.6, side:THREE.DoubleSide });
  for (let i = 0; i < 9; i++) { const a = i/9*6.28, л = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.1), лист); л.position.set(x + Math.cos(a)*0.2, 1.1, z + Math.sin(a)*0.2);
    л.rotation.set(Math.sin(a)*0.7, -a, Math.cos(a)*0.7); scene.add(л); }
  кирпич(x - 0.32, x + 0.32, z - 0.32, z + 0.32, 0, 0.6, 'кадка');
}
function лента(x, z) { const т = холст(256, 32, (g, w, h) => { for (let i = -2; i < 20; i++) { g.fillStyle = i % 2 ? '#111' : '#facc15'; g.beginPath(); g.moveTo(i*20, 0); g.lineTo(i*20 + 20, 0); g.lineTo(i*20 + 4, h); g.lineTo(i*20 - 16, h); g.fill(); }
    g.fillStyle = '#facc15'; g.fillRect(70, 6, 116, 20); g.fillStyle = '#111'; g.font = 'bold 16px system-ui'; g.fillText('РЕМОНТ', 96, 22); });
  for (const [y, r] of [[1.5, 0.3], [1.1, -0.3]]) { const л = сетка(new THREE.PlaneGeometry(1.5, 0.14), new THREE.MeshBasicMaterial({ map:т, side:THREE.DoubleSide }), x, y, z); л.rotation.z = r; } }
/* 🛏 номер: кровать, тумбочки с лампой, шкаф, окно со шторами, зеркало на стене, чемодан */
function номер_(cx, номер) {
  const z0 = 3, z1 = 13, x0 = cx - 7, x1 = cx + 7;
  const пол = плоскость(14, 10, деревоТ('#6b4a2c', '#3a2414'), [3, 2], cx, 0.001, (z0 + z1)/2, -Math.PI/2, 0, 0.6);
  кирпич(x0, x1, z0, z1, -1, 0, 'пол');
  const пот = сетка(new THREE.PlaneGeometry(14, 10), мат.пластик(0xece4d2, 0.95), cx, 3.1, (z0 + z1)/2); пот.rotation.x = Math.PI/2; пот.castShadow = false;
  const об2 = холст(256, 256, (g, w, h) => { g.fillStyle = '#c9b48f'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(120,90,50,.15)'; g.fillRect(x, 0, 10, h); } шум(g, w, h, 2000, ['rgba(0,0,0,.05)'], 2); });
  стена('x', z0, x0, x1, 3.1, [[cx, 1.2, 2.3]], об2, 1);
  стена('x', z1, x0, x1, 3.1, [[cx, 2.2, 2.5]], об2, -1);
  стена('z', x0, z0, z1, 3.1, [], об2, 1); стена('z', x1, z0, z1, 3.1, [], об2, -1);
  // окно на улицу (север): ночь, луна, шторы
  const ночь = холст(256, 256, (g, w, h) => { g.fillStyle = '#0c1430'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; for (let i = 0; i < 50; i++) g.fillRect(rnd(0, w), rnd(0, h*0.7), 1.2, 1.2);
    for (let x = 0; x < w; x += 40) { const вы = rnd(40, 120); g.fillStyle = '#05050c'; g.fillRect(x, h - вы, 34, вы); g.fillStyle = '#e9c46a'; if (Math.random() < 0.5) g.fillRect(x + 10, h - вы + 20, 6, 8); } });
  const ок = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.5), new THREE.MeshBasicMaterial({ map:ночь, fog:false })); ок.position.set(cx, 1.45, z1 + 0.2); ок.rotation.y = Math.PI; scene.add(ок);
  сетка(new THREE.PlaneGeometry(2.2, 2.5), мат.стекло(0xbcd2ff, 0.1), cx, 1.45, z1 + 0.05).rotation.y = Math.PI;
  кирпич(cx - 1.1, cx + 1.1, z1 - 0.06, z1 + 0.06, 0, 2.5, 'окно');
  for (const [w, h, x2, y] of [[2.4, 0.1, 0, 2.72], [2.4, 0.1, 0, 0.18], [0.1, 2.6, -1.15, 1.45], [0.1, 2.6, 1.15, 1.45], [0.06, 2.5, 0, 1.45]]) сетка(new THREE.BoxGeometry(w, h, 0.12), мат.пластик(0xf4ecd8, 0.5), cx + x2, y, z1 - 0.02);
  const штТ = холст(128, 256, (g, w, h) => { g.fillStyle = '#5b1f2b'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 12) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 5, h); } }, [1, 1]);
  for (const s of [-1, 1]) { const гео = new THREE.PlaneGeometry(0.9, 2.9, 16, 4); const p = гео.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i)*14)*0.06);
    гео.computeVertexNormals(); const ш = сетка(гео, new THREE.MeshStandardMaterial({ map:штТ, roughness:0.95, side:THREE.DoubleSide }), cx + s*1.55, 1.55, z1 - 0.18); ш.rotation.y = Math.PI; }
  // кровать у восточной стены
  const кр = new THREE.Group(); кр.position.set(x1 - 1.15, 0, 8.6); scene.add(кр);
  сетка(скругл(2.1, 0.32, 2.05, 0.05), мат.карта(деревоТ('#4a2c18', '#24140a'), 0.6), 0, 0.3, 0, кр);
  сетка(скругл(1.95, 0.22, 1.95, 0.08), мат.пластик(0xf2efe6, 0.9), 0, 0.56, 0, кр);
  const одТ = холст(256, 256, (g, w, h) => { g.fillStyle = '#7a2434'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d6b36a'; g.lineWidth = 3; for (let y = 16; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
  const одеяло = сетка(скругл(1.7, 0.14, 2.02, 0.06), мат.карта(одТ, 0.95), -0.15, 0.73, 0, кр);
  for (const s of [-0.45, 0.45]) сетка(скругл(0.42, 0.16, 0.7, 0.07), мат.пластик(0xfafaf5, 0.9), 0.78, 0.76, s, кр);
  сетка(скругл(0.12, 1.2, 2.1, 0.04), мат.карта(деревоТ('#4a2c18', '#24140a'), 0.6), 1.05, 0.9, 0, кр);
  кирпич(x1 - 2.2, x1 - 0.1, 7.55, 9.65, 0, 0.8, 'кровать');
  // тумбочки с лампами
  for (const s of [-1, 1]) { const tz = 8.6 + s*1.45; сетка(скругл(0.5, 0.55, 0.45, 0.03), мат.карта(деревоТ('#4a2c18', '#24140a'), 0.6), x1 - 0.35, 0.28, tz);
    сетка(new THREE.CylinderGeometry(0.06, 0.09, 0.3, 14), латуньМ, x1 - 0.35, 0.7, tz);
    const аб = сетка(new THREE.CylinderGeometry(0.1, 0.17, 0.2, 18, 1, true), new THREE.MeshStandardMaterial({ color:0xf3e2bd, emissive:0xffcf80, emissiveIntensity:номер === '505' ? 0.9 : 0.15, side:THREE.DoubleSide }), x1 - 0.35, 0.92, tz); аб.castShadow = false;
    кирпич(x1 - 0.6, x1 - 0.1, tz - 0.25, tz + 0.25, 0, 0.55, 'тумбочка'); }
  // шкаф
  const шк = new THREE.Group(); шк.position.set(x0 + 0.38, 0, 5); scene.add(шк);
  сетка(скругл(0.7, 2.2, 1.6, 0.03), мат.карта(деревоТ('#5c3317', '#2e170a'), 0.55), 0, 1.1, 0, шк);
  for (const s of [-1, 1]) сетка(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 8), латуньМ, 0.37, 1.1, s*0.08, шк);
  кирпич(x0, x0 + 0.75, 4.2, 5.8, 0, 2.2, 'шкаф');
  // чемодан у кровати
  const чем = new THREE.Group(); чем.position.set(x1 - 3, 0, 11.4); чем.rotation.y = 0.3; scene.add(чем);
  const цв = { '501':0x1d4ed8, '502':0xbe185d, '503':0x15803d, '505':0xb45309 }[номер];
  сетка(скругл(0.5, 0.65, 0.25, 0.05), мат.глянец(цв), 0, 0.36, 0, чем); сетка(new THREE.TorusGeometry(0.08, 0.015, 6, 12, Math.PI), мат.резина(), 0, 0.71, 0, чем);
  // кресло у окна и коврик
  const кре = new THREE.Group(); кре.position.set(x0 + 2, 0, 11.6); кре.rotation.y = -0.6; scene.add(кре);
  const крМ = мат.карта(холст(128, 128, (g, w, h) => { g.fillStyle = '#2f4a3a'; g.fillRect(0, 0, w, h); шум(g, w, h, 900, ['rgba(255,255,255,.05)'], 2); }), 0.95);
  сетка(скругл(0.8, 0.4, 0.75, 0.1), крМ, 0, 0.35, 0, кре); сетка(скругл(0.8, 0.7, 0.18, 0.08), крМ, 0, 0.8, -0.3, кре);
  for (const s of [-1, 1]) сетка(скругл(0.14, 0.5, 0.75, 0.06), крМ, s*0.4, 0.55, 0, кре);
  кирпич(x0 + 1.5, x0 + 2.5, 11.1, 12.1, 0, 0.6, 'кресло');
  // 🪞 зеркало на западной стене (у друзей — с ними внутри)
  const друг = ДРУЗЬЯ.find(д => д.номер === номер);
  const з = зеркало(x0 + 0.08, 1.6, 8.6, Math.PI/2, друг || null, 'этаж');
  const д = дверь(cx, z0, 'x', номер, false);
  ЭТ.номера[номер] = { cx, дверь:д, зеркало:з, друг, проверен:false, внутри:(x, z) => x > x0 && x < x1 && z > z0 && z < z1 };
  if (номер === '505') { лампа('этаж', x1 - 0.4, 1.3, 8.6 - 1.45, 0xffcf80, 9, 10); лампа('этаж', cx, 2.7, 8, 0xffe2b0, 6, 12);   // твой номер — светлый, обжитой
    const твТ = холст(512, 128, (g, w, h) => { g.fillStyle = '#2a1a05'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a24a'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = '#f5d68a'; g.font = 'bold 52px Georgia'; g.textAlign = 'center'; g.fillText('505 · ТВОЙ НОМЕР', w/2, 84); });
    const тв = сетка(new THREE.PlaneGeometry(1.5, 0.38), new THREE.MeshStandardMaterial({ map:твТ, emissive:0xffcf80, emissiveMap:твТ, emissiveIntensity:0.5 }), cx, 2.55, z0 - 0.08); тв.rotation.y = Math.PI; }
}
/* 🛗 ЛИФТ: латунные двери, табло этажа, кнопка. Едет — двери разъезжаются */
const ЛИФТЫ = [];
/* s = 1 — кабина «на юг» (−z, как на 5-м этаже), s = −1 — «на север» (в лобби) */
function лифт(x, z, зн, s) {
  зн = зн || 'этаж'; s = s || 1;
  const g = new THREE.Group(); g.position.set(x, 0, z); if (s < 0) g.rotation.y = Math.PI; scene.add(g);
  const каб = new THREE.Group(); каб.position.set(0, 0, -2.2); g.add(каб);
  const кабТ = холст(256, 256, (gg, w, h) => { gg.fillStyle = '#4b2c16'; gg.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { gg.fillStyle = '#6a4024'; gg.fillRect(x + 6, 6, 52, h - 12); } });
  for (const [w, h, x2, y, z2, ry] of [[2, 2.6, 0, 1.3, -1, 0], [2, 2.6, -1, 1.3, 0, Math.PI/2], [2, 2.6, 1, 1.3, 0, -Math.PI/2]]) { const п = сетка(new THREE.PlaneGeometry(w, h), мат.карта(кабТ, 0.6), x2, y, z2, каб); п.rotation.y = ry; }
  сетка(new THREE.PlaneGeometry(2, 3.3), мат.пластик(0x2a2420, 0.7), 0, 0.012, 0.55, каб).rotation.x = -Math.PI/2;   // пол кабины до самого порога
  const свет = сетка(new THREE.PlaneGeometry(1.4, 1.4), мат.светит(0xfff4d8, 1.2), 0, 2.58, 0, каб); свет.rotation.x = Math.PI/2;
  // панель с кнопками этажей в кабине
  const пан = new THREE.Group(); пан.position.set(0.97, 1.3, -0.3); пан.rotation.y = -Math.PI/2; каб.add(пан);
  сетка(скругл(0.3, 0.7, 0.03, 0.02), мат.латунь(0.3), 0, 0, 0, пан);
  for (let i = 0; i < 12; i++) сетка(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 12), мат.светит(0xfff0b0, i < 2 ? 0.8 : 0.1), -0.07 + (i % 2)*0.14, 0.28 - Math.floor(i/2)*0.1, 0.02, пан).rotation.x = Math.PI/2;
  const к = (x0, x1, z0, z1, y0, y1, имя) => кирпич(x + x0, x + x1, z + s*z0, z + s*z1, y0, y1, имя);
  // ⚠️ пол кабины — до порога: была щель между полом этажа и кабиной, Марк проваливался
  к(-1, 1, -3.3, 0.15, -1, 0, 'лифт');
  // стенки кабины: бока и задняя (17.10 — их съел комментарий выше, из кабины можно было выйти назад и упасть)
  к(-1.1, -1, -3.3, 0, 0, 3, 'лифт'); к(1, 1.1, -3.3, 0, 0, 3, 'лифт'); к(-1, 1, -3.3, -3.2, 0, 3, 'лифт');
  const дв = [];
  for (const sd of [-1, 1]) { const д = сетка(скругл(0.8, 2.3, 0.05, 0.01), мат.латунь(0.25), sd*0.4, 1.15, -0.02, g); дв.push(д); }
  const дКирпич = к(-0.8, 0.8, -0.08, 0.02, 0, 2.3, 'двери лифта');
  for (const [w, h, x2, y] of [[0.14, 2.6, -0.88, 1.3], [0.14, 2.6, 0.88, 1.3], [1.9, 0.18, 0, 2.5]]) сетка(скругл(w, h, 0.14, 0.02), мат.латунь(0.3), x2, y, 0.03, g);
  const таблоC = document.createElement('canvas'); таблоC.width = 256; таблоC.height = 64; const таблоТ = new THREE.CanvasTexture(таблоC); таблоТ.colorSpace = THREE.SRGBColorSpace;
  сетка(new THREE.PlaneGeometry(0.8, 0.2), new THREE.MeshBasicMaterial({ map:таблоТ }), 0, 2.78, 0.05, g);
  const кн = сетка(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 18), мат.светит(0xfff0b0, 0.3), 1.15, 1.2, 0.04, g); кн.rotation.x = Math.PI/2;
  сетка(скругл(0.18, 0.32, 0.03, 0.02), мат.латунь(0.3), 1.15, 1.2, 0.02, g);
  const Л = { g, дв, дКирпич, табло:таблоC, таблоТ, кн, этаж:зн === 'подвал' ? 0 : зн === 'лобби' ? 1 : 5, едет:false, цель:1, откр:0, x, z, s, зн, кабина:{ x, z:z - s*2.2 },
    лампа:лампа(зн, x, 2.4, z - s*2.2, 0xfff1d0, 3, 5) };
  ЛИФТЫ.push(Л); if (зн === 'этаж') ЭТ.лифт = Л;
  лифтТабло(Л.этаж, Л);
  return Л;
}
function лифтТабло(n, Л) { Л = Л || ЭТ.лифт; const g = Л.табло.getContext('2d'); g.fillStyle = '#120806'; g.fillRect(0, 0, 256, 64);
  for (let i = 1; i <= 5; i++) { g.fillStyle = i === n ? '#ffb347' : '#4a2a14'; g.font = 'bold 40px Georgia'; g.textAlign = 'center'; g.fillText(String(i), 26 + (i - 1)*51, 47); }
  Л.таблоТ.needsUpdate = true; }
function лифтТик(dt) {
  for (const Л of ЛИФТЫ) {
    // двери сами открываются, когда подходишь (если кнопки уже добыты)
    if (!Л.едет && !Л.откр && state === 'play' && Л.зн === зона && Math.hypot(И.x - Л.x, И.z - Л.z) < 2.2 && typeof кнопкиЕсть === 'function' && кнопкиЕсть().size && !(сюжет && сюжет.этап === 'морф')) { Л.откр = 1; Snd.дзынь(); }
    if (Л.едет) { Л.т = (Л.т || 0) + dt; if (Л.т > 1.4) { Л.т = 0; Л.этаж += Math.sign(Л.цель - Л.этаж); лифтТабло(Л.этаж, Л); Snd.тон(220, 0.15, 'sine', 0.03);
        if (Л.этаж === Л.цель) { Л.едет = false; Snd.дзынь(); Л.откр = 1; Л.приехал && Л.приехал(); } } }
    const цель = Л.откр ? 0.78 : 0; Л.дв.forEach((д, i) => { const sd = i ? 1 : -1; д.position.x += (sd*(0.4 + цель) - д.position.x)*Math.min(1, dt*2.2); });
    Л.дКирпич.y1 = Л.откр ? -49 : 2.3; Л.дКирпич.y0 = Л.откр ? -50 : 0;
  }
}
/* 🗑 МУСОРОПРОВОД в западном торце: металлический люк с ручкой и надписью */
function мусоропровод() {
  const g = new THREE.Group(); g.position.set(-45.93, 0, 0); g.rotation.y = Math.PI/2; scene.add(g);
  сетка(скругл(0.9, 1.6, 0.1, 0.03), мат.металл(0x6b7078, 0.5), 0, 1.0, 0.02, g);
  const петля = new THREE.Group(); петля.position.set(-0.32, 1.25, 0.09); g.add(петля);
  сетка(скругл(0.64, 0.52, 0.06, 0.03), мат.металл(0x8a9098, 0.35), 0.32, 0, 0, петля);
  сетка(new THREE.TorusGeometry(0.07, 0.015, 6, 14, Math.PI), мат.металл(0x2a2c30, 0.4), 0.32, -0.12, 0.05, петля).rotation.z = Math.PI;
  const надТ = холст(256, 64, (gg, w, h) => { gg.fillStyle = '#d8d0b8'; gg.fillRect(0, 0, w, h); gg.fillStyle = '#2a2018'; gg.font = 'bold 26px system-ui'; gg.textAlign = 'center'; gg.fillText('МУСОРОПРОВОД', w/2, 42); });
  сетка(new THREE.PlaneGeometry(0.7, 0.17), new THREE.MeshStandardMaterial({ map:надТ, roughness:0.7 }), 0, 1.68, 0.08, g);
  const дыра = сетка(new THREE.PlaneGeometry(0.6, 0.48), new THREE.MeshBasicMaterial({ color:0x020202 }), 0, 1.25, 0.075, g);
  ЭТ.люк = { петля, открыт:false, x:-45.5, z:0 };
}
