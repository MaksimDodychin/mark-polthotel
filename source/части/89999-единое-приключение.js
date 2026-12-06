/* Непрерывное приключение: завершение задачи не открывает экран результатов. */
let продолжениеПути=null,поколениеПути=0;
function отменитьПродолжение(){продолжениеПути=null;поколениеПути++;}
function послеСюжета(fn,ms){const generation=поколениеПути,id=этапId;return setTimeout(()=>{if(generation===поколениеПути&&id===этапId&&state!=='menu'&&state!=='итог')fn();},ms);}
function продолжитьПриключение(дальше){
 if(!['play','пауза','окно','сцена'].includes(state)||продолжениеПути)return;
 стопМузыкаБоя();Snd.пылесос(null);всасЖму=выдувЖму=спектрЖму=false;
 if(дальше)дошёлДо(дальше);
 $('итог').classList.add('hidden');
 продолжениеПути={от:этапId,дальше,поколение:поколениеПути};
}
function тикПродолженияПриключения(){
 const p=продолжениеПути;if(!p||state!=='play')return;продолжениеПути=null;
 if(p.поколение!==поколениеПути||p.от!==этапId)return;
 const next=p.дальше;
 if(!next){задача('Исследуй отель и возвращайся к лифту');return;}
 const floors={этаж6:6,этаж7:7,этаж8:8,этаж9:9,канализация:-1,этаж10:10,этаж11:11,этаж12:12,этаж13:13,этаж14:14,этаж15:15,этаж16:16};
 if(Object.hasOwn(floors,next)){
  const f=floors[next],caption='🛗 Возвращайся к лифту. Вставь найденную кнопку и выбери «'+(f<0?'−1':f)+'»';
  // Keep the room, players and acquired objects. The actual elevator starts the next floor.
  сюжет={этап:этапId,тик(){задача(caption);}};задача(caption);return;
 }
 const inPlace=['морф','спектр','повар','гоша','кошка','кошка14','лиза_домой'].includes(next);
 if(inPlace){
  const positions=игроки().map(П=>({П,x:П.И.x,y:П.И.y,z:П.И.z,yaw:П.И.yaw,pitch:П.И.pitch})),oldZone=зона;
  этапId=next;дошёлДо(next);поколениеПути++;
  const handler=({морф:этапМорф,спектр:этапСпектр,...ЭТАПЫ_ДАЛЬШЕ})[next];handler({сразу:true});
  if(зона===oldZone)for(const a of positions)Object.assign(a.П.И,{x:a.x,y:a.y,z:a.z,yaw:a.yaw,pitch:a.pitch});
  стать(основной);обновитьКамеру(0);return;
 }
 // A story change such as waking up in the laboratory proceeds without a victory modal.
 начатьЭтап(next);
}
