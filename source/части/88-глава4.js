
/* ═══════════ 🍽 ГЛАВА 4 (Марк 10.10): второй этаж — РЕСТОРАН. Домоседы (жёлтые), босс ПОВАР со сковородкой, КРЫСА с кнопкой ═══════════
   «Там будет ресторан, куда все идут кушать. Ты находишь нового призрака — домоседа (жёлтый). И призрака повара, у него оружие —
   сковородка. После того как ты его всасываешь, получаешь кнопку — и её стаскивает крыса, и тебе нужно поймать мышь.» */
ЭТАПЫ.push({ id:'ресторан', глава:4, em:'🍽', имя:'Второй этаж: ресторан', кратко:'Домоседы сидят за столами и не хотят уходить. А на кухне — Повар со сковородкой!' },
  { id:'повар', глава:4, em:'👨‍🍳', имя:'БОСС: Повар', кратко:'Коричневый Повар с колпаком и усами отбивает луч сковородкой и кидается помидорами. А потом кнопку утащит крыса!', босс:true });
ЭТАПЫ.forEach(э => { э.глава = э.глава || 1; });
ЗОНЫ.этаж2 = { свет:[], туман:[0x0c0907, 20, 80], фон:0x080605, небо:0.36, центр:[0, 305], имя:'🍽 2-й этаж' };
ЭТАЖИ[2] = { зона:'этаж2', лифт:() => ЛИФТЫ.find(Л => Л.зн === 'этаж2') };
Object.assign(ИНФО_ПРИЗРАКОВ, {
  домосед:{ имя:'Домосед', цвет:0xfacc15, босс:false, текст:'Жёлтый лентяй. Сидит за столом в ресторане и ест, ест, ест. Вцепляется в стул — без вспышки не оторвать.' },
  повар:{ имя:'Повар', цвет:0x92400e, босс:true, текст:'Коричневый шеф с колпаком и усами, как у француза. Отбивает луч сковородкой и кидается помидорами. Оглушай, когда он переворачивает блины.' },
});
ВИДЫ.домосед = { имя:'🟡 Домосед', цвет:0xfacc15, hp:90 };
ВИДЫ.повар = { имя:'👨‍🍳 ПОВАР', цвет:0x92400e, hp:300 };
ВИДЫ.крыса = { имя:'🐀 Крыса с кнопкой', цвет:0x9ca3af, hp:50 };
function домоседМодель() { const g = призракМодель(0xfacc15, { руки:true, свет:2 }); const т = g.userData.тело;
  const сал = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.5, 4, 1, true), мат.пластик(0xf8fafc, 0.8)); сал.material.side = THREE.DoubleSide; сал.position.set(0, 0.45, 0.42); сал.rotation.x = -0.3; т.add(сал);   // салфетка на шее
  g.scale.setScalar(1.05); return g; }
