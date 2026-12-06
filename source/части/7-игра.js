
/* ═══════════ 🧍 ИГРОК И УПРАВЛЕНИЕ (вид от первого лица) ═══════════ */
let И = { x:27, y:0, z:8, vy:0, yaw:0.5, pitch:-0.05, наЗемле:true, бег:false, шагT:0, сердца:3, неуязв:0, оглушён:0, качание:0 };
const ЕСТЬ = { ракета:false, спектр:false };
let state = 'menu', time = 0, пауза = false, сюжет = null, этапId = null;
let keys = {}, стик = { x:0, y:0 };
let всасЖму = false, выдувЖму = false, спектрЖму = false;
const тач = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0;
if (тач) document.body.classList.add('touch');
addEventListener('keydown', e => {
  if (e.target && e.target.tagName === 'INPUT') return;
  if (клавишаДвойника(e, true)) return;
  (кемУправляет1().keys)[e.code] = true;
  if (state !== 'play') { if (e.code === 'Escape' && state === 'пауза') продолжить(); return; }
  if (e.code === 'Escape') { паузу(); return; }
  if (e.repeat) return;
  const П = кемУправляет1();
  if (e.code === 'KeyT') переключитьДвойника();
  if (e.code === 'KeyR') кнопкаСлайма();
  if (e.code === 'KeyE' || e.code === 'Enter') вКонтексте(П, действие);
  if (e.code === 'KeyF') вКонтексте(П, () => фонарь(!фонарик.visible));
  if (e.code === 'KeyQ') вКонтексте(П, вспышка);
  if (e.code === 'Space') { e.preventDefault(); вКонтексте(П, прыжок); }
  if (e.code === 'KeyG') задать(П, 'спектр', true);
});
addEventListener('keyup', e => { if (клавишаДвойника(e, false)) return; for (const П of [П1, П2]) if (П) П.keys[e.code] = false; if (e.code === 'KeyG') задать(кемУправляет1(), 'спектр', false); });
const холстИгры = renderer.domElement;
холстИгры.addEventListener('mousedown', e => { if (state !== 'play' || тач) return;
  if (document.pointerLockElement !== холстИгры) { холстИгры.requestPointerLock && холстИгры.requestPointerLock(); return; }
  if (e.button === 0) задать(кемУправляет1(), 'всас', true); if (e.button === 2) задать(кемУправляет1(), 'выдув', true); });
addEventListener('mouseup', e => { if (e.button === 0) задать(кемУправляет1(), 'всас', false); if (e.button === 2) задать(кемУправляет1(), 'выдув', false); });
холстИгры.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('mousemove', e => { if (document.pointerLockElement !== холстИгры || state !== 'play') return;
  const и = кемУправляет1().И; и.yaw -= e.movementX*0.0022; и.pitch = clamp(и.pitch - e.movementY*0.0022, -1.35, 1.35); });
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && state === 'play' && !тач && !document.hidden) { всасЖму = выдувЖму = false; } });
// телефон: джойстик и взгляд пальцем
(() => { const эл = $('стик'), кн = $('ручка'); let id = null;
  const дв = e => { const r = эл.getBoundingClientRect(); let dx = (e.clientX - r.left - r.width/2)/(r.width/2), dy = (e.clientY - r.top - r.height/2)/(r.height/2);
    const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } const с = кемУправляет1().стик; с.x = dx; с.y = dy; кн.style.transform = `translate(${dx*36}px,${dy*36}px)`; };
  эл.addEventListener('pointerdown', e => { id = e.pointerId; эл.setPointerCapture(id); дв(e); });
  эл.addEventListener('pointermove', e => { if (e.pointerId === id) дв(e); });
  const стоп = e => { if (e.pointerId !== id) return; id = null; for (const П of [П1, П2]) if (П) П.стик.x = П.стик.y = 0; кн.style.transform = ''; };
  эл.addEventListener('pointerup', стоп); эл.addEventListener('pointercancel', стоп); эл.addEventListener('lostpointercapture',стоп);
  const reset=()=>стоп({pointerId:id});addEventListener('blur',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();}); })();
const взгляды = new Map();
холстИгры.addEventListener('pointerdown', e => { if (!тач || state !== 'play') return; взгляды.set(e.pointerId, { x:e.clientX, y:e.clientY, П:вдвоём && двойникЕсть && e.clientX > innerWidth/2 ? П2 : кемУправляет1() }); });
холстИгры.addEventListener('pointermove', e => { const в = взгляды.get(e.pointerId); if (!в) return;
  const и = в.П.И; и.yaw -= (e.clientX - в.x)*0.006; и.pitch = clamp(и.pitch - (e.clientY - в.y)*0.005, -1.35, 1.35); в.x = e.clientX; в.y = e.clientY; });
