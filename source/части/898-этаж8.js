/* 🎬 ГЛАВА 8 — КИНОТЕАТР. Замысел Марка, 31.10.2026.
   Афиши → плачущий за креслом режиссёр → три съёмочные комнаты и ключи за решётками
   (нужен зелёный двойник) → реквизиторская с рупором → вернуть режиссёру → горилла.
   Горилла кашляет огненными шарами: ВЫДУВОМ отбить их обратно, сжечь костюм,
   всосать обычного Буяна. Режиссёра не ловим: он благодарит и отдаёт кнопку «9».
   Кнопка девятого этажа открывает музей истории. */
ЭТАПЫ.push(
  { id:'этаж8', глава:8, em:'🎬', имя:'Восьмой этаж: кинотеатр', кратко:'Афиши будущих фильмов, режиссёр без рупора и съёмочные комнаты. Ключи добудет зелёный двойник.' },
  { id:'горилла', глава:8, em:'🦍', имя:'Съёмка: призрачная горилла', кратко:'Возвращай огненные шары ВЫДУВОМ! Под сгоревшим костюмом — обычный Буян.' }
);
ЗОНЫ.этаж8 = { свет:[], туман:[0x100a17, 32, 110], фон:0x08050d, небо:0.48, центр:[0, 1345], имя:'🎬 8-й этаж · кинотеатр' };
ЭТАЖИ[8] = { зона:'этаж8', лифт:() => ЛИФТЫ.find(Л => Л.зн === 'этаж8') };
const Э8 = { Z:1300, ключи:new Set(), шаг:'афиши', шары:[], горилла:null, буян:null, попаданий:0, таймер:0, награда:0 };
const ковёр8Т = деревоТ('#482039', '#261025'), стена8Т = деревоТ('#30233d', '#1a1424');
const золото8 = мат.латунь(0.32), красный8 = мат.пластик(0x9f2344, 0.8);
function надпись8(текст, x, y, z, w, h, цвет, ry) {
  const т = холст(768, 256, (g, W, H) => { g.fillStyle = '#130d1e'; g.fillRect(0, 0, W, H); g.strokeStyle = цвет || '#f5cf82'; g.lineWidth = 8; g.strokeRect(8, 8, W - 16, H - 16);
    g.fillStyle = цвет || '#f5cf82'; g.textAlign = 'center'; g.font = 'bold 52px sans-serif'; текст.split('\n').forEach((s, i, a) => g.fillText(s, W/2, H/2 + (i - (a.length - 1)/2)*66 + 18, W - 45)); });
  const m = сетка(new THREE.PlaneGeometry(w || 3, h || 1), new THREE.MeshBasicMaterial({ map:т, side:THREE.DoubleSide }), x, y, z); m.rotation.y = ry || 0; return m;
}
function афиша8(вид, название, x, z, s) {
  const т = холст(384, 576, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h); grad.addColorStop(0, ['#172b67','#183d36','#542058'][вид]); grad.addColorStop(1, '#10091b'); g.fillStyle = grad; g.fillRect(0, 0, w, h);
    g.fillStyle = '#f7d79a'; g.font = 'bold 19px sans-serif'; g.textAlign = 'center'; g.fillText('СКОРО НА ЭКРАНАХ', w/2, 42);
    if (вид === 0) { g.strokeStyle = '#facc15'; g.lineWidth = 8; g.beginPath(); g.moveTo(30, 410); g.bezierCurveTo(320, 350, 30, 230, 350, 150); g.stroke();
      for (const [xx, yy, ц] of [[100,300,'#f43f5e'],[240,220,'#38bdf8'],[180,390,'#a3e635']]) { g.fillStyle = '#14141c'; g.fillRect(xx - 48, yy + 10, 96, 18); g.fillStyle = ц; g.beginPath(); g.ellipse(xx, yy, 48, 26, -.3, 0, 7); g.fill(); g.fillStyle = '#e2e8f0'; g.fillRect(xx - 15, yy - 18, 28, 16); } }
    else if (вид === 1) { g.fillStyle = '#fde68a'; g.beginPath(); g.arc(270, 165, 65, 0, 7); g.fill(); g.fillStyle = '#203a2a'; for (let i = 0; i < 5; i++) g.fillRect(30 + i*72, 250 - i%2*35, 54, 170);
      g.fillStyle = '#9bffd0'; g.beginPath(); g.ellipse(180, 285, 48, 72, 0, Math.PI, 0); g.lineTo(230, 370); g.lineTo(130, 370); g.fill(); }
    else { for (let i = 0; i < 55; i++) { g.fillStyle = '#fff6dc'; g.fillRect((i*71)%w, 90 + (i*53)%300, 3, 3); } g.fillStyle = '#cbd5e1'; g.beginPath(); g.moveTo(190, 120); g.lineTo(245, 350); g.lineTo(135, 350); g.fill(); g.fillStyle = '#38bdf8'; g.beginPath(); g.arc(190, 250, 24, 0, 7); g.fill(); g.fillStyle = '#fb923c'; g.fillRect(162, 350, 56, 55); }
    g.fillStyle = '#0c0815'; g.fillRect(0, 443, w, 133); g.fillStyle = '#fff0c9'; g.font = 'bold 28px sans-serif'; название.split('\n').forEach((t, i) => g.fillText(t, w/2, 480 + i*36, w - 20));
    g.strokeStyle = '#d4a657'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
  });
  const п = сетка(new THREE.PlaneGeometry(2.3, 3.45), new THREE.MeshBasicMaterial({ map:т }), x, 2.3, z); п.rotation.y = s > 0 ? -Math.PI/2 : Math.PI/2;
}
function кресло8(x, z, ry) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0; scene.add(g);
  сетка(скругл(1.05, 0.24, 0.85, 0.1), красный8, 0, 0.52, 0, g); сетка(скругл(1.05, 1, 0.22, 0.1), красный8, 0, 1.05, -0.4, g);
  for (const s of [-1, 1]) { сетка(new THREE.BoxGeometry(.12, .5, .75), золото8, s*.56, .6, 0, g); сетка(new THREE.BoxGeometry(.1, .4, .1), золото8, s*.4, .2, 0, g); }
  кирпич(x - .65, x + .65, z - .5, z + .5, 0, 1.5, 'кресло кинотеатра'); return g;
}
function рупорМодель8() {
  const g = new THREE.Group(); const м = мат.пластик(0xf1e5ce, .4);
  const конус = сетка(new THREE.CylinderGeometry(.35, .1, .65, 20, 1, true), м, 0, 0, 0, g); конус.rotation.z = -Math.PI/2; конус.material.side = THREE.DoubleSide;
  сетка(new THREE.TorusGeometry(.35, .035, 8, 24), красный8, .325, 0, 0, g).rotation.y = Math.PI/2;
  сетка(new THREE.CylinderGeometry(.04, .04, .3, 8), красный8, -.12, -.2, 0, g); return g;
}
function режиссёрМодель8() {
  const g=персонажПризрак(0x3b82f6,0x6d28d9,{грустный:true}),т=g.userData.тело;
  const фиолетовый=мат.пластик(0x6d28d9,.85),резинка=мат.пластик(0x4c1d95,.9);
  const берет=new THREE.Group();берет.position.set(0,2.17,0);берет.rotation.z=-.18;т.add(берет);
  сетка(new THREE.SphereGeometry(.38,24,12),фиолетовый,.045,.07,0,берет).scale.set(1,.35,.9);
  сетка(new THREE.CylinderGeometry(.28,.29,.08,24),резинка,0,-.015,0,берет);
  сетка(new THREE.CylinderGeometry(.02,.028,.1,8),фиолетовый,.04,.23,0,берет).rotation.z=-.3;
  // Вязаный ворот, манжеты, нижняя резинка и рёбра свитера.
  сетка(new THREE.TorusGeometry(.2,.055,8,24),резинка,0,1.52,0,т).rotation.x=Math.PI/2;
  сетка(new THREE.TorusGeometry(.45,.035,8,28),резинка,0,.65,0,т).rotation.x=Math.PI/2;
  for(const sx of [-1,1])сетка(new THREE.CylinderGeometry(.095,.095,.07,12),резинка,0,-.47,0,g.userData['рука'+sx]);
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2;сетка(new THREE.CylinderGeometry(.009,.009,.55,5),резинка,Math.sin(a)*.428,1,Math.cos(a)*.428,т);}
  const хлоп=new THREE.Group();хлоп.position.set(0,-.55,.12);g.userData['рука-1'].add(хлоп);
  сетка(new THREE.BoxGeometry(.48,.3,.045),мат.пластик(0x111827),0,0,0,хлоп);
  for(let i=0;i<5;i++)сетка(new THREE.BoxGeometry(.08,.06,.055),мат.пластик(i%2?0xffffff:0x111111),-.19+i*.09,.18,0,хлоп);
  g.userData.слёзы=[];for(const sx of [-1,1]){const сл=сетка(new THREE.SphereGeometry(.025,8,6),мат.светит(0x7dd3fc,.8),sx*.12,1.84,.315,т);сл.scale.y=1.8;g.userData.слёзы.push(сл);}
  const р=рупорМодель8();р.position.set(0,-.55,.12);р.visible=false;g.userData.рука1.add(р);g.userData.рупор=р;
  g.userData.хлопушка=хлоп;g.userData.образ={цвет:'синий',берет:'фиолетовый',свитер:'фиолетовый'};return g;
}
function городскаяДекорация8() {
  const сталь = мат.металл(0x8b94a6, .55), бетон = мат.пластик(0x596579, .85);
  const асфальт = мат.пластик(0x202632, .95), окно = мат.светит(0xf9d797, .65);
  // Нарисованный задник и открытые стальные каркасы выдают съёмочную площадку.
  const задник = холст(1024, 512, (g,w,h) => {
    const небо = g.createLinearGradient(0,0,0,h); небо.addColorStop(0,'#131a36'); небо.addColorStop(.7,'#6a4f76'); небо.addColorStop(1,'#d6a27a'); g.fillStyle=небо;g.fillRect(0,0,w,h);
    g.fillStyle='#e9daca';g.beginPath();g.arc(780,105,45,0,7);g.fill();
    for(let i=0;i<27;i++){const x=i*40-10,H=90+((i*137)%260);g.fillStyle=i%2?'#29354b':'#344058';g.fillRect(x,h-H,36,H);
      if(i%4===0){g.fillRect(x+7,h-H-22,22,22);g.fillRect(x+16,h-H-50,3,30);}
      g.fillStyle='#d5bc8b';for(let yy=h-H+12;yy<h-8;yy+=16)for(let xx=x+6;xx<x+31;xx+=10)if((xx+yy)%7<4)g.fillRect(xx,yy,4,7);
    }
  });
  const фон=сетка(new THREE.PlaneGeometry(25.4,7.8),new THREE.MeshBasicMaterial({map:задник}),0,4,1389.8);фон.rotation.y=Math.PI;
  сетка(new THREE.BoxGeometry(7,.025,25),асфальт,0,.025,1377);
  for(let i=0;i<12;i++)сетка(new THREE.BoxGeometry(.12,.015,.95),мат.светит(0xffdc7d,.35),0,.047,1365+i*2);
  for(const sx of [-1,1])сетка(new THREE.BoxGeometry(1,.14,25),бетон,sx*4,.07,1377);
  function башня(x,z,этажей,ш,гл){
    const H=этажей*1.05; const г=new THREE.Group();scene.add(г);г.position.set(x,0,z);
    for(const sx of [-1,1])for(const sz of [-1,1])сетка(new THREE.BoxGeometry(.11,H,.11),сталь,sx*ш/2,H/2,sz*гл/2,г);
    for(let i=0;i<=этажей;i++){
      const y=.2+i*1.02;сетка(new THREE.BoxGeometry(ш+.16,.09,гл+.16),бетон,0,y,0,г);
      if(i<этажей){
        // Часть фасада отсутствует: видны балки, распорки, межэтажные перекрытия.
        for(const sx of [-1,1]){const б=сетка(new THREE.BoxGeometry(.06,1.35,.06),сталь,sx*ш/2,y+.52,0,г);б.rotation.x=.8;
          for(let j=0;j<2;j++)сетка(new THREE.PlaneGeometry(.34,.52),окно,sx*(ш/2+.015),y+.5,-гл/4+j*гл/2,г).rotation.y=sx>0?Math.PI/2:-Math.PI/2;}
        if(i%2===0)сетка(new THREE.BoxGeometry(ш-.15,.6,.04),мат.пластик(0x3c4d67,.85),0,y+.4,гл/2,г);
      }
    }
    кирпич(x-ш/2-.12,x+ш/2+.12,z-гл/2-.12,z+гл/2+.12,0,H+.3,'каркас небоскрёба');
  }
  for(const sx of [-1,1]){башня(sx*6.5,1370,3,2.6,3);башня(sx*8.5,1377,5,3,3);башня(sx*6.5,1385,4,2.6,3);}
  башня(0,1387.8,6,2.8,2.4); // ступенчатый небоскрёб в глубине декорации
  сетка(new THREE.BoxGeometry(1.6,.5,1.6),бетон,0,6.8,1387.8);сетка(new THREE.CylinderGeometry(.025,.04,.8,8),сталь,0,7.4,1387.8);
  // Миниатюрные машины подчёркивают масштаб гориллы.
  for(const [x,z,c] of [[-2.1,1369,0xfbbf24],[2.1,1384,0x60a5fa]]){
    сетка(скругл(.7,.28,1.25,.08),мат.пластик(c),x,.3,z);сетка(скругл(.55,.3,.6,.07),мат.пластик(0xa5bdd2),x,.57,z);
    for(const sx of [-1,1])for(const sz of [-1,1])сетка(new THREE.SphereGeometry(.14,8,6),мат.резина(),x+sx*.34,.18,z+sz*.38);
  }
  надпись8('ГОРОД · ДЕКОРАЦИЯ № 8',-8,1,1365.3,3.6,.65,'#ffd88c',Math.PI);
  Э8.город = { каркасов:7, съёмочнаяДекорация:true };
}
function гориллаМодель8() {
  const g = new THREE.Group(), мех = мат.пластик(0x292335, .95), лицо = мат.пластик(0x837585, .8);
  сетка(new THREE.SphereGeometry(1.3, 20, 16), мех, 0, 2.2, 0, g).scale.set(1, 1.3, .75);
  сетка(new THREE.SphereGeometry(.93, 18, 14), мех, 0, 3.55, .1, g);
  сетка(new THREE.SphereGeometry(.62, 18, 12), лицо, 0, 3.37, .65, g).scale.set(1, .8, .6);
  const пасть = сетка(new THREE.SphereGeometry(.22, 12, 10), мат.светит(0xf97316, .4), 0, 3.18, .99, g); пасть.scale.set(1.3, .75, .3);
  g.userData.пасть = пасть; g.userData.руки = [];
  for (const s of [-1, 1]) { const р = new THREE.Group(); р.position.set(s*1.25, 2.9, 0); g.add(р);
    сетка(new THREE.CapsuleGeometry(.38, 1.6, 5, 12), мех, s*.25, -.85, .1, р).rotation.z = s*.18;
    сетка(new THREE.SphereGeometry(.43, 12, 10), лицо, s*.4, -1.8, .2, р); g.userData.руки.push(р);
    сетка(new THREE.CapsuleGeometry(.35, .65, 4, 10), мех, s*.65, .65, 0, g); сетка(скругл(.75, .3, .9, .1), лицо, s*.65, .15, .2, g);
    сетка(new THREE.SphereGeometry(.1, 10, 8), мат.светит(0xfca5a5, 1.8), s*.3, 3.7, .85, g); }
  // Молния и шов показывают, что это именно съёмочный костюм.
  сетка(new THREE.BoxGeometry(.05, 1.5, .03), золото8, 0, 2.1, .98, g);
  return g;
}
function дверьСтудии8(x, z, цвет, ключ) {
  const g = сетка(new THREE.BoxGeometry(.18, 3.1, 1.8), мат.пластик(цвет, .7), x, 1.55, z);
  const к = кирпич(x - .12, x + .12, z - .9, z + .9, 0, 3.1, 'запертая студия');
  const д = { g, к, ключ, открыта:false }; Э8.двери.push(д);
  дело(x, z, 1.9, () => Э8.ключи.has(ключ) ? 'Открыть студию ключом ✋' : '🔒 Нужен ' + ключ + ' ключ', () => зона === 'этаж8' && !д.открыта,
    () => { if (!Э8.ключи.has(ключ)) { big('🔒 Нужен ' + ключ + ' ключ', 1.6, '#fca5a5'); return; } д.открыта = true; g.visible = false; к.y0 = -50; к.y1 = -49; Snd.дверь(); });
}
function ключМодель8(цвет) { const g = new THREE.Group();
  сетка(new THREE.TorusGeometry(.18, .045, 8, 20), мат.светит(цвет, 1.3), 0, 0, 0, g); сетка(new THREE.BoxGeometry(.38, .065, .065), мат.светит(цвет, 1), .3, 0, 0, g);
  сетка(new THREE.BoxGeometry(.06, .13, .065), мат.светит(цвет, 1), .43, -.06, 0, g); return g; }
