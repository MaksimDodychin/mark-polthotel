
/* ═══════════ 🏨 ГЛАВА 2 (Марк 10.10): бак профессора, лифт с кнопками, 5-й этаж и призрак-УБОРЩИЦА ═══════════ */
ЭТАПЫ.push(
  { id:'бак',      глава:2, em:'🫙', имя:'Бак и лифт',          кратко:'Выгрузи пойманных призраков в бак профессора. Лифт сломан — но кнопки «1» и «5» у тебя!' },
  { id:'уборщица', глава:2, em:'🧹', имя:'БОСС: Уборщица',      кратко:'Пятый этаж. Спектр показывает невидимые следы. Уборщица утащила чемодан профессора и бегает по номерам!', босс:true },
);
ЭТАПЫ.forEach(э => { э.глава = э.глава || 1; });
// кто прошёл лабораторию до правки 17.10 — бак был заперт навсегда (у финала главы 1 не было «Дальше»)
if (ДОШЁЛ.has('лаб') && !ДОШЁЛ.has('бак')) дошёлДо('бак');

/* 🫙 кого поймал — хранится навсегда, бак показывает */
const КЛЮЧ_БАК = 'полтергейст_бак';
const ПОЙМАНО = (() => { try { return JSON.parse(localStorage.getItem(КЛЮЧ_БАК) || '{}'); } catch (_) { return {}; } })();
const ВБаке = (() => { try { return JSON.parse(localStorage.getItem(КЛЮЧ_БАК + '_выгружено') || '{}'); } catch (_) { return {}; } })();
function запомнитьПойманного(вид) { ПОЙМАНО[вид] = (ПОЙМАНО[вид] || 0) + 1; try { localStorage.setItem(КЛЮЧ_БАК, JSON.stringify(ПОЙМАНО)); } catch (_) {} }
const ИНФО_ПРИЗРАКОВ = {
  тихоня:{ имя:'Тихоня', цвет:0x3b82f6, босс:false, текст:'Синий, тихий и работящий. Сам не шумит, но таскает мебель и строит баррикады, чтобы никто не сбежал. Пугается вспышки.' },
  стюард:{ имя:'Стюард', цвет:0x60a5fa, босс:true, текст:'Призрак-носильщик в красной форме и шапочке-таблетке. Прячется за чемоданами, как за щитом, и швыряется ими. Уронил кнопки лифта «1» и «5».' },
  уборщица:{ имя:'Уборщица', цвет:0xf9a8d4, босс:true, текст:'Розовая горничная в чёрном платье, белом фартуке и наколке. Что нашла — то её. Бегает по номерам и машет шваброй. Утащила чемодан профессора.' },
};
/* портреты призраков для бака — рисуем их 3D-модели отдельной маленькой камерой */
let фотоРендер = null; const портреты = {};
function портрет(вид) {
  if (портреты[вид]) return портреты[вид];
  if (!фотоРендер) { фотоРендер = new THREE.WebGLRenderer({ antialias:true, preserveDrawingBuffer:true, alpha:true }); фотоРендер.setSize(256, 200); фотоРендер.outputColorSpace = THREE.SRGBColorSpace;
    фотоРендер.toneMapping = THREE.ACESFilmicToneMapping; }
  const сц = new THREE.Scene(); сц.add(new THREE.HemisphereLight(0xffffff, 0x444466, 1.4)); const св = new THREE.DirectionalLight(0xffffff, 1.6); св.position.set(2, 4, 5); сц.add(св);
  const своя = typeof МОДЕЛИ_ПРИЗРАКОВ !== 'undefined' && МОДЕЛИ_ПРИЗРАКОВ[вид];          // 17.10 (Марк): охранник и повар были фиолетовыми призраками
  const м = своя ? своя() : вид === 'стюард' ? стюардМодель() : вид === 'уборщица' ? уборщицаМодель() : призракМодель(ИНФО_ПРИЗРАКОВ[вид].цвет, { руки:true }); сц.add(м);
  if (м.userData.луч) м.userData.луч.visible = false;
  const выс = { тихоня:1.3, шустрик:1.2, крыса:0.8, домосед:1.8 }[вид] ?? 2.4, к = new THREE.PerspectiveCamera(40, 256/200, 0.1, 50); к.position.set(0, выс*0.55, выс*1.9); к.lookAt(0, выс*0.48, 0);
  фотоРендер.render(сц, к); return портреты[вид] = фотоРендер.domElement.toDataURL();
}
function открытьБак(выгрузка) {
  const сп = $('бакСписок'); сп.innerHTML = '';
  if (выгрузка) { let n = 0; for (const [в, к] of Object.entries(ПОЙМАНО)) { n += к - (ВБаке[в] || 0); ВБаке[в] = к; }
    try { localStorage.setItem(КЛЮЧ_БАК + '_выгружено', JSON.stringify(ВБаке)); } catch (_) {}
    $('бакТекст').textContent = n ? `Выгружено призраков: ${n}! Ракета-3000 снова пустая. Смотри, кто теперь живёт в баке:` : 'Ракета пустая — всех уже выгрузил. Вот кто живёт в баке:'; }
  for (const [отдел, босс] of [['ПРИЗРАКИ', false], ['👑 ОТДЕЛ БОССОВ', true]]) {
    const з = document.createElement('div'); з.className = 'раздел-бака'; з.textContent = отдел; сп.appendChild(з);
    for (const [вид, и] of Object.entries(ИНФО_ПРИЗРАКОВ)) { if (и.босс !== босс) continue; const есть = (ВБаке[вид] || 0) > 0;
      const к = document.createElement('div'); к.className = 'призрак-карточка';
      к.innerHTML = есть ? `<img src="${портрет(вид)}" style="width:100%;border-radius:10px;background:#0b0a14"><b>${и.имя} ${босс ? '' : '× ' + ВБаке[вид]}</b><small>${и.текст}</small>`
        : `<div style="height:120px;display:flex;align-items:center;justify-content:center;font-size:54px;opacity:.3">❔</div><b>???</b><small>Ещё не пойман.</small>`;
      сп.appendChild(к); } }
  $('бакОкно').classList.remove('hidden'); state = 'окно'; document.exitPointerLock && document.exitPointerLock(); Snd.пылесос(null);
}
$('бакНазад').onclick = () => { $('бакОкно').classList.add('hidden'); state = 'play'; if (!тач) холстИгры.requestPointerLock && холстИгры.requestPointerLock(); сюжет && сюжет.бакЗакрыт && сюжет.бакЗакрыт(); };
/* 🫙 Марк 11.10: «отверстие в виде щётки — туда вставляешь щётку Ракеты-3000, жмёшь выдув, и выгружаешь призраков» */
const ЩЕЛЬ_БАКА = { x:350.15, y:0.9, z:8, прогресс:0, рамка:null };
function построитьЩельБака() {
  const g = new THREE.Group(); g.position.set(ЩЕЛЬ_БАКА.x, ЩЕЛЬ_БАКА.y, ЩЕЛЬ_БАКА.z); g.rotation.y = -Math.PI/2; лаб.add(g);
  сетка(скругл(1.0, 0.5, 0.6, 0.06), мат.металл(0x3a3f46, 0.4), 0, 0, -0.3, g);                                    // короб от бака
  сетка(скругл(0.86, 0.34, 0.04, 0.03), мат.латунь(0.3), 0, 0, 0.01, g);                                              // латунная рамка
  сетка(new THREE.PlaneGeometry(0.72, 0.18), new THREE.MeshBasicMaterial({ color:0x05060a }), 0, 0, 0.035, g);          // чёрная щель
  const контур = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.2), new THREE.MeshBasicMaterial({ color:0xffcf3a, transparent:true, opacity:0.35, blending:THREE.AdditiveBlending, depthWrite:false }));
  контур.position.z = 0.04; g.add(контур); ЩЕЛЬ_БАКА.рамка = контур;
  for (const z of [-0.06, 0.06]) { const в = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.03), new THREE.MeshBasicMaterial({ color:0xffcf3a, transparent:true, opacity:0.5 })); в.position.set(0, z, 0.038); g.add(в); }
  const т = холст(256, 64, (gg, w, h) => { gg.fillStyle = '#0b1220'; gg.fillRect(0, 0, w, h); gg.fillStyle = '#ffcf3a'; gg.font = 'bold 26px system-ui'; gg.textAlign = 'center'; gg.fillText('ЩЁТКУ СЮДА → 💨', w/2, 42); });
  сетка(new THREE.PlaneGeometry(0.9, 0.22), new THREE.MeshStandardMaterial({ map:т, emissive:0xffffff, emissiveMap:т, emissiveIntensity:0.6 }), 0, 0.36, 0.02, g);
}
function бакТик(dt) {
  if (state !== 'play' || !лаб.visible || зона !== 'подвал' || !ЕСТЬ.ракета) return;
  const Щ = ЩЕЛЬ_БАКА, d = Math.hypot(И.x - (Щ.x - 0.9), И.z - Щ.z);
  if (Щ.рамка) Щ.рамка.material.opacity = 0.25 + Math.sin(time*4)*0.15 + Щ.прогресс*0.6;
  if (d > 2) { Щ.прогресс = Math.max(0, Щ.прогресс - dt); return; }
  camera.getWorldDirection(_н); const v = new THREE.Vector3(Щ.x - И.x, Щ.y - (И.y + ГЛАЗА), Щ.z - И.z).normalize();
  if (v.dot(_н) < 0.8) { подсказка('🫙 Направь щётку на отверстие в баке', 0.4); return; }
  РУКИ.щётка.position.z = -0.58 - 0.12;                                       // щётка «вставлена»
  if (!выдувЖму) { подсказка('🫙 Щётка в отверстии! Жми 💨 ВЫДУВ (правая кнопка мыши)', 0.4); Щ.прогресс = Math.max(0, Щ.прогресс - dt*0.5); return; }
  Щ.прогресс += dt/1.3; подсказка('💨 Выгружаю… ' + Math.round(Щ.прогресс*100) + '%', 0.4);
  if (Math.random() < dt*25) пых(Щ.x + rnd(0, 0.6), Щ.y + rnd(0, 1.5), Щ.z + rnd(-0.6, 0.6), [0x93c5fd, 0xff9a9a, 0xc4b5fd][Math.floor(Math.random()*3)], new THREE.Vector3(rnd(0.5, 1.5), rnd(1, 3), rnd(-0.5, 0.5)));
  if (Щ.прогресс >= 1) { Щ.прогресс = 0; выдувЖму = false; Snd.поймал(); открытьБак(true); }
}
дело(352, 8, 3.2, '🫙 Бак: вставь щётку в отверстие (слева) и жми 💨 ВЫДУВ', () => лаб.visible && зона === 'подвал' && Math.hypot(И.x - 349.25, И.z - 8) > 2, () => {
  big('🫙 Подойди к отверстию в форме щётки\nи жми 💨 ВЫДУВ', 2, '#ffcf3a'); });

