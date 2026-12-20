"use strict";
const dishes={
 har:{z:"蝦餃",en:"Har gow",unit:"籠",bg:"#ffe0d2",food:'<path d="M22 43q5-21 20-27 19 1 29 24 0 11-25 13-20 0-24-10Z" fill="#fff8e7" stroke="#815044" stroke-width="2"/><path d="M32 35q4-13 10-16m-4 16 6-16m1 15 2-15m6 17-3-16m10 20-8-19" stroke="#dfa28d" stroke-width="1.7" fill="none"/><path d="M30 44q15 6 31-3" stroke="#efaa92" stroke-width="2" fill="none"/>'},
 siu:{z:"燒賣",en:"Siu mai",unit:"籠",bg:"#fff1ae",food:'<path d="M24 27l5 20q12 12 34-1l6-19z" fill="#ffbe35" stroke="#7d4228" stroke-width="2"/><path d="M31 32l3 14m7-12 1 15m9-15-1 15m9-17-2 13" stroke="#ba782e" stroke-width="1.6"/><ellipse cx="47" cy="28" rx="23" ry="12" fill="#f5ad85" stroke="#7d4228" stroke-width="2"/><path d="M44 24q5-4 11 0l-1 5-9 2-5-4z" fill="#ef6041"/><circle cx="36" cy="30" r="2.2" fill="#68a261"/>'},
 bao:{z:"叉燒包",en:"Char siu bao",unit:"籠",bg:"#e4deff",food:'<path d="M21 39q0-11 10-15 2-11 13-12 14 0 17 12 12 2 12 15-1 15-25 15-25 1-27-15z" fill="#fff4dd" stroke="#845548" stroke-width="2"/><path d="M35 28l12 7 12-8m-15-9 3 16m-16 6 15-4m16 4-12-4" stroke="#db9b86" stroke-width="2" fill="none"/><path d="M39 28l8 6 10-6-8 12z" fill="#a84b45"/>'},
 roll:{z:"腸粉",en:"Rice rolls",unit:"碟",bg:"#d7f2df",food:'<path d="M20 40q25-10 56-6l-2 12q-36 14-58 4z" fill="#8d4d33" opacity=".7"/><g fill="#fff6df" stroke="#8a624e" stroke-width="1.6"><path d="M25 34l32-13q9-1 12 6 0 5-4 7L31 46q-7 2-9-4-2-4 3-8z"/><path d="M34 43l34-12q7 1 9 7 0 5-6 7L39 56q-6 1-8-5-2-5 3-8z"/></g><path d="M45 36l6-3m6 11 8-3m-32 1 5-3" stroke="#427e51" stroke-width="2.8" stroke-linecap="round"/>'},
 tart:{z:"蛋撻",en:"Egg tart",unit:"碟",bg:"#ffe4a5",food:'<path d="M24 30l6 19q16 12 34 0l7-19" fill="#d78338" stroke="#7d4a33" stroke-width="2"/><path d="M34 35l3 14m7-11v14m9-14-1 14m10-17-3 13" stroke="#a75734" stroke-width="2"/><ellipse cx="47.5" cy="30" rx="24" ry="16" fill="#edab50" stroke="#7d4a33" stroke-width="2"/><ellipse cx="47.5" cy="30" rx="17" ry="11" fill="#ffda54" stroke="#c17d32" stroke-width="1.5"/><path d="M38 28q5-6 12-5" fill="none" stroke="#fff0a6" stroke-width="2.5" stroke-linecap="round"/>'},
 spring:{z:"春卷",en:"Spring rolls",unit:"碟",bg:"#d8ecff",food:'<g fill="#eca34b" stroke="#805134" stroke-width="2"><path d="M20 37l39-16q7-3 11 5 3 7-4 10L28 51q-8 2-11-5-4-6 3-9z"/><path d="M33 43l34-13q8-2 10 6 2 8-4 11L41 59q-8 2-11-6-2-7 3-10z"/></g><path d="M29 36l4 12m16-20 5 12m-9 2 5 13m13-20 5 12" stroke="#bd743b" stroke-width="1.7"/><path d="M20 57q-6-6 3-14 9 7-3 14z" fill="#579663"/>'}
};
const orders={
 easy:[{har:2,roll:1},{siu:1},{bao:2},{tart:1,spring:2},{roll:2},{har:1,bao:1}],
 medium:[{tart:3,har:2},{siu:2,roll:3},{bao:3,spring:1},{har:3,siu:1},{roll:2,tart:2},{spring:3,bao:2}],
 hard:[{har:2,bao:1,tart:3},{roll:3,siu:2,spring:1},{bao:2,spring:3,har:1},{siu:3,tart:2,roll:1},{spring:2,har:3,roll:2},{tart:3,bao:2,siu:1}]
};
const numbers=["零","一","兩","三"];
const orderLine=(k,n)=>numbers[n]+dishes[k].unit+dishes[k].z;
const sayOrder=items=>"唔該，要"+Object.entries(items).map(([k,n])=>orderLine(k,n)).join("，")+"。";
const correct=(order,tray)=>Object.keys(dishes).every(k=>(order[k]||0)===(tray[k]||0));
function chooseVoice(synth){
 const female=/sin[ -]?ji|hiu[ -]?(maan|gaai)|曉曼|曉佳|樂怡|lok[ -]?yi|female|woman/i;
 const male=/wan[ -]?lung|雲龍|\bmale\b|\bman\b/i;
 const name=v=>(v.name||"")+" "+(v.voiceURI||"");
 const weight=v=>/premium/i.test(name(v))?8:/enhanced/i.test(name(v))?6:0;
 const rank=v=>weight(v)+(/sin[ -]?ji/i.test(name(v))?2:0)+(v.default?1:0);
 try{return synth?.getVoices().filter(v=>v.localService===true&&
 (/^(yue(?:-|$)|zh[-_]HK(?:-|$))/i.test(v.lang)||/Cantonese|Sin[- ]?ji/i.test(v.name))&&!male.test(name(v))&&female.test(name(v))).sort((a,b)=>rank(b)-rank(a))[0];}
 catch{return undefined;}
}
function queueFor(level,random=Math.random){
 const a=orders[level].map((items,i)=>({items,id:level+"-"+(i+1)}));
 for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 return a.slice(0,5);
}
function drawing(key){
 const d=dishes[key], basket=d.unit==="籠";
 const bowl=basket?'<path d="M10 43h75l-4 13q-8 11-34 11-27 0-33-11z" fill="#d58a41" stroke="#70482c" stroke-width="2"/><path d="M15 53q33 12 65 0m-63 5q31 11 61 0" fill="none" stroke="#97583c" stroke-width="1.4"/><ellipse cx="47.5" cy="44" rx="37" ry="19" fill="#f8c673" stroke="#70482c" stroke-width="2"/><ellipse cx="47.5" cy="44" rx="31" ry="14" fill="#d49151"/>':
 '<ellipse cx="47.5" cy="52" rx="37" ry="16" fill="#9fb8b5"/><ellipse cx="47.5" cy="48" rx="38" ry="17" fill="#edfff6" stroke="#4e756e" stroke-width="2"/><ellipse cx="47.5" cy="48" rx="29" ry="11" fill="#cce8d8"/>';
 return '<svg class="food" viewBox="0 0 96 71" aria-hidden="true">'+bowl+d.food+'</svg>';
}
function run(){
 const $=id=>document.getElementById(id), q=()=>queue[index], sum=()=>Object.values(tray).reduce((a,b)=>a+b,0);
 const synth=window.speechSynthesis, drop=$("drop"), backupButton=$("backup"), voiceNote=$("voice-note");
 let queue,index=0,served=0,tray={},locked=false,revealed=true,sound=true,backup=false,voice,player,ctx,gesture=null,ignoreClick=0;
 const deadline=Date.now()+4500;
 const stock="Tap Hear order to listen in Cantonese.";
 let timer,tune;
 function updateVoice(){
  clearTimeout(timer);
  const native=voice||chooseVoice(synth), waiting=sound&&!backup&&!native&&synth&&window.SpeechSynthesisUtterance&&Date.now()<deadline;
  if(waiting)timer=setTimeout(updateVoice,150);
  backupButton.hidden=!sound||!!waiting||(!backup&&!!native);
  backupButton.textContent=backup?"Use device voice":"Use backup audio";
  voiceNote.textContent=!sound?"Sound is off.":backup?"Using built-in Cantonese audio.":native?stock:waiting?"Getting the Cantonese voice ready…":"The iPad voice isn’t available here. You can use backup audio.";
 }
 function stop(){if(tune){tune.disconnect();tune=null;}if(player){player.pause();player=null;}try{synth?.cancel();}catch{}}
 function listen(){
  if(!sound){sound=true;syncSound();}
  stop();const row=q();if(!row)return;
  if(backup){player=new Audio("./audio/"+row.id+".mp3");player.play().catch(()=>{voiceNote.textContent="Couldn’t play that clip. Tap Hear order to retry, or read the ticket.";});return;}
  voice=voice||chooseVoice(synth);
  if(!voice||!window.SpeechSynthesisUtterance){updateVoice();return;}
  const u=new SpeechSynthesisUtterance(sayOrder(row.items));u.voice=voice;u.lang=voice.lang;u.rate=.88;
  u.onerror=e=>{if(!["canceled","interrupted"].includes(e.error)){voice=null;backupButton.hidden=false;voiceNote.textContent="The device voice didn’t play. Try backup audio.";}};try{synth.speak(u);}catch{backupButton.hidden=false;}
 }
 function cheer(last){
  if(!sound)return;
  stop();
  try{
   ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume().catch(()=>{});
   const at=ctx.currentTime+.018, mix=ctx.createGain();mix.gain.value=.84;mix.connect(ctx.destination);tune=mix;
   const melody=last?[[0,72],[.14,76],[.28,79],[.42,81],[.58,76,.35],[.58,79,.35],[.58,60,.4],[.58,84,.43]]:
                    [[0,72],[.14,76],[.28,79],[.43,67,.26],[.43,84,.27]];
   melody.forEach(([offset,n,d=.22],i)=>{
    const t=at+offset,o=ctx.createOscillator(),g=ctx.createGain();
    o.type=n<72?"sine":"triangle";o.frequency.value=440*2**((n-69)/12);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(n<72?.1:.19,t+.018);
    g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mix);
    if(i===melody.length-1)o.onended=()=>{if(tune===mix){tune=null;mix.disconnect();}};
    o.start(t);o.stop(t+d+.02);
   });
  }catch{}
 }
 function feedback(message){$("feedback").textContent=message;}
 function syncSound(){$("sound").setAttribute("aria-pressed",String(sound));$("sound").textContent=sound?"Sound on":"Sound off";updateVoice();}
 function showTicket(){
  $("order-text").hidden=!revealed;$("order-hint").hidden=revealed;
  $("show").setAttribute("aria-expanded",String(revealed));$("show").textContent=revealed?"Hide ticket":"Show ticket";
 }
 function render(){
  $("score").textContent=served+" / 5 served";$("tray-count").textContent=sum()+(sum()===1?" dish":" dishes");
  $("serve").disabled=!sum()||locked;$("clear").disabled=!sum()||locked;
  const complete=served===queue.length;
  $("next").disabled=!locked;$("next").hidden=complete;$("play-again").hidden=!complete;
  drop.dataset.win=String(locked);
  $("menu").querySelectorAll("button").forEach(b=>b.disabled=locked);
  $("tray").replaceChildren();
  for(const [key,count] of Object.entries(tray)){
   if(!count)continue;
   const b=document.createElement("button");b.type="button";b.className="tray-item";b.disabled=locked;
   b.setAttribute("aria-label","Remove one "+dishes[key].en+", "+count+" on table");
   b.innerHTML=drawing(key)+'<span class="badge">×'+count+'</span><b lang="yue-HK">'+dishes[key].z+'</b>';
   b.addEventListener("click",()=>{if(!locked){if(--tray[key]===0)delete tray[key];feedback("Table updated. Check the order when you’re ready.");render();const items=[...$("tray").querySelectorAll("button")];(items[0]||$("menu").querySelector("button"))?.focus();}});
   $("tray").append(b);
  }
  if(!sum()){const p=document.createElement("p");p.className="tray-empty";p.textContent="Tap a dish to set the table."; $("tray").append(p);}
 }
 function add(k){
  if(locked)return;
  if(sum()>=12){feedback("The table is full. Tap a dish on the table to remove one.");return;}
  tray[k]=(tray[k]||0)+1;feedback("Added "+dishes[k].en+".");render();
 }
 function makeMenu(){
  for(const [k,d] of Object.entries(dishes)){
   const b=document.createElement("button");b.type="button";b.className="dish";b.style.setProperty("--tile",d.bg);
   b.setAttribute("aria-label","Add "+d.en);
   b.innerHTML=drawing(k)+'<span lang="yue-HK">'+d.z+'</span><small>'+d.en+'</small>';
   b.addEventListener("click",()=>{if(Date.now()>=ignoreClick)add(k);});
   b.addEventListener("pointerdown",e=>{
    if(locked||!e.isPrimary||e.button!==0)return;
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,key:k,el:b,ghost:null};
    try{b.setPointerCapture(e.pointerId);}catch{}
   });
   b.addEventListener("pointermove",e=>{
    const g=gesture;if(!g||g.id!==e.pointerId)return;
    if(!g.ghost&&Math.hypot(g.x-e.clientX,g.y-e.clientY)>9){g.ghost=document.createElement("div");g.ghost.className="drag-ghost";g.ghost.setAttribute("aria-hidden","true");g.ghost.innerHTML=drawing(k);document.body.append(g.ghost);drop.dataset.drag="true";}
    if(g.ghost){g.ghost.style.left=e.clientX+"px";g.ghost.style.top=e.clientY+"px";}
   });
   function release(e){
    const g=gesture;if(!g||g.id!==e.pointerId)return;gesture=null;
    if(g.ghost){g.ghost.remove();drop.dataset.drag="false";ignoreClick=Date.now()+110;
     if(e.type==="pointerup"){const target=document.elementFromPoint(e.clientX,e.clientY);if(target&&drop.contains(target))add(g.key);}
    }
   }
   b.addEventListener("pointerup",release);b.addEventListener("pointercancel",release);
   $("menu").append(b);
  }
 }
 function loadOrder(play=false){
  stop();tray={};locked=false;$("order-number").textContent=String(index+1).padStart(2,"0");
  $("order-text").replaceChildren(...Object.entries(q().items).map(([k,n])=>{
   const d=dishes[k],p=document.createElement("p");p.className="order-line";
   p.innerHTML='<span class="qty" aria-hidden="true">'+n+'</span><span>'+orderLine(k,n)+'</span>';p.title=n+" × "+d.en;return p;
  }));
  feedback("What would you like to serve?");$("hint").textContent="Tap a dish on the table to remove one.";
  showTicket();render();if(play&&sound)listen();
 }
 function newShift(play){
  queue=queueFor($("level").value);index=0;served=0;revealed=true;voice=null;loadOrder(play);updateVoice();
 }
 synth?.addEventListener?.("voiceschanged",updateVoice);
 $("listen").addEventListener("click",listen);
 $("show").addEventListener("click",()=>{revealed=!revealed;showTicket();});
 $("sound").addEventListener("click",()=>{sound=!sound;if(!sound)stop();syncSound();});
 backupButton.addEventListener("click",()=>{backup=!backup;voice=null;updateVoice();if(backup)listen();});
 $("clear").addEventListener("click",()=>{tray={};feedback("Table cleared. Try the order again.");render();$("menu").querySelector("button")?.focus();});
 $("level").addEventListener("change",()=>newShift(true));
 function serveOrder(moveFocus){
  if(locked||!sum())return;
  if(correct(q().items,tray)){
   locked=true;served++;
   const complete=served===queue.length;
   cheer(complete);render();
   feedback(complete?"Shift complete!":"Order served! 好叻呀！");
   $("hint").textContent=complete?"All five orders served.":"Your customer got exactly what they asked for.";
   if(moveFocus)$(complete?"feedback":"next").focus({preventScroll:true});
  }else{
   const expected=Object.values(q().items).reduce((a,b)=>a+b,0),count=sum();
   feedback(count<expected?"A little more dim sum, please.":count>expected?"That’s a little too much.":"Right total! Check which dishes you picked.");
   $("hint").textContent="Hear the order again or show the ticket for a hint.";
  }
 }
 // Handle a completed tap directly; keep click for mouse, keyboard and assistive tech.
 const serveButton=$("serve");
 let serveTouch=null,lastServeTouch=-Infinity;
 serveButton.addEventListener("pointerdown",e=>{
  if(e.pointerType==="touch"&&e.isPrimary&&!serveButton.disabled)serveTouch={id:e.pointerId,x:e.clientX,y:e.clientY};
 });
 serveButton.addEventListener("pointercancel",e=>{if(serveTouch?.id===e.pointerId)serveTouch=null;});
 serveButton.addEventListener("pointerup",e=>{
  if(serveTouch?.id!==e.pointerId)return;
  const tap=serveTouch;serveTouch=null;
  const r=serveButton.getBoundingClientRect();
  if(Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>12||e.clientX<r.left-4||e.clientX>r.right+4||e.clientY<r.top-4||e.clientY>r.bottom+4)return;
  lastServeTouch=Date.now();serveOrder(false);
 });
 serveButton.addEventListener("click",e=>{
  if(e.detail>0&&e.pointerType!=="mouse"&&Date.now()-lastServeTouch<600)return;
  serveOrder(e.detail===0);
 });
 $("next").addEventListener("click",()=>{if(!locked||served===queue.length)return;index++;loadOrder(true);$("listen").focus();});
 $("play-again").addEventListener("click",()=>{newShift(true);$("listen").focus();});
 makeMenu();newShift(false);
}
if(typeof module!=="undefined")module.exports={dishes,orders,queueFor,sayOrder,correct,chooseVoice};
if(typeof document!=="undefined")run();