function поварМодель() {
  const g = new THREE.Group(), тело = new THREE.Group(); g.add(тело); const цв = 0x92400e;
  const дух = свечение(new THREE.MeshStandardMaterial({ color:цв, transparent:true, opacity:0.55, emissive:цв, emissiveIntensity:1.1, roughness:0.35, depthWrite:false, side:THREE.DoubleSide }));
  const хв = new THREE.Mesh(new THREE.LatheGeometry([[0, -0.2], [0.18, -0.08], [0.36, 0.25], [0.48, 0.65]].map(([a, b]) => new THREE.Vector2(a, b)), 28), дух); тело.add(хв);
  const бел = мат.пластик(0xf8fafc, 0.75);
  const китель = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.95, 28), бел); китель.position.y = 1.05; тело.add(китель);
  for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) { const п = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), мат.пластик(0x111111)); п.position.set(sx*0.12, 1.3 - i*0.18, 0.44); тело.add(п); }
  const фартук = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.8), мат.пластик(0xe7e5e4, 0.9)); фартук.position.set(0, 0.85, 0.5); фартук.rotation.x = -0.12; тело.add(фартук);
  const шейный = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.05, 8, 18), мат.пластик(0xdc2626, 0.5)); шейный.rotation.x = Math.PI/2; шейный.position.y = 1.55; тело.add(шейный);
  for (const sx of [-1, 1]) { const п = new THREE.Group(); п.position.set(sx*0.5, 1.4, 0); тело.add(п);
    const рук = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.4, 6, 10), бел); рук.position.y = -0.26; п.add(рук);
    const кисть = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), дух); кисть.position.y = -0.55; п.add(кисть); п.rotation.set(-0.8, 0, sx*0.3); g.userData['рука' + sx] = п; }
  // 🍳 сковородка в правой руке
  const ск = new THREE.Group(); ск.position.set(0, -0.62, 0.1); g.userData['рука1'].add(ск); g.userData.сковорода = ск;
  const дно = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.08, 32), мат.металл(0x1f2937, 0.4)); дно.rotation.x = Math.PI/2; дно.position.z = 0.4; ск.add(дно);
  const борт = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 8, 32), мат.металл(0x374151, 0.35)); борт.position.z = 0.4; ск.add(борт);
  const ручка = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.45, 10), мат.карта(деревоТ('#5c3317', '#2e170a'), 0.5)); ручка.rotation.x = Math.PI/2; ручка.position.z = -0.05; ск.add(ручка);
  const блин = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 24), мат.пластик(0xf59e0b, 0.7)); блин.rotation.x = Math.PI/2; блин.position.z = 0.36; ск.add(блин); g.userData.блин = блин;
  // голова: колпак, французские усы, круглые щёки
  const гол = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 18), дух); гол.position.y = 1.88; тело.add(гол);
  const глМ = new THREE.MeshStandardMaterial({ color:0x080a10 });
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), глМ); e.position.set(sx*0.12, 1.94, 0.3); тело.add(e);
    const ус = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 6, 14, Math.PI*1.2), new THREE.MeshStandardMaterial({ color:0x1c1008 })); ус.position.set(sx*0.1, 1.8, 0.33); ус.rotation.set(0, 0, sx > 0 ? -0.3 : Math.PI + 0.3); тело.add(ус); }
  const колпак = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.26, 0.42, 24), бел); колпак.position.y = 2.32; тело.add(колпак);
  for (let i = 0; i < 6; i++) { const пух = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), бел); const a = i/6*Math.PI*2; пух.position.set(Math.cos(a)*0.2, 2.6, Math.sin(a)*0.2); тело.add(пух); }
  const верх = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), бел); верх.position.y = 2.68; тело.add(верх);
  const L = new THREE.PointLight(0xf59e0b, 3, 8); L.position.y = 1.4; g.add(L);
  g.userData.тело = тело; g.userData.м = дух; g.userData.L = L;
  тело.traverse(o => { if (o.isMesh) o.castShadow = false; });
  return g;
}
function крысаМодель() { const g = new THREE.Group(), тело = new THREE.Group(); g.add(тело);
  const ш = мат.пластик(0x8b8f98, 0.95), роз = мат.пластик(0xf9a8d4, 0.6);
  const т = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.3, 8, 14), ш); т.rotation.x = Math.PI/2; т.position.y = 0.18; тело.add(т);
  const гол = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.3, 14), ш); гол.rotation.x = Math.PI/2; гол.position.set(0, 0.2, 0.33); тело.add(гол);
  for (const sx of [-1, 1]) { const у = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), роз); у.position.set(sx*0.09, 0.33, 0.22); у.scale.z = 0.4; тело.add(у);
    const гл = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), мат.пластик(0x111111, 0.2)); гл.position.set(sx*0.06, 0.25, 0.38); тело.add(гл); }
  const хв = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.15, -0.3], [0.1, 0.1, -0.55], [-0.1, 0.12, -0.8], [0.05, 0.2, -1]].map(([x, y, z]) => new THREE.Vector3(x, y, z))), 20, 0.02, 6), роз); тело.add(хв);
  const кн = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 20), мат.светит(0xfde68a, 1.4)); кн.rotation.x = Math.PI/2; кн.position.set(0, 0.17, 0.5); тело.add(кн);
  g.add(new THREE.PointLight(0xfde68a, 2, 3)); g.userData.тело = тело; g.userData.м = ш; return g; }