/* ═══════════ 🛗 ЛИФТ: встал в кабину → ✋ → выбираешь этаж (только те, чьи кнопки вернул). Звук поездки ═══════════ */
const ЭТАЖИ = { 0:{ зона:'подвал', лифт:() => ПОД.лифт }, 1:{ зона:'лобби', лифт:() => ЛИФТЫ.find(Л => Л.зн === 'лобби') }, 5:{ зона:'этаж', лифт:() => ЭТ.лифт } };
function кнопкиЕсть() { const к = new Set(); if (ДОШЁЛ.has('лаб')) { к.add(0); к.add(1); к.add(5); } if (ДОШЁЛ.has('жижа')) к.add(3); if (ДОШЁЛ.has('ресторан')) к.add(2); if (ДОШЁЛ.has('этаж4')) к.add(4); if (ДОШЁЛ.has('этаж6')) к.add(6); return к; }
function вКабине() { return ЛИФТЫ.find(Л => Л.зн === зона && Math.abs(И.x - Л.кабина.x) < 0.95 && Math.abs(И.z - Л.кабина.z) < 1.0); }
function делаЛифтов() { for (const Л0 of ЛИФТЫ) { const Л = Л0;
  дело(Л.кабина.x, Л.кабина.z, 1.2, '🛗 Кнопки этажей', () => зона === Л.зн && state === 'play', () => лифтПанель(Л));
  дело(Л.x + 1.15*Л.s, Л.z + 0.5*Л.s, 1.3, '🛗 Вызвать лифт', () => зона === Л.зн && !Л.откр && !(сюжет && сюжет.этап === 'морф'), () => {
    if (!кнопкиЕсть().size) { big('🛗 Кнопка не горит…\nЛифт не едет', 1.6, '#cbd5e1'); return; } Л.откр = 1; Snd.дзынь(); }); } }