function построитьЭтаж8() {
  const Z = Э8.Z, h = 4.8; Э8.двери = []; Э8.ключМ = [];
  function комната(x0, x1, z0, z1, H, проЮг, проСевер, проВосток) {
    пол_(x0, x1, z0, z1, ковёр8Т, [4, 6]); потолок_(x0, x1, z0, z1, H, стена8Т);
    стена('x', z0, x0, x1, H, проЮг || [], стена8Т); стена('x', z1, x0, x1, H, проСевер || [], стена8Т);
    стена('z', x0, z0, z1, H, [], стена8Т); стена('z', x1, z0, z1, H, проВосток || [], стена8Т);
  }
  комната(-8, 8, Z, Z + 20, h, [[0, 1.6, 2.4]], [[0, 4, 3.2]]);
  надпись8('КИНОТЕАТР ПОЛТЕРГЕЙСТ\nСКОРО В КИНО', 0, 3.7, Z + 19.8, 5.8, 1.3, '#f9d597', Math.PI);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) афиша8(i, ['ЧЕМПИОНАТ ГОНОК\nПЫЛЕСОСОВ','ПРИЗРАК В ОТПУСКЕ','РАКЕТА-3000\nСРЕДИ ЗВЁЗД'][i], s*7.87, Z + 4 + i*5, s);
  for (const z of [Z + 5, Z + 14]) лампа('этаж8', 0, 4.2, z, 0xffcf92, 14, 14);
  комната(-8, 8, Z + 20, Z + 32, h, [[0, 4, 3.2]], [[0, 3, 3.2]], [[Z+27,2.4,3.6]]);
  кресло8(3.3, Z + 25, Math.PI); надпись8('РЕЖИССЁР', 3.3, 1.25, Z + 24.73, 1, .3, '#f5d28a');
  Э8.режиссёр = режиссёрМодель8(); Э8.режиссёр.position.set(3.3, .3, Z + 27); scene.add(Э8.режиссёр);
  лампа('этаж8', 0, 4.2, Z + 26, 0xc4b5fd, 16, 16);
  дело(3.3, Z + 27, 2.4, () => Э8.шаг === 'рупор' ? 'Вернуть режиссёру рупор 📣' : Э8.шаг === 'награда' ? 'Забрать кнопку «9» у режиссёра 🔘' : 'Поговорить с режиссёром 🎬', () => зона === 'этаж8' && Э8.шаг !== 'бой', () => разговор8());
  пол_(-3, 3, Z + 32, Z + 64, ковёр8Т, [2, 10]); потолок_(-3, 3, Z + 32, Z + 64, h, стена8Т);
  for (const s of [-1, 1]) стена('z', s*3, Z + 32, Z + 64, h, [[Z + 38, 1.8, 3.1], [Z + 54, 1.8, 3.1]], стена8Т);
  for (const [s, cz, имя, цвет] of [[-1,Z+38,'01 · МАРК КАРТ',0xef4444],[1,Z+38,'02 · КОСМОС',0x60a5fa],[-1,Z+54,'03 · ЗАМОК',0xfbbf24],[1,Z+54,'04 · РЕКВИЗИТ',0xc084fc]]) {
    const x0 = s < 0 ? -15 : 3, x1 = s < 0 ? -3 : 15, z0 = cz - 5, z1 = cz + 5;
    пол_(x0,x1,z0,z1,ковёр8Т,[4,3]); потолок_(x0,x1,z0,z1,h,стена8Т);
    стена('x',z0,x0,x1,h,[],стена8Т); стена('x',z1,x0,x1,h,[],стена8Т); стена('z',s<0?x0:x1,z0,z1,h,[],стена8Т);
    надпись8(имя, s*3.12, 3.65, cz, 3.3, .7, '#' + цвет.toString(16), s>0?-Math.PI/2:Math.PI/2);
    лампа('этаж8',s*9,4,cz,цвет,13,14);
    if (имя.startsWith('01')) { Э8.решётка = решётка(-3.1,-2.9,cz-.9,cz+.9,3.1,'решётка студии');
      // Съёмочная трасса: разметка, стартовые флаги, гоночные пылесосы.
      for (let i=0;i<7;i++) сетка(new THREE.BoxGeometry(.5,.02,.12),мат.светит(0xffe29a,.6),-5-i, .02, cz);
      for(const [x,z,c] of [[-7,cz-2,0xef4444],[-11,cz+2,0x38bdf8]]) { const р=ракетаКорпус(c); р.scale.setScalar(.55); р.position.set(x,.65,z); scene.add(р); кирпич(x-.8,x+.8,z-.8,z+.8,0,1.2,'гоночный реквизит'); }
    } else if (имя.startsWith('02')) { дверьСтудии8(3,cz,0x9f2344,'красный');
      const рак=сетка(new THREE.ConeGeometry(1,2.6,16),мат.металл(0xbac4d9),10,1.8,cz+2); рак.rotation.z=-.25;
      сетка(new THREE.SphereGeometry(.7,18,12),мат.светит(0x818cf8,.8),12,3.5,cz-2);
    } else if (имя.startsWith('03')) { дверьСтудии8(-3,cz,0x2563eb,'синий');
      for(const x of [-7,-12]) { сетка(new THREE.CylinderGeometry(.7,.8,2.8,10),мат.пластик(0x6b6479),x,1.4,cz+2); сетка(new THREE.ConeGeometry(.95,1.2,10),красный8,x,3.4,cz+2); кирпич(x-.8,x+.8,cz+1.2,cz+2.8,0,3,'башня-декорация'); }
    } else { дверьСтудии8(3,cz,0xd97706,'золотой');
      for(const zz of [cz-3,cz+3]) { сетка(new THREE.BoxGeometry(8,.16,.7),золото8,9,1.2,zz); for(let i=0;i<5;i++) сетка(new THREE.BoxGeometry(.6,.5,.5),мат.пластик([0x60a5fa,0xfbbf24,0xc084fc][i%3]),6+i*1.3,1.55,zz); кирпич(5,13,zz-.4,zz+.4,0,1.8,'полка реквизита'); }
    }
  }
  // Во второй и третьей студиях ключи за отдельными решётками: герой не может взять их с порога.
  решётка(8.9,9.1,Z+33.1,Z+42.9,h,'решётка космической декорации');
  решётка(-9.1,-8.9,Z+49.1,Z+58.9,h,'решётка замковой декорации');
  for(const [имя,x,z,цвет] of [['красный',-12,Z+38,0xef4444],['синий',12,Z+38,0x60a5fa],['золотой',-12,Z+54,0xfbbf24]]) {
    const g=ключМодель8(цвет); g.position.set(x,1,z); scene.add(g); const k={имя,x,z,g}; Э8.ключМ.push(k);
    дело(x,z,1.25,имя+' ключ — взять ✋',()=>зона==='этаж8'&&Э8.шаг==='поиск'&&g.visible,()=>{
      if(!И.зелёный){big('🟢 За ключом должен пройти зелёный двойник',1.8,'#86efac');return;}
      Э8.ключи.add(имя);g.visible=false;Snd.дзынь();big('🗝 '+имя.toUpperCase()+' КЛЮЧ!',1.5,'#fde68a');
    });
  }
  Э8.рупор=рупорМодель8();Э8.рупор.position.set(11,1,Z+54);scene.add(Э8.рупор);
  дело(11,Z+54,1.5,'Забрать рупор режиссёра 📣',()=>зона==='этаж8'&&Э8.шаг==='поиск'&&Э8.рупор.visible,()=>{Э8.рупор.visible=false;Э8.шаг='рупор';Snd.победа();сказать('ТЫ','Нашёл! Рупор цел. Отнесём его режиссёру!',3);});
  for(const z of [Z+35,Z+47,Z+59])лампа('этаж8',0,4,z,0xffd8a8,10,12);
  // Съёмочный павильон: городские каркасы и улица для боя с гориллой.
  комната(-13,13,Z+64,Z+90,8,[[0,3,3.2]],[]);
  Э8.аренаДверь=сетка(new THREE.BoxGeometry(3,3.2,.18),красный8,0,1.6,Z+64);
  Э8.аренаК=кирпич(-1.5,1.5,Z+63.9,Z+64.1,0,3.2,'закрытый съёмочный зал');
  городскаяДекорация8();
  for(const s of [-1,1]) {лампа('этаж8',s*7,6,Z+73,0xfda4af,22,25);лампа('этаж8',s*7,6,Z+85,0x93c5fd,22,25);}
  const гор=гориллаМодель8();гор.visible=false;scene.add(гор);Э8.горилла={g:гор,x:0,z:Z+81};
  Э8.кнопка9=ключМодель8(0xfde68a);Э8.кнопка9.clear();
  const т=холст(128,128,(g,w,h)=>{g.fillStyle='#e5b65a';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.fillStyle='#3b2145';g.font='bold 90px Georgia';g.textAlign='center';g.fillText('9',64,94);});
  сетка(new THREE.CylinderGeometry(.25,.25,.08,24),золото8,0,0,0,Э8.кнопка9);
  сетка(new THREE.PlaneGeometry(.48,.48),new THREE.MeshBasicMaterial({map:т,side:THREE.DoubleSide}),0,.045,0,Э8.кнопка9).rotation.x=-Math.PI/2;
  Э8.кнопка9.visible=false;scene.add(Э8.кнопка9);
  построитьМонтажную8();
  лифт(0,Z,'этаж8',1);
  // Старые лифты получают дела позже, в 9-сборка.js; этот входит в тот же общий список.
}
построитьЭтаж8();
function убратьШары8(){for(const ш of Э8.шары){scene.remove(ш.g);ш.g.geometry.dispose();ш.g.material.dispose();}Э8.шары.length=0;}
function сбросЭтажа8(){убратьШары8();Э8.ключи.clear();Э8.шаг='афиши';Э8.буян=null;Э8.попаданий=0;Э8.таймер=1.5;Э8.награда=0;
  Э8.двери.forEach(д=>{д.открыта=false;д.g.visible=true;д.к.y0=0;д.к.y1=3.1;});Э8.ключМ.forEach(к=>к.g.visible=true);Э8.рупор.visible=true;Э8.горилла.g.visible=false;Э8.режиссёр.userData.рупор.visible=false;Э8.кнопка9.visible=false;
  Э8.аренаДверь.visible=true;Э8.аренаК.y0=0;Э8.аренаК.y1=3.2;
  Э8.режиссёр.position.set(3.3,.3,1327);Э8.режиссёр.rotation.y=0;Э8.катушкиСтол.visible=true;Э8.катушкиРуки.visible=false;Э8.режиссёр.userData.хлопушка.visible=true;счастливыйРежиссёр8(false);Э8.запись=[];Э8.кадрВремя=-1;
}
function разговор8(){
  if(Э8.шаг==='афиши'){Э8.шаг='поиск';сказать('РЕЖИССЁР','Ы-ы-ы… У меня есть проект — «Призрачная горилла»! Но ничего не получится: пропал мой рупор!',5);
    сказать('РЕЖИССЁР','Он в реквизиторской. Ключи разбросаны по декорациям: гонки, космос, замок. Зелёный двойник пройдёт через решётки!',6);return;}
  if(Э8.шаг==='рупор'){Э8.шаг='павильон';счастливыйРежиссёр8(true);Э8.режиссёр.userData.рупор.visible=true;счастливыйРежиссёр8(true);Э8.аренаДверь.visible=false;Э8.аренаК.y0=-50;Э8.аренаК.y1=-49;
    сказать('РЕЖИССЁР','Мой рупор! Спасибо! А ты подходишь для моего фильма! Заходи в большой павильон — камера, мотор!',5);
    сказать('ТЫ','Постой… Горилла в декорациях двигается сама?!',3);return;}
  if(Э8.шаг==='награда'){дошёлДо('кино_снято');дошёлДо('кошка');if(!ДОШЁЛ.has('этаж9'))дошёлДо('кошка_нужна');Э8.кнопка9.visible=false;big('🔘 КНОПКА ЛИФТА «9»!',2.4,'#fde68a');начатьМонтаж8();return;}
  if(Э8.шаг==='поиск')сказать('РЕЖИССЁР','Начни с гоночной студии: красный ключ откроет космос, синий — замок, золотой — реквизиторскую.',5);
}
function огненныйШар8(){const Г=Э8.горилла,ц=ближайший(Г.x,Г.z).И;
  const v=new THREE.Vector3(ц.x-Г.x,ц.y+1.3-3.0,ц.z-Г.z).normalize().multiplyScalar(5.5);
  const g=сетка(new THREE.SphereGeometry(.32,12,10),мат.светит(0xfb6b21,3),Г.x,3,Г.z);g.add(new THREE.PointLight(0xff8a32,2,4));
  Э8.шары.push({g,x:Г.x,y:3,z:Г.z,v,отбит:false,возраст:0});Snd.шумок(.3,.1,800,1);}