const взглядСтоп = e => взгляды.delete(e.pointerId); холстИгры.addEventListener('pointerup', взглядСтоп); холстИгры.addEventListener('pointercancel', взглядСтоп);
function кнопка(id, вниз, вверх) { const эл = $(id);
  эл.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); эл.classList.add('зажата'); вниз && вниз(); });
  const отп = e => { эл.classList.remove('зажата'); вверх && вверх(); }; эл.addEventListener('pointerup', отп); эл.addEventListener('pointercancel', отп); эл.addEventListener('pointerleave', отп); }
const К1 = fn => () => вКонтексте(кемУправляет1(), fn);
кнопка('кнДело', К1(действие)); кнопка('кнБег', () => { const и = кемУправляет1().И; и.бег = !и.бег; $('кнБег').style.background = и.бег ? '#f59e0b88' : ''; });
кнопка('кнФонарь', К1(() => фонарь(!фонарик.visible))); кнопка('кнВсас', () => задать(кемУправляет1(), 'всас', true), () => задать(кемУправляет1(), 'всас', false));
кнопка('кнВыдув', () => задать(кемУправляет1(), 'выдув', true), () => задать(кемУправляет1(), 'выдув', false)); кнопка('кнВспышка', К1(вспышка)); кнопка('кнПрыжок', К1(прыжок));
кнопка('кнСпектр', () => задать(кемУправляет1(), 'спектр', true), () => задать(кемУправляет1(), 'спектр', false));
кнопка('кнДвойник', () => переключитьДвойника()); кнопка('кнСлайм', () => кнопкаСлайма());
// 👥 второй игрок на телефоне: свой джойстик (справа внизу) и кнопки — всё для П2
(() => { const эл = $('стик2'), кн = $('ручка2'); let id = null;
  const дв = e => { if (!П2) return; const r = эл.getBoundingClientRect(); let dx = (e.clientX - r.left - r.width/2)/(r.width/2), dy = (e.clientY - r.top - r.height/2)/(r.height/2);
    const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } П2.стик.x = dx; П2.стик.y = dy; кн.style.transform = `translate(${dx*36}px,${dy*36}px)`; };
  эл.addEventListener('pointerdown', e => { e.stopPropagation(); id = e.pointerId; эл.setPointerCapture(id); дв(e); });
  эл.addEventListener('pointermove', e => { if (e.pointerId === id) дв(e); });
  const стоп = e => { if (e.pointerId !== id) return; id = null; if (П2) П2.стик.x = П2.стик.y = 0; кн.style.transform = ''; };
  эл.addEventListener('pointerup', стоп); эл.addEventListener('pointercancel', стоп); эл.addEventListener('lostpointercapture',стоп);
  const reset=()=>стоп({pointerId:id});addEventListener('blur',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();}); })();
const К2 = fn => () => { if (П2 && двойникЕсть) вКонтексте(П2, fn); };
кнопка('к2Дело', К2(действие)); кнопка('к2Прыжок', К2(прыжок)); кнопка('к2Вспышка', К2(вспышка));
кнопка('к2Бег', () => { if (!П2) return; П2.И.бег = !П2.И.бег; $('к2Бег').style.background = П2.И.бег ? '#f59e0b88' : ''; });
кнопка('к2Всас', () => П2 && задать(П2, 'всас', true), () => П2 && задать(П2, 'всас', false));
кнопка('к2Выдув', () => П2 && задать(П2, 'выдув', true), () => П2 && задать(П2, 'выдув', false));
кнопка('к2Спектр', () => П2 && задать(П2, 'спектр', true), () => П2 && задать(П2, 'спектр', false));

/* 🔦 фонарик телефона и 🟢 Спектр — прожекторы у камеры */
let фонарик = new THREE.SpotLight(0xfff2d6, 15, 24, 0.5, 0.55, 1.5); фонарик.castShadow = true; фонарик.shadow.mapSize.set(1024, 1024); фонарик.shadow.bias = -0.0008;
фонарик.position.set(-0.25, -0.2, -0.75); camera.add(фонарик);   // впереди руки — телефон в руке не пересвечен
const цельФ = new THREE.Object3D(); цельФ.position.set(0, -0.3, -4); camera.add(цельФ); фонарик.target = цельФ;
let спектрСвет = new THREE.SpotLight(0x4ade80, 0, 18, 0.33, 0.4, 1.2); спектрСвет.position.set(-0.3, -0.22, -0.75); camera.add(спектрСвет); спектрСвет.target = цельФ;
function фонарь(вкл) { фонарик.visible = вкл; Snd.тон(вкл ? 1500 : 1000, 0.04, 'square', 0.03); РУКИ.телефон.children[1].material.emissiveIntensity = вкл ? 1.2 : 0.35; }

