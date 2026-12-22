'use strict';
const $=id=>document.getElementById(id),PV='#1b2f55',K='#222';
const KEY='zim10last_v1';let A={q1:false,q2:false,q3:false},quer=false;
try{A=Object.assign(A,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(A));}catch(e){}};
let ver='pro',st=1,sub='g',deg=30,wl=true,step=1,quiz=null;
const seen=new Set(['g']);
/* ---------- Zeichnung ---------- */
function arrow(x1,y1,x2,y2,c,w=8,h=20){const a=Math.atan2(y2-y1,x2-x1),bx=x2-h*Math.cos(a),by=y2-h*Math.sin(a),n=[-Math.sin(a)*h*.55,Math.cos(a)*h*.55];
 return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="${w}"/><polygon points="${x2},${y2} ${bx+n[0]},${by+n[1]} ${bx-n[0]},${by-n[1]}" fill="${c}"/>`;}
function txt(x,y,t,c=K,s=34,a='middle'){return `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${c}" text-anchor="${a}">${t}</text>`;}
function rafter(){
 const a=deg*Math.PI/180,c=Math.cos(a),si=Math.sin(a),L=250,P=[500,430],y=x=>P[1]-(x-P[0])*Math.tan(a);
 const T=quer?[P[0]-L*si,P[1]-L*c]:[P[0],P[1]-L], Q=quer?[T[0],P[1]]:[T[0]+L*c*si,T[1]+L*c*c];
 let s=`<polygon points="220,${y(220)} 780,${y(780)} 780,${y(780)+44} 220,${y(220)+44}" fill="#d9a866" stroke="${K}" stroke-width="3"/>`;
 s+=arrow(...T,...Q,'#1d57c4')+arrow(...Q,...P,'#1d57c4')+arrow(...T,...P,K,12,32);
 s+=quer?txt(T[0]-20,(T[1]+P[1])/2,'senkrecht','#1d57c4',30,'end')+txt((Q[0]+P[0])/2,P[1]+70,'waagrecht','#1d57c4',30)
   :txt(Q[0]+25,(T[1]+Q[1])/2,'quer','#1d57c4',32,'start')+txt(Q[0]+25,(Q[1]+P[1])/2+20,'längs','#1d57c4',32,'start');
 return `<svg viewBox="100 80 800 620" role="img" aria-label="Kraft am Sparren in zwei Teile zerlegt" font-family="system-ui,sans-serif">${s}</svg>`;
}
function scene(){
 if(st===4)return rafter();
 const d=st===2&&sub==='s'?deg:st===2&&sub==='w'?deg:30,t=Math.tan(d*Math.PI/180),hr=230;
 const ridge=470-hr*t-20, ry=x=>ridge+Math.abs(x-500)*t;
 const L=230,R=770,top=Math.min(ridge-230,0),mir=st===2&&sub==='w'&&!wl;
 const poly=(p,f,o=K,w=3)=>`<polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="${f}" stroke="${o}" stroke-width="${w}"/>`;
 const hi=i=>st===3&&step===i?'#ffd63c':null;
 let s=`<line x1="100" y1="680" x2="900" y2="680" stroke="${hi(6)||K}" stroke-width="${hi(6)?22:6}"/>`;
 s+=poly([[300,ry(300)],[500,ridge],[700,ry(700)],[700,650],[300,650]],'#f1e6d0');
 if(hi(5))s+=`<rect x="300" y="${ry(300)}" width="34" height="${650-ry(300)}" fill="#ffd63c" stroke="${K}" stroke-width="3"/><rect x="666" y="${ry(700)}" width="34" height="${650-ry(700)}" fill="#ffd63c" stroke="${K}" stroke-width="3"/>`;
 s+=`<rect x="290" y="650" width="420" height="30" fill="${hi(6)||'#9aa0a6'}" stroke="${K}" stroke-width="3"/>`;
 s+=poly([[L,ry(L)],[500,ridge],[R,ry(R)],[R,ry(R)+28],[500,ridge+28],[L,ry(L)+28]],hi(3)||(st===3&&step!==1?'#d9a866':'#c25b3b'));
 if(st===3)s+=`<polyline points="${L},${ry(L)-6} 500,${ridge-6} ${R},${ry(R)-6}" fill="none" stroke="${hi(2)||'#8a5a2b'}" stroke-width="${hi(2)?16:8}" stroke-dasharray="14 26"/>`;
 if(st===3&&step===1)s+=`<polyline points="${L},${ry(L)-20} 500,${ridge-20} ${R},${ry(R)-20}" fill="none" stroke="#ffd63c" stroke-width="18"/>`;
 for(const [x,y] of[[500,ridge+46],[320,ry(320)+40],[680,ry(680)+40]])s+=`<rect x="${x-18}" y="${y-18}" width="36" height="36" fill="${hi(4)||'#d9a866'}" stroke="${K}" stroke-width="3"/>`;
 const pv=st!==2||sub==='g';
 if(pv)s+=poly([[555,ry(555)-8],[725,ry(725)-8],[725,ry(725)-28],[555,ry(555)-28]],PV,'#9db4d8',2)+txt(690,ry(690)-55,'PV',PV,30);
 let l='';
 if(st===1){for(const x of[355,440,560,645])l+=arrow(x,ry(x)+36,x,ry(x)+125,K);l+=txt(500,610,'G Eigengewicht mit PV');}
 if(st===2&&sub==='s'){const f=deg<=30?1:Math.max(0,(60-deg)/30),xs=[280,370,460,540,630,720];
  for(const x of xs){const len=170*f;if(len>25)l+=arrow(x,ry(x)-14-len,x,ry(x)-14,'#1d57c4');}
  l+=txt(500,ridge-(f?200:60),f===1?'Schnee: volle Last':f===0?'Schnee rutscht ab':'Schnee: nur ein Teil bleibt','#1d57c4');}
 if(st===2&&sub==='w'){const a=d*Math.PI/180,nx=Math.sin(a),ny=Math.cos(a),press=deg>=25;
  for(const x of[260,340]){const y=ry(x)-4;l+=press?arrow(x-nx*100,y-ny*100,x,y,'#00808f'):arrow(x,y-24,x-nx*100,y-24-ny*100,'#c80000');}
  for(const x of[660,740]){const y=ry(x)-28;l+=arrow(x,y,x+nx*100,y-ny*100,'#c80000');}
  l+=arrow(20,560,150,560,'#667',12,28)+txt(20,535,'Wind','#667',32,'start');
  if(mir){s=`<g transform="translate(1000 0) scale(-1 1)">${s}${l.replace(/<text[^>]*>[^<]*<\/text>/g,'')}</g>`;l=txt(980,535,'Wind','#667',32,'end');}
  const t1=txt(mir?850:150,ry(250)-135,press?'Druck':'Sog',press?'#00808f':'#c80000'),t2=txt(mir?150:850,ry(750)-135,'Sog','#c80000');l+=t1+t2;}
 if(st===2&&sub==='m'){const x=400,y=ry(400)-4,c='#7a2fa0';
  l+=`<g stroke="${c}" stroke-width="7" fill="none"><circle cx="${x}" cy="${y-100}" r="14"/><path d="M${x} ${y-86}V${y-45}L${x-18} ${y}M${x} ${y-45}L${x+18} ${y-15}M${x-22} ${y-68}H${x+22}"/></g>`+arrow(470,ry(470)-110,470,ry(470)-8,c)+txt(330,y-135,'1 kN ≈ 100 kg',c);}
 const y0=Math.min(ridge-250,120);
 return `<svg viewBox="0 ${y0} 1000 ${710-y0}" role="img" aria-label="Schnitt durch das Satteldach" font-family="system-ui,sans-serif">${s}${l}</svg>`;
}
/* ---------- Texte: je Thema [Gesellen: [[Überschrift,Text]], Kompakt] ---------- */
const I={
 g:{h:'Eigengewicht (G)',pro:[['Was gehört dazu?','Alles, was fest zum Dach gehört. Deckung, Lattung und Konterlattung, Sparren, Dämmung, Schalung. Eine fest montierte PV-Anlage zählt dazu.'],['Wie lange?','Immer. Deshalb heißt es ständige Last.'],['Richtung','Senkrecht nach unten.'],['Wovon hängt die Größe ab?','Vom Aufbau und von den Baustoffen. Ein schwerer Aufbau bringt mehr Last.'],['🔨 Werkstatt','Kommt nachträglich etwas Schweres aufs Dach, muss vorher geprüft werden, ob das Dach reicht.']],
  kurz:[['Was?','Alle festen Teile vom Dach. Auch die PV-Anlage.'],['Wie lange?','Immer. Ständige Last.'],['Richtung','Nach unten.'],['Größe','Hängt vom Aufbau und vom Material ab.']]},
 s:{h:'Schnee (S)',pro:[['Wie lange?','Nur im Winter. Deshalb heißt es veränderliche Last.'],['Richtung','Senkrecht nach unten.'],['Wovon hängt die Größe ab?','Vom Standort (Schneelastzone und Höhe über dem Meer) und von der Dachneigung. Je steiler, desto weniger bleibt liegen. Schieb den Regler.'],['🔨 Werkstatt','Bis 30° rechnet man mit der vollen Last, ab 60° mit keiner. Das gilt, wenn der Schnee abrutschen kann. Nasser Schnee ist viel schwerer als Pulverschnee.']],
  kurz:[['Wie lange?','Nur manchmal. Veränderliche Last.'],['Richtung','Nach unten.'],['Größe','Hängt vom Ort und von der Neigung ab. Steil bedeutet weniger Schnee.']]},
 w:{h:'Wind (W)',pro:[['Wie lange?','Nur manchmal. Veränderliche Last.'],['Richtung','Rechtwinklig (quer) auf die Dachfläche. Er drückt (Druck) oder er zieht (Sog). Wechsle die Windrichtung.'],['Wovon hängt die Größe ab?','Von der Windzone, der Gebäudehöhe, der Dachform und der Neigung. An Rändern und Ecken zieht er am stärksten.'],['Flaches Dach','Dann zieht der Wind auf beiden Seiten. Stell den Regler flach.'],['🔨 Werkstatt','Gegen den Sog klammern wir die Ziegel und verankern Sparren, Pfetten und Wände miteinander. Sonst hebt der Wind Ziegel oder Teile vom Dachstuhl ab.']],
  kurz:[['Wie lange?','Manchmal. Veränderliche Last.'],['Richtung','Quer auf das Dach. Druck oder Sog.'],['Größe','Hängt von Ort, Höhe, Form und Neigung ab. Am Rand am stärksten.'],['Schutz','Ziegel klammern. Holz gut verankern. Sonst fliegt etwas weg.']]},
 v:{h:'Ständig oder veränderlich?',pro:[['Warum unterscheiden wir?','Die Statik rechnet beide Arten verschieden.'],['Wie genau kennen wir die Größe?','Das Eigengewicht kennen wir ziemlich genau aus Baustoffen und Maßen. Schnee, Wind und Menschen schwanken stark.'],['Sicherheitsfaktor','Ständige Lasten werden mit 1,35 vergrößert, veränderliche mit 1,5. Was unsicherer ist, bekommt mehr Zuschlag.'],['Dauer und Holz','Unter Dauerlast gibt Holz langsam nach und biegt sich mit der Zeit mehr durch. Kurze Lasten verträgt es besser.'],['🔨 Gegen den Sog','Das Eigengewicht drückt nach unten und hält gegen den Sog. Ein offener oder leichter Dachstuhl hat wenig davon und muss gut verankert sein.']],
  kurz:[['Ständig','Immer da. Größe gut bekannt. Faktor 1,35.'],['Veränderlich','Kommt und geht. Größe schwankt. Faktor 1,5.'],['Holz','Lange Last: Holz biegt sich mit der Zeit mehr. Kurze Last verträgt es besser.'],['Sog','Schweres Dach hält besser dagegen. Offenen Dachstuhl gut verankern.']]},
 m:{h:'Mensch auf dem Dach',pro:[['Wie lange?','Nur wenn jemand oben ist. Veränderliche Last.'],['Richtung','Senkrecht nach unten.'],['Wie groß?','Gerechnet wird mit 1 kN, das sind etwa 100 kg. Diese Last wird dort angesetzt, wo sie am ungünstigsten wirkt.'],['🔨 Werkstatt','Beim Richten und bei der Montage stehen wir selbst oben.']],
  kurz:[['Wie lange?','Manchmal. Veränderliche Last.'],['Richtung','Nach unten.'],['Wie groß?','1 kN, etwa 100 kg. An der schlechtesten Stelle.']]}
};
const WAY=[['Dachdeckung und PV','Hier liegt der Schnee und hier greift der Wind an. Die PV-Haken sind durch die Deckung an den Sparren befestigt.'],['Lattung und Konterlattung','Die Latten tragen die Ziegel und geben die Last an die Sparren.'],['Sparren','Die Sparren sammeln die Last der Latten und bringen sie zu den Pfetten.'],['Pfetten','First- und Fußpfetten tragen die Sparren.'],['Wände und Stützen','Die Pfetten liegen auf Wänden oder Stützen auf.'],['Fundament und Baugrund','Am Ende kommt jede Last im Boden an.']];
/* ---------- Tests: richtige Antwort steht an erster Stelle, wird gemischt ---------- */
const Q={
 1:[['Was zählt zum Eigengewicht?',['Lattung, Ziegel und PV-Anlage','Schnee, der lange liegt','Der Dachdecker beim Arbeiten']],['Eigengewicht ist eine …',['ständige Last','veränderliche Last']],['In welche Richtung wirkt das Eigengewicht?',['senkrecht nach unten','quer zur Dachfläche','waagrecht']]],
 2:[['Welche Lasten sind veränderlich?',['Schnee, Wind, Mensch','Schnee, Ziegel, Wind','nur der Schnee']],['Das Dach wird steiler als 30°. Was passiert mit der Schneelast?',['Sie wird kleiner.','Sie wird größer.','Sie bleibt immer gleich.']],['Satteldach mit 30°. Der Wind kommt von links. Was wirkt rechts?',['Sog','Druck','gar nichts']],['Wie wirkt der Wind auf die Dachfläche?',['quer zur Fläche, als Druck oder Sog','immer senkrecht nach unten','nur waagrecht auf die Wand']],['Welche Last bekommt in der Statik den größeren Sicherheitsfaktor?',['die veränderliche','die ständige','beide den gleichen']],['Mit wie viel rechnet man für einen Menschen auf dem Dach?',['1 kN, etwa 100 kg','1 kg','100 g']]]
};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function startQuiz(){quiz=st===3?{got:0,opts:shuffle(WAY.map((w,i)=>i))}:{list:shuffle(Q[st].map((q,i)=>i)),i:0};render();window.scrollTo(0,0);}
function done(){A['q'+st]=true;store();quiz=null;tabs();
 $('info').innerHTML=st<3?`<h2>Test geschafft 🎉</h2><p>Trage jetzt ein, was du weißt.</p><button class="go" id="nx">Weiter zu Teil ${st+1}</button>`
  :`<h2>Test geschafft 🎉</h2><p>Trage den Lastweg ein. Teil 4 brauchst du für die letzte Seite.</p><button class="go" id="nx">Weiter zu Teil 4</button>`;
 const b=$('nx');if(b)b.onclick=()=>setStation(st+1);$('ctl').innerHTML='';}
function renderQuiz(){
 const el=$('info');$('ctl').innerHTML='';$('view').innerHTML='';
 if(st===3){const q=quiz;el.innerHTML=`<h2>Der Lastweg</h2><p>Tippe die Bauteile in der Reihenfolge an, in der die Last nach unten wandert.</p><ol style="padding-left:24px">${WAY.slice(0,q.got).map(w=>`<li>${w[0]}</li>`).join('')}</ol><div class="opts">${q.opts.filter(i=>i>=q.got).map(i=>`<button data-i="${i}">${WAY[i][0]}</button>`).join('')}</div><p id="fb"></p>`;
  el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(+b.dataset.i===q.got){q.got++;if(q.got===WAY.length){done();return;}renderQuiz();}else{$('fb').className='bad';$('fb').textContent='Noch nicht. Was trägt dieses Bauteil und worauf liegt es?';}});return;}
 const n=quiz.list[quiz.i],[q,o]=Q[st][n],mix=shuffle(o.map((t,i)=>i));
 el.innerHTML=`<h2>${q}</h2><div class="opts">${mix.map(i=>`<button data-i="${i}">${o[i]}</button>`).join('')}</div><p id="fb"></p><p>Noch ${quiz.list.length-quiz.i} offen.</p>`;
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const good=b.dataset.i==='0';el.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);
  if(!good)quiz.list.push(n);$('fb').className=good?'good':'bad';$('fb').textContent=good?'✅ Richtig':'❌ Richtig ist: '+o[0]+'. Die Frage kommt noch einmal.';
  const w=document.createElement('button');w.className='go';w.textContent='Weiter';w.onclick=()=>{quiz.i++;if(quiz.i<quiz.list.length)renderQuiz();else done();};$('fb').after(w);});
}
/* ---------- Ansicht ---------- */
function render(){
 if(quiz){renderQuiz();return;}
 $('view').innerHTML=scene();
 const c=$('ctl'),el=$('info');c.innerHTML='';
 if(st===2){c.innerHTML=`<div class="row">${[['s','❄️ Schnee'],['w','💨 Wind'],['m','🧍 Mensch'],['v','⚖️ Unterschied']].map(([k,t])=>`<button data-k="${k}" class="${sub===k?'on':''}">${t}${seen.has(k)?' ✓':''}</button>`).join('')}</div>`
   +(sub==='s'||sub==='w'?`<label for="deg">Dachneigung <b id="dv">${deg}°</b></label><input id="deg" type="range" min="10" max="65" value="${deg}">`:'')
   +(sub==='w'?'<div class="row"><button id="dir">Windrichtung wechseln</button></div>':'');
  c.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{sub=b.dataset.k;seen.add(sub);if(sub!=='s'&&sub!=='w')deg=30;render();});
  const r=$('deg');if(r)r.oninput=()=>{deg=+r.value;$('dv').textContent=deg+'°';$('view').innerHTML=scene();};
  const d=$('dir');if(d)d.onclick=()=>{wl=!wl;$('view').innerHTML=scene();};}
 if(st===3){const w=WAY[step-1];el.innerHTML=`<h2>${step}. ${w[0]}</h2><p>${w[1]}</p><div class="row"><button id="pr">◀ zurück</button><button id="nxs">weiter nach unten ▶</button></div>${step===6?`<button class="go" id="t">${A.q3?'Test wiederholen':'Jetzt testen'}</button>`:''}`;
  $('pr').onclick=()=>{step=Math.max(1,step-1);render();};$('nxs').onclick=()=>{step=Math.min(6,step+1);render();};}
 else if(st===4){c.innerHTML=`<div class="row"><button id="qa" class="${quer?'':'on'}">A senkrecht</button><button id="qb" class="${quer?'on':''}">B rechtwinklig</button></div><label for="deg">Dachneigung <b id="dv">${deg}°</b></label><input id="deg" type="range" min="10" max="50" value="${deg}">`;
  el.innerHTML=(quer?'<h2>Kraft rechtwinklig zum Dach</h2><p>So wirkt der Wind. Die ganze Kraft biegt den Sparren.</p><p>Vom Boden aus gesehen hat sie zwei Teile. Ein Teil wirkt <b>senkrecht</b>, ein Teil <b>waagrecht</b>. Die waagrechte Kraft müssen Verankerung, Decke und Wände aufnehmen.</p>'
   :'<h2>Kraft senkrecht von oben</h2><p>So wirken Eigengewicht, Schnee und Mensch. Der Sparren liegt schräg, deshalb teilt sich die Kraft.</p><p>Der Teil <b>quer</b> biegt den Sparren. Der Teil <b>längs</b> schiebt am Sparren nach unten. Die Klaue an der Pfette muss ihn halten.</p>')
   +'<p class="tip">Stell die Neigung um. Welcher Teil wird größer? Auf dem Blatt zeichnest du beide Teile bei 30° und misst sie.</p>';
  $('qa').onclick=()=>{quer=false;render();};$('qb').onclick=()=>{quer=true;render();};
  $('deg').oninput=e=>{deg=+e.target.value;$('dv').textContent=deg+'°';$('view').innerHTML=scene();};}
 else{const d=I[st===1?'g':sub],all=st===1||['s','w','m','v'].every(k=>seen.has(k));
  el.innerHTML=`<h2>${d.h}</h2>`+d[ver].map(([h,t])=>`<h3>${h}</h3><p>${t}</p>`).join('')
   +(all?`<button class="go" id="t">${A['q'+st]?'Test wiederholen':'Jetzt testen'}</button>`:'<p class="tip">Schau dir alle vier Knöpfe an. Dann kommt der Test.</p>');}
 const t=$('t');if(t)t.onclick=startQuiz;
}
const open_=n=>n===1||(n===2&&A.q1)||(n===3&&A.q2)||(n===4&&A.q3);
function tabs(){document.querySelectorAll('nav button').forEach(b=>{const n=+b.dataset.s;b.classList.toggle('locked',!open_(n));b.classList.toggle('on',n===st);});}
function setStation(n){quiz=null;st=n;if(n===2){sub='s';seen.add('s');}deg=30;step=1;tabs();render();window.scrollTo(0,0);}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{const n=+b.dataset.s;if(open_(n))setStation(n);else alert('Erst den Test im Teil davor schaffen.');});
function setVer(v){ver=v;$('ver').textContent=v==='pro'?'Zur Kompakt-Version':'Zur Gesellen-Version';if(!quiz)render();}
$('ver').onclick=()=>setVer(ver==='pro'?'kurz':'pro');
document.querySelectorAll('#start button').forEach(b=>b.onclick=()=>{$('start').classList.add('hidden');setVer(b.dataset.v);setStation(1);});
setVer('pro');setStation(1);