function обжечьКостюм8(){const материалы=new Set();Э8.горилла.g.traverse(o=>{if(o.isMesh)материалы.add(o.material);});материалы.forEach(m=>m.color.multiplyScalar(.75));}
function шарыТик8(dt){const Г=Э8.горилла;
  for(let i=Э8.шары.length-1;i>=0;i--){const ш=Э8.шары[i];ш.возраст+=dt;
    for(const П of управляемые()){вКонтексте(П,()=>{if(!выдувЖму||ш.отбит||state!=='play')return;camera.getWorldPosition(_к);camera.getWorldDirection(_н);
      const v=new THREE.Vector3(ш.x-_к.x,ш.y-_к.y,ш.z-_к.z),d=v.length();
      if(d<6.2&&d>.01&&v.dot(_н)/d>.83&&!преграда(_к.x,_к.y,_к.z,ш.x,ш.y,ш.z)){ш.отбит=true;ш.v.copy(_н).multiplyScalar(13);ш.возраст=0;ш.g.material.color.setHex(0x7dd3fc);ш.g.material.emissive.setHex(0x7dd3fc);Snd.тон(600,.18,'triangle',.1,1000);big('💨 ОГНЕННЫЙ ШАР ОБРАТНО!',.8,'#bae6fd');}});}
    const x0=ш.x,y0=ш.y,z0=ш.z;ш.x+=ш.v.x*dt;ш.y+=ш.v.y*dt;ш.z+=ш.v.z*dt;ш.g.position.set(ш.x,ш.y,ш.z);ш.g.scale.setScalar(1+Math.sin(time*22)*.12);
    let убрать=ш.возраст>9||ш.y<.1||ш.y>7.7;
    if(Э8.шаг==='бой'&&ш.отбит&&Math.hypot(ш.x-Г.x,ш.z-Г.z)<1.65&&ш.y>.4&&ш.y<4.5){убрать=true;Э8.попаданий++;обжечьКостюм8();
      for(let k=0;k<18;k++)пых(Г.x+rnd(-1,1),rnd(1,4),Г.z+rnd(-1,1),0xfb923c);Snd.удар();big('🔥 КОСТЮМ ГОРИТ · '+Э8.попаданий+'/3',1.3,'#fdba74');
      if(Э8.попаданий>=3){Г.g.visible=false;Э8.шаг='буян';Э8.буян=новыйПризрак('буян',Г.x,1.2,Г.z,{});Э8.буян.оглушён=8;
        сказать('ТЫ','Костюм сгорел! Да это же обычный Буян! Теперь просто всосать!',4);}}
    if(!ш.отбит)for(const П of игроки()){if(Math.hypot(П.И.x-ш.x,П.И.z-ш.z)<.65&&ш.y>П.И.y&&ш.y<П.И.y+РОСТ){вКонтексте(П,()=>урон(1,{x:Г.x,z:Г.z}));убрать=true;}}
    if(преграда(x0,y0,z0,ш.x,ш.y,ш.z))убрать=true;
    if(убрать){scene.remove(ш.g);ш.g.geometry.dispose();ш.g.material.dispose();Э8.шары.splice(i,1);}
  }
  if(Э8.шаг==='буян')убратьШары8();
}
function тикКино8(dt){
  if(зона!=='этаж8')return;
  монтажТик8();
  const р=Э8.режиссёр;р.position.y=.3+Math.sin(time*2)*.08;р.userData.слёзы.forEach((с,i)=>{с.visible=!р.userData.счастлив&&['афиши','поиск','рупор'].includes(Э8.шаг);с.position.y=1.85-((time*.7+i*.5)%1)*.2;});
  Э8.ключМ.forEach(к=>{к.g.rotation.y+=dt;к.g.position.y=1+Math.sin(time*3)*.08;});Э8.рупор.rotation.y+=dt*.4;
  if(Э8.шаг==='афиши')задача('🎬 Осмотри афиши будущих фильмов. В следующей комнате кто-то плачет за креслом…');
  if(Э8.шаг==='поиск')задача(!Э8.ключи.has('красный')?'🟢 Выпусти двойника (R / 🧪), переключись (T / 🔄) и пройди сквозь решётку гоночной студии — красный ключ':!Э8.ключи.has('синий')?'🔴 Красный ключ открывает космическую студию. За внутреннюю решётку пройдёт двойник — там синий ключ':!Э8.ключи.has('золотой')?'🔵 Открой замковую студию. Двойник найдёт золотой ключ за решёткой':'🟡 Открой реквизиторскую золотым ключом и забери рупор');
  if(Э8.шаг==='рупор')задача('📣 Верни рупор режиссёру: он ждёт за креслом у входа');
  if(Э8.шаг==='павильон'){задача('🎬 Режиссёр готов! Иди по коридору в большой съёмочный павильон');if(игроки().some(П=>П.И.z>1367&&П.И.z<1390&&Math.abs(П.И.x)<13)){дошёлДо('горилла');этапId='горилла';ЭТАПЫ_ДАЛЬШЕ.горилла({сразу:true});}}
  if(Э8.шаг==='бой'){
    const Г=Э8.горилла;Э8.таймер-=dt;Г.g.position.set(Г.x,Math.sin(time*2)*.04,Г.z);const ц=ближайший(Г.x,Г.z).И;Г.g.rotation.y=Math.atan2(ц.x-Г.x,ц.z-Г.z);
    Г.g.userData.пасть.material.emissiveIntensity=Э8.таймер<1?5:0.4;Г.g.userData.руки.forEach((р,i)=>р.rotation.x=Э8.таймер<1?-.6:Math.sin(time*3+i)*.12);
    if(Э8.таймер<=0){огненныйШар8();Э8.таймер=3.8;}
    задача('🦍 Костюм не берёт пылесос! Целься в гориллу и 💨 ВЫДУВОМ верни её огненный шар · '+Э8.попаданий+'/3');шарыТик8(dt);
  }
  if(Э8.шаг==='буян')задача('🔥 Костюм сгорел — внутри обычный Буян! 🌀 Всоси его');
  if(Э8.шаг==='монтаж')задача('🎞 Режиссёр забрал катушки и улетел в монтажную. Немного погуляй — фильм скоро будет готов');
  if(Э8.шаг==='фильм')задача('🎞 Премьера! Заходи в монтажную и посмотри чёрно-белый фильм о своём приключении');
  if(Э8.шаг==='награда'){задача('🎬 Снято! Вернись к режиссёру за кнопкой девятого этажа');Э8.кнопка9.rotation.y+=dt;}
}
ЭТАПЫ_ДАЛЬШЕ.этаж8=function(опц){опц=опц||{};войтиВЗону('этаж8');сбросЭтажа8();const Л=ЭТАЖИ[8].лифт();Л.этаж=8;Л.откр=1;лифтТабло(8,Л);if(!опц.приехал)встать(0,0,1303,Math.PI);фонарь(false);
  big('🎬 8-й этаж · КИНОТЕАТР',2.4,'#f5cf82');сюжет={этап:'этаж8',тик:тикКино8};};