const КЛЮЧ_ВСТАВЛЕНО = 'полтергейст_кнопки';
const ВСТАВЛЕНО = new Set((() => { try { return JSON.parse(localStorage.getItem(КЛЮЧ_ВСТАВЛЕНО) || '[]'); } catch (_) { return []; } })());
function лифтПанель(Л) {
  const есть = new Set([...кнопкиЕсть()].filter(f => f === 0 || ВСТАВЛЕНО.has(f))), новые = [...кнопкиЕсть()].filter(f => f !== 0 && !ВСТАВЛЕНО.has(f)), бокс = $('этажи'); бокс.innerHTML = '';
  if (новые.length) { const b = document.createElement('button'); b.className = 'btn main'; b.style.gridColumn = '1/-1'; b.style.minWidth = '0';
    b.innerHTML = '🔘 Вставить кнопки: ' + новые.join(', ') + '<small>Ты отбил их у призраков — вставь в панель</small>';
    b.onclick = () => { новые.forEach(f => ВСТАВЛЕНО.add(f)); try { localStorage.setItem(КЛЮЧ_ВСТАВЛЕНО, JSON.stringify([...ВСТАВЛЕНО])); } catch (_) {}
      новые.forEach((f, i) => setTimeout(() => { Snd.тон(700 + i*200, 0.12, 'square', 0.06); Snd.шумок(0.08, 0.06, 2000, 2); }, i*250));
      if (typeof кнопкиВставлены9 === 'function' && кнопкиВставлены9(Л, новые)) return;
      setTimeout(() => лифтПанель(Л), новые.length*250 + 100); };
    бокс.appendChild(b); }
  for (let f = 17; f >= 0; f--) { const b = document.createElement('button'); b.className = 'этажКн' + (Л.этаж === f ? ' тут' : ''); b.textContent = f;
    b.disabled = !есть.has(f) || !ЭТАЖИ[f]; if (!b.disabled) b.onclick = () => { $('лифтПанель').classList.add('hidden'); поехать(Л, f); }; бокс.appendChild(b); }
  $('лифтПанель').classList.remove('hidden'); state = 'окно'; document.exitPointerLock && document.exitPointerLock(); Snd.тон(900, 0.05, 'square', 0.04);
}
$('лифтНазад').onclick = () => { $('лифтПанель').classList.add('hidden'); state = 'play'; if (!тач) холстИгры.requestPointerLock && холстИгры.requestPointerLock(); };
function звукЛифта(сек) { if (!Snd.ctx) return; const c = Snd.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(), ф = c.createBiquadFilter();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(48, t); o.frequency.linearRampToValueAtTime(62, t + 1); o.frequency.setValueAtTime(62, t + сек - 1); o.frequency.linearRampToValueAtTime(44, t + сек);
  ф.type = 'lowpass'; ф.frequency.value = 260; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.18, t + 0.6); g.gain.setValueAtTime(0.18, t + сек - 0.6); g.gain.linearRampToValueAtTime(0.0001, t + сек);
  o.connect(ф); ф.connect(g); g.connect(Snd.общий); o.start(t); o.stop(t + сек + 0.1);
  for (let k = 0; k < сек/0.9; k++) Snd.шумок(0.15, 0.02, 1800, 3, k*0.9 + 0.4); }
function поехать(Л, f) {
  if (Л.этаж === f) { state = 'play'; big('Ты уже на этом этаже', 1.2, '#cbd5e1'); return; }
  state = 'play'; Л.откр = 0; Snd.дверь(); const сек = 1.2 + Math.abs(f - Л.этаж)*0.8;
  setTimeout(() => { звукЛифта(сек); тряска = 0.03; let k = Л.этаж; const ш = setInterval(() => { k += Math.sign(f - k); лифтТабло(k, Л); Snd.тон(220, 0.12, 'sine', 0.03); if (k === f) clearInterval(ш); }, сек*1000/Math.abs(f - Л.этаж));
    big('🛗 Едем на ' + f + '-й этаж…', сек, '#f5d68a'); }, 900);
  setTimeout(() => { const куда = ЭТАЖИ[f], Л2 = куда.лифт(); Л2.этаж = f; лифтТабло(f, Л2);
    затемнить(() => { войтиВЗону(куда.зона); встать(Л2.кабина.x, 0, Л2.кабина.z, Л2.s > 0 ? 0 : Math.PI); Л2.откр = 1; Snd.дзынь(); тряска = 0;
      if (f === 0 && ДОШЁЛ.has('лаб')) { лаб.visible = true; проф.visible = true; проф.position.set(352,0,6); ЛАБ.свет.intensity = 30; }
      if (сюжет && сюжет.приехал) сюжет.приехал(f);
      // на 5-й этаж раньше Уборщицы (например, прямо из лаборатории) — сразу её этап: зеркал уже нет, Уборщица в 508
      else if (f === 5 && номерЭтапа(этапId) < номерЭтапа('уборщица')) { дошёлДо('бак'); дошёлДо('уборщица'); этапId = 'уборщица'; подготовитьМир('уборщица', true); этапУборщица({ приехал:true }); }
      else if (f === 3 && номерЭтапа('магазин') >= 0 && номерЭтапа(этапId) < номерЭтапа('магазин')) { дошёлДо('магазин'); этапId = 'магазин'; подготовитьМир('магазин', true); ЭТАПЫ_ДАЛЬШЕ.магазин({ приехал:true }); }
      else if (f === 2 && номерЭтапа('ресторан') >= 0 && номерЭтапа(этапId) < номерЭтапа('ресторан')) { дошёлДо('ресторан'); этапId = 'ресторан'; подготовитьМир('ресторан', true); ЭТАПЫ_ДАЛЬШЕ.ресторан({ приехал:true }); }
      else if (f === 4 && typeof ЭТАЖ4_ЭТАП === 'string' && номерЭтапа(этапId) < номерЭтапа(ЭТАЖ4_ЭТАП)) { дошёлДо(ЭТАЖ4_ЭТАП); этапId = ЭТАЖ4_ЭТАП; подготовитьМир(ЭТАЖ4_ЭТАП, true); ЭТАПЫ_ДАЛЬШЕ[ЭТАЖ4_ЭТАП]({ приехал:true }); } }, 300); }, 900 + сек*1000);
}
const обычныйЛифтПослеФинала = поехать;
/* 🪜 лестницы между подвалом и первым этажом работают всегда (если этап не решил иначе) */
дело(308, -9.4, 2.2, '🚪 Наверх, на 1-й этаж', () => зона === 'подвал' && И.y > 1.5 && !(сюжет && сюжет.этап === 'подвал'), () => перейти('лобби', -300, 0, -2.6, Math.PI, '🛎 1-й этаж'), 1.8);
дело(-302, -3.6, 1.8, '🚪 Вниз, на 0-й этаж · подвал', () => зона === 'лобби' && этапId !== 'баррикада', () => перейти('подвал', 308, 1.8, -8.6, 0, '🧱 0-й этаж · подвал'));