function двигатьИгрока(dt) {
  if (И.вБанке) { И.качание = 0; return; }                                  // 🟢 двойник заперт охранником в банку
  let mx = 0, mz = 0;
  if (keys.KeyW || keys.ArrowUp) mz += 1; if (keys.KeyS || keys.ArrowDown) mz -= 1; if (keys.KeyA || keys.ArrowLeft) mx -= 1; if (keys.KeyD || keys.ArrowRight) mx += 1;
  if (keys.ПоворотЛ) И.yaw += 2.4*dt; if (keys.ПоворотП) И.yaw -= 2.4*dt;          // 👥 двойник на клавиатуре поворачивает стрелками
  mx += стик.x; mz -= стик.y; let l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; l = 1; }
  if (И.оглушён > 0 || (сюжет && сюжет.стоп)) { mx = mz = 0; l = 0; }
  const бег = keys.ShiftLeft || keys.ShiftRight || И.бег || Math.hypot(стик.x, стик.y) > 0.92;
  const скор = (бег ? 5.6 : 3.4)*(выдувЖму || всасЖму ? 0.75 : 1);
  const fx = -Math.sin(И.yaw), fz = -Math.cos(И.yaw), rx = Math.cos(И.yaw), rz = -Math.sin(И.yaw);
  const n = { x:И.x + (fx*mz + rx*mx)*скор*dt, y:И.y, z:И.z + (fz*mz + rz*mx)*скор*dt };
  if (И.толчок) { n.x += И.толчок.x*dt; n.z += И.толчок.z*dt; И.толчок.x *= Math.pow(0.02, dt); И.толчок.z *= Math.pow(0.02, dt); }
  вытолкнуть(n); И.x = n.x; И.z = n.z;
  И.vy -= 20*dt; let ny = И.y + И.vy*dt;
  const под = опора(И.x, И.z, И.y);
  if (И.vy > 0) { const пт = потолокНад(И.x, И.z, И.y); if (ny + РОСТ > пт) { ny = пт - РОСТ; И.vy = 0; } }
  if (ny <= под.y) { if (!И.наЗемле && И.vy < -8) Snd.удар(); ny = под.y; И.vy = 0; И.наЗемле = true; } else И.наЗемле = false;
  И.y = ny; И.где = под.где;
  if (И.наЗемле && под.где) И.безопасно = { x:И.x, y:И.y, z:И.z };
  if (И.y < -8 && И.безопасно) { Object.assign(И, { ...И.безопасно, vy:0 }); big('🪂 Ой! Чуть не провалился', 1.2, '#cbd5e1'); }
  И.шагает = l > 0.1;
  if (И.наЗемле && l > 0.1) { И.качание += dt*(бег ? 11 : 7.5); if ((И.шагT -= dt*(бег ? 1.6 : 1)) <= 0) { И.шагT = 0.5; Snd.шаг(бег); } }
}
function прыжок() {
  if (state !== 'play' || !ЕСТЬ.ракета || !И.наЗемле) return;
  И.vy = 9.4; И.наЗемле = false; Snd.прыжок(); для(10, () => пых(И.x + rnd(-0.4, 0.4), И.y + 0.1, И.z + rnd(-0.4, 0.4), 0xdfe8f5));
  сюжет && сюжет.прыгнул && сюжет.прыгнул();
}
const для = (n, f) => { for (let i = 0; i < n; i++) f(i); };
function обновитьКамеру(dt) {
  const кач = Math.sin(И.качание)*0.035;
  camera.position.set(И.x, И.y + ГЛАЗА + кач, И.z);
  camera.rotation.set(И.pitch, И.yaw, 0, 'YXZ');
  if (тряска > 0) { camera.position.x += rnd(-1, 1)*тряска; camera.position.y += rnd(-1, 1)*тряска; тряска = Math.max(0, тряска - dt*0.8); }
  const р = РУКИ; р.левая.position.y = -0.3 + Math.sin(И.качание*0.5)*0.012; р.правая.position.y = -0.3 + Math.cos(И.качание*0.5)*0.012;
  р.правая.position.z = -0.55 + (всасЖму ? 0.03 : 0) + (выдувЖму ? -0.02 : 0);
  соединитьЩёткуРакеты(р);
}
let тряска = 0;
function урон(n, откуда) {
  if (П2 && И === П2.И) { уронДвойнику(n, откуда); return; }
  if (И.неуязв > 0 || state !== 'play') return; И.сердца -= n; И.неуязв = 1.4; $('урон').style.opacity = 1; setTimeout(() => $('урон').style.opacity = 0, 260);
  Snd.удар(); тряска = 0.12; if (откуда) { const dx = И.x - откуда.x, dz = И.z - откуда.z, d = Math.hypot(dx, dz) || 1; И.толчок = { x:dx/d*7, z:dz/d*7 }; }
  сердцаHUD(); if (И.сердца <= 0) проигрыш('💀 ПРИЗРАКИ ОДОЛЕЛИ', 'Сердечки кончились. Уворачивайся от бросков, оглушай вспышкой и всасывай, пока призрак не пришёл в себя!');
}
function сердцаHUD() { $('сердца').style.display = ЕСТЬ.ракета ? 'block' : 'none'; $('сердца').textContent = '❤️'.repeat(Math.max(0, И.сердца)) + '🖤'.repeat(Math.max(0, 3 - И.сердца)); }

