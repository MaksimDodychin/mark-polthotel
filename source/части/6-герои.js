// Жёсткая труба задаётся точками крепления: поворот и длина не расходятся с ручкой/щёткой.
function vacuumFitTube(mesh,a,b){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A);mesh.position.copy(A.add(B).multiplyScalar(.5));mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());mesh.scale.y=(d.length()+.035)/mesh.geometry.parameters.height;return mesh;}
function vacuumJoint(g,a,b,r,material){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,1,14),material);vacuumFitTube(m,a,b);m.castShadow=true;g.add(m);return m;}


/* ═══════════ 🚀 РАКЕТА-3000 и 🔦 СПЕКТР ═══════════ */
/* 🚀 РАКЕТА-3000 — как «Ракета» из «Гонок пылесосов» (просьба Марка): лежачий красный корпус-капсула, серебряный нос,
   четыре плавника сзади, полозья-лыжи, ручка сверху, звезда на боку — и на шланге труба с ЩЁТКОЙ (жёлтый ворс) */
function ракетаКорпус(цвет, светКольца) {
  const g = new THREE.Group();
  const кМ = мат.глянец(цвет ?? 0xd62828), серебро = мат.металл(0xdfe6ee, 0.22), тёмн = мат.пластик(0x2c2f38, 0.45);
  const тело = сетка(new THREE.CapsuleGeometry(0.55, 1.3, 14, 28), кМ, 0, 0.62, 0.1, g); тело.rotation.x = Math.PI/2;
  const нос = сетка(new THREE.ConeGeometry(0.55, 0.95, 28), серебро, 0, 0.62, -1.05, g); нос.rotation.x = -Math.PI/2;
  for (let k = 0; k < 4; k++) { const a = k/4*Math.PI*2 + Math.PI/4; const пл = сетка(скругл(0.07, 0.55, 0.55, 0.02), k % 2 ? мат.пластик(0xf4f1ea, 0.4) : мат.глянец(0xa51d1d), Math.cos(a)*0.52, 0.62 + Math.sin(a)*0.52, 1.0, g); пл.rotation.z = a - Math.PI/2; }
  for (const x of [-0.4, 0.4]) { сетка(скругл(0.1, 0.1, 1.9, 0.04), серебро, x, 0.07, 0.1, g); const н = сетка(new THREE.BoxGeometry(0.1, 0.3, 0.12), серебро, x, 0.2, -0.85, g); н.rotation.x = 0.7;
    сетка(new THREE.BoxGeometry(0.08, 0.35, 0.08), серебро, x, 0.28, 0.5, g); }
  const ручка = сетка(new THREE.TorusGeometry(0.22, 0.05, 10, 20), мат.металл(0x33384a, 0.3), 0, 1.18, 0.2, g); ручка.rotation.x = Math.PI/2;
  const пояс = сетка(new THREE.TorusGeometry(0.565, 0.05, 12, 30), серебро, 0, 0.62, 0.1, g); пояс.rotation.x = Math.PI/2;
  const кольцо = сетка(new THREE.TorusGeometry(0.565, 0.025, 8, 30), мат.светит(светКольца ?? 0x7dd3fc, 1.6), 0, 0.62, -0.45, g); кольцо.rotation.x = Math.PI/2; g.userData.кольцо = кольцо;
  const звТ = холст(128, 128, (gg, w, h) => { gg.fillStyle = '#ffffff'; gg.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 54, a = -Math.PI/2 + i*Math.PI/5; gg.lineTo(64 + Math.cos(a)*r, 64 + Math.sin(a)*r); } gg.fill(); });
  for (const d of [-1, 1]) { const зв = сетка(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshStandardMaterial({ map:звТ, transparent:true, roughness:0.4 }), 0.565*d, 0.72, 0.25, g); зв.rotation.y = d*Math.PI/2; зв.castShadow = false; }
  const надТ = холст(512, 96, (gg, w, h) => { gg.clearRect(0, 0, w, h); gg.fillStyle = '#ffffff'; gg.font = 'italic 900 60px Georgia'; gg.textAlign = 'center'; gg.fillText('Ракета-3000', w/2, 70); });
  for (const d of [-1, 1]) { const н = сетка(new THREE.PlaneGeometry(1.0, 0.19), new THREE.MeshStandardMaterial({ map:надТ, transparent:true }), 0.566*d, 0.48, -0.15, g); н.rotation.y = d*Math.PI/2; н.castShadow = false; }
  return g;
}
function щёткаМодель(цветВорса) {                    // прямоугольная щётка с двумя рядами жёлтого ворса и щелью посередине
  const g = new THREE.Group(), тёмн = мат.пластик(0x2c2f38, 0.45), ворс = мат.пластик(цветВорса ?? 0xffcf3a, 0.8);
  сетка(скругл(1.3, 0.18, 0.45, 0.06), тёмн, 0, 0.18, 0, g);
  for (const z of [-0.17, 0.17]) сетка(new THREE.BoxGeometry(1.25, 0.12, 0.1), ворс, 0, 0.06, z, g);
  const щель = сетка(new THREE.PlaneGeometry(1.0, 0.08), мат.светит(0x0b1220, 0.2), 0, 0.06, -0.226, g); щель.rotation.x = 0; g.userData.щель = щель;
  for (const x of [-0.6, 0.6]) { const к = сетка(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 14), мат.резина(), x, 0.07, 0.12, g); к.rotation.z = Math.PI/2; }
  return g;
}
function ракетаМодель(цвет) {                      // на подставке в гараже: корпус, шланг, труба и щётка рядом
  const g = new THREE.Group(); const к = ракетаКорпус(цвет); к.scale.setScalar(0.42); g.add(к);
  const щ = щёткаМодель(); щ.scale.setScalar(0.42); щ.position.set(0.42, 0, -0.5); щ.rotation.y = 0.5; g.add(щ);
  const шл = new THREE.CatmullRomCurve3([[0, 0.3, -0.42], [0.1, 0.12, -0.6], [0.3, 0.05, -0.55], [0.38, 0.2, -0.45], [0.42, 0.42, -0.3]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  сетка(new THREE.TubeGeometry(шл, 40, 0.035, 10), мат.резина(0x2a2d33), 0, 0, 0, g);
  const тр = сетка(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 12), мат.металл(0xd0d4da, 0.2), 0.42, 0.25, -0.4, g); тр.rotation.x = 0.4;
  return g;
}
function спектрМодель() {
  const g = new THREE.Group();
  сетка(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 16), мат.пластик(0x2a2f36, 0.5), 0, 0, 0, g);
  for (let i = 0; i < 5; i++) сетка(new THREE.TorusGeometry(0.036, 0.006, 4, 14), мат.резина(0x111111), 0, -0.1 + i*0.04, 0, g).rotation.x = Math.PI/2;
  сетка(new THREE.CylinderGeometry(0.06, 0.04, 0.09, 20), мат.металл(0x9aa0a8, 0.3), 0, 0.18, 0, g);
  const линза = сетка(new THREE.CircleGeometry(0.055, 24), мат.светит(0x4ade80, 1.8), 0, 0.226, 0, g); линза.rotation.x = -Math.PI/2;
  сетка(new THREE.BoxGeometry(0.02, 0.05, 0.02), мат.светит(0x4ade80, 1), 0.037, 0.02, 0, g);
  return g;
}
/* 🖐 в руках (вид от первого лица): слева — телефон или Спектр, справа — сопло Ракеты */
let РУКИ = { левая:new THREE.Group(), правая:new THREE.Group(), телефон:null, спектр:null, ракета:null, сопло:null, качание:0 };
function построитьРуки() {
  camera.add(РУКИ.левая, РУКИ.правая);
  const кожа = мат.пластик(0xf2c79f, 0.6), рукав = мат.пластик(0x334155, 0.8);
  // левая: рука + телефон
  const л = РУКИ.левая; л.position.set(-0.32, -0.3, -0.52);
  сетка(new THREE.CapsuleGeometry(0.04, 0.22, 6, 12), рукав, -0.02, -0.12, 0.08, л).rotation.x = 1.2;
  сетка(new THREE.SphereGeometry(0.045, 12, 10), кожа, 0, -0.02, 0, л);
  const тел = new THREE.Group(); л.add(тел); РУКИ.телефон = тел;
  сетка(скругл(0.07, 0.14, 0.01, 0.008), мат.пластик(0x111318, 0.3), 0, 0.04, -0.01, тел).rotation.x = -0.4;
  const экр = сетка(new THREE.PlaneGeometry(0.06, 0.12), мат.светит(0x334155, 0.35), 0, 0.04, -0.004, тел); экр.rotation.x = -0.4; экр.position.z = 0.0;
  const сп = спектрМодель(); сп.rotation.x = -Math.PI/2 + 0.15; сп.position.set(0, 0, -0.05); сп.visible = false; л.add(сп); РУКИ.спектр = сп;
  // правая: труба со ЩЁТКОЙ на конце, шланг уходит к Ракете, сама Ракета видна внизу справа (как в «Гонках»)
  const п = РУКИ.правая; п.position.set(0.3, -0.3, -0.55); п.visible = false;
  const хром = мат.металл(0xd0d4da, 0.2);
  const тр = сетка(new THREE.CylinderGeometry(0.03, 0.03, 0.62, 16), хром, 0, 0.0, -0.2, п); тр.rotation.x = Math.PI/2 - 0.12;
  сетка(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 16), мат.пластик(0x2c2f38, 0.4), 0, 0.03, 0.12, п).rotation.x = Math.PI/2;
  const щ = щёткаМодель(); щ.scale.setScalar(0.3); щ.position.set(-0.02, -0.1, -0.58); щ.rotation.x = -1.05; п.add(щ); РУКИ.щётка = щ;   // наклонена к тебе — видно жёлтый ворс
  const шея = сетка(new THREE.CylinderGeometry(0.022, 0.03, 0.08, 12), мат.пластик(0x2c2f38, 0.4), 0, -0.035, -0.5, п); шея.rotation.x = 0.5; РУКИ.стыкЩётки = шея;
  РУКИ.сопло = щ.userData.щель; РУКИ.кольцо = щ.userData.щель;
  const р = ракетаКорпус(); р.scale.setScalar(0.2); р.position.set(0.2, -0.2, -0.02); р.rotation.set(0.35, -0.5, 0.1); п.add(р); РУКИ.ракетаВРуке = р;
  const шл = new THREE.CatmullRomCurve3([[0, 0.03, 0.18], [0.04, -0.1, 0.25], [0.08, -0.26, 0.05], [0.12, -0.3, -0.1]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  сетка(new THREE.TubeGeometry(шл, 20, 0.025, 10), мат.резина(0x2a2d33), 0, 0, 0, п);
  сетка(new THREE.CapsuleGeometry(0.045, 0.15, 6, 12), кожа, 0.02, -0.03, 0.12, п).rotation.x = 1.4;
  РУКИ.поток = new THREE.Mesh(new THREE.ConeGeometry(0.9, 8, 24, 1, true), new THREE.MeshBasicMaterial({ color:0x9fd8ff, transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide }));
  РУКИ.поток.rotation.x = -Math.PI/2; РУКИ.поток.position.set(0, -0.08, -4.6); п.add(РУКИ.поток);
  [л, п].forEach(g => g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.renderOrder = 2; } }));
}
/* ═══════════ 👻 ПРИЗРАКИ — полупрозрачные (правило Марка), с сиянием по краю ═══════════ */
function свечение(m) { m.onBeforeCompile = sh => { sh.uniforms.uRim = { value:m.color };
    sh.fragmentShader = 'uniform vec3 uRim;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', 'float rimE = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.3); outgoingLight += uRim*rimE*0.6;\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'rim'; return m; }
function призракМодель(цвет, опц) {
  опц = опц || {};
  const g = new THREE.Group(), тело = new THREE.Group(); g.add(тело);
  const м = свечение(new THREE.MeshStandardMaterial({ color:цвет, transparent:true, opacity:опц.прозр ?? 0.55, emissive:цвет, emissiveIntensity:1.1, roughness:0.35, depthWrite:false, side:THREE.DoubleSide }));
  const проф = [[0, 1.1], [0.2, 1.07], [0.35, 0.98], [0.46, 0.84], [0.53, 0.66], [0.56, 0.46], [0.58, 0.26], [0.61, 0.08], [0.63, 0]];
  тело.add(new THREE.Mesh(new THREE.LatheGeometry(проф.map(p => new THREE.Vector2(p[0], p[1])), 32), м));
  for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.16, 9, 7), м); t.position.set(Math.cos(i/6*6.28)*0.59, 0.02, Math.sin(i/6*6.28)*0.59); t.scale.set(1, 0.75, 1); тело.add(t); }
  const глМ = new THREE.MeshStandardMaterial({ color:опц.глаза ?? 0x080a10, emissive:опц.глаза ?? 0x000000, emissiveIntensity:опц.глаза ? 2 : 0, roughness:0.15 });
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 9), глМ); e.position.set(sx*0.2, 0.78, 0.43); e.scale.set(1, 1.25, 0.7); тело.add(e); }
  const рот = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 9), глМ); рот.position.set(0, 0.52, 0.47); рот.scale.set(0.9, 1.4, 0.6); тело.add(рот);
  if (опц.руки) for (const sx of [-1, 1]) { const р = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.32, 6, 10), м); р.position.set(sx*0.6, 0.55, 0.25); р.rotation.set(-1.1, 0, sx*0.5); тело.add(р); g.userData['рука' + sx] = р; }
  if (опц.стюард) {                                // 🧳 шапочка-таблетка, золотые пуговицы, погоны
    const шап = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.2, 24), new THREE.MeshStandardMaterial({ color:0x7f1d1d, roughness:0.5 })); шап.position.set(0, 1.18, 0); шап.rotation.x = -0.15; тело.add(шап);
    const лента = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.05, 24), мат.латунь(0.3)); лента.position.set(0, 1.11, 0); лента.rotation.x = -0.15; тело.add(лента);
    for (let i = 0; i < 4; i++) { const п = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), мат.латунь(0.3)); п.position.set(0, 0.36 - i*0.11, 0.55 - i*0.005); тело.add(п); }
    for (const sx of [-1, 1]) { const п = new THREE.Mesh(скругл(0.22, 0.04, 0.14, 0.015), мат.латунь(0.3)); п.position.set(sx*0.42, 0.86, 0); тело.add(п); }
  }
  if (опц.морф) {                                   // 👤 Морф: светло-серый, глаза светятся, вокруг — рваная дымка
    for (let i = 0; i < 10; i++) { const к = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.6, 6), м); const a = i/10*Math.PI*2; к.position.set(Math.cos(a)*0.5, 0.95 + Math.sin(i*1.7)*0.1, Math.sin(a)*0.5);
      к.rotation.set(Math.sin(a)*0.9, 0, -Math.cos(a)*0.9); тело.add(к); }
    for (const sx of [-1, 1]) { const б = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.04), глМ); б.position.set(sx*0.2, 0.96, 0.45); б.rotation.z = sx*0.45; тело.add(б); }
    const ухм = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16, Math.PI), глМ); ухм.position.set(0, 0.55, 0.48); ухм.rotation.z = Math.PI; тело.add(ухм); рот.visible = false;
  }
  const L = new THREE.PointLight(цвет, опц.свет ?? 2, 6); L.position.y = 0.6; g.add(L);
  g.userData.тело = тело; g.userData.м = м; g.userData.L = L;
  тело.traverse(o => { if (o.isMesh) o.castShadow = false; });
  return g;
}
/* 👤 Именованные призраки: пропорции Стюарда и Пианиста.
   Голова отдельно от одетого туловища, плечи и кисти, призрачный хвост вместо ног.
   Этот каркас — основа следующих персонажей отеля; аксессуары остаются индивидуальными. */