/* ═══════════ 🧹 УБОРЩИЦА — горничная (Марк: «одета как горничная, с чёрной юбкой и всё так далее») ═══════════ */
function уборщицаМодель() {
  const g = new THREE.Group(), тело = new THREE.Group(); g.add(тело);
  const цв = 0xf9a8d4;                               // 🎨 Марк 11.10: Уборщица — РОЗОВЕНЬКАЯ
  const дух = свечение(new THREE.MeshStandardMaterial({ color:цв, transparent:true, opacity:0.5, emissive:цв, emissiveIntensity:1.0, roughness:0.35, depthWrite:false, side:THREE.DoubleSide }));
  const хв = new THREE.Mesh(new THREE.LatheGeometry([[0, -0.15], [0.14, -0.05], [0.24, 0.2]].map(([a, b]) => new THREE.Vector2(a, b)), 24), дух); тело.add(хв);
  const чёрн = new THREE.MeshStandardMaterial({ color:0x15151c, roughness:0.6, transparent:true, opacity:0.95 }), бел = мат.пластик(0xf8fafc, 0.7);
  const юбка = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.9, 32, 1, true), чёрн); юбка.position.y = 0.6; юбка.material.side = THREE.DoubleSide; тело.add(юбка);
  for (let i = 0; i < 16; i++) { const а = i/16*Math.PI*2, р = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), бел); р.position.set(Math.cos(а)*0.6, 0.17, Math.sin(а)*0.6); р.scale.y = 0.6; тело.add(р); }   // оборка подола
  const торс = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.6, 24), чёрн); торс.position.y = 1.32; тело.add(торс);
  const фартук = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.85), бел); фартук.position.set(0, 0.75, 0.45); фартук.rotation.x = -0.18; тело.add(фартук);
  const нагр = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.3), бел); нагр.position.set(0, 1.35, 0.255); тело.add(нагр);
  for (const sx of [-1, 1]) { const л = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 6, 12), бел); л.position.set(sx*0.08, 1.08, -0.3); тело.add(л); }        // бант сзади
  const ворот = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.04, 8, 20), бел); ворот.rotation.x = Math.PI/2; ворот.position.y = 1.62; тело.add(ворот);
  for (const sx of [-1, 1]) { const п = new THREE.Group(); п.position.set(sx*0.32, 1.52, 0); тело.add(п);
    const рук = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.38, 6, 10), чёрн); рук.position.y = -0.22; п.add(рук);
    const кисть = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), дух); кисть.position.y = -0.46; п.add(кисть); п.rotation.set(-0.8, 0, sx*0.3); g.userData['рука' + sx] = п; }
  const гол = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), дух); гол.position.y = 1.95; тело.add(гол);
  const глМ = new THREE.MeshStandardMaterial({ color:0x080a10, roughness:0.15 });
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), глМ); e.position.set(sx*0.11, 1.98, 0.26); e.scale.set(1, 1.3, 0.6); тело.add(e);
    const рес = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.015, 0.015), глМ); рес.position.set(sx*0.14, 2.06, 0.27); рес.rotation.z = -sx*0.4; тело.add(рес); }
  const рот = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 6, 12, Math.PI), глМ); рот.position.set(0, 1.85, 0.28); рот.rotation.z = Math.PI; тело.add(рот);
  const пуч = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), new THREE.MeshStandardMaterial({ color:0x6b21a8, transparent:true, opacity:0.7 })); пуч.position.set(0, 2.1, -0.22); тело.add(пуч);
  const нак = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 6, 24, Math.PI), бел); нак.position.set(0, 2.15, 0.02); нак.rotation.x = -0.3; тело.add(нак);   // наколка
  for (let i = 0; i < 7; i++) { const о = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), бел); const а = Math.PI*i/6; о.position.set(Math.cos(а)*0.22, 2.15 + Math.sin(а)*0.22, 0.05); тело.add(о); }
  // 🪶 пипидастр в правой руке (Марк 11.10: «будет убираться пипидастром»): палочка и пушистые цветные перья
  const шв = new THREE.Group(); шв.position.set(0, -0.48, 0); g.userData['рука1'].add(шв);
  const пал = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.7, 8), мат.карта(деревоТ('#a5712f', '#5a3a14'), 0.6)); пал.position.y = 0.1; шв.add(пал);
  for (let i = 0; i < 22; i++) { const пе = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.42, 6), мат.пластик([0xf9a8d4, 0xfde68a, 0x93c5fd, 0xf8fafc, 0xc4b5fd][i % 5], 0.95));
    const a = i/22*Math.PI*2, r = 0.06 + (i % 3)*0.03; пе.position.set(Math.cos(a)*r, 0.55 + (i % 4)*0.04, Math.sin(a)*r); пе.rotation.set(Math.sin(a)*0.6, 0, -Math.cos(a)*0.6); шв.add(пе); }
  const L = new THREE.PointLight(цв, 3, 7); L.position.y = 1.4; g.add(L);
  g.userData.тело = тело; g.userData.м = дух; g.userData.L = L; g.userData.швабра = шв;
  тело.traverse(o => { if (o.isMesh) o.castShadow = false; });
  return g;
}
ВИДЫ.уборщица = { имя:'🧹 УБОРЩИЦА', цвет:0xf9a8d4, hp:300 };
/* 🧑‍🔬 НОМЕР 508 — комната самого профессора (Марк 11.10): чертежи, книги, модель Вихря-3000. Здесь Уборщица смахивает пыль */
const Н508 = { x0:-21, x1:-7, z0:-13, z1:-3, cx:-14, внутри:(x, z) => x > -21 && x < -7 && z > -13 && z < -3 };
function построитьНомер508() {
  const { x0, x1, z0, z1, cx } = Н508;
  const пол = плоскость(14, 10, деревоТ('#6b4a2c', '#3a2414'), [3, 2], cx, 0.001, (z0 + z1)/2, -Math.PI/2, 0, 0.6); кирпич(x0, x1, z0, z1, -1, 0, 'пол');
  const пот = сетка(new THREE.PlaneGeometry(14, 10), мат.пластик(0xece4d2, 0.95), cx, 3.1, (z0 + z1)/2); пот.rotation.x = Math.PI/2; пот.castShadow = false;
  const об = холст(256, 256, (g, w, h) => { g.fillStyle = '#b9c7b0'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(60,80,50,.12)'; g.fillRect(x, 0, 10, h); } });
  стена('x', z1, x0, x1, 3.1, [[cx, 1.2, 2.3]], об, -1); стена('x', z0, x0, x1, 3.1, [], об, 1); стена('z', x0, z0, z1, 3.1, [], об, 1); стена('z', x1, z0, z1, 3.1, [], об, -1);
  const д = дверь(cx, z1, 'x', '508', false); д.g.rotation.y = Math.PI; Н508.дверь = д;
  // рабочий стол с чертежами и лампой, книжный шкаф, кровать, модель Вихря-3000 на тумбе
  const стол = new THREE.Group(); стол.position.set(x0 + 2.2, 0, z0 + 1.3); scene.add(стол);
  сетка(скругл(3, 0.08, 1.3, 0.02), мат.карта(деревоТ('#5c3317', '#2e170a'), 0.5), 0, 0.85, 0, стол);
  for (const sx of [-1.4, 1.4]) for (const sz of [-0.55, 0.55]) сетка(new THREE.BoxGeometry(0.07, 0.85, 0.07), мат.карта(деревоТ('#5c3317', '#2e170a'), 0.5), sx, 0.42, sz, стол);
  const черТ = холст(256, 256, (g, w, h) => { g.fillStyle = '#1e3a8a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#bfdbfe'; g.lineWidth = 2; g.strokeRect(8, 8, w - 16, h - 16);
    g.beginPath(); g.ellipse(128, 120, 70, 40, 0, 0, 7); g.moveTo(58, 120); g.lineTo(30, 200); g.moveTo(198, 120); g.lineTo(230, 60); g.stroke(); g.fillStyle = '#bfdbfe'; g.font = '18px monospace'; g.fillText('РАКЕТА-3000', 70, 230); });
  for (const [x, r] of [[-0.6, 0.1], [0.5, -0.2]]) { const ч = сетка(new THREE.PlaneGeometry(0.9, 0.9), мат.карта(черТ, 0.9), x, 0.9, 0, стол); ч.rotation.set(-Math.PI/2, 0, r); }
  сетка(new THREE.CylinderGeometry(0.06, 0.12, 0.05, 14), латуньМ, 1.1, 0.92, -0.3, стол); сетка(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 8), латуньМ, 1.1, 1.15, -0.3, стол);
  сетка(new THREE.ConeGeometry(0.16, 0.2, 16, 1, true), мат.светит(0x4ade80, 0.8), 1.1, 1.4, -0.25, стол);
  кирпич(x0 + 0.7, x0 + 3.7, z0 + 0.65, z0 + 1.95, 0, 0.9, 'стол профессора');
  const шк = new THREE.Group(); шк.position.set(x1 - 0.35, 0, z0 + 3); scene.add(шк);
  сетка(скругл(0.6, 2.4, 2.2, 0.03), мат.карта(деревоТ('#4a2c18', '#24140a'), 0.6), 0, 1.2, 0, шк);
  for (const y of [0.35, 0.95, 1.55, 2.1]) for (let k = 0; k < 9; k++) сетка(скругл(0.3, 0.42, 0.1, 0.02), мат.пластик([0x7f1d1d, 0x1e3a8a, 0x14532d, 0x713f12][k % 4], 0.8), -0.15, y + 0.2, -0.9 + k*0.21, шк);
  кирпич(x1 - 0.65, x1, z0 + 1.9, z0 + 4.1, 0, 2.4, 'книжный шкаф');
  const кр = new THREE.Group(); кр.position.set(x0 + 1.15, 0, z1 - 3); scene.add(кр);
  сетка(скругл(2.1, 0.32, 2.05, 0.05), мат.карта(деревоТ('#4a2c18', '#24140a'), 0.6), 0, 0.3, 0, кр); сетка(скругл(1.95, 0.22, 1.95, 0.08), мат.пластик(0xf2efe6, 0.9), 0, 0.56, 0, кр);
  сетка(скругл(1.7, 0.14, 2.02, 0.06), мат.пластик(0x2f4a6a, 0.9), 0.15, 0.73, 0, кр);
  кирпич(x0 + 0.1, x0 + 2.2, z1 - 4.05, z1 - 1.95, 0, 0.8, 'кровать');
  const тумба = сетка(скругл(0.8, 0.9, 0.8, 0.04), мат.карта(деревоТ('#5c3317', '#2e170a'), 0.5), x1 - 1.4, 0.45, z1 - 1.6);
  const мод = ракетаКорпус(0x2563eb); мод.scale.setScalar(0.18); мод.position.set(x1 - 1.4, 0.9, z1 - 1.6); мод.rotation.y = 0.6; scene.add(мод);
  const таб = холст(256, 64, (g, w, h) => { g.fillStyle = '#c9a24a'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a05'; g.font = 'bold 26px Georgia'; g.textAlign = 'center'; g.fillText('ВИХРЬ-3000 · №1', w/2, 42); });
  сетка(new THREE.PlaneGeometry(0.6, 0.15), new THREE.MeshStandardMaterial({ map:таб }), x1 - 1.4, 0.65, z1 - 1.19);
  кирпич(x1 - 1.8, x1 - 1, z1 - 2, z1 - 1.2, 0, 0.9, 'тумба');
  const пТ = холст(512, 128, (g, w, h) => { g.fillStyle = '#2a1a05'; g.fillRect(0, 0, w, h); g.fillStyle = '#f5d68a'; g.font = 'bold 50px Georgia'; g.textAlign = 'center'; g.fillText('508 · ПРОФ. ПОЛТЕРГЕЙСТОВ', w/2, 82); });
  сетка(new THREE.PlaneGeometry(1.8, 0.45), new THREE.MeshStandardMaterial({ map:пТ, emissive:0xffcf80, emissiveMap:пТ, emissiveIntensity:0.4 }), cx, 2.55, z1 + 0.08);
  лампа('этаж', cx, 2.7, (z0 + z1)/2, 0xffe2b0, 5, 11);
}
/* 🧺 бельевая за дверью «БЕЛЬЁ»: полки с полотенцами, тележка, корзины. Здесь уборщица прячет чемодан */
const БЕЛ = { чемодан:null, следы:[] };
function построитьБельевую() {
  const x0 = -36, x1 = -24, z0 = -11, z1 = -3;
  пол_(x0, x1, z0, z1, плиткаТ, [3, 2]); потолок_(x0, x1, z0, z1, 3.1);
  const ст = холст(256, 256, (g, w, h) => { g.fillStyle = '#d8d2c4'; g.fillRect(0, 0, w, h); шум(g, w, h, 1500, ['rgba(0,0,0,.05)'], 2); });
  стена('x', z0, x0, x1, 3.1, [], ст, 1); стена('z', x0, z0, z1, 3.1, [], ст, 1); стена('z', x1, z0, z1, 3.1, [], ст, -1);
  for (const [x, z] of [[x0 + 0.6, -7], [x1 - 0.6, -7]]) { стеллаж(x, z);
    for (let y of [0.3, 1.1, 1.9]) for (let k = 0; k < 4; k++) сетка(скругл(0.5, 0.28, 0.6, 0.06), мат.пластик([0xf8fafc, 0xfde68a, 0xbfdbfe, 0xfbcfe8][(k + Math.round(y*3)) % 4], 0.9), x, y + 0.17, z - 1.1 + k*0.72); }
  const тел = new THREE.Group(); тел.position.set(-30, 0, -9.5); scene.add(тел);
  сетка(скругл(1.4, 0.7, 0.7, 0.05), мат.металл(0x9aa0a8, 0.4), 0, 0.75, 0, тел);
  for (let i = 0; i < 4; i++) сетка(new THREE.SphereGeometry(0.3, 12, 8), мат.пластик(0xf8fafc, 0.9), -0.4 + i*0.27, 1.12, rnd(-0.1, 0.1), тел);
  for (const sx of [-0.6, 0.6]) for (const sz of [-0.3, 0.3]) сетка(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 10), мат.резина(), sx, 0.06, sz, тел).rotation.x = Math.PI/2;
  кирпич(-30.75, -29.25, -9.9, -9.1, 0, 1.15, 'тележка');
  лампочка('этаж', -30, 2.9, -7, 6);
  // чемодан профессора — старый, кожаный, в наклейках
  const ч = new THREE.Group(); ч.position.set(-30, 0, -5.5); scene.add(ч); БЕЛ.чемодан = ч;
  const кожа = мат.карта(холст(256, 256, (g, w, h) => { g.fillStyle = '#7a4a24'; g.fillRect(0, 0, w, h); шум(g, w, h, 2000, ['rgba(0,0,0,.12)', 'rgba(255,220,180,.06)'], 2);
    for (const [x, y, ц, т] of [[40, 50, '#e9c46a', 'ВЕНА'], [150, 150, '#7dd3fc', 'ПРАГА'], [60, 190, '#fca5a5', 'Проф. П.']]) { g.fillStyle = ц; g.beginPath(); g.ellipse(x + 30, y, 44, 26, 0.2, 0, 7); g.fill(); g.fillStyle = '#2a1a05'; g.font = 'bold 18px Georgia'; g.fillText(т, x, y + 6); } }), 0.6);
  сетка(скругл(0.9, 0.6, 0.38, 0.06), кожа, 0, 0.32, 0, ч);
  for (const sx of [-1, 1]) сетка(скругл(0.05, 0.62, 0.4, 0.015), мат.латунь(0.3), sx*0.3, 0.32, 0, ч);
  сетка(new THREE.TorusGeometry(0.1, 0.025, 6, 12, Math.PI), мат.латунь(0.3), 0, 0.64, 0, ч);
  ч.visible = false;
  // 👣 невидимые следы: видно только в свете Спектра — от лифта к бельевой, с заходом в 503-й
  const пут = [[29, -1.6], [24, -1.0], [18, -0.6], [14, 2], [14, 5], [12, 7.5], [15, 9], [14, 5], [13, 1], [6, 0.5], [-4, 0.3], [-10, -0.6], [-14, -2.2], [-14, -5], [-16, -8.5]];
  const следМ = new THREE.MeshBasicMaterial({ color:0x86efac, transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending });
  const подошва = new THREE.Shape(); подошва.absellipse(0, 0, 0.07, 0.13, 0, Math.PI*2);
  let прошлый = null, лев = 1;
  for (let i = 1; i < пут.length; i++) { const [ax, az] = пут[i - 1], [bx, bz] = пут[i], д = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(д/0.7)), уг = Math.atan2(bx - ax, bz - az);
    for (let k = 0; k < n; k++) { const t = k/n, x = ax + (bx - ax)*t + Math.cos(уг)*0.13*лев, z = az + (bz - az)*t - Math.sin(уг)*0.13*лев; лев = -лев;
      const с = new THREE.Mesh(new THREE.ShapeGeometry(подошва), следМ.clone()); с.rotation.x = -Math.PI/2; с.rotation.z = -уг; с.position.set(x, 0.015, z); scene.add(с); БЕЛ.следы.push(с); } }
}
/* 🧹 поведение уборщицы: «бегать по номерам и ловить уборщицу, столько задерживать лучом, сколько сможешь» */
const КОМНАТЫ_У = [[-18, 1.2, 9], [-2, 1.2, 9], [14, 1.2, 9], [30, 1.2, 9], [-30, 1.2, -7], [-14, 1.2, -8], [-8, 1.2, 0], [20, 1.2, 0]];
function уборщицаИИ(п, dt, dx, dz, d) {
  if (п.пылит) return;
  if (п.оглушён > 0) return;
  п.y += (0.3 + Math.sin(п.t*2)*0.12 - п.y)*Math.min(1, dt*3);
  if (!п.цель) п.цель = КОМНАТЫ_У[Math.floor(Math.random()*КОМНАТЫ_У.length)];
  if (п.подЛучом > 0) { п.подЛучом -= dt; п.держат = (п.держат || 0) + dt;
    if (п.держат > 3.4) { п.держат = 0; п.подЛучом = 0; телепортУборщицы(п); return; }
    const s = п.бок || 1; п.x += -dz/d*s*1.6*dt - dx/d*1.2*dt; п.z += dx/d*s*1.6*dt - dz/d*1.2*dt; return; }
  п.держат = Math.max(0, (п.держат || 0) - dt*2);
  const cx = п.цель[0] - п.x, cz = п.цель[2] - п.z, cd = Math.hypot(cx, cz);
  if (cd > 0.8) { const v = 4.6; п.x += cx/cd*Math.min(cd, v*dt); п.z += cz/cd*Math.min(cd, v*dt); }
  else { п.метёт = (п.метёт || rnd(3, 5)) - dt; const шв = п.g.userData.швабра; if (шв) шв.rotation.z = Math.sin(п.t*6)*0.5;
    if (п.метёт <= 0) { п.метёт = 0; п.цель = КОМНАТЫ_У.filter(q => q !== п.цель)[Math.floor(Math.random()*(КОМНАТЫ_У.length - 1))]; } }
  if (d < 1.4 && (п.удар -= dt) <= 0) { п.удар = 2; урон(1, п); сказать('УБОРЩИЦА', ['Не топчите! Я только что помыла!', 'Брысь со своим пылесосом!', 'Шваброй его, шваброй!'][Math.floor(Math.random()*3)], 2.2); }
  // 🪶 Марк 17.10: «она может кидать в тебя пипидастр, чем пыль протирает» — замах, крик, красная метка, летит и возвращается
  if (п.бросокП === undefined) п.бросокП = rnd(2.5, 4);
  if (!п.пипЛетит && d > 2.5 && d < 12 && (п.бросокП -= dt) <= 0.6 && !п.замахП) { п.замахП = true; сказать('УБОРЩИЦА', ['Лови метёлочку!', 'Пыль — долой, и ты — долой!', 'Получай пипидастром!'][Math.floor(Math.random()*3)], 1.4); Snd.тон(500, 0.5, 'triangle', 0.04, 900); }
  if (п.замахП && п.бросокП <= 0) { п.замахП = false; п.бросокП = rnd(3.2, 4.6); бросокПипидастра(п); }
}
const ПИПИДАСТРЫ = [];
function бросокПипидастра(п) { const шв = п.g.userData.швабра; if (!шв) return; п.пипЛетит = true; шв.visible = false;
  const м = шв.clone(true); м.visible = true; scene.add(м); const от = new THREE.Vector3(п.x, п.y + 1.3, п.z), до = new THREE.Vector3(И.x + rnd(-0.6, 0.6), 1.1, И.z + rnd(-0.6, 0.6));
  const метка = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.52, 24), new THREE.MeshBasicMaterial({ color:0xff4d9a, transparent:true, opacity:0.75, depthWrite:false })); метка.rotation.x = -Math.PI/2; метка.position.set(до.x, 0.03, до.z); scene.add(метка);
  ПИПИДАСТРЫ.push({ м, п, от, до, t:0, дл:Math.max(0.55, от.distanceTo(до)/11), метка, назад:false, попал:false }); Snd.шумок(0.3, 0.06, 2600, 1); }