/* ✨ облачка (пыль от выдува, пар призрака) */
const ПЫХИ = []; const точкаТ = холст(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 31); gr.addColorStop(0, '#fff'); gr.addColorStop(0.4, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
function пых(x, y, z, цвет, v) { let p = ПЫХИ.find(q => !q.жив);
  if (!p) { if (ПЫХИ.length > 90) return; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map:точкаТ, transparent:true, depthWrite:false })); scene.add(sp); p = { sp }; ПЫХИ.push(p); }
  p.жив = true; p.t = 0; p.sp.visible = true; p.sp.material.color.setHex(цвет || 0xffffff); p.sp.position.set(x, y, z); p.v = v || new THREE.Vector3(rnd(-1, 1), rnd(0.5, 2), rnd(-1, 1)); }
function пыхиТик(dt) { for (const p of ПЫХИ) { if (!p.жив) continue; p.t += dt; if (p.t > 1) { p.жив = false; p.sp.visible = false; continue; }
  p.sp.position.addScaledVector(p.v, dt); p.sp.scale.setScalar(0.25 + p.t*0.8); p.sp.material.opacity = 0.7*(1 - p.t); } }

/* ═══════════ 👻 ПРИЗРАКИ: синие тихони, стюард-босс, Морф ═══════════ */
const ПРИЗРАКИ = [];
const ВИДЫ = { тихоня:{ имя:'👻 Тихоня', цвет:0x3b82f6, hp:70 }, стюард:{ имя:'🧳 СТЮАРД', цвет:0x60a5fa, hp:320 } };
function новыйПризрак(вид, x, y, z, о) {
  const инфо = ВИДЫ[вид]; const g = МОДЕЛИ_ПРИЗРАКОВ[вид] ? МОДЕЛИ_ПРИЗРАКОВ[вид]() : вид === 'стюард' ? стюардМодель() : вид === 'уборщица' ? уборщицаМодель() : призракМодель(инфо.цвет, { руки:true, ...(о || {}) }); g.position.set(x, y, z); scene.add(g);
  const п = { вид, имя:инфо.имя, g, x, y, z, hp:инфо.hp, max:инфо.hp, оглушён:0, дом:{ x, z, y }, t:rnd(0, 9), удар:rnd(1, 3), жив:true, ловят:0, ...(о || {}) };
  const зв = new THREE.Group(); for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.08), мат.светит(0xfde047, 2)); зв.add(s); } зв.visible = false; g.add(зв); п.звёзды = зв;
  ПРИЗРАКИ.push(п); return п;
}
function убратьПризраков() { for (const п of ПРИЗРАКИ) scene.remove(п.g); ПРИЗРАКИ.length = 0; }
function виденИгроку(п) { return !преграда(camera.position.x, camera.position.y, camera.position.z, п.x, п.y + 0.6, п.z); }
function призракиТик(dt) {
  for (const п of ПРИЗРАКИ) {
    if (!п.жив) continue;
    п.t += dt;
    if (п.ловят > 0) {                                   // 🌀 затягивает в сопло
      п.ловят += dt*1.8; const с = РУКИ.сопло.getWorldPosition(new THREE.Vector3());
      п.x += (с.x - п.x)*Math.min(1, dt*6); п.y += (с.y - 0.6 - п.y)*Math.min(1, dt*6); п.z += (с.z - п.z)*Math.min(1, dt*6);
      п.g.scale.setScalar(Math.max(0.02, 1 - п.ловят)*(п.масштаб || 1)); п.g.position.set(п.x, п.y, п.z); п.g.rotation.y += dt*14;
      if (п.ловят >= 1) { п.жив = false; scene.remove(п.g); Snd.поймал(); запомнитьПойманного(п.вид); big('🌀 ПОЙМАН: ' + п.имя.replace(/^\S+ /, ''), 1.6, '#a7f3d0'); сюжет && сюжет.поймал && сюжет.поймал(п); }
      continue; }
    if (п.оглушён > 0) { п.оглушён -= dt; п.звёзды.visible = true; п.звёзды.children.forEach((s, i) => { const a = time*5 + i*2.1; s.position.set(Math.cos(a)*0.45, (п.вид === 'тихоня' ? 1.35 : 2.35), Math.sin(a)*0.45); });
      п.y += ((п.вид === 'тихоня' ? 0.5 : 0.2) - п.y)*Math.min(1, dt*3); }
    else п.звёзды.visible = false;
    const цельП = ближайший(п.x, п.z); вКонтексте(цельП, () => { const dx = И.x - п.x, dz = И.z - п.z, d = Math.hypot(dx, dz) || 0.01; п.dx = dx; п.dz = dz;
    if (п.вид === 'тихоня') тихоняИИ(п, dt, dx, dz, d);
    else if (п.вид === 'стюард') стюардИИ(п, dt, dx, dz, d);
    else if (п.вид === 'уборщица') уборщицаИИ(п, dt, dx, dz, d);
    else if (ИИ_ПРИЗРАКОВ[п.вид]) ИИ_ПРИЗРАКОВ[п.вид](п, dt, dx, dz, d); });
    const dx = п.dx, dz = п.dz;
    п.g.position.set(п.x, п.y + Math.sin(п.t*2.2)*0.08, п.z);
    if (п.оглушён <= 0) п.g.rotation.y = п.фиксПоворот ?? Math.atan2(dx, dz); else п.g.rotation.y += dt*3;
    const т = п.g.userData.тело; if (т) { т.scale.set(1 + (п.тянут || 0)*0.15, 1 - (п.тянут || 0)*0.08, 1 + (п.тянут || 0)*0.35); }
    п.тянут = Math.max(0, (п.тянут || 0) - dt*3);
  }
}
function тихоняИИ(п, dt, dx, dz, d) {
  if (п.строит) return;                                      // таскает мебель на баррикаду — двигает сюжет
  if (п.оглушён > 0) return;
  п.y += ((п.дом.y ?? 1.3) + Math.sin(п.t*1.3)*0.3 - п.y)*Math.min(1, dt*2);
  if (п.подЛучом > 0) { п.подЛучом -= dt; const s = п.бок || (п.бок = Math.random() < 0.5 ? -1 : 1);       // увиливает вбок и прочь
    п.x += (-dz/d*s*4.2 - dx/d*1.8)*dt; п.z += (dx/d*s*4.2 - dz/d*1.8)*dt; }
  else if (п.агрессор && d < 9) { п.x += dx/d*2.2*dt; п.z += dz/d*2.2*dt;
    if (d < 1.1 && (п.удар -= dt) <= 0) { п.удар = 2.4; урон(1, п); п.x -= dx/d*2; п.z -= dz/d*2; Snd.стон(); } }
  else { п.x += (п.дом.x + Math.cos(п.t*0.6)*3 - п.x)*dt*0.8; п.z += (п.дом.z + Math.sin(п.t*0.5)*2 - п.z)*dt*0.8; }
  if (п.удар > 0 && d >= 1.1) п.удар -= dt*0.2;
  const о = п.границы; if (о) { п.x = clamp(п.x, о.x0, о.x1); п.z = clamp(п.z, о.z0, о.z1); }
}
/* 🧳 СТЮАРД (босс, замысел Марка): «у него больше ХП, тебе нужно его оглушать, и он берёт чемоданы, чтобы не быть
   под лучом». Держит чемодан перед собой — луч не берёт. Кидается чемоданами. Вспышка — роняет чемодан и шатается. */