Object.assign(МОДЕЛИ_ПРИЗРАКОВ, { домосед:домоседМодель, повар:поварМодель, крыса:крысаМодель });
/* 🟡 Домосед: сидит за столом и ест. Без вспышки «вцепляется в стул» — луч не берёт */
ИИ_ПРИЗРАКОВ.домосед = (п, dt, dx, dz, d) => {
  if (п.оглушён > 0) { п.сидит = false; return; }
  if (п.сидит) { п.x = п.стул.x; п.z = п.стул.z; п.y = 0.35 + Math.sin(п.t*3)*0.03; const р = п.g.userData['рука1']; if (р) р.rotation.x = -1.4 + Math.sin(п.t*6)*0.5;
    if (d < 2.4 && Math.random() < dt*0.4) сказать('ДОМОСЕД', ['Я ещё не доел!', 'Не мешай, у меня обед!', 'Отстань, я тут живу!'][Math.floor(Math.random()*3)], 2); return; }
  п.y += (0.9 + Math.sin(п.t*1.6)*0.15 - п.y)*Math.min(1, dt*2);              // оторвали от стула — лениво тащится обратно
  const cx = п.стул.x - п.x, cz = п.стул.z - п.z, cd = Math.hypot(cx, cz); if (cd > 0.3) { п.x += cx/cd*1.2*dt; п.z += cz/cd*1.2*dt; } else п.сидит = true;
};
/* 👨‍🍳 Повар: переворачивает блины (сковородка вниз — уязвим), заметил луч — поднимает сковородку щитом, кидается помидорами */
ИИ_ПРИЗРАКОВ.повар = (п, dt, dx, dz, d) => {
  const ск = п.g.userData.сковорода, р = п.g.userData['рука1'];
  if (п.оглушён > 0) { п.щит = false; if (р) р.rotation.x = -0.4; return; }
  п.y += (0.3 + Math.sin(п.t*2)*0.1 - п.y)*Math.min(1, dt*3);
  п.режим = п.режим || 'блины'; п.таймер = (п.таймер ?? 3) - dt;
  if (п.подЛучом > 0 && п.режим === 'блины') п.заметил = (п.заметил || 0) + dt; else п.заметил = Math.max(0, (п.заметил || 0) - dt);
  if (п.заметил > 1.1 && п.режим === 'блины') { п.заметил = 0; п.режим = 'щит'; п.таймер = rnd(2.5, 3.5); сказать('ПОВАР', ['Сковородочка спасёт!', 'Ой-ля-ля! Не на кухне!', 'Отражаю, мон шер!'][Math.floor(Math.random()*3)], 1.8); }
  п.подЛучом = Math.max(0, (п.подЛучом || 0) - dt);
  if (п.режим === 'блины') { п.щит = false; if (р) р.rotation.x = -0.9 + Math.max(0, Math.sin(п.t*5))*-0.8; const б = п.g.userData.блин; if (б) б.position.y = Math.max(0, Math.sin(п.t*5))*0.5;
    if (п.таймер <= 0) { п.режим = 'помидоры'; п.таймер = 2.2; } }
  else if (п.режим === 'щит') { п.щит = true; if (р) р.rotation.x = -1.65; if (п.таймер <= 0) { п.режим = 'помидоры'; п.таймер = 2.2; } }
  else if (п.режим === 'помидоры') { п.щит = false; if (р) р.rotation.x = -2.4 + Math.sin(п.t*12)*0.6;
    if ((п.бросокП = (п.бросокП || 0) - dt) <= 0 && d < 14) { п.бросокП = 1.1; бросокПомидора(п); }
    if (п.таймер <= 0) { п.режим = 'блины'; п.таймер = rnd(3.5, 4.5); } }
  // ходит по кухне вокруг плиты
  п.x += (п.дом.x + Math.cos(п.t*0.4)*3 - п.x)*dt*0.6; п.z += (п.дом.z + Math.sin(п.t*0.5)*3.5 - п.z)*dt*0.6;
};
const ПОМИДОРЫ = [];
function бросокПомидора(п) { const м = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), мат.глянец(0xdc2626)); scene.add(м);
  const от = new THREE.Vector3(п.x, 1.6, п.z), до = new THREE.Vector3(И.x + rnd(-1.4, 1.4), 0.9, И.z + rnd(-1.4, 1.4));   // с разбросом — можно увернуться м.position.copy(от);
  ПОМИДОРЫ.push({ м, от, до, t:0, дл:Math.max(0.5, от.distanceTo(до)/12), цель:активный }); Snd.тон(300, 0.15, 'triangle', 0.04, 200); }