function персонажПризрак(цвет, одежда, опц = {}) {
  const g = new THREE.Group(), т = new THREE.Group(); g.add(т);
  const дух = свечение(new THREE.MeshStandardMaterial({ color:цвет, transparent:true, opacity:.55, emissive:цвет, emissiveIntensity:.9, roughness:.35, depthWrite:false, side:THREE.DoubleSide }));
  const ткань = мат.пластик(одежда, .7), лицо = мат.пластик(0x080a10, .3), ш = опц.ширина || .4;
  сетка(new THREE.LatheGeometry([[0,-.2],[.16,-.08],[.31,.22],[ш+.025,.65]].map(([r,y])=>new THREE.Vector2(r,y)),28),дух,0,0,0,т);
  сетка(new THREE.CylinderGeometry(ш,ш+.055,.85,28),ткань,0,1.05,0,т);
  сетка(new THREE.SphereGeometry(.33,24,18),дух,0,1.86,0,т).scale.set(1,1.06,.95);
  const брови=[];
  for(const sx of [-1,1]) {
    const плечо=new THREE.Group();плечо.position.set(sx*(ш+.08),1.4,0);т.add(плечо);
    сетка(new THREE.CapsuleGeometry(.085,.4,6,10),ткань,0,-.25,0,плечо);
    сетка(new THREE.SphereGeometry(.085,12,10),дух,0,-.55,0,плечо);плечо.rotation.set(-.85,0,sx*.25);g.userData['рука'+sx]=плечо;
    сетка(new THREE.SphereGeometry(.055,12,9),лицо,sx*.12,1.91,.295,т).scale.set(1,1.2,.65);
    const бр=сетка(new THREE.BoxGeometry(.12,.025,.025),лицо,sx*.12,2.01,.29,т);бр.rotation.z=sx*(опц.грустный?-.28:.18);брови.push(бр);
  }
  const рот=сетка(new THREE.TorusGeometry(.065,.016,6,16,Math.PI),лицо,0,1.76,.315,т);рот.rotation.z=опц.грустный?0:Math.PI;
  const L=new THREE.PointLight(цвет,2.5,7);L.position.y=1.3;g.add(L);
  Object.assign(g.userData,{тело:т,м:дух,L,ткань,рот,брови,стиль:'персонаж отеля'});т.traverse(o=>{if(o.isMesh)o.castShadow=false;});return g;
}
/* 🧍 человек (заместитель, профессор): ноги, корпус, руки, голова — на шарнирах, шагает */
function человекМодель(о) {
  const g = new THREE.Group();
  const кожа = мат.пластик(о.кожа ?? 0xf0c8a0, 0.6), одежда = мат.пластик(о.пиджак, 0.7), брюки = мат.пластик(о.брюки ?? 0x1f2937, 0.8);
  const ноги = [], руки = [];
  for (const sx of [-1, 1]) { const б = new THREE.Group(); б.position.set(sx*0.12, 0.92, 0); g.add(б);
    const н = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.72, 6, 12), брюки); н.position.y = -0.44; б.add(н);
    const бот = new THREE.Mesh(скругл(0.12, 0.08, 0.26, 0.03), мат.пластик(0x111111, 0.3)); бот.position.set(0, -0.88, 0.05); б.add(бот); ноги.push(б); }
  const торс = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.5, 8, 16), одежда); торс.position.y = 1.25; торс.scale.set(1.15, 1, 0.7); g.add(торс);
  if (о.халат) { const пола = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.6, 20, 1, true), одежда); пола.position.y = 0.8; пола.material.side = THREE.DoubleSide; g.add(пола); }
  if (о.галстук) { const гал = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.02), мат.пластик(о.галстук, 0.5)); гал.position.set(0, 1.3, 0.15); g.add(гал);
    const руб = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.34), мат.пластик(0xf8fafc, 0.6)); руб.position.set(0, 1.32, 0.142); g.add(руб); гал.position.z = 0.152; }
  if (о.бейдж) { const бТ = холст(128, 48, (gg, w, h) => { gg.fillStyle = '#c9a24a'; gg.fillRect(0, 0, w, h); gg.fillStyle = '#2a1a05'; gg.font = 'bold 15px system-ui'; gg.fillText(о.бейдж, 6, 30); });
    const б = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.05), new THREE.MeshStandardMaterial({ map:бТ, metalness:0.5, roughness:0.3 })); б.position.set(0.12, 1.42, 0.145); g.add(б); }
  for (const sx of [-1, 1]) { const п = new THREE.Group(); п.position.set(sx*0.28, 1.5, 0); g.add(п);
    const р = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.55, 6, 12), одежда); р.position.y = -0.32; п.add(р);
    const к = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), кожа); к.position.y = -0.66; п.add(к); руки.push(п); }
  const шея = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 10), кожа); шея.position.y = 1.62; g.add(шея);
  const гол = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 16), кожа); гол.position.y = 1.78; гол.scale.set(0.95, 1.12, 1); g.add(гол);
  const вол = new THREE.Mesh(new THREE.SphereGeometry(0.155, 18, 12, 0, Math.PI*2, 0, о.лысина ? 1.0 : 1.5), мат.пластик(о.волосы ?? 0x2a1a10, 0.9)); вол.position.set(0, 1.8, -0.01); вол.scale.set(1, 1.1, 1.05); g.add(вол);
  if (о.лысина) for (const sx of [-1, 1]) { const кл = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), мат.пластик(о.волосы, 0.9)); кл.position.set(sx*0.13, 1.8, -0.03); кл.scale.set(0.8, 1, 1.3); g.add(кл); }
  for (const sx of [-1, 1]) { const гл = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), мат.пластик(0x111111, 0.2)); гл.position.set(sx*0.055, 1.8, 0.14); g.add(гл); }
  if (о.очки) { for (const sx of [-1, 1]) { const о2 = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.007, 6, 16), мат.металл(0x333333, 0.3)); о2.position.set(sx*0.055, 1.8, 0.15); g.add(о2); }
    const пер = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.006, 0.006), мат.металл(0x333333)); пер.position.set(0, 1.8, 0.155); g.add(пер); }
  if (о.усы) { const ус = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.1, 4, 8), мат.пластик(о.волосы, 0.9)); ус.rotation.z = Math.PI/2; ус.position.set(0, 1.72, 0.14); g.add(ус); }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData = { ноги, руки, фаза:0 };
  return g;
}
function шагать(g, скор, dt) { const у = g.userData; у.фаза += скор*dt*3.2; const ф = Math.sin(у.фаза)*Math.min(1, скор);
  у.ноги[0].rotation.x = ф*0.6; у.ноги[1].rotation.x = -ф*0.6; у.руки[0].rotation.x = -ф*0.5; у.руки[1].rotation.x = ф*0.5; }