const БРОСКИ = [];
function стюардИИ(п, dt, dx, dz, d) {
  const А = ПОД.арена;
  if (п.оглушён > 0) { if (п.держит) уронитьЧемодан(п); return; }
  п.y += (0.25 + Math.sin(п.t*1.6)*0.12 - п.y)*Math.min(1, dt*3);
  if (!п.держит) {
    const свободные = ПРЕДМЕТЫ.filter(q => q.вид === 'чемодан' && !q.держит && !q.летит);
    const цель = свободные.sort((a, b) => Math.hypot(a.x - п.x, a.z - п.z) - Math.hypot(b.x - п.x, b.z - п.z))[0];
    if (п.подЛучом > 0) { п.подЛучом -= dt; const s = п.бок || 1; п.x += -dz/d*s*2.6*dt; п.z += dx/d*s*2.6*dt; }
    if (цель) { const cx = цель.x - п.x, cz = цель.z - п.z, cd = Math.hypot(cx, cz) || 0.01; п.x += cx/cd*Math.min(cd, 2.9*dt); п.z += cz/cd*Math.min(cd, 2.9*dt);
      if (cd < 0.7) взятьЧемодан(п, цель); }
  } else {
    // держит чемодан щитом: держится на расстоянии ~6 и кидается
    const нужн = 6.5; const k = (d - нужн)/d; п.x += dx*k*Math.min(1, dt*0.9); п.z += dz*k*Math.min(1, dt*0.9);
    п.x += Math.cos(п.t*0.7)*dt*1.2; п.z += Math.sin(п.t*0.9)*dt*1.2;
    if ((п.бросок -= dt) <= 0.7 && !п.замах && d < 13) { п.замах = true; сказать('СТЮАРД', ['Лови багаж!', 'Без очереди!', 'Посылка для вас!', 'Держи-и-и!'][Math.floor(Math.random()*4)], 1.4);
      Snd.тон(140, 0.6, 'sawtooth', 0.05, 280); if (п.g.userData['рука1']) { п.g.userData['рука1'].rotation.x = п.g.userData['рука-1'].rotation.x = -2.6; } }
    if (п.бросок <= 0 && d < 13) { п.замах = false; бросокЧемодана(п); }
  }
  п.x = clamp(п.x, А.x0, А.x1); п.z = clamp(п.z, А.z0, А.z1);
  if (п.держит) { const ч = п.держит; const fx = Math.sin(п.g.rotation.y), fz = Math.cos(п.g.rotation.y);
    ч.m.position.set(п.x + fx*0.75, п.y + 1.05, п.z + fz*0.75); ч.m.rotation.set(Math.PI/2, п.g.rotation.y, 0); ч.x = ч.m.position.x; ч.z = ч.m.position.z; }
}
function взятьЧемодан(п, ч) { п.держит = ч; ч.держит = true; Object.assign(ч.к, { y0:-50, y1:-49 }); п.бросок = rnd(1.6, 2.6); Snd.тон(300, 0.15, 'triangle', 0.05, 420);
  if (п.g.userData['рука1']) п.g.userData['рука1'].rotation.x = п.g.userData['рука-1'].rotation.x = -1.5; }