function помидорыТик(dt) { for (let i = ПОМИДОРЫ.length - 1; i >= 0; i--) { const q = ПОМИДОРЫ[i]; q.t += dt/q.дл; const t = Math.min(1, q.t);
    const p = q.от.clone().lerp(q.до, t); p.y += Math.sin(t*Math.PI)*1.5; q.м.position.copy(p); q.м.rotation.x += dt*8;
    for (const П of игроки()) { if (П === П2 && !двойникЕсть) continue; if (Math.hypot(p.x - П.И.x, p.z - П.И.z) < 0.7 && Math.abs(p.y - (П.И.y + 1.2)) < 1) { вКонтексте(П, () => урон(1, p)); q.t = 1; Snd.шумок(0.2, 0.15, 600, 1); } }
    if (q.t >= 1) { for (let k = 0; k < 6; k++) пых(p.x, Math.max(0.2, p.y), p.z, 0xdc2626); scene.remove(q.м); ПОМИДОРЫ.splice(i, 1); } } }
/* 🐀 крыса с кнопкой: бегает по полу кухни и зала, удирает от луча */
ИИ_ПРИЗРАКОВ.крыса = (п, dt, dx, dz, d) => {
  if (п.оглушён > 0) { п.y = 0; return; } п.y = 0;
  const свободно = (x, z) => !кирпичи.some(к => к.y0 < 0.4 && к.y1 > 0.1 && к.y1 < 5 && x > к.x0 - 0.4 && x < к.x1 + 0.4 && z > к.z0 - 0.4 && z < к.z1 + 0.4 && к.имя !== 'пол');
  if (!п.цель || Math.hypot(п.цель[0] - п.x, п.цель[1] - п.z) < 0.6) { for (let k = 0; k < 20; k++) { const ц = [rnd(-26, 42), rnd(294, 316)]; if (свободно(ц[0], ц[1])) { п.цель = ц; break; } } }
  const убег = d < 5 || (п.подЛучом || 0) > 0; п.подЛучом = Math.max(0, (п.подЛучом || 0) - dt);
  const tx = убег ? п.x - dx : п.цель[0], tz = убег ? п.z - dz : п.цель[1], cx = tx - п.x, cz = tz - п.z, cd = Math.hypot(cx, cz) || 1;
  const nx = clamp(п.x + cx/cd*(убег ? 4.6 : 3.2)*dt, -28, 44), nz = clamp(п.z + cz/cd*(убег ? 4.6 : 3.2)*dt, 293, 317);
  if (свободно(nx, nz)) { п.x = nx; п.z = nz; } else п.цель = null;               // под столы не лезет — бегает по открытому полу
  п.фиксПоворот = Math.atan2(cx, cz); if (Math.random() < dt*2) Snd.тон(rnd(2500, 3200), 0.05, 'square', 0.015);
};