/* 🧳 СТЮАРД — босс выглядит не как все (правило Марка): призрачная голова и хвост, но на нём настоящая форма
   носильщика — красный двубортный пиджак с золотыми пуговицами и погонами, бабочка, белые перчатки, шапочка-таблетка */
function стюардМодель() {
  const g = new THREE.Group(), тело = new THREE.Group(); g.add(тело);
  const цв = 0x60a5fa;                               // 🎨 Марк 11.10: Стюард — СИНИЙ призрак в красной форме
  const дух = свечение(new THREE.MeshStandardMaterial({ color:цв, transparent:true, opacity:0.5, emissive:цв, emissiveIntensity:1.1, roughness:0.35, depthWrite:false, side:THREE.DoubleSide }));
  // призрачный хвост вместо ног
  const хв = new THREE.Mesh(new THREE.LatheGeometry([[0, -0.2], [0.18, -0.1], [0.34, 0.15], [0.42, 0.45], [0.44, 0.7]].map(([a, b]) => new THREE.Vector2(a, b)), 28), дух); тело.add(хв);
  // пиджак
  const пидж = new THREE.MeshStandardMaterial({ color:0xa51d2d, roughness:0.55, transparent:true, opacity:0.92 });
  const торс = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.75, 24), пидж); торс.position.y = 1.0; тело.add(торс);
  const лац = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.32, 3), new THREE.MeshStandardMaterial({ color:0x6b0f1a, roughness:0.5 })); лац.position.set(0, 1.25, 0.36); лац.rotation.x = Math.PI; лац.scale.z = 0.3; тело.add(лац);
  for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) { const п = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), мат.латунь(0.25)); п.position.set(sx*0.12, 1.12 - i*0.15, 0.43); тело.add(п); }
  for (const sx of [-1, 1]) { const пг = new THREE.Mesh(скругл(0.2, 0.04, 0.16, 0.015), мат.латунь(0.3)); пг.position.set(sx*0.36, 1.37, 0); тело.add(пг);
    for (let k = 0; k < 4; k++) { const б = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 4), мат.латунь(0.3)); б.position.set(sx*(0.29 + k*0.045), 1.33, 0.07); тело.add(б); } }
  const баб = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.02, 6, 10), мат.пластик(0x111111, 0.4)); баб.position.set(0, 1.4, 0.36); баб.scale.set(1.6, 0.8, 0.6); тело.add(баб);
  // руки в белых перчатках
  for (const sx of [-1, 1]) { const п = new THREE.Group(); п.position.set(sx*0.48, 1.28, 0); тело.add(п);
    const рук = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.42, 6, 10), пидж); рук.position.y = -0.26; п.add(рук);
    const перч = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), мат.пластик(0xf8fafc, 0.5)); перч.position.y = -0.56; п.add(перч);
    п.rotation.set(-1.1, 0, sx*0.25); g.userData['рука' + sx] = п; }
  // призрачная голова со злыми бровями, шапочка-таблетка с ремешком
  const гол = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 18), дух); гол.position.y = 1.72; гол.scale.set(1, 1.08, 0.95); тело.add(гол);
  const глМ = new THREE.MeshStandardMaterial({ color:0x080a10, roughness:0.15 });
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 9), глМ); e.position.set(sx*0.13, 1.76, 0.3); e.scale.set(1, 1.2, 0.6); тело.add(e);
    const бр = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.03), глМ); бр.position.set(sx*0.13, 1.87, 0.31); бр.rotation.z = sx*0.45; тело.add(бр); }
  const рот = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 6, 14, Math.PI), глМ); рот.position.set(0, 1.6, 0.33); тело.add(рот);
  const шап = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.2, 28), new THREE.MeshStandardMaterial({ color:0x7f1d1d, roughness:0.5 })); шап.position.set(0.04, 2.08, 0); шап.rotation.z = -0.15; тело.add(шап);
  const лента = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.05, 28), мат.латунь(0.25)); лента.position.set(0.04, 2.0, 0); лента.rotation.z = -0.15; тело.add(лента);
  const рем = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 4, 24, Math.PI), мат.пластик(0x111111)); рем.position.set(0, 1.78, 0); рем.rotation.set(0, Math.PI/2, Math.PI); тело.add(рем);
  const L = new THREE.PointLight(цв, 3, 7); L.position.y = 1.2; g.add(L);
  g.userData.тело = тело; g.userData.м = дух; g.userData.L = L;
  тело.traverse(o => { if (o.isMesh) o.castShadow = false; });
  return g;
}

function соединитьЩёткуРакеты(р){if(!р.стыкЩётки||!р.щётка)return;р.щётка.updateMatrix();const конец=new THREE.Vector3(0,.18,.12).applyMatrix4(р.щётка.matrix);vacuumFitTube(р.стыкЩётки,[0,-.037,-.50],конец.toArray());}
