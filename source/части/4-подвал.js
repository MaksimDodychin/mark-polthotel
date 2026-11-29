
/* ═══════════ 🧱 ПОДВАЛ (x≈300): мусорная, коридор с трубами, котельная, камера хранения, лестница; ГАРАЖ ═══════════
   Мусорная x 292…304 · коридор x 304…334, z −2…2 · котельная север x 312…324, z 2…12 · камера хранения юг x 314…330, z −14…−2
   · лестница наверх (ступеньки → площадка → большая дверь «↑ ЛОББИ») x 304…312, z −10…−2 · гараж x 334…360, z −12…12 */
const ПОД = { рубильник:null, ворота:null, свет:[], запертоГараж:true, ступень:null };
function пол_(x0, x1, z0, z1, т, повт, y) { const m = плоскость(x1 - x0, z1 - z0, т, повт, (x0 + x1)/2, y || 0, (z0 + z1)/2, -Math.PI/2, 0, 0.85); m.receiveShadow = true; кирпич(x0, x1, z0, z1, (y || 0) - 1, y || 0, 'пол'); return m; }
function потолок_(x0, x1, z0, z1, h, т) { const m = сетка(new THREE.PlaneGeometry(x1 - x0, z1 - z0), т ? мат.карта(т, 0.95) : мат.пластик(0x3a3632, 0.95), (x0 + x1)/2, h, (z0 + z1)/2); m.rotation.x = Math.PI/2; m.castShadow = false; }
function трубы(x0, x1, z, y, n) { const ц = [0x7a5b3a, 0x556070, 0x8a3a2a];
  for (let i = 0; i < n; i++) { const т = сетка(new THREE.CylinderGeometry(0.09 + i*0.03, 0.09 + i*0.03, x1 - x0, 14), мат.металл(ц[i % 3], 0.55), (x0 + x1)/2, y - i*0.28, z + i*0.25); т.rotation.z = Math.PI/2;
    for (let x = x0 + 1; x < x1; x += 3) сетка(new THREE.CylinderGeometry(0.13 + i*0.03, 0.13 + i*0.03, 0.08, 14), мат.металл(0x3a3a3a, 0.5), x, y - i*0.28, z + i*0.25).rotation.z = Math.PI/2; } }
function лампочка(зн, x, y, z, сила) { сетка(new THREE.CylinderGeometry(0.01, 0.01, 0.4, 6), мат.резина(), x, y + 0.2, z);
  const к = сетка(new THREE.SphereGeometry(0.09, 14, 10), мат.светит(0xffd9a0, 2), x, y, z); к.castShadow = false;
  for (let i = 0; i < 4; i++) { const р = сетка(new THREE.TorusGeometry(0.13, 0.008, 4, 16), мат.металл(0x333333), x, y, z); р.rotation.y = i*Math.PI/4; }
  const L = лампа(зн, x, y - 0.1, z, 0xffcf8a, сила || 7, 11); L.колба = к; return L; }