function уронитьЧемодан(п) { const ч = п.держит; if (!ч) return; п.держит = null; ч.держит = false; ч.m.rotation.set(0, rnd(0, 3), 0); ч.m.position.y = 0;
  ч.x = clamp(ч.m.position.x, ПОД.арена.x0, ПОД.арена.x1); ч.z = clamp(ч.m.position.z, ПОД.арена.z0, ПОД.арена.z1); ч.m.position.x = ч.x; ч.m.position.z = ч.z;
  Object.assign(ч.к, { x0:ч.x - 0.38, x1:ч.x + 0.38, z0:ч.z - 0.17, z1:ч.z + 0.17, y0:0, y1:0.58 }); Snd.удар(); }
function бросокЧемодана(п) {
  const ч = п.держит; п.держит = null; ч.летит = true; ч.держит = false;
  const от = ч.m.position.clone(), до = new THREE.Vector3(И.x + rnd(-0.5, 0.5), 0.3, И.z + rnd(-0.5, 0.5));
  const метка = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.6, 28), new THREE.MeshBasicMaterial({ color:0xff4d4d, transparent:true, opacity:0.75, depthWrite:false }));
  метка.rotation.x = -Math.PI/2; метка.position.set(до.x, 0.03, до.z); scene.add(метка);
  БРОСКИ.push({ ч, от, до, t:0, дл:Math.max(0.65, от.distanceTo(до)/10), метка }); Snd.тон(200, 0.3, 'sawtooth', 0.05, 90); Snd.стон();
  if (п.g.userData['рука1']) { п.g.userData['рука1'].rotation.x = п.g.userData['рука-1'].rotation.x = -1.1; }
}
function броскиТик(dt) {
  for (let i = БРОСКИ.length - 1; i >= 0; i--) { const б = БРОСКИ[i]; б.t += dt/б.дл; const t = Math.min(1, б.t);
    const p = б.от.clone().lerp(б.до, t); p.y += Math.sin(t*Math.PI)*2.2; б.ч.m.position.copy(p); б.ч.m.rotation.x += dt*9;
    if (Math.hypot(p.x - И.x, p.z - И.z) < 0.85 && Math.abs(p.y - (И.y + 1)) < 1.2) { урон(1, p); б.t = 1; }
    if (б.метка) { б.метка.scale.setScalar(1 - t*0.5); б.метка.material.opacity = 0.4 + Math.sin(time*20)*0.35; }
    if (б.t >= 1) { if (б.метка) scene.remove(б.метка); БРОСКИ.splice(i, 1); const ч = б.ч; ч.летит = false; ч.m.rotation.set(0, rnd(0, 3), 0);
      ч.x = clamp(p.x, ПОД.арена.x0, ПОД.арена.x1); ч.z = clamp(p.z, ПОД.арена.z0, ПОД.арена.z1); ч.m.position.set(ч.x, 0, ч.z);
      Object.assign(ч.к, { x0:ч.x - 0.38, x1:ч.x + 0.38, z0:ч.z - 0.17, z1:ч.z + 0.17, y0:0, y1:0.58 }); Snd.удар(); пых(ч.x, 0.3, ч.z, 0xc8c0b0); } }
}