/* ═══════════ 🍽 ВТОРОЙ ЭТАЖ: зал ресторана x −30…30, z 292…318; кухня x 30…46, z 296…316; лифт на юге (x 24) ═══════════ */
const Э2 = { столы:[], кухня:{ x0:30, x1:46, z0:296, z1:316 } };
function построитьЭтаж2() {
  const Z0 = 292, Z1 = 318;
  const паркет = холст(512, 512, (g, w, h) => { for (let y = 0; y < h; y += 32) for (let x = (y/32 % 2)*32; x < w; x += 64) { g.fillStyle = ['#7a4a26', '#8b5530', '#6e4020'][Math.floor(Math.random()*3)]; g.fillRect(x, y, 64, 32); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x, y, 64, 1); g.fillRect(x, y, 1, 32); } });
  пол_(-32, 30, Z0, Z1, паркет, [10, 4]); потолок_(-32, 30, Z0, Z1, 5, холст(256, 256, (g, w, h) => { g.fillStyle = '#efe4cc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a24a'; g.lineWidth = 4; for (let i = 20; i < w; i += 60) g.strokeRect(i - 16, i - 16, w - 2*i + 32, h - 2*i + 32); }));
  const об = холст(256, 256, (g, w, h) => { g.fillStyle = '#5a2a1a'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 48) { g.fillStyle = 'rgba(214,170,90,.18)'; g.fillRect(x, 0, 4, h); } });
  стена('x', Z0, -32, 30, 5, [[24, 1.6, 2.4]], об, 1); стена('z', -32, Z0, Z1, 5, [], об, 1); стена('z', 30, Z0, Z1, 5, [[306, 2.6, 2.6]], об, -1);
  // северная стена — большие окна на ночной город
  стена('x', Z1, -32, 30, 5, [[-20, 5, 4], [-6, 5, 4], [8, 5, 4], [22, 5, 4]], об, -1);
  const ночь = холст(512, 256, (g, w, h) => { g.fillStyle = '#0b1230'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) g.fillRect(rnd(0, w), rnd(0, h*0.5), 1.5, 1.5);
    for (let x = 0; x < w; x += rnd(24, 44)) { const вы = rnd(60, 180); g.fillStyle = '#05050c'; g.fillRect(x, h - вы, rnd(20, 40), вы); g.fillStyle = '#e9c46a'; for (let k = 0; k < 4; k++) if (Math.random() < 0.5) g.fillRect(x + rnd(3, 15), h - вы + rnd(10, вы - 10), 4, 6); } });
  for (const x of [-20, -6, 8, 22]) { const о = new THREE.Mesh(new THREE.PlaneGeometry(5, 4), new THREE.MeshBasicMaterial({ map:ночь, fog:false })); о.position.set(x, 2, Z1 + 0.3); о.rotation.y = Math.PI; scene.add(о);
    кирпич(x - 2.5, x + 2.5, Z1 - 0.06, Z1 + 0.06, 0, 4, 'окно'); сетка(new THREE.BoxGeometry(5.2, 0.12, 0.2), мат.пластик(0xf4ecd8), x, 4.05, Z1 - 0.1); сетка(new THREE.BoxGeometry(5.2, 0.12, 0.3), мат.пластик(0xf4ecd8), x, 0.05, Z1 - 0.15); }
  // столы со скатертями, стульями, свечами и тарелками
  const мест = [[-22, 298], [-12, 298], [-2, 298], [8, 298], [-22, 309], [-12, 309], [-2, 309], [8, 309], [18, 309]];
  for (const [x, z] of мест) стол2(x, z);
  // шведский стол у западной стены
  const шв = new THREE.Group(); шв.position.set(-30.6, 0, 305); шв.rotation.y = Math.PI/2; scene.add(шв);
  сетка(скругл(9, 0.95, 1.2, 0.05), мат.пластик(0xf8fafc, 0.8), 0, 0.48, 0, шв);
  for (let k = 0; k < 5; k++) { сетка(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 24), мат.металл(0xd0d4da, 0.25), -3.6 + k*1.8, 1.0, 0, шв);
    if (k % 2) сетка(new THREE.CylinderGeometry(0.3, 0.32, 0.35, 20), мат.пластик([0xfbcfe8, 0xfde68a][k % 2 ? 0 : 1], 0.6), -3.6 + k*1.8, 1.2, 0, шв);
    else for (let f = 0; f < 5; f++) сетка(new THREE.SphereGeometry(0.1, 10, 8), мат.глянец([0xef4444, 0xfacc15, 0x22c55e][f % 3]), -3.6 + k*1.8 + rnd(-0.2, 0.2), 1.12, rnd(-0.2, 0.2), шв); }
  кирпич(-31.2, -30, 300.5, 309.5, 0, 0.95, 'шведский стол');
  // люстры
  for (const [x, z] of [[-17, 303.5], [3, 303.5], [18, 300]]) { const лю = new THREE.Group(); лю.position.set(x, 4.3, z); scene.add(лю);
    сетка(new THREE.TorusGeometry(0.9, 0.04, 8, 30), латуньМ, 0, 0, 0, лю).rotation.x = Math.PI/2;
    for (let i = 0; i < 8; i++) { const a = i/8*Math.PI*2; сетка(new THREE.SphereGeometry(0.06, 8, 6), мат.светит(0xffe0a0, 2.5), Math.cos(a)*0.9, 0.12, Math.sin(a)*0.9, лю).castShadow = false; }
    лампа('этаж2', x, 3.8, z, 0xffd9a0, 20, 22); }
  // двустворчатая дверь на кухню («качающиеся») и вывеска
  for (const s of [-1, 1]) { const ств = сетка(скругл(0.06, 2.3, 1.25, 0.02), мат.карта(деревоТ('#6b3a1c', '#2e170a'), 0.5), 30, 1.15, 306 + s*0.63); сетка(new THREE.CircleGeometry(0.18, 20), мат.стекло(0xfff7d6, 0.5), 30.05, 1.6, 306 + s*0.63).rotation.y = Math.PI/2; }
  const кТ = холст(256, 64, (g, w, h) => { g.fillStyle = '#1b130c'; g.fillRect(0, 0, w, h); g.fillStyle = '#fde68a'; g.font = 'bold 34px Georgia'; g.textAlign = 'center'; g.fillText('КУХНЯ', w/2, 45); });
  сетка(new THREE.PlaneGeometry(1.4, 0.35), new THREE.MeshStandardMaterial({ map:кТ, emissive:0xffcf80, emissiveMap:кТ, emissiveIntensity:0.4 }), 29.9, 2.9, 306).rotation.y = -Math.PI/2;
  // кухня
  const К = Э2.кухня; пол_(К.x0, К.x1, К.z0, К.z1, плиткаТ, [3, 4]); потолок_(К.x0, К.x1, К.z0, К.z1, 3.6);
  const кафТ = холст(256, 256, (g, w, h) => { g.fillStyle = '#f1f5f9'; g.fillRect(0, 0, w, h); g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; for (let i = 0; i <= w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } });
  стена('x', К.z0, К.x0, К.x1, 3.6, [], кафТ, 1); стена('x', К.z1, К.x0, К.x1, 3.6, [], кафТ, -1); стена('z', К.x1, К.z0, К.z1, 3.6, [], кафТ, -1);
  // плиты с кастрюлями (пар), разделочные столы, холодильник, висящие сковородки
  for (const z of [300, 312]) { const п = new THREE.Group(); п.position.set(43.8, 0, z); scene.add(п);
    сетка(скругл(1.6, 0.95, 3, 0.04), мат.металл(0xb8bec6, 0.3), 0, 0.48, 0, п);
    for (const dz of [-0.8, 0.8]) { сетка(new THREE.TorusGeometry(0.28, 0.03, 6, 20), мат.светит(0xf97316, 1.2), -0.2, 0.97, dz, п).rotation.x = Math.PI/2;
      const кс = сетка(new THREE.CylinderGeometry(0.3, 0.28, 0.4, 20), мат.металл(0x9aa0a8, 0.3), -0.2, 1.2, dz, п); }
    кирпич(43, 44.6, z - 1.5, z + 1.5, 0, 0.95, 'плита'); }
  const стол = new THREE.Group(); стол.position.set(37, 0, 306); scene.add(стол);
  сетка(скругл(1.4, 0.9, 5, 0.04), мат.металл(0xd0d4da, 0.25), 0, 0.45, 0, стол);
  for (let k = 0; k < 5; k++) сетка(new THREE.SphereGeometry(0.12, 10, 8), мат.глянец([0xdc2626, 0xfacc15, 0x22c55e, 0xf97316][k % 4]), rnd(-0.4, 0.4), 0.98, -1.8 + k*0.9, стол);
  кирпич(36.3, 37.7, 303.5, 308.5, 0, 0.9, 'стол повара');
  const хол = сетка(скругл(1.2, 2.3, 1, 0.08), мат.металл(0xe5e7eb, 0.3), 45.3, 1.15, 297.5); кирпич(44.7, 46, 296.9, 298.1, 0, 2.3, 'холодильник');
  for (let k = 0; k < 6; k++) { const ск = new THREE.Group(); ск.position.set(37, 2.6, 302 + k*1.5); scene.add(ск);
    сетка(new THREE.CylinderGeometry(0.3, 0.26, 0.05, 20), мат.металл(0x1f2937, 0.4), 0, -0.4, 0, ск).rotation.x = Math.PI/2.3; сетка(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 6), мат.металл(0x9aa0a8), 0, -0.1, 0, ск); }
  лампа('этаж2', 38, 3.3, 306, 0xfff1d6, 14, 16);
  лифт(24, Z0, 'этаж2', 1);
}
function стол2(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  сетка(new THREE.CylinderGeometry(1.15, 1.15, 0.05, 32), мат.пластик(0xf8fafc, 0.85), 0, 0.78, 0, g);
  сетка(new THREE.CylinderGeometry(1.2, 1.32, 0.55, 32, 1, true), new THREE.MeshStandardMaterial({ color:0xf8fafc, roughness:0.9, side:THREE.DoubleSide }), 0, 0.52, 0, g);   // скатерть до пола
  сетка(new THREE.CylinderGeometry(0.06, 0.08, 0.78, 10), мат.металл(0x3a3f46), 0, 0.39, 0, g);
  for (let k = 0; k < 4; k++) { const a = k/4*Math.PI*2 + Math.PI/4;
    сетка(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 20), мат.пластик(0xffffff, 0.3), Math.cos(a)*0.7, 0.81, Math.sin(a)*0.7, g);
    const ст = new THREE.Group(); ст.position.set(Math.cos(a)*1.55, 0, Math.sin(a)*1.55); ст.rotation.y = -a - Math.PI/2; g.add(ст);
    const дМ = мат.карта(деревоТ('#6b3a1c', '#2e170a'), 0.5); сетка(скругл(0.5, 0.06, 0.5, 0.02), дМ, 0, 0.48, 0, ст); сетка(скругл(0.5, 0.6, 0.05, 0.02), дМ, 0, 0.8, -0.23, ст);
    for (const sx of [-0.2, 0.2]) for (const sz of [-0.2, 0.2]) сетка(new THREE.BoxGeometry(0.04, 0.48, 0.04), дМ, sx, 0.24, sz, ст); }
  сетка(new THREE.CylinderGeometry(0.03, 0.03, 0.25, 8), мат.пластик(0xfffbeb, 0.5), 0, 0.93, 0, g); сетка(new THREE.SphereGeometry(0.03, 8, 6), мат.светит(0xffb347, 3), 0, 1.07, 0, g).castShadow = false;
  кирпич(x - 1.1, x + 1.1, z - 1.1, z + 1.1, 0, 0.8, 'стол');
  Э2.столы.push({ x, z, стул:{ x:x + 1.55, z } });
}