function пипидастрыТик(dt) { for (let i = ПИПИДАСТРЫ.length - 1; i >= 0; i--) { const q = ПИПИДАСТРЫ[i]; q.t += dt/q.дл; const t = Math.min(1, q.t);
    const a = q.назад ? q.до : q.от, b = q.назад ? new THREE.Vector3(q.п.x, q.п.y + 1.3, q.п.z) : q.до, p = a.clone().lerp(b, t); p.y += Math.sin(t*Math.PI)*(q.назад ? 0.6 : 1.3);
    q.м.position.copy(p); q.м.rotation.z += dt*16; q.м.rotation.x += dt*5;
    if (!q.попал) for (const П of игроки()) { if (П === П2 && (!двойникЕсть || П2.И.лужа > 0)) continue; if (Math.hypot(p.x - П.И.x, p.z - П.И.z) < 0.75 && Math.abs(p.y - (П.И.y + 1.1)) < 1.1) { q.попал = true; вКонтексте(П, () => урон(1, p)); for (let k = 0; k < 8; k++) пых(p.x, p.y, p.z, 0xf9a8d4); } }
    if (q.метка) { q.метка.material.opacity = 0.4 + Math.sin(time*20)*0.35; if (q.назад) { scene.remove(q.метка); q.метка = null; } }
    if (q.t >= 1) { if (!q.назад && q.п.жив) { q.назад = true; q.t = 0; q.дл = 0.7; continue; }
      scene.remove(q.м); if (q.метка) scene.remove(q.метка); ПИПИДАСТРЫ.splice(i, 1); q.п.пипЛетит = false; const шв = q.п.g.userData.швабра; if (шв) шв.visible = true; } } }