/* ═══════════ 🚀 РАКЕТА-3000: всасывание, выдув, вспышка ═══════════ */
let цельЛуча = null, вспышкаКд = 0, звукРежим = null;
const _к = new THREE.Vector3(), _н = new THREE.Vector3();
function лучТик(dt) {
  const режим = ЕСТЬ.ракета && state === 'play' ? (всасЖму ? 'всас' : выдувЖму ? 'выдув' : null) : null;
  if (режим) звукРежим = режим;
  РУКИ.поток.material.opacity += ((режим ? 0.12 : 0) - РУКИ.поток.material.opacity)*Math.min(1, dt*8);
  РУКИ.поток.material.color.setHex(режим === 'выдув' ? 0xffe6b0 : 0x9fd8ff);
  РУКИ.кольцо.material.emissiveIntensity = режим ? 2.4 + Math.sin(time*30)*0.5 : 1.2;
  цельЛуча = null; $('полоса').style.display = 'none';
  if (!режим) return;
  camera.getWorldPosition(_к); camera.getWorldDirection(_н);
  if (режим === 'всас') {
    let лучш = null, лд = 1e9;
    for (const п of ПРИЗРАКИ) { if (!п.жив || п.ловят) continue; const hЦ = высотаЦели(п), v = new THREE.Vector3(п.x - _к.x, п.y + hЦ - _к.y, п.z - _к.z), dd = v.length();
      if (dd > 9.5) continue; const cos = v.dot(_н)/dd; if (cos < 0.93) continue;
      if (преграда(_к.x, _к.y, _к.z, п.x, п.y + hЦ, п.z)) continue; if (dd < лд) { лд = dd; лучш = п; } }
    if (лучш) { const п = лучш; цельЛуча = п;
      $('полоса').style.display = 'block'; $('полосаИмя').textContent = п.имя + (п.оглушён > 0 ? ' 💫' : ''); $('полосаЗнач').style.width = Math.max(0, п.hp/п.max*100) + '%';
      if (п.строит) { подсказка('🧱 Они строят баррикаду — луч их пока не берёт!', 1); return; }
      if (п.неЛовится) { подсказка(п.неЛовится, 1.2); return; }                    // 🎹 Пианист в рояле
      if ((п.сидит || п.щит) && п.оглушён <= 0) { подсказка(п.сидит ? '🟡 Вцепился в стул! ⚡ Вспышка (Q) — и отпустит' : '🍳 Сковородка отражает луч! Жди, пока он печёт блины, — тогда ⚡', 1.2); return; }
      if (п.держит && п.оглушён <= 0) { подсказка('🧳 Закрылся чемоданом! ⚡ ВСПЫШКА (Q) — и он его уронит', 1.2); п.держит.m.rotation.z = Math.sin(time*30)*0.05; return; }
      const dps = п.оглушён > 0 ? 46 : 13; п.hp -= dps*dt; п.тянут = 1; п.подЛучом = 0.3;
      if (п.оглушён > 0) { п.x += (_к.x - п.x)*dt*0.18; п.z += (_к.z - п.z)*dt*0.18; }
      if (Math.random() < dt*20) пых(п.x + rnd(-0.3, 0.3), п.y + 0.6, п.z + rnd(-0.3, 0.3), п.вид === 'стюард' ? 0x93c5fd : п.вид === 'уборщица' ? 0xf9a8d4 : 0x93c5fd, new THREE.Vector3(_к.x - п.x, 0, _к.z - п.z).multiplyScalar(0.8));
      if (п.оглушён <= 0 && Math.random() < dt*1.5) подсказка('💨 Вырывается! Сначала ⚡ оглуши вспышкой (Q) — тогда всасывается в три раза быстрее', 2);
      if (п.hp <= 0) { п.ловят = 0.01; if (п.держит) уронитьЧемодан(п); }
    }
  } else {   // 💨 выдув: толкает коробки, чемоданы, сдувает призраков назад
    for (const q of ПРЕДМЕТЫ) { if (q.держит || q.летит) continue; const v = new THREE.Vector3(q.x - _к.x, 0, q.z - _к.z), dd = v.length(); if (dd > 7.5 || dd < 0.01) continue;
      const fl = new THREE.Vector3(_н.x, 0, _н.z).normalize(); if (v.clone().normalize().dot(fl) < 0.85) continue;
      const сила = (8.5 - dd)*1.8; q.vx += fl.x*сила*dt*4; q.vz += fl.z*сила*dt*4; if (Math.random() < dt*12) пых(q.x, 0.2, q.z, 0xd8cfc0); }
    for (const п of ПРИЗРАКИ) { if (!п.жив) continue; const v = new THREE.Vector3(п.x - _к.x, 0, п.z - _к.z), dd = v.length(); if (dd > 6 || v.normalize().dot(_н) < 0.85) continue;
      п.x += v.x*dt*2.5; п.z += v.z*dt*2.5; }
  }
}
function вспышка() {
  if (state !== 'play' || !ЕСТЬ.ракета) return;
  if (вспышкаКд > 0) { подсказка('⚡ вспышка заряжается…', 0.8); return; }
  вспышкаКд = 3.2; Snd.вспышка(); const в = $('вспышка'); в.style.transition = 'none'; в.style.opacity = 0.85; requestAnimationFrame(() => { в.style.transition = 'opacity .45s'; в.style.opacity = 0; });
  camera.getWorldPosition(_к); camera.getWorldDirection(_н); let кого = 0;
  for (const п of ПРИЗРАКИ) { if (!п.жив || п.ловят || п.строит) continue; const v = new THREE.Vector3(п.x - _к.x, п.y + 0.7 - _к.y, п.z - _к.z), dd = v.length();
    if (dd > 11.5 || v.dot(_н)/dd < 0.55 || заслонён(п)) continue;
    if (п.вид === 'повар' && п.щит) { big('🍳 Сковородка закрыла!', 1.2, '#fde68a'); continue; }
    if (п.вид === 'охранник' && п.оглушён <= 0) { const sx = Math.sin(п.смотрит ?? 0), sz = Math.cos(п.смотрит ?? 0), кИ = -(v.x*sx + v.z*sz)/Math.hypot(v.x, v.z);
      if (кИ > 0.35) { big('🔦 Он слепит фонарём!\nЗайди СБОКУ или СО СПИНЫ', 1.6, '#fde68a'); сказать('ОХРАННИК', 'Ха! Фонарём против фонаря!', 1.6); continue; } }
    п.оглушён = п.вид === 'стюард' || п.вид === 'повар' || п.вид === 'охранник' ? 4.4 : 3.6; кого++; Snd.стон(); }
  if (кого) big('💫 ОГЛУШЁН' + (кого > 1 ? 'Ы: ' + кого : '!') + '\nтеперь всасывай!', 1.2, '#fde047');
  сюжет && сюжет.вспыхнул && сюжет.вспыхнул(кого);
}
const заслонён = п => преграда(_к.x, _к.y, _к.z, п.x, п.y + высотаЦели(п), п.z);
const высотаЦели = п => п.вид === 'крыса' ? 0.25 : п.вид === 'тихоня' || п.вид === 'шустрик' || п.вид === 'домосед' ? 0.6 : 1.1;