ЭТАПЫ_ДАЛЬШЕ.горилла=function(опц){опц=опц||{};if(!опц.сразу){войтиВЗону('этаж8');сбросЭтажа8();встать(0,0,1369,Math.PI);Э8.ключМ.forEach(к=>к.g.visible=false);Э8.рупор.visible=false;}
  const Л=ЭТАЖИ[8].лифт();Л.этаж=8;Л.откр=1;лифтТабло(8,Л);фонарь(false);
  Э8.шаг='бой';Э8.попаданий=0;Э8.таймер=3;Э8.горилла.g.visible=true;Э8.горилла.x=0;Э8.горилла.z=1381;Э8.режиссёр.userData.рупор.visible=true;счастливыйРежиссёр8(true);Э8.аренаДверь.visible=false;Э8.аренаК.y0=-50;Э8.аренаК.y1=-49;
  // Новый экземпляр материала для повторного боя: обгоревший костюм снова целый.
  Э8.горилла.g.traverse(o=>{if(o.isMesh){if(!o.material.userData.цвет8)o.material.userData.цвет8=o.material.color.clone();o.material.color.copy(o.material.userData.цвет8);}});
  сказать('РЕЖИССЁР','Камера… мотор! Осторожно! Горилла кашляет огнём! Возвращай огненные шары выдувом!',5);
  сюжет={этап:'горилла',тик:тикКино8,поймал(п){if(п!==Э8.буян)return;Э8.шаг='награда';убратьШары8();Э8.кнопка9.visible=true;Э8.кнопка9.position.set(3.3,1.3,1326);
    сказать('РЕЖИССЁР','Снято! Ты спас мой фильм! И рупор вернул, и Буяна поймал. Держи кнопку девятого этажа — это тебе от меня!',6);}};
};
{const было=подготовитьМир;подготовитьМир=function(id,...a){const р=было(id,...a);сбросЭтажа8();return р;};}
{const было=кнопкиЕсть;кнопкиЕсть=function(){const к=было();if(ДОШЁЛ.has('этаж8'))к.add(8);if(ДОШЁЛ.has('кино_снято'))к.add(9);return к;};}
{const было=поехать;поехать=function(Л,f){if(f===8){if(Л.этаж!==8){if(!сюжет)сюжет={};сюжет.приехал=f2=>{if(f2===8){дошёлДо('этаж8');этапId='этаж8';подготовитьМир('этаж8',true);ЭТАПЫ_ДАЛЬШЕ.этаж8({приехал:true});}};}}return было(Л,f);};}