function пипидастрыУбрать() { for (const q of ПИПИДАСТРЫ) { scene.remove(q.м); if (q.метка) scene.remove(q.метка); } ПИПИДАСТРЫ.length = 0; }
function телепортУборщицы(п) { for (let i = 0; i < 16; i++) пых(п.x + rnd(-0.6, 0.6), rnd(0.3, 2), п.z + rnd(-0.6, 0.6), 0xc4b5fd);
  п.цель = КОМНАТЫ_У.filter(q => Math.hypot(q[0] - И.x, q[2] - И.z) > 9)[Math.floor(Math.random()*4)] || КОМНАТЫ_У[0];
  п.x = п.цель[0] + rnd(-1, 1); п.z = п.цель[2] + rnd(-1, 1); Snd.стон(); big('💨 ВЫРВАЛАСЬ!\nищи по номерам', 1.4, '#c4b5fd');
  сказать('УБОРЩИЦА', ['Хи-хи! Поймай-ка меня теперь!', 'Чемоданчик мой — не отдам!', 'Я в другом номере! Угадай, в каком!'][Math.floor(Math.random()*3)], 2.4); }

/* ═══════════ 🫙 ЭТАП 8: БАК И ЛИФТ ═══════════ */
function этапБак() {
  войтиВЗону('подвал'); встать(346, 0, 4, -Math.PI/2); фонарь(false); лаб.visible = true; ЛАБ.свет.intensity = 30;
  проф.visible = true; проф.position.set(352, 0, 5.5);
  задача('🫙 Вставь щётку Ракеты в отверстие бака (с левой стороны) и жми 💨 ВЫДУВ');
  сказать('ПРОФЕССОР', 'Доброе утро, охотник! Ракета-3000 полна призраков — выгрузи их в бак. Видишь отверстие в форме щётки? Вставь туда щётку и дуй — 💨 выдув!', 7);
  let шаг = 'бак';
  сюжет = { этап:'бак',
    тик(dt) { проф.rotation.y = Math.atan2(И.x - проф.position.x, И.z - проф.position.z); ЛАБ.бак.rotation.y += dt*0.6;
      ЛАБ.вихри.forEach((в, i) => { в.position.y = 1 + Math.sin(time*1.5 + i)*0.4; в.position.x = Math.cos(time + i*2)*0.35; в.position.z = Math.sin(time + i*2)*0.35; }); },
    бакЗакрыт() { if (шаг !== 'бак') return; шаг = 'лифт';
      сказать('ПРОФЕССОР', 'Великолепно! А боссы — в особом отделе. Теперь главное: призраки сломали лифт и растащили кнопки этажей.', 6);
      сказать('ПРОФЕССОР', 'Кнопки «1» и «5» у тебя. Поднимись по лестнице в лобби — лифт там, слева от стойки. Вставь кнопки в панель лифта и езжай на пятый этаж.', 6.5);
      сказать('ПРОФЕССОР', 'Там Уборщица утащила мой чемодан! А в нём — моя кнопка от третьего этажа. Спектр покажет её следы.', 6);
      задача('🛗 Лобби (лестница из коридора подвала: вверх по ступенькам к большой двери) → лифт слева от стойки → 5-й этаж'); },
    приехал(f) { if (f === 5) { дошёлДо('уборщица'); этапId = 'уборщица'; подготовитьМир('уборщица', true); этапУборщица({ приехал:true }); } },
  };
}
/* ═══════════ 🧹 ЭТАП 9: БОСС УБОРЩИЦА ═══════════ */
function этапУборщица(опц) {
  войтиВЗону('этаж'); фонарь(true); мерцание(0.7);
  const Л = ЭТ.лифт; if (!опц.приехал) { встать(Л.кабина.x, 0, Л.кабина.z, 0); Л.этаж = 5; лифтТабло(5); Л.откр = 1; Snd.дзынь(); }
  БЕЛ.чемодан.visible = false; const дБ = ДВЕРИ.find(д => д.номер === 'БЕЛЬЁ'); дБ.закрыта = false; дБ.открыта = false; дБ.к.y0 = 0; дБ.к.y1 = 2.2;
  задача('🟢 Пятый этаж. Держи СПЕКТР (G / 🟢) — он покажет невидимые следы. Номер профессора — 508');
  БЕЛ.чемодан.visible = true; БЕЛ.чемодан.position.set(-19.8, 0.8, -10); БЕЛ.чемодан.rotation.set(0, 0.4, 0);
  сказать('ТЫ', 'Пятый этаж… Тёма, Лиза и Гоша — в своих номерах, в зеркалах. А у меня теперь есть Спектр — ключ к их спасению! И где-то тут Уборщица с чемоданом профессора…', 8);
  let шаг = 'следы', босс = null, видел = 0, t508 = 0; const пустые = new Set();
  сюжет = { этап:'уборщица',
    тик(dt) {
      // 👣 следы светятся только в зелёном луче Спектра
      camera.getWorldPosition(_к); camera.getWorldDirection(_н);
      for (const с of БЕЛ.следы) { let о = 0;
        if (ЕСТЬ.спектр && спектрЖму) { const v = new THREE.Vector3(с.position.x - _к.x, с.position.y - _к.y, с.position.z - _к.z), dd = v.length(); if (dd < 15 && v.dot(_н)/dd > 0.9) о = 0.9*(1 - dd/16); }
        с.material.opacity += (о - с.material.opacity)*Math.min(1, dt*6); if (о > 0.3) видел++; }
      for (const ном of Object.values(ЭТ.номера)) { if (!ном.друг || пустые.has(ном) || !ном.внутри(И.x, И.z) || И.z < 5) continue; пустые.add(ном); Snd.тон(150, 1, 'sawtooth', 0.05, 80);
        big('🪞 ЗЕРКАЛА НЕТ!', 2.2, '#c4b5fd');
        сказать('ТЫ', пустые.size === 1 ? `Где зеркало ${ном.друг.имя === 'Лиза' ? 'Лизы' : ном.друг.имя === 'Тёма' ? 'Тёмы' : 'Гоши'}?! Только след на обоях и гвоздь…` : пустые.size === 2 ? 'И здесь пусто! Морф унёс зеркала…' : 'Все три! Морф похитил зеркала с друзьями — чтобы всё было не так просто. Ну, Морф, я тебя найду!', 5); }
      if (шаг === 'следы' && видел > 30) { шаг = 'ищи'; задача('👣 Светящиеся следы! Иди по ним (держи Спектр)'); сказать('ТЫ', 'Следы! Мокрые, будто кто-то в тапочках шаркал… Ведут по коридору.'); }
      // в номере 508 Уборщица смахивает пыль пипидастром (видна, как только подходишь к двери)
      if ((шаг === 'следы' || шаг === 'ищи') && !босс && Math.hypot(И.x - Н508.cx, И.z - (-3)) < 9) { босс = новыйПризрак('уборщица', -11.5, 0.3, -11.5, { бок:1, удар:2, пылит:true });
        сказать('УБОРЩИЦА', 'Ля-ля-ля… Пыль тут, пыль там… Какой у профессора пыльный стол!', 4); }
      if (босс && босс.пылит && босс.hp < босс.max) { босс.пылит = false; шаг = 'нашла'; t508 = 0; сказать('УБОРЩИЦА', 'Ай! Кто тут дуется пылесосом?! Ой — чемоданчик! Мой!', 3); }
      if (босс && босс.пылит) { const шв = босс.g.userData.швабра; if (шв) шв.rotation.z = Math.sin(time*9)*0.7; босс.x = -11.5 + Math.sin(time*0.7)*1.2; босс.z = -11.6; босс.оглушён = 0;
        if (Н508.внутри(И.x, И.z) && И.z < -4.2) { босс.пылит = false; шаг = 'нашла'; t508 = 0; Snd.стон();
          сказать('УБОРЩИЦА', 'О-о-о! Чемоданчик! Какой красивый… Что я нашла — то МОЁ!', 3.5); } }
      if (шаг === 'нашла') { t508 += dt; if (босс) { босс.x += (-19.2 - босс.x)*dt*1.5; босс.z += (-10 - босс.z)*dt*1.5; }
        if (t508 > 2.4) { шаг = 'бой'; big('🧹 УБОРЩИЦА!', 2, '#f9a8d4'); сказать('УБОРЩИЦА', 'Ой! Охотник с пылесосом! Чемоданчик — мой! Догони, если сможешь!', 3.5);
          телепортУборщицы(босс); задача('🧹 Она улетела! Бегай по номерам и лови её — держи лучом сколько сможешь, ⚡ вспышка не даёт вырваться'); } }
      if (шаг === 'бой' && босс) { задача(`🧹 УБОРЩИЦА: ${Math.max(0, Math.ceil(босс.hp/босс.max*100))}% · держи лучом! ⚡ вспышка не даёт ей вырваться`);
        if (босс.оглушён > 0) босс.держат = 0;
        БЕЛ.чемодан.position.set(босс.x + 0.5, Math.max(0, босс.y + 0.6), босс.z); БЕЛ.чемодан.rotation.y = босс.g.rotation.y; }
      if (шаг === 'следы' || шаг === 'ищи') { if (!босс) задача(шаг === 'ищи' ? '👣 Иди по светящимся следам (держи Спектр) — к номеру 508' : '🟢 Держи СПЕКТР (G / 🟢) — он покажет следы. Номер профессора — 508'); }
    },
    поймал(п) { if (п.вид !== 'уборщица') return; шаг = 'чемодан'; БЕЛ.чемодан.position.set(п.x, 0, п.z); БЕЛ.чемодан.rotation.set(0, 0, 0);
      big('🧹 УБОРЩИЦА ПОЙМАНА!', 2.2, '#86efac'); задача('🧳 ✋ Открой чемодан профессора'); },
    действие() {
      if (шаг === 'чемодан' && Math.hypot(И.x - БЕЛ.чемодан.position.x, И.z - БЕЛ.чемодан.position.z) < 2.2) { шаг = 'всё'; Snd.победа();
        big('🔘 КНОПКА ЛИФТА «3»!', 2.6, '#fde68a'); сказать('ТЫ', 'Чемодан профессора! А внутри — кнопка от третьего этажа и какая-то банка с зелёной жижей…');
        послеСюжета(() => победаЭтапа('🧹 БОСС ПОЙМАН: УБОРЩИЦА', 'Ты гонял её по номерам, держал лучом и оглушал вспышкой — и затянул в Ракету! В чемодане профессора — кнопка «3» и банка с зелёной жижей. Дальше — зелёная жижа и твой зелёный ДВОЙНИК!', 'двойник'), 2800);
        дошёлДо('жижа'); return true; }
    } };
}