/* ═══════════ ✋ ДЕЛА: двери, кнопки, находки — подходишь, видишь подсказку, жмёшь ✋ ═══════════ */
const ДЕЛА = [];
function дело(x, z, r, текст, можно, сделать, y) { const д = { x, z, r, текст, можно, сделать, y }; ДЕЛА.push(д); return д; }
function рядомДело() { let лучш = null, лд = 1e9;
  for (const д of ДЕЛА) { if (д.можно && !д.можно()) continue; const dd = Math.hypot(И.x - д.x, И.z - д.z); if (dd > д.r) continue; if (д.y !== undefined && Math.abs(И.y - д.y) > 1.3) continue; if (dd < лд) { лд = dd; лучш = д; } }
  return лучш; }
function действие() {
  if (state !== 'play') return;
  if (сюжет && сюжет.действие && сюжет.действие()) return;
  const д = рядомДело(); if (д) { д.сделать(); return; }
  // двери
  let дв = null, дд = 1.9; for (const q of ДВЕРИ) { const r = Math.hypot(И.x - q.x, И.z - q.z); if (r < дд && Math.abs(И.y - q.g.position.y) < 1.2) { дд = r; дв = q; } }
  if (дв) { if (дв.открыта) return; if (дв.закрыта) { big(дв.сообщ || '🔒 ЗАПЕРТО', 1.4, '#fca5a5'); Snd.тон(150, 0.2, 'square', 0.05); return; } открытьДверь(дв); return; }
}
function подсказкиТик() {
  if (state !== 'play') return;
  const д = рядомДело(); let т = д ? (typeof д.текст === 'function' ? д.текст() : д.текст) : '';
  if (!т) for (const q of ДВЕРИ) { if (Math.hypot(И.x - q.x, И.z - q.z) < 1.9 && Math.abs(И.y - q.g.position.y) < 1.2 && !q.открыта) { т = q.закрыта ? '🔒 ' + (q.номер || 'дверь') + ' — заперто' : '✋ ' + (тач ? '' : 'E — ') + 'открыть ' + (q.номер ? q.номер : 'дверь'); break; } }
  if (т) { const п = $('подсказка'); п.textContent = т.startsWith('✋') || т.startsWith('🔒') ? т : '✋ ' + т; п.style.display = 'block'; подсказкаT = 0.3; }
}
/* 🌫 переход: затемнение экрана */
function затемнить(потом, долго) { const т = $('тьма'); т.style.opacity = 1; setTimeout(() => { потом(); setTimeout(() => т.style.opacity = 0, долго || 150); }, 430); }
function встать(x, y, z, yaw, pitch) { Object.assign(И, { x, y, z, vy:0, yaw, pitch:pitch ?? 0, толчок:null, тп:time }); }

// Отпускаем управление, если браузер не прислал keyup/pointerup при уходе из игры.
function resetFocusInput(){
  for(const П of [П1,П2]) if(П){
    for(const k of Object.keys(П.keys)) П.keys[k]=false;
    П.стик.x=П.стик.y=0;П.всас=П.выдув=П.спектр=false;
    for(const поле of ['всас','выдув','спектр']) задать(П,поле,false);
  }
  всасЖму=выдувЖму=спектрЖму=false;взгляды.clear();Snd.пылесос(null);
  document.querySelectorAll('.зажата').forEach(e=>e.classList.remove('зажата'));
}
addEventListener('blur',resetFocusInput);
document.addEventListener('visibilitychange',()=>{if(document.hidden)resetFocusInput();});
