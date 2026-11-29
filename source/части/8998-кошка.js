/* 🐈 Между кинотеатром и музеем. Замысел Марка: три хвоста, всосать два,
   вернуть проглоченную кнопку. Кошка улетает; в бак её не помещаем. */
ЭТАПЫ.splice(номерЭтапа('этаж9'),0,{id:'кошка',глава:8,em:'🐈',имя:'Погоня за призрачной кошкой',кратко:'Вставь кнопку «9» в лифт. Кошка её проглотит! Догони её и всоси два из трёх призрачных хвостов.'});
const КОШ9={шаг:'нет',активна:false,повтор:false,хвостов:0,прогресс:0,таймер:0,точка:0,маршрут:[]};
function кошкаМодель9(){
  const g=new THREE.Group(),тело=new THREE.Group();g.add(тело);
  const дух=new THREE.MeshStandardMaterial({color:0xa855f7,emissive:0x6d28d9,emissiveIntensity:.65,transparent:true,opacity:.72,depthWrite:false,roughness:.35});
  const светлый=дух.clone();светлый.color.setHex(0xb76bfa);
  const розовый=мат.пластик(0xe5a5dd,.75),тёмный=мат.пластик(0x17132b,.8);
  сетка(new THREE.SphereGeometry(.42,24,16),дух,0,.77,-.2,тело).scale.set(.85,.8,1.6);
  const голова=new THREE.Group();голова.position.set(0,1.02,.37);тело.add(голова);
  сетка(new THREE.SphereGeometry(.33,24,18),светлый,0,0,0,голова).scale.set(1.14,.92,.9);
  for(const s of [-1,1]){
    const ухо=сетка(new THREE.ConeGeometry(.19,.4,3),светлый,s*.245,.32,-.04,голова);ухо.rotation.z=-s*.2;ухо.rotation.y=Math.PI;
    const внутри=сетка(new THREE.ConeGeometry(.115,.24,3),розовый,s*.245,.33,.055,голова);внутри.rotation.z=-s*.2;внутри.rotation.y=Math.PI;
    сетка(new THREE.SphereGeometry(.085,14,10),new THREE.MeshStandardMaterial({color:0x38bdf8,emissive:0x0284c7,emissiveIntensity:.25,roughness:.5}),s*.14,.035,.265,голова).scale.set(1,1.15,.45);
    сетка(new THREE.SphereGeometry(.035,10,8),тёмный,s*.14,.035,.302,голова).scale.set(.65,1.5,.4);
    сетка(new THREE.SphereGeometry(.1,12,8),светлый,s*.1,-.13,.27,голова).scale.set(1,.7,.55);
    for(let j=0;j<3;j++){const a=new THREE.Vector3(s*.15,-.12,.31),b=new THREE.Vector3(s*.48,-.16+j*.07,.32),d=b.clone().sub(a);const ус=сетка(new THREE.CylinderGeometry(.006,.006,d.length(),5),мат.светит(0xece7ff,.3),...a.add(b).multiplyScalar(.5).toArray(),голова);ус.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());}
  }
  сетка(new THREE.OctahedronGeometry(.055),розовый,0,-.09,.32,голова).scale.set(1,.65,.5);
  const рот=сетка(new THREE.TorusGeometry(.065,.013,6,16,Math.PI),тёмный,0,-.18,.315,голова);рот.rotation.z=Math.PI;
  const лапы=[];for(const sx of [-1,1])for(const z of [-.55,.28]){const л=сетка(new THREE.CapsuleGeometry(.095,.16,4,10),светлый,sx*.25,.43,z,тело);лапы.push(л);}
  const хвосты=[];
  for(let i=0;i<3;i++){
    const корень=new THREE.Group();корень.position.set((i-1)*.15,.8,-.62);тело.add(корень);
    const см=(i-1)*.72,pts=[[0,0,0],[см*.6,.15,-.4],[см,.55,-.8],[см*.9,1,-1.15],[см*.55,.88,-1.45]].map(p=>new THREE.Vector3(...p));
    const кривая=new THREE.CatmullRomCurve3(pts),гео=new THREE.TubeGeometry(кривая,28,.105,8,false),поз=гео.attributes.position;
    for(let j=0;j<=28;j++){const ц=кривая.getPointAt(j/28),s=1-j/28*.83;for(let k=0;k<=8;k++){const n=j*9+k;поз.setXYZ(n,ц.x+(поз.getX(n)-ц.x)*s,ц.y+(поз.getY(n)-ц.y)*s,ц.z+(поз.getZ(n)-ц.z)*s);}}
    гео.computeVertexNormals();const м=дух.clone();м.color.setHex([0xa78bfa,0xb78aff,0xc79cff][i]);сетка(гео,м,0,0,0,корень);
    const кончик=сетка(new THREE.TorusGeometry(.075,.012,6,20),мат.светит(0xd8b4fe,.6),...pts.at(-1).toArray(),корень);
    хвосты.push({g:корень,кончик});
  }
  const L=new THREE.PointLight(0xb6a3ff,2.2,5);L.position.y=1.2;g.add(L);
  g.userData={тело,голова,рот,лапы,хвосты,дух,светлый,L,образ:{вид:'призрачная кошка',цвет:'фиолетовый',глаза:'голубые',хвостов:3,уши:2,лапы:4}};return g;
}
КОШ9.g=кошкаМодель9();КОШ9.g.visible=false;scene.add(КОШ9.g);
// Настоящая кнопка летит из панели в пасть, а в конце — обратно на пол.
КОШ9.кнопка=Э8.кнопка9.clone();КОШ9.кнопка.visible=false;scene.add(КОШ9.кнопка);
const следТ9=холст(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#c4b5fd';g.beginPath();g.ellipse(64,78,23,19,0,0,7);g.fill();for(const [x,y] of [[30,49],[51,32],[77,32],[98,49]]){g.beginPath();g.ellipse(x,y,9,12,0,0,7);g.fill();}});
КОШ9.следы=[];КОШ9.последнийСлед=null;
for(let i=0;i<64;i++){const м=new THREE.MeshBasicMaterial({map:следТ9,color:0x99f6e4,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide});const g=сетка(new THREE.PlaneGeometry(.44,.44),м,0,.03,0);g.rotation.x=-Math.PI/2;g.visible=false;g.userData.естьСлед=false;g.userData.показатьДо=0;КОШ9.следы.push(g);}
function мяуКошки9(){Snd.тон(680,.22,'sine',.05,1040);Snd.тон(1040,.25,'sine',.04,450,.18);}
function сохранитьВставленные9(){try{localStorage.setItem(КЛЮЧ_ВСТАВЛЕНО,JSON.stringify([...ВСТАВЛЕНО]));}catch(_){}}
function нужнаКошка9(){return (КОШ9.активна&&КОШ9.шаг!=='возвращена')||(ДОШЁЛ.has('кошка_нужна')&&!ДОШЁЛ.has('кошка_вернула9')&&!ДОШЁЛ.has('этаж9'));}
function сбросСледовКошки9(){КОШ9.последнийСлед=null;КОШ9.следы.forEach(g=>{g.visible=false;g.userData.естьСлед=false;g.userData.показатьДо=0;});}
function сбросКошки9(){Object.assign(КОШ9,{шаг:'нет',активна:false,повтор:false,хвостов:0,прогресс:0,таймер:0,точка:0,маршрут:[]});КОШ9.g.visible=КОШ9.кнопка.visible=false;КОШ9.g.scale.setScalar(1);сбросСледовКошки9();КОШ9.g.userData.хвосты.forEach(х=>{х.g.visible=true;х.g.scale.setScalar(1);});}
function бежатьКошке9(){КОШ9.шаг='бежит';КОШ9.точка=0;КОШ9.прогресс=0;КОШ9.маршрут=КОШ9.хвостов===0?[[-4,1305],[4,1310],[0,1316]]:[[0,1324],[0,1332],[0,1342],[0,1350]];}
function началоКражи9(){
  КОШ9.активна=true;КОШ9.шаг='крадёт';КОШ9.хвостов=0;КОШ9.таймер=0;КОШ9.прогресс=0;КОШ9.g.visible=КОШ9.кнопка.visible=true;КОШ9.g.scale.setScalar(1);
  сбросСледовКошки9();
  КОШ9.g.userData.хвосты.forEach(х=>{х.g.visible=true;х.g.scale.setScalar(1);});
  ВСТАВЛЕНО.delete(9);сохранитьВставленные9();
  if(!КОШ9.повтор)дошёлДо('кошка_украла');
  $('лифтПанель').classList.add('hidden');state='play';всасЖму=выдувЖму=false;
  if(зона!=='этаж8'){войтиВЗону('этаж8');Э8.шаг='фильм';сюжет={этап:'кошка',тик:тикКино8};}
  const Л=ЭТАЖИ[8].лифт();Л.этаж=8;Л.откр=1;лифтТабло(8,Л);встать(0,0,1303,0);
  КОШ9.g.position.set(-2.7,.1,1301);мяуКошки9();big('🐈 НЕОЖИДАННЫЙ ГОСТЬ!',2,'#ddd6fe');
  сказать('ТЫ','Я только вставил кнопку… Эй! Ты куда её тащишь?!',4);
}
function кнопкиВставлены9(Л,новые){if(!новые.includes(9)||!нужнаКошка9()||ДОШЁЛ.has('кошка_вернула9')&&!КОШ9.повтор)return false;началоКражи9();return true;}
function положитьСледКошки9(x,z,yaw){const n=КОШ9.следы.find(g=>!g.userData.естьСлед)||КОШ9.следы.shift();if(!КОШ9.следы.includes(n))КОШ9.следы.push(n);n.userData.естьСлед=true;n.userData.показатьДо=0;n.visible=false;n.position.set(x,.035,z);n.rotation.z=yaw;}
function следКошки9(){const p=КОШ9.g.position;if(КОШ9.последнийСлед&&p.distanceTo(КОШ9.последнийСлед)<1.4)return;КОШ9.последнийСлед=p.clone();положитьСледКошки9(p.x,p.z,КОШ9.g.rotation.y);}
function восстановитьСледКошки9(){
  const путь=[[0,1302],[-4,1305],[4,1310],[0,1316]];if(КОШ9.хвостов>0)путь.push([0,1324],[0,1332],[0,1342],[0,1350]);
  for(let i=1;i<путь.length;i++){const [x,z]=путь[i-1],[tx,tz]=путь[i],d=Math.hypot(tx-x,tz-z),n=Math.ceil(d/1.4);for(let j=0;j<n;j++)положитьСледКошки9(x+(tx-x)*j/n,z+(tz-z)*j/n,Math.atan2(tx-x,tz-z));}
}
function спектрСледовКошки9(){
  for(const П of управляемые())вКонтексте(П,()=>{if(!ЕСТЬ.спектр||!спектрЖму)return;camera.getWorldPosition(_к);camera.getWorldDirection(_н);
    for(const след of КОШ9.следы){if(!след.userData.естьСлед)continue;const v=след.position.clone().sub(_к),d=v.length();if(d>.01&&d<14&&v.dot(_н)/d>.65&&!преграда(_к.x,_к.y,_к.z,след.position.x,.08,след.position.z))след.userData.показатьДо=time+4;}
  });
  for(const след of КОШ9.следы){const до=след.userData.показатьДо,осталось=до-time;след.visible=след.userData.естьСлед&&до>0&&осталось>0;след.material.opacity=след.visible?clamp(осталось/2,0,.9):0;}
}
function цельХвоста9(){const х=КОШ9.g.userData.хвосты[2-КОШ9.хвостов];return х?х.кончик.getWorldPosition(new THREE.Vector3()):null;}
function всасываниеХвоста9(dt){
  const ц=цельХвоста9();let ловят=false;
  for(const П of управляемые())вКонтексте(П,()=>{if(!ЕСТЬ.ракета||!всасЖму)return;camera.getWorldPosition(_к);camera.getWorldDirection(_н);const v=ц.clone().sub(_к),d=v.length();
    if(d>.01&&d<7.4&&v.dot(_н)/d>.86&&!преграда(_к.x,_к.y,_к.z,ц.x,ц.y,ц.z)){ловят=true;if(Math.random()<dt*24)пых(ц.x,ц.y,ц.z,0xc4b5fd,_к.clone().sub(ц).multiplyScalar(1.8));}});
  КОШ9.прогресс=clamp(КОШ9.прогресс+(ловят?dt/1.8:-dt*.12),0,1);
  const хв=КОШ9.g.userData.хвосты[2-КОШ9.хвостов];хв.g.scale.setScalar(1-КОШ9.прогресс*.88);
  const далеко=игроки().every(П=>Math.hypot(П.И.x-КОШ9.g.position.x,П.И.z-КОШ9.g.position.z)>9);
  задача((далеко?'🐾 Потерял кошку? Удерживай СПЕКТР и посвети на пол — проявятся следы лап':'🐈 Кошка оглядывается! 🌀 Наведи на светящийся хвост и удерживай ВСАСЫВАНИЕ')+' · '+КОШ9.хвостов+'/2'+(КОШ9.прогресс>0?' · '+Math.round(КОШ9.прогресс*100)+'%':''));
  if(КОШ9.прогресс<1)return;
  хв.g.visible=false;хв.g.scale.setScalar(1);КОШ9.хвостов++;КОШ9.прогресс=0;Snd.поймал();
  if(!КОШ9.повтор)дошёлДо('кошка_хвост'+КОШ9.хвостов);
  big('✨ ПРИЗРАЧНЫЙ ХВОСТ · '+КОШ9.хвостов+'/2',1.6,'#ddd6fe');
  if(КОШ9.хвостов===1){сказать('ТЫ','Один хвост! Осталось поймать ещё один — и она отдаст кнопку!',4);бежатьКошке9();}
  else{КОШ9.шаг='выплёвывает';КОШ9.таймер=0;КОШ9.кнопка.visible=true;мяуКошки9();сказать('ТЫ','Вот она, кнопка! Спасибо, хвостатая проказница!',4);}
}
function тикКошки9(dt){
  if(зона!=='этаж8')return;
  if(!КОШ9.активна){if(КОШ9.шаг==='возвращена')задача('🔘 Кнопка «9» снова у тебя! Вернись к лифту, вставь её в панель и поезжай в музей истории');else if(нужнаКошка9()&&!ДОШЁЛ.has('кошка_украла'))задача('🔘 Кнопка «9» у тебя. Можно посмотреть фильм, а затем вернуться к лифту и вставить кнопку');return;}
  спектрСледовКошки9();
  КОШ9.таймер+=dt;const g=КОШ9.g,у=g.userData;
  у.лапы.forEach((л,i)=>{л.rotation.x=КОШ9.шаг==='бежит'?Math.sin(time*12+i%2*Math.PI)*.45:0;});
  у.хвосты.forEach((х,i)=>{х.g.rotation.z=Math.sin(time*2.7+i)*.11;х.g.rotation.y=Math.sin(time*2+i)*.07;const цель=КОШ9.шаг==='ждёт'&&i===2-КОШ9.хвостов;х.кончик.material.emissiveIntensity=цель?3:.5;х.кончик.scale.setScalar(цель?1.35+Math.sin(time*5)*.2:1);});
  у.голова.rotation.y=['ждёт','выплёвывает'].includes(КОШ9.шаг)?Math.PI:0;
  if(КОШ9.шаг==='ожидает'){задача('🔘 Зайди в лифт, нажми ✋ и вставь кнопку «9»');return;}
  if(КОШ9.шаг==='крадёт'){
    const t=КОШ9.таймер,a=clamp(t/.9,0,1);g.position.set(-2.7+3.25*a,.1+Math.sin(a*Math.PI)*.65,1301-2.1*a);g.rotation.y=Math.atan2(3.25,-2.1);
    const рот=g.localToWorld(new THREE.Vector3(0,1.02,.7));const b=clamp((t-.6)/.7,0,1);КОШ9.кнопка.position.set(.7+(рот.x-.7)*b,1.2+(рот.y-1.2)*b,1298.9+(рот.z-1298.9)*b);КОШ9.кнопка.rotation.x=Math.PI/2;
    КОШ9.кнопка.visible=t<1.4;у.рот.scale.setScalar(t>.65&&t<1.6?1.9:1);
    const dx=g.position.x-И.x,dz=g.position.z-И.z;И.yaw=Math.atan2(-dx,-dz);И.pitch=Math.atan2(1.05-(И.y+ГЛАЗА),Math.hypot(dx,dz));
    задача('🐈 Кошка проглотила кнопку девятого этажа!');
    if(t>=2.5){g.position.set(0,.1,1302);И.yaw=Math.PI;И.pitch=0;у.рот.scale.setScalar(1);бежатьКошке9();сказать('ТЫ','У неё три призрачных хвоста! Догоним её и всосём два — кнопка вернётся!',5);}
    return;
  }
  if(КОШ9.шаг==='бежит'){
    задача('🐈 За кошкой! Потерял след? 🟢 СПЕКТР проявит отпечатки лап · поймано хвостов '+КОШ9.хвостов+'/2');
    const [x,z]=КОШ9.маршрут[КОШ9.точка],dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz),рядом=игроки().some(П=>Math.hypot(П.И.x-g.position.x,П.И.z-g.position.z)<13);
    if(рядом){const s=Math.min(d,dt*4.1);if(d>.01){g.position.x+=dx/d*s;g.position.z+=dz/d*s;g.rotation.y=Math.atan2(dx,dz);}g.position.y=.12+Math.sin(time*7)*.08;следКошки9();}
    if(d<.15){КОШ9.точка++;if(КОШ9.точка>=КОШ9.маршрут.length){КОШ9.шаг='ждёт';g.rotation.y=0;мяуКошки9();}}
  }else if(КОШ9.шаг==='ждёт'){g.position.y=.12+Math.sin(time*2)*.06;g.updateMatrixWorld(true);всасываниеХвоста9(dt);}
  else if(КОШ9.шаг==='выплёвывает'){
    const t=КОШ9.таймер,a=clamp(t/1.2,0,1);КОШ9.кнопка.rotation.x=0;КОШ9.кнопка.rotation.y=time*4;КОШ9.кнопка.position.set(0,.2+(1-a)*1.1+Math.sin(a*Math.PI)*1.1,1350.7-3.7*a);
    if(t>.8){const k=clamp((t-.8)/2,0,1);g.position.y=.12+k*5;g.position.x=k*2;g.scale.setScalar(1-k*.96);у.рот.scale.setScalar(1);}
    задача('🔘 Кошка выплюнула кнопку «9» и улетает!');
    if(t>=2.8){g.visible=false;КОШ9.шаг='кнопка';КОШ9.кнопка.position.set(0,.24,1347);}
  }else if(КОШ9.шаг==='кнопка'){КОШ9.кнопка.position.y=.3+Math.sin(time*3)*.08;КОШ9.кнопка.rotation.y+=dt;задача('🔘 Кошка исчезла! Подойди к кнопке «9» на полу и нажми ✋');}
}
дело(0,1347,1.8,'Подобрать выплюнутую кнопку «9» 🔘',()=>зона==='этаж8'&&КОШ9.активна&&КОШ9.шаг==='кнопка',()=>{
  КОШ9.кнопка.visible=false;КОШ9.активна=false;КОШ9.шаг='возвращена';сбросСледовКошки9();
  if(!КОШ9.повтор){дошёлДо('кошка_вернула9');дошёлДо('этаж9');}
  Snd.победа();big('🔘 КНОПКА «9» ВЕРНУЛАСЬ!',2.5,'#fde68a');сказать('ТЫ','Кнопка цела! Теперь обратно к лифту — нас ждёт музей истории.',5);
},0);
ЭТАПЫ_ДАЛЬШЕ.кошка=function(){
  войтиВЗону('этаж8');дошёлДо('кино_снято');КОШ9.повтор=ДОШЁЛ.has('этаж9')||ДОШЁЛ.has('кошка_вернула9');
  if(!КОШ9.повтор)дошёлДо('кошка_нужна');
  Э8.шаг='фильм';счастливыйРежиссёр8(true);Э8.режиссёр.userData.рупор.visible=true;Э8.аренаДверь.visible=false;Э8.аренаК.y0=-50;Э8.аренаК.y1=-49;Э8.кнопка9.visible=false;
  const Л=ЭТАЖИ[8].лифт();Л.этаж=8;Л.откр=1;лифтТабло(8,Л);фонарь(false);сюжет={этап:'кошка',тик:тикКино8};КОШ9.активна=true;
  if(!КОШ9.повтор&&ДОШЁЛ.has('кошка_украла')){
    КОШ9.хвостов=ДОШЁЛ.has('кошка_хвост2')?2:ДОШЁЛ.has('кошка_хвост1')?1:0;КОШ9.g.userData.хвосты.forEach((х,i)=>х.g.visible=i<3-КОШ9.хвостов);
    КОШ9.g.visible=КОШ9.хвостов<2;КОШ9.g.position.set(0,.12,КОШ9.хвостов?1350:1316);КОШ9.g.rotation.y=0;
    КОШ9.шаг=КОШ9.хвостов===2?'кнопка':'ждёт';КОШ9.кнопка.visible=КОШ9.хвостов===2;КОШ9.кнопка.position.set(0,.3,1347);встать(0,0,КОШ9.хвостов?1345:1311,Math.PI);
    восстановитьСледКошки9();
  }else{КОШ9.шаг='ожидает';встать(0,0,1302,0);}
};
{const было=подготовитьМир;подготовитьМир=function(...a){const r=было(...a);сбросКошки9();return r;};}
{const было=двигатьИгрока;двигатьИгрока=function(dt){if(зона==='этаж8'&&КОШ9.активна&&КОШ9.шаг==='крадёт')return;return было(dt);};}
{const было=кнопкиЕсть;кнопкиЕсть=function(){const к=было();if((КОШ9.активна&&!['ожидает'].includes(КОШ9.шаг))||(!КОШ9.повтор&&нужнаКошка9()&&ДОШЁЛ.has('кошка_украла')))к.delete(9);return к;};}
{const было=лифтПанель;лифтПанель=function(Л){было(Л);
  if(КОШ9.активна&&КОШ9.шаг==='ожидает'&&ВСТАВЛЕНО.has(9)){
    [...$('этажи').querySelectorAll('.этажКн')].filter(b=>b.textContent==='9').forEach(b=>b.disabled=true);
    const b=document.createElement('button');b.className='btn main';b.style.gridColumn='1/-1';b.textContent='🔘 Вставить кнопку «9»';b.onclick=началоКражи9;$('этажи').prepend(b);
  }
};}
{const было=поехать;поехать=function(Л,f){if((f===9&&нужнаКошка9())||(зона==='этаж8'&&КОШ9.активна&&КОШ9.шаг!=='ожидает'&&f!==8)){$('лифтПанель').classList.add('hidden');state='play';big('🐈 Сначала верни кнопку «9»!\nКошка ждёт в кинотеатре',2.4,'#ddd6fe');return;}return было(Л,f);};}
// В старой игре музей уже был открыт. Его сохраняем, а погоню даём переиграть.
if(ДОШЁЛ.has('кино_снято'))дошёлДо('кошка');
function данныеКошки9(){const ц=КОШ9.шаг==='ждёт'?цельХвоста9():null;return {шаг:КОШ9.шаг,активна:КОШ9.активна,повтор:КОШ9.повтор,хвостовПоймано:КОШ9.хвостов,хвостовВидно:КОШ9.g.userData.хвосты.filter(х=>х.g.visible).length,следов:КОШ9.следы.filter(g=>g.userData.естьСлед).length,видноСледов:КОШ9.следы.filter(g=>g.visible).length,прогресс:КОШ9.прогресс,видна:КОШ9.g.visible,x:КОШ9.g.position.x,y:КОШ9.g.position.y,z:КОШ9.g.position.z,цель:ц?{x:ц.x,y:ц.y,z:ц.z}:null,кнопка:КОШ9.кнопка.visible,кнопки:[...кнопкиЕсть()],вставлены:[...ВСТАВЛЕНО],этаж9:ДОШЁЛ.has('этаж9'),образ:КОШ9.g.userData.образ};}