function построитьПодвал() {
  const X = 300;
  // мусорная: контейнер с мешками (сюда падаешь из трубы)
  пол_(X - 8, X + 4, -5, 5, бетонТ, [3, 3]); потолок_(X - 8, X + 4, -5, 5, 3.4);
  стена('x', -5, X - 8, X + 4, 3.4, [], бетонТ, 1); стена('x', 5, X - 8, X + 4, 3.4, [], бетонТ, -1); стена('z', X - 8, -5, 5, 3.4, [], бетонТ, 1);
  стена('z', X + 4, -5, 5, 3.4, [[0, 1.4, 2.3]], бетонТ, -1);
  const жёлоб = сетка(new THREE.CylinderGeometry(0.45, 0.45, 2.2, 24, 1, true), мат.металл(0x5d636b, 0.5), X - 5, 2.5, 0); жёлоб.material.side = THREE.DoubleSide;
  const конт = new THREE.Group(); конт.position.set(X - 5, 0, 0); scene.add(конт);
  сетка(скругл(3.2, 1.2, 2.2, 0.06), мат.металл(0x2f5a3a, 0.6), 0, 0.6, 0, конт);
  const мешМ = new THREE.MeshStandardMaterial({ color:0x15161a, roughness:0.35, metalness:0.1 });
  for (let i = 0; i < 9; i++) { const м = сетка(new THREE.SphereGeometry(rnd(0.35, 0.55), 14, 10), мешМ, rnd(-1.2, 1.2), 1.2 + rnd(0, 0.35), rnd(-0.7, 0.7), конт); м.scale.y = 0.7; }
  кирпич(X - 6.6, X - 3.4, -1.1, 1.1, 0, 1.45, 'контейнер');
  лампочка('подвал', X - 2, 3.1, 0, 5);
  // коридор с трубами
  пол_(X + 4, X + 34, -2, 2, бетонТ, [8, 1]); потолок_(X + 4, X + 34, -2, 2, 3.2);
  стена('x', 2, X + 4, X + 34, 3.2, [[X + 18, 1.4, 2.3]], бетонТ, -1); стена('x', -2, X + 4, X + 34, 3.2, [[X + 8, 2.6, 2.8], [X + 22, 1.4, 2.3]], бетонТ, 1);   // широкий проход к лестнице
  трубы(X + 4, X + 34, 1.6, 2.9, 3);
  for (const x of [X + 9, X + 18, X + 27]) ПОД.свет.push(лампочка('подвал', x, 2.9, 0, 6));
  // котельная (север): котёл, манометры, РУБИЛЬНИК
  пол_(X + 12, X + 24, 2, 12, бетонТ, [3, 3]); потолок_(X + 12, X + 24, 2, 12, 3.4);
  стена('z', X + 12, 2, 12, 3.4, [], бетонТ, 1); стена('z', X + 24, 2, 12, 3.4, [], бетонТ, -1); стена('x', 12, X + 12, X + 24, 3.4, [], бетонТ, -1);
  const котёл = сетка(new THREE.CylinderGeometry(1.4, 1.4, 3, 32), мат.металл(0x5a4a3a, 0.6), X + 20, 1.5, 8.5);
  сетка(new THREE.SphereGeometry(1.4, 32, 16, 0, Math.PI*2, 0, Math.PI/2), мат.металл(0x5a4a3a, 0.6), X + 20, 3, 8.5);
  for (const y of [0.6, 1.6, 2.6]) сетка(new THREE.TorusGeometry(1.42, 0.05, 8, 40), мат.металл(0x2a2a2a, 0.5), X + 20, y, 8.5).rotation.x = Math.PI/2;
  const огонь = сетка(new THREE.PlaneGeometry(0.6, 0.4), мат.светит(0xff6a1a, 2.5), X + 20, 0.6, 7.08); огонь.castShadow = false;
  кирпич(X + 18.6, X + 21.4, 7.1, 9.9, 0, 3.4, 'котёл');
  const манТ = холст(128, 128, (g, w, h) => { g.fillStyle = '#f2ead8'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 3;
    for (let i = 0; i <= 10; i++) { const a = Math.PI*0.75 + i/10*Math.PI*1.5; g.beginPath(); g.moveTo(64 + Math.cos(a)*48, 64 + Math.sin(a)*48); g.lineTo(64 + Math.cos(a)*56, 64 + Math.sin(a)*56); g.stroke(); }
    g.strokeStyle = '#c00'; g.beginPath(); g.moveTo(64, 64); g.lineTo(100, 40); g.stroke(); });
  for (const y of [1.8, 2.3]) сетка(new THREE.CircleGeometry(0.16, 24), new THREE.MeshStandardMaterial({ map:манТ }), X + 18.55, y, 8.5).rotation.y = -Math.PI/2;
  // рубильник на стене: коробка, рукоять вниз (выключен)
  const щит = new THREE.Group(); щит.position.set(X + 12.08, 1.4, 6); щит.rotation.y = Math.PI/2; scene.add(щит);
  сетка(скругл(0.6, 0.8, 0.2, 0.03), мат.металл(0x4a5a4a, 0.5), 0, 0, 0.1, щит);
  const рук = new THREE.Group(); рук.position.set(0, 0, 0.22); щит.add(рук);
  сетка(new THREE.CylinderGeometry(0.025, 0.025, 0.4, 8), мат.металл(0x999999, 0.3), 0, -0.2, 0, рук);
  сетка(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 12), мат.пластик(0xc81e1e, 0.4), 0, -0.42, 0, рук).rotation.z = Math.PI/2;
  рук.rotation.x = 0.4;
  const знТ = холст(256, 128, (g, w, h) => { g.fillStyle = '#facc15'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.font = 'bold 28px system-ui'; g.textAlign = 'center'; g.fillText('⚡ ГАРАЖ', w/2, 52); g.font = 'bold 22px system-ui'; g.fillText('ВКЛ ↑  ВЫКЛ ↓', w/2, 96); });
  сетка(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshStandardMaterial({ map:знТ }), 0, 0.62, 0.12, щит);
  ПОД.рубильник = { рук, x:X + 12.6, z:6, вкл:false };
  лампочка('подвал', X + 16, 3.1, 4, 5);
  // камера хранения (юг): стеллажи, ЧЕМОДАНЫ — арена Стюарда
  пол_(X + 14, X + 32, -14, -2, плиткаТ, [4, 3]); потолок_(X + 14, X + 32, -14, -2, 3.6);
  стена('z', X + 14, -14, -2, 3.6, [], бетонТ, 1); стена('z', X + 32, -14, -2, 3.6, [], бетонТ, -1); стена('x', -14, X + 14, X + 32, 3.6, [], бетонТ, 1);
  for (const x of [X + 15, X + 31]) for (const z of [-11, -5]) стеллаж(x, z);
  const стойкаТ = холст(512, 128, (g, w, h) => { g.fillStyle = '#2a1d10'; g.fillRect(0, 0, w, h); g.fillStyle = '#e9c46a'; g.font = 'bold 54px Georgia'; g.textAlign = 'center'; g.fillText('КАМЕРА ХРАНЕНИЯ', w/2, 84); });
  сетка(new THREE.PlaneGeometry(3, 0.75), new THREE.MeshStandardMaterial({ map:стойкаТ, emissive:0x553311, emissiveIntensity:0.3 }), X + 22, 2.6, -13.92);
  ПОД.арена = { x0:X + 15, x1:X + 31, z0:-13, z1:-3 };
  for (const [x, z] of [[X + 18, -6], [X + 26, -9]]) ПОД.свет.push(лампочка('подвал', x, 3.3, z, 7));
  // 🪜 лестница наверх (Марк 11.10: «просто большая дверь, а там просто идти вверх по лестнице»):
  // девять ступенек от входа к площадке, на площадке — большая двустворчатая дверь «↑ ЛОББИ»
  пол_(X + 4, X + 12, -10, -2, бетонТ, [2, 2]); потолок_(X + 4, X + 12, -10, -2, 5);
  стена('z', X + 4, -10, -2, 5, [], бетонТ, 1); стена('z', X + 12, -10, -2, 5, [], бетонТ, -1); стена('x', -10, X + 4, X + 12, 5, [], бетонТ, 1);
  const ступМ = мат.карта(бетонТ, 0.9), кромМ = мат.металл(0x8a7a5a, 0.5);
  for (let i = 0; i < 9; i++) { const верх = 0.2*(i + 1), z1 = -3.3 - i*0.42, z0 = z1 - 0.42;
    сетка(new THREE.BoxGeometry(4, верх, 0.42), ступМ, X + 8, верх/2, (z0 + z1)/2);
    сетка(new THREE.BoxGeometry(4, 0.03, 0.05), кромМ, X + 8, верх + 0.01, z1 - 0.03);
    кирпич(X + 6, X + 10, z0, z1, 0, верх, 'ступенька'); }
  сетка(new THREE.BoxGeometry(4, 1.8, 2.82), ступМ, X + 8, 0.9, -8.49); кирпич(X + 6, X + 10, -9.9, -7.08, 0, 1.8, 'площадка');
  for (const sx of [-1, 1]) { const пер = new THREE.CatmullRomCurve3([[X + 8 + sx*2, 1.0, -3.3], [X + 8 + sx*2, 2.8, -7.1], [X + 8 + sx*2, 2.8, -9.8]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
    сетка(new THREE.TubeGeometry(пер, 30, 0.04, 8), мат.металл(0xb8bec6, 0.3)); кирпич(X + 8 + sx*2 - 0.06, X + 8 + sx*2 + 0.06, -9.9, -3.3, 0, 3, 'перила'); }
  const дверьЛ = дверь(X + 8, -10, 'x', '↑ ЛОББИ', true); дверьЛ.g.position.y = 1.8; дверьЛ.g.scale.set(1.5, 1.25, 1); дверьЛ.к.y0 = 1.8; дверьЛ.к.y1 = 4.6; ПОД.дверьНаверх = дверьЛ;
  const стрТ = холст(512, 128, (g, w, h) => { g.fillStyle = '#15803d'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px system-ui'; g.textAlign = 'center'; g.fillText('↑ ЛОББИ · 1 ЭТАЖ', w/2, 86); });
  сетка(new THREE.PlaneGeometry(2, 0.5), new THREE.MeshStandardMaterial({ map:стрТ, emissive:0x22c55e, emissiveMap:стрТ, emissiveIntensity:0.8 }), X + 8, 4.75, -9.92);
  ПОД.свет.push(лампочка('подвал', X + 8, 4.6, -6, 5));
  // ворота в гараж (рольставня, без тока не поднять)
  const рол = new THREE.Group(); рол.position.set(X + 34, 0, 0); scene.add(рол);
  const ролТ = холст(128, 256, (g, w, h) => { for (let y = 0; y < h; y += 12) { g.fillStyle = y % 24 ? '#8a9098' : '#6a7078'; g.fillRect(0, y, w, 12); } });
  const полотно = сетка(new THREE.PlaneGeometry(4, 3.2), new THREE.MeshStandardMaterial({ map:ролТ, metalness:0.6, roughness:0.45, side:THREE.DoubleSide }), 0, 1.6, 0, рол); полотно.rotation.y = Math.PI/2;
  ПОД.ворота = { рол, полотно, к:кирпич(X + 33.9, X + 34.1, -2, 2, 0, 3.2, 'ворота гаража'), подъём:0, цель:0 };
  стена('z', X + 34, -2, 2, 3.2, [[0, 4, 3.2]], бетонТ, -1);
  построитьГараж();
}
function стеллаж(x, z) { const м = мат.металл(0x6a6f76, 0.5);
  for (const dx of [-0.45, 0.45]) for (const dz of [-1.5, 1.5]) сетка(new THREE.BoxGeometry(0.06, 2.6, 0.06), м, x + dx, 1.3, z + dz);
  for (const y of [0.2, 1.0, 1.8, 2.5]) сетка(new THREE.BoxGeometry(0.95, 0.05, 3.05), м, x, y, z);
  кирпич(x - 0.5, x + 0.5, z - 1.55, z + 1.55, 0, 2.6, 'стеллаж'); }
/* 🚐 ГАРАЖ: фургон отеля, верстак, инструменты на стене, коробки — и РАКЕТА-3000 на подставке под лампой */
const ГАР = { ракета:null, коробки:[], завал:false };
function построитьГараж() {
  const X = 334;
  пол_(X, X + 26, -12, 12, бетонТ, [5, 5]); потолок_(X, X + 26, -12, 12, 4.6);
  стена('x', -12, X, X + 26, 4.6, [[X+10,1.6,2.6]], бетонТ, 1); стена('x', 12, X, X + 26, 4.6, [], бетонТ, -1); стена('z', X + 26, -12, 12, 4.6, [], бетонТ, -1);
  стена('z', X, -12, 12, 4.6, [[0, 4, 3.2]], бетонТ, 1);
  // Нулевой этаж: кабина в гараже, кнопка 0 остаётся на панели лифта.
  пол_(X+8.8,X+11.2,-15.4,-11.8,бетонТ,[1,1]);ПОД.лифт=лифт(X+10,-12,'подвал',1);
  // разметка на полу
  for (const z of [-7, 3]) сетка(new THREE.PlaneGeometry(12, 0.15), мат.пластик(0xe9c46a, 0.7), X + 15, 0.01, z).rotation.x = -Math.PI/2;
  фургон(X + 15, -2);
  // верстак и инструменты на перфопанели
  const в = new THREE.Group(); в.position.set(X + 24.6, 0, 7); в.rotation.y = -Math.PI/2; scene.add(в);
  сетка(скругл(3.4, 0.12, 0.9, 0.02), мат.карта(деревоТ('#8a6a3e', '#4a3418'), 0.7), 0, 0.95, 0, в);
  for (const dx of [-1.6, 1.6]) сетка(new THREE.BoxGeometry(0.08, 0.95, 0.8), мат.металл(0x3a3f46), dx, 0.47, 0, в);
  const перфТ = холст(256, 128, (g, w, h) => { g.fillStyle = '#9c7a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a3418'; for (let y = 8; y < h; y += 14) for (let x = 8; x < w; x += 14) { g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.fill(); } });
  сетка(new THREE.PlaneGeometry(3.4, 1.4), new THREE.MeshStandardMaterial({ map:перфТ }), 0, 1.9, -0.44, в);
  for (let i = 0; i < 6; i++) { const и = сетка(new THREE.BoxGeometry(0.05, rnd(0.3, 0.5), 0.03), мат.металл(0xc0c4c8, 0.3), -1.4 + i*0.55, 1.9, -0.4, в); и.rotation.z = rnd(-0.3, 0.3); }
  кирпич(X + 24.1, X + 25.1, 5.3, 8.7, 0, 1.0, 'верстак');
  // канистры, шины
  for (let i = 0; i < 3; i++) сетка(new THREE.TorusGeometry(0.34, 0.14, 12, 24), мат.резина(0x18181a), X + 2.5, 0.14 + i*0.28, 9.5).rotation.x = Math.PI/2;
  кирпич(X + 2, X + 3, 9, 10, 0, 0.84, 'шины');
  // 🚀 подставка с РАКЕТОЙ-3000 под лампой, табличка
  const п = new THREE.Group(); п.position.set(X + 21, 0, -9); scene.add(п);
  сетка(new THREE.CylinderGeometry(0.7, 0.8, 0.9, 32), мат.металл(0x2a2f36, 0.4), 0, 0.45, 0, п);
  сетка(new THREE.TorusGeometry(0.72, 0.03, 8, 40), мат.светит(0x7dd3fc, 1.4), 0, 0.92, 0, п).rotation.x = Math.PI/2;
  const р = ракетаМодель(); р.position.set(0, 0.95, 0); р.rotation.y = 0.6; п.add(р);
  const плТ = холст(512, 256, (g, w, h) => { g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7dd3fc'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#7dd3fc'; g.font = 'bold 54px system-ui'; g.textAlign = 'center'; g.fillText('РАКЕТА-3000', w/2, 90); g.fillStyle = '#e2e8f0'; g.font = '26px system-ui';
    g.fillText('всасывание · выдув · вспышка · прыжок', w/2, 150); g.font = 'italic 24px Georgia'; g.fillText('Вихрь-3000 устарел. — Проф. П.', w/2, 210); });
  const пл = сетка(new THREE.PlaneGeometry(1.1, 0.55), new THREE.MeshStandardMaterial({ map:плТ, emissive:0xffffff, emissiveMap:плТ, emissiveIntensity:0.4 }), 0, 0.6, 0.82, п); пл.rotation.x = -0.3;
  кирпич(X + 20.3, X + 21.7, -9.7, -8.3, 0, 0.9, 'подставка');
  ГАР.ракета = { g:р, п, x:X + 21, z:-9 };
  ГАР.прожектор = лампа('подвал', X + 21, 3.6, -8.5, 0xbfe3ff, 0, 9);
  for (const [x, z] of [[X + 8, -6], [X + 8, 6], [X + 18, 6]]) ПОД.свет.push(лампочка('подвал', x, 4.2, z, 0));
  // коробки (потом их надувает к воротам — завал; выдуваешь)
  for (let i = 0; i < 8; i++) ГАР.коробки.push(коробка(X + 4 + (i % 4)*1.1, 0, -10.5 + Math.floor(i/4)*1.2 + rnd(-0.1, 0.1), rnd(0.7, 0.95)));
}
function фургон(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const кузов = мат.глянец(0xe8e4dc), стеклоМ = мат.стекло(0x223040, 0.7), шинаМ = мат.резина(0x141416), дискМ = мат.металл(0xb8bec6, 0.3);
  сетка(скругл(5.4, 2.0, 2.1, 0.25), кузов, 0, 1.45, 0, g);
  сетка(скругл(1.4, 1.2, 2.06, 0.3), кузов, 2.95, 1.0, 0, g);
  сетка(new THREE.PlaneGeometry(1.0, 0.8), стеклоМ, 3.25, 2.05, 0, g).rotation.y = Math.PI/2;
  for (const s of [-1, 1]) { сетка(new THREE.PlaneGeometry(1.2, 0.7), стеклоМ, 2.3, 2.0, s*1.06, g).rotation.y = s > 0 ? 0 : Math.PI;
    сетка(new THREE.PlaneGeometry(2.8, 0.6), стеклоМ, -0.6, 2.05, s*1.06, g).rotation.y = s > 0 ? 0 : Math.PI;
    const полТ = холст(512, 128, (gg, w, h) => { gg.clearRect(0, 0, w, h); gg.fillStyle = '#5b2a86'; gg.font = 'italic 900 64px Georgia'; gg.textAlign = 'center'; gg.fillText('Отель «Полтергейст»', w/2, 84); });
    const н = сетка(new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshStandardMaterial({ map:полТ, transparent:true }), -0.4, 1.2, s*1.065, g); н.rotation.y = s > 0 ? 0 : Math.PI; }
  for (const [dx, s] of [[-1.8, 1], [-1.8, -1], [2.3, 1], [2.3, -1]]) { const к = сетка(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 24), шинаМ, dx, 0.42, s*0.95, g); к.rotation.x = Math.PI/2;
    const д = сетка(new THREE.CylinderGeometry(0.24, 0.24, 0.32, 16), дискМ, dx, 0.42, s*0.95, g); д.rotation.x = Math.PI/2; }
  for (const s of [-1, 1]) сетка(new THREE.SphereGeometry(0.12, 12, 8), мат.светит(0xfff4d0, 0.4), 3.66, 0.95, s*0.7, g);
  кирпич(x - 2.7, x + 3.7, z - 1.06, z + 1.06, 0, 2.45, 'фургон');
}
/* 📦 коробка — её можно сдуть ВЫДУВОМ: катится по полу */
const ПРЕДМЕТЫ = [];
function коробка(x, y, z, s) {
  const т = холст(128, 128, (g, w, h) => { g.fillStyle = '#b48c5c'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(200,170,120,.7)'; g.fillRect(0, h*0.45, w, 14);
    g.fillStyle = '#4a3418'; g.font = 'bold 18px system-ui'; g.fillText('ОТЕЛЬ', 30, 40); шум(g, w, h, 300, ['rgba(0,0,0,.08)'], 2); });
  const m = сетка(скругл(s, s*0.8, s, 0.03), мат.карта(т, 0.9), x, y + s*0.4, z);
  const к = кирпич(x - s/2, x + s/2, z - s/2, z + s/2, y, y + s*0.8, 'коробка'); к.подвижный = true;
  const п = { m, к, x, z, y, s, vx:0, vz:0, вид:'коробка' }; ПРЕДМЕТЫ.push(п); return п;
}
function чемодан(x, z, цвет) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  сетка(скругл(0.75, 0.55, 0.32, 0.06), мат.глянец(цвет), 0, 0.3, 0, g);
  for (const s of [-1, 1]) сетка(скругл(0.04, 0.56, 0.34, 0.01), мат.пластик(0x3a2a1a), s*0.2, 0.3, 0, g);
  сетка(new THREE.TorusGeometry(0.09, 0.02, 6, 12, Math.PI), мат.резина(), 0, 0.58, 0, g);
  const к = кирпич(x - 0.38, x + 0.38, z - 0.16, z + 0.16, 0, 0.58, 'чемодан'); к.подвижный = true;
  const п = { m:g, к, x, z, y:0, s:0.75, vx:0, vz:0, вид:'чемодан', цвет }; ПРЕДМЕТЫ.push(п); return п;
}
function предметыТик(dt) {
  for (const п of ПРЕДМЕТЫ) { if (п.держит || п.летит) continue;
    if (Math.abs(п.vx) + Math.abs(п.vz) < 0.01) continue;
    const nx = п.x + п.vx*dt, nz = п.z + п.vz*dt, полу = п.s/2;
    let ок = true; for (const к of кирпичи) { if (к === п.к || к.y1 <= п.y + 0.1 || к.y0 >= п.y + п.s*0.8) continue;
      if (nx + полу > к.x0 && nx - полу < к.x1 && nz + полу > к.z0 && nz - полу < к.z1) { ок = false; break; } }
    if (ок) { п.x = nx; п.z = nz; } else { п.vx *= -0.3; п.vz *= -0.3; }
    п.vx *= Math.pow(0.12, dt); п.vz *= Math.pow(0.12, dt);
    п.m.position.x = п.x; п.m.position.z = п.z; п.m.rotation.y += (п.vx + п.vz)*dt*0.6;
    Object.assign(п.к, { x0:п.x - полу, x1:п.x + полу, z0:п.z - полу*(п.вид === 'чемодан' ? 0.45 : 1), z1:п.z + полу*(п.вид === 'чемодан' ? 0.45 : 1) }); }
}