/* ═══════════ 🍽 ЭТАП: РЕСТОРАН — Домоседы ═══════════ */
ЭТАПЫ_ДАЛЬШЕ.ресторан = function этапРесторан(опц) {
  опц = опц || {}; войтиВЗону('этаж2'); const Л = ЛИФТЫ.find(q => q.зн === 'этаж2'); if (!опц.приехал) встать(Л.кабина.x, 0, Л.кабина.z + 3.6, Math.PI); Л.этаж = 2; Л.откр = 1; фонарь(false);
  big('🍽 2-й этаж · ресторан', 2.2, '#f5d68a'); задача('🟡 Домоседы обедают и не хотят уходить. Оглуши ⚡ и всасывай!');
  сказать('ТЫ', 'Ресторан… Пахнет блинами. А за столами кто-то жуёт — жёлтые призраки!', 4.5);
  for (const i of [1, 4, 7]) { const ст = Э2.столы[i]; новыйПризрак('домосед', ст.стул.x, 0.35, ст.стул.z, { сидит:true, стул:ст.стул }); }
  let поймано = 0;
  сюжет = { этап:'ресторан',
    тик() { задача(`🟡 Домоседы вцепились в стулья — ⚡ вспышка, потом 🌀! Поймано ${поймано}/3`); },
    поймал(п) { if (п.вид !== 'домосед') return; поймано++; if (поймано >= 3) { Snd.победа();
      сказать('ТЫ', 'Все домоседы в Ракете! А из кухни кто-то поёт по-французски… и звенит сковородкой.', 4.5);
      послеСюжета(() => победаЭтапа('🟡 ДОМОСЕДЫ ПОЙМАНЫ!', 'Лентяи отпустили стулья только после вспышки — и улетели в Ракету. А на кухне кто-то гремит сковородками. Повар!', 'повар'), 3200); } },
  };
};
/* ═══════════ 👨‍🍳 ЭТАП: БОСС ПОВАР → крыса с кнопкой ═══════════ */
ЭТАПЫ_ДАЛЬШЕ.повар = function этапПовар() {
  войтиВЗону('этаж2'); встать(26, 0, 306, -Math.PI/2); фонарь(false);
  задача('👨‍🍳 На кухню! (двери справа)'); let шаг = 'вход', босс = null, крыса = null;
  сюжет = { этап:'повар',
    тик(dt) { помидорыТик(dt);
      if (шаг === 'вход' && И.x > 31) { шаг = 'бой'; Snd.морф(); босс = новыйПризрак('повар', 40, 0.3, 306, {}); big('👨‍🍳 ПОВАР!', 2, '#f59e0b');
        сказать('ПОВАР', 'Бонжур! Кто пустил на мою кухню пылесос?! Сейчас я приготовлю из тебя… омлет!', 4.5); }
      if (шаг === 'бой' && босс) задача(`👨‍🍳 ПОВАР: ${Math.max(0, Math.ceil(босс.hp/босс.max*100))}% · пока печёт блины — ⚡ и 🌀! Поднял сковородку — уходи от помидоров`);
      if (шаг === 'крыса' && крыса) задача('🐀 Крыса утащила кнопку «4»! Догони — ⚡ оглуши и 🌀 всасывай');
      if (шаг === 'лифт') задача('🛗 Кнопка «4» у тебя! Лифт — у южной стены ресторана. ✋ «Кнопки этажей» → вставь «4» → 4-й этаж');
    },
    поймал(п) {
      if (п.вид === 'повар') { шаг = 'крыса'; big('👨‍🍳 ПОВАР ПОЙМАН!', 2, '#86efac');
        const кн = кнопкиЛифта[0]; кн.visible = true; кн.position.set(п.x, 0.2, п.z);
        setTimeout(() => { кн.visible = false; крыса = новыйПризрак('крыса', п.x + 0.6, 0, п.z, {}); Snd.тон(2800, 0.3, 'square', 0.04, 3600);
          big('🐀 КРЫСА УТАЩИЛА КНОПКУ!', 2, '#fca5a5'); сказать('ТЫ', 'Эй! Это моя кнопка! Стой, хвостатая!', 3); }, 1600); }
      if (п.вид === 'крыса') { шаг = 'лифт'; Snd.победа(); big('🔘 КНОПКА ЛИФТА «4»!', 2.4, '#fde68a'); дошёлДо('этаж4');
        сказать('ТЫ', 'Попалась, хвостатая! Кнопка «4» моя. Теперь — к лифту: говорят, на четвёртом этаже музыкальный театр…', 4.5); }
    },
  };
};