/* 🎞 Реальная запись боя: уменьшенные чёрно-белые кадры игрового экрана. */
const КЛЮЧ_ФИЛЬМ8 = 'полтергейст_фильм8';
let сохранённыйФильм8 = [];
try { const f=JSON.parse(localStorage.getItem(КЛЮЧ_ФИЛЬМ8)||'[]'); if(Array.isArray(f))сохранённыйФильм8=f.filter(x=>typeof x==='string'&&x.startsWith('data:image/jpeg;')).slice(0,60); } catch(_){}
Э8.фильм=сохранённыйФильм8;Э8.запись=[];Э8.кадрВремя=-1;Э8.монтажДо=0;Э8.отлётНачало=0;Э8.просмотр=null;
function катушка8(){const g=new THREE.Group(),м=мат.металл(0xb8c1cd,.45);
  for(const z of [-.035,.035]){сетка(new THREE.TorusGeometry(.22,.035,8,24),м,0,0,z,g);for(let i=0;i<3;i++){const s=сетка(new THREE.BoxGeometry(.36,.03,.02),м,0,0,z,g);s.rotation.z=i*Math.PI/3;}сетка(new THREE.CylinderGeometry(.055,.055,.025,12),м,0,0,z,g).rotation.x=Math.PI/2;}
  return g;
}
function счастливыйРежиссёр8(да){const у=Э8.режиссёр.userData;у.счастлив=!!да;у.рот.rotation.z=да?Math.PI:0;у.брови.forEach(б=>б.rotation.z=да?0:(б.position.x<0?.28:-.28));у.слёзы.forEach(с=>с.visible=!да);}
function построитьМонтажную8(){
  пол_(8,15,1321,1331,ковёр8Т,[3,4]);потолок_(8,15,1321,1331,4.8,стена8Т);
  стена('z',15,1321,1331,4.8,[],стена8Т);стена('x',1321,8,15,4.8,[],стена8Т);стена('x',1331,8,15,4.8,[],стена8Т);
  надпись8('МОНТАЖНАЯ',8.1,3.9,1327,3,.6,'#c4b5fd',-Math.PI/2);
  сетка(new THREE.BoxGeometry(3,.15,1.1),мат.карта(панельТ,.7),12,1.05,1329);кирпич(10.5,13.5,1328.45,1329.55,0,1.15,'монтажный стол');
  сетка(new THREE.BoxGeometry(.8,.5,.5),мат.металл(0x5d6676,.5),12,1.38,1329);
  for(const x of [11.7,12.3]){const к=катушка8();к.position.set(x,1.88,1329);scene.add(к);}
  надпись8('ЧЁРНО-БЕЛОЕ КИНО',12,2.9,1330.85,4,.9,'#f1f5f9',Math.PI);
  лампа('этаж8',11.5,4,1325,0xc4b5fd,12,12);
  const стол=сетка(new THREE.BoxGeometry(1.4,.1,.8),мат.карта(панельТ,.7),5.7,.9,1328);кирпич(5,6.4,1327.6,1328.4,0,.95,'стол с плёнкой');
  Э8.катушкиСтол=new THREE.Group();Э8.катушкиСтол.position.set(5.7,1.17,1328);scene.add(Э8.катушкиСтол);
  for(const x of [-.3,.3]){const к=катушка8();к.position.x=x;Э8.катушкиСтол.add(к);}
  const рука=Э8.режиссёр.userData['рука-1'];Э8.катушкиРуки=new THREE.Group();Э8.катушкиРуки.position.set(0,-.55,.14);рука.add(Э8.катушкиРуки);
  for(const z of [-.12,.12]){const к=катушка8();к.position.z=z;Э8.катушкиРуки.add(к);}Э8.катушкиРуки.visible=false;
  дело(11.5,1326,2.3,()=>Э8.фильм.length?'🎞 Посмотреть чёрно-белый фильм':'🎞 Фильм ещё монтируется',()=>зона==='этаж8'&&(Э8.фильм.length>0||Э8.шаг==='монтаж'),()=>{
    if(!Э8.фильм.length){big('🎞 Режиссёр монтирует фильм…\nЗагляни чуть позже!',2,'#c4b5fd');return;}посмотретьФильм8();
  });
}
function начатьМонтаж8(){
  Э8.шаг='монтаж';Э8.отлётНачало=Date.now();Э8.монтажДо=Date.now()+20000;Э8.фильм=[];Э8.режиссёр.userData.хлопушка.visible=false;
  сказать('РЕЖИССЁР','А вот и наша плёнка! Я в монтажную. Погуляй немного и заходи — посмотрим, какое кино получилось!',6);
}
function монтажТик8(){if(Э8.шаг!=='монтаж'&&Э8.шаг!=='фильм')return;
  const t=Math.min(1,(Date.now()-Э8.отлётНачало)/4200),p=t<.35?t/.35:(t-.35)/.65;
  Э8.режиссёр.position.x=t<.35?3.3+(5.7-3.3)*p:5.7+(11.8-5.7)*p;
  Э8.режиссёр.position.z=1327+(t>.35?(t-.35)/.65:0);
  Э8.режиссёр.position.y=.3+Math.sin(t*Math.PI)*.45;Э8.режиссёр.rotation.y=t<1?Math.PI/2:0;
  if(t>=.35){Э8.катушкиСтол.visible=false;Э8.катушкиРуки.visible=true;}
  if(Э8.шаг==='монтаж'&&Date.now()>=Э8.монтажДо){Э8.шаг='фильм';Э8.фильм=Э8.запись.slice();
    try{localStorage.setItem(КЛЮЧ_ФИЛЬМ8,JSON.stringify(Э8.фильм));}catch(_){}
    if(!КОШ9.активна){big('🎞 ФИЛЬМ ГОТОВ!\nЗаходи в монтажную',3,'#e9d5ff');сказать('РЕЖИССЁР','Готово! Вот это приключение! Давай посмотрим наш чёрно-белый фильм!',5);}}
}
const записатьКадр8=document.createElement('canvas');записатьКадр8.width=320;записатьКадр8.height=180;
{const было=нарисоватьВсё;нарисоватьВсё=function(){было();if(зона!=='этаж8'||state!=='play'||!['бой','буян'].includes(Э8.шаг)||time-Э8.кадрВремя<.4||Э8.запись.length>=60)return;
  Э8.кадрВремя=time;try{const g=записатьКадр8.getContext('2d');g.filter='grayscale(1) contrast(1.15)';g.drawImage(renderer.domElement,0,0,320,180);Э8.запись.push(записатьКадр8.toDataURL('image/jpeg',.55));}catch(_){}
};}
function посмотретьФильм8(){
  if(Э8.просмотр)return;const до=state;state='окно';Snd.пылесос(null);всасЖму=выдувЖму=false;document.exitPointerLock&&document.exitPointerLock();
  const box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:99999;background:#080808;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#eee;font:18px Georgia,serif';
  const heading=document.createElement('div');heading.textContent='ПОЛТЕРГЕЙСТ-СТУДИЯ · ПРЕМЬЕРА';heading.style.letterSpacing='4px';box.append(heading);
  const c=document.createElement('canvas');c.width=960;c.height=540;c.style.cssText='width:min(90vw,960px);max-height:72vh;object-fit:contain;border:1px solid #7c7c7c';box.append(c);
  const close=document.createElement('button');close.textContent='Вернуться в кинотеатр';close.style.cssText='padding:10px 22px;border:1px solid #aaa;border-radius:8px;background:#202020;color:#eee;font:16px sans-serif;cursor:pointer';box.append(close);document.body.append(box);
  const images=Э8.фильм.map(src=>{const i=new Image();i.src=src;return i;});const start=performance.now();let id;
  function закрыть(конец){cancelAnimationFrame(id);box.remove();Э8.просмотр=null;state=до==='окно'?'play':до;document.removeEventListener('keydown',escape);
    if(конец&&Э8.шаг==='фильм')победаЭтапа('🎬 ПРЕМЬЕРА СОСТОЯЛАСЬ','Режиссёр счастлив, а ты стал героем чёрно-белого фильма! Кнопка «9» у тебя — возвращайся к лифту и вставь её в панель.', ДОШЁЛ.has('этаж9')?'этаж9':'кошка');
  }
  function escape(e){if(e.code==='Escape')закрыть(false);}document.addEventListener('keydown',escape);close.onclick=()=>закрыть(false);
  function титр(g,a,b){g.fillStyle='#eee';g.textAlign='center';g.font='bold 52px Georgia';g.fillText(a,480,245,850);g.font='29px Georgia';g.fillText(b,480,310,850);g.strokeStyle='#aaa';g.lineWidth=2;g.strokeRect(28,28,904,484);}
  function кадр(){if(!box.isConnected)return;const t=(performance.now()-start)/1000,g=c.getContext('2d');g.fillStyle='#090909';g.fillRect(0,0,960,540);
    if(t<2.8)титр(g,'ПРИЗРАЧНАЯ ГОРИЛЛА','В главной роли — ты');
    else if(t<15){const f=images[Math.min(images.length-1,Math.floor((t-2.8)/12.2*images.length))];if(f&&f.complete&&f.naturalWidth)g.drawImage(f,0,0,960,540);else титр(g,'ОГНИ БОЛЬШОГО ГОРОДА','Горилла, огненные шары и Ракета-3000');}
    else титр(g,'ПРОДОЛЖЕНИЕ СЛЕДУЕТ…','Режиссёр благодарит своего нового героя');
    // Мягкое мерцание и царапины старой чёрно-белой плёнки.
    g.fillStyle=`rgba(255,255,255,${.025+Math.sin(t*43)*.015})`;g.fillRect(0,0,960,540);g.fillStyle='#dddddd18';g.fillRect((Math.floor(t*7)*137)%960,0,1,540);
    if(t>19){закрыть(true);return;}id=requestAnimationFrame(кадр);
  }
  Э8.просмотр={box,закрыть};кадр();
}
