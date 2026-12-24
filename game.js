/* Aftertide • player, journal and two synchronized chart views. */
(()=>{
'use strict';
const $=s=>document.querySelector(s), A=$('#app'), D=$('#sheet'), S=Story, E=Tide, key=location.search==='?test'?'aftertide.qa':'aftertide.v1';
const num=i=>String(i).padStart(2,'0'), seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ink='#0c2933', ivory='#ffefd5', gold='#ffbd71', blue='#8be6e4', coral='#ff9761';
const lines={
  arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',next:'m9 5 7 7-7 7',
  log:'M12 6C9 4 5 4 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5.3 1.9c-.9.9-2.3 1-2.3 3.2m0 3v.1',
  close:'m5 5 14 14M5 19 19 5',undo:'M9 5 3 11l6 6M4 11h10a6 6 0 0 1 6 6v2',
  retry:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  swap:'M3 7h17l-4-4M21 17H4l4 4',
  hint:'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 21h4',
  pearl:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M8 11q1-3 4-3',
  mark:'M12 2 22 12 12 22 2 12z',check:'M4 12l5 5L20 6',zoom:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  sound:'M3 9h4l5-5v16l-5-5H3zM15 8q4 4 0 8M18 5q7 7 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
  tide:'M2 13h20M5 16.5h14M9 20h6M5 10a7 7 0 0 1 14 0',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
  compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-3 5-5 3 3-5z',
  home:'M2 11l10-8 10 8m-17-2v12h14V9'
};
const icon=(id,w=21)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+lines[id]+'"/></svg>';
const btn=(act,txt,cls='',extra='')=>'<button type="button" data-act="'+act+'" class="'+cls+'" '+extra+'>'+txt+'</button>';
const ib=(act,id,label)=>btn(act,icon(id),'icon','title="'+label+'" aria-label="'+label+'"');
const go=(act,txt,cls='primary')=>btn(act,txt+icon('arrow'),cls);
const para=t=>'<div class="prose"><p>'+t.replace(/\n\n/g,'</p><p>')+'</p></div>';
const item=(a,title,note='',lead='')=>btn(a,lead+'<span>'+title+(note?'<small>'+note+'</small>':'')+'</span>'+icon('next',17),'listitem');
const title=t=>'<div class="label">'+t+'</div>';
const quiet=t=>'<p class="muted">'+t+'</p>';
const fresh=()=>({ch:0,stage:'intro',answers:[],catch:[],track:null});
let save={run:null,archive:0,mem:[],best:{},ends:[],sound:false,backup:null,expert:null},writes=true,toastTimer;
try{
 const data=JSON.parse(localStorage.getItem(key)||'null');
 if(data&&Array.isArray(data.ends)&&Array.isArray(data.mem)&&data.best&&(!data.run||S.chapters[data.run.ch]&&Array.isArray(data.run.catch)&&Array.isArray(data.run.answers)))Object.assign(save,data);
}catch(e){writes=false}
let r=save.run,home=true,expert=false,hint=-1,stack=[],gesture=null,board=null;
const current=()=>S.chapters[r.ch], route=()=>r.answers[r.ch-1]||0;
const count=()=>r?r.catch.filter(Boolean).length:0;
const result=()=>S.ending(r.answers,count());
function toast(s){clearTimeout(toastTimer);$('#toast').textContent=s;toastTimer=setTimeout(()=>$('#toast').textContent='',3100)}
function persist(){
 save.run=r;
 try{localStorage.setItem(key,JSON.stringify(save))}catch(e){if(writes)toast('Storage unavailable. Keep this tab open to continue.');writes=false}
}
function soundButton(){
 return ib('sound',save.sound?'sound':'mute',save.sound?'Mute harbour':'Hear the harbour');
}
function sound(on=false){
 const el=$('#sea');
 if(save.sound&&!document.hidden){el.play().catch(()=>{if(on)toast('Tap the speaker again to hear the harbour.')})}
 else{el.pause();$('#ping').pause()}
}
function ping(){
 if(!save.sound)return;
 let s=$('#ping');s.currentTime=0;s.play().catch(()=>{});
}
document.addEventListener('visibilitychange',()=>sound(false));
const label=(i)=>i===12?'Epilogue':S.chapters[i].place;
function still(ch,n){
 const x=n%3,y=Math.floor(n/3);
 return '<span class="still"><img src="'+num(ch+1)+'.webp" alt="'+label(ch)+' · Scene '+(n+1)+'" style="left:-'+(x*100)+'%;top:-'+(y*100)+'%;--ox:'+((x+.5)*100/3)+'%;--oy:'+((y+.5)*100/3)+'%"></span>';
}
const photo=(ch,n)=>btn('photo:'+ch+':'+n,still(ch,n)+'<span class="zoom">'+icon('zoom',16)+'</span>','photo','aria-label="Enlarge illustration"');
function nav(){
 return '<header class="header">'+btn('home',icon('tide',26)+'AFTERTIDE','brand','aria-label="Title screen"')+'<div class="tools">'+soundButton()+ib('help','help','How to play')+ib('journal','log','Field book')+'</div></header>';
}
function ledger(){
 const x=(r?.answers||[]).slice(0,11);
 return '<div class="ledger"><span>'+icon('mark',14)+' Public '+x.filter(i=>i===0).length+'</span><span>'+icon('mark',14)+' Private '+x.filter(i=>i===1).length+'</span><span>'+icon('pearl',16)+count()+' pearls</span></div>';
}
function cover(){
 const text=r?r.stage==='end'?'Revisit ending':('Continue · Chapter '+num(r.ch+1)):'Begin the crossing';
 return '<section class="screen cover"><div class="hero"></div><header class="header"><div class="tools">'+soundButton()+'</div></header><section class="opening"><div class="eyebrow">'+icon('tide',28)+'Victoria Harbour &nbsp; / &nbsp; Hong Kong</div><h1>AFTERTIDE</h1><p>Nine years after my sister vanished, I heard her voice through the hull.</p>'+go('start',text)+'<div class="coverlinks">'+btn('help',icon('compass',19)+'How to play')+btn('journal',icon('log',19)+'Field book')+'</div>'+(!writes?quiet('Device storage is unavailable. Keep this tab open to play.'):'')+'</section></section>';
}
function story(){
 const c=current(),j=r.ch,v=route(),last=j===11;
 let a='',body='',n=0,meta='',h='',ch=j;
 switch(r.stage){
 case 'intro':
   n=j?(v?2:0):0;
   meta='Chapter '+num(j+1)+' / 12';h=c.title;body=para(c.intro[v]);a=go('chart:0',j?'Survey the water':'Trace the signal');break;
 case 'find':
   n=v?5:4;meta='First return';h=c.place;body=para(c.find[v]);a=go('chart:1','Trace the second signal');break;
 case 'choice':
   n=8;meta=last?'The last passage':'Chart '+num(j+1)+' / 11';h=['The first sheet','Twenty-four outlines','The reference point','A second signature','A runway in rain','A voice on the air','What we inherit','A break in the storm','Below the pier','A seat for Wai','The last sheet','The crossing'][j];
   body=para(c.question)+ledger();
   a=c.choices.map((o,i)=>btn('decide:'+i,'<span>'+o.label+'</span><em>'+o.detail+'</em>'+icon('next',18)+(last?'':'<b>'+o.tag+' chart</b>'),'option')).join('');break;
 case 'result':{
   const id=r.answers[j],o=c.choices[id];n=6+id;meta='Entry '+num(j+1)+' signed';h=o.label;body=para(o.result)+btn('book:'+j,icon('log',19)+'12 field plates unlocked','under');a=go('next',last?'See the ending':'Next · '+S.chapters[j+1].place);break}
 case 'end':{
   const id=result(),end=S.endings[id];n=id;ch=12;meta='Ending '+num(id+1)+' / 08';h=end.title;
   body=para(end.text)+quiet(end.clue);
   a=go('journal:3','Endings · '+save.ends.length+' of 8')+go('rewind:11','Revisit the final decision','secondary')+btn('home','Return to title');break}
 }
 return '<section class="screen story">'+nav()+'<div class="scene">'+photo(ch,n)+'<div class="copy"><div class="label">'+meta+'<span>'+(r.stage==='end'?'AFTERTIDE':c.time)+'</span></div><h2>'+h+'</h2>'+(r.stage==='intro'?'<div class="folio">'+c.place+'</div>':'')+body+'<div class="actions">'+a+'</div></div></div></section>';
}
function stage(id){r.stage=id;r.track=null;home=false;expert=false;render()}
let reel;
function render(){
 clearInterval(reel);
 if(D.open)D.close();stack=[];hint=-1;gesture=null;board=null;
 persist();
 A.innerHTML=home?cover():expert||r.stage==='chart'?work():story();
 if(board)draw();
 else if(!home&&r.stage==='intro'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const ch=r.ch,frames=route()?[2,0,1]:[0,1,2],el=A.querySelector('.photo');
   el.insertAdjacentHTML('beforeend','<span class="framecount">1 / 3</span>');
   let k=0;
   reel=setInterval(()=>{
     if(document.hidden||D.open)return;
     k++;if(k===2)clearInterval(reel);
     el.querySelector('.framecount').textContent=(k+1)+' / 3';
     el.dataset.act='photo:'+ch+':'+frames[k];
     el.querySelector('.still').insertAdjacentHTML('afterend',still(ch,frames[k]));
     el.firstChild.classList.add('outgoing');
     setTimeout(()=>el.querySelector('.outgoing')?.remove(),1050);
   },4500);
 }
 A.focus({preventScroll:true});window.scrollTo(0,0);
}
function challenge(ch,leg){
 const p=E.get(ch+1,leg,leg===2?0:route());
 return {ch,leg,path:[p.start],layer:false};
}
const track=()=>expert?save.expert:r.track;
function work(){
 let t=track(),p=E.get(t.ch+1,t.leg,expert?0:route());
 if(!E.valid(p,t.path)){t.path=[p.start];t.layer=false}
 board=p;
 const name=S.chapters[t.ch].place,first=p.id==='01a',second=p.id==='01b';
 const how=first?'Guide the orange pulse through the gold diamond to the double ring. Tap or drag one point at a time, never diagonally.':
 second?'Gold belongs to Surface. Switch to Echo for the blue diamond. Both charts trace the same route.':
 (p.ordered?'Take the diamonds in order. ':'Collect all diamonds in any order. ')+(p.exact?'Finish on move '+p.exact+'. ':'')+(p.gates.length?'Gates change every two moves.':'Match each diamond’s chart.');
 return '<section class="screen work">'+nav()+'<div class="console"><section class="info"><div class="between">'+title(expert?'Expert · '+num(t.ch+1):'Chapter '+num(t.ch+1)+' &nbsp; / &nbsp; Signal '+(t.leg+1)+' of 2')+(expert?btn('exitExpert','Exit expert','under'):'')+'</div><h2>'+name+'</h2><div class="instruction">'+how+'</div><div class="stepbar" id="stats"></div></section><div class="boardbox"><div id="board" role="application" tabindex="0" aria-label="Sonar chart. Move with the arrow keys. Press space to switch chart, H for a hint and backspace to undo."></div></div><div id="readout"></div><div class="deck"><div id="feedback" role="status"></div><div id="foot"></div></div></div></section>';
}

// The mirrored chart is a playable second coordinate system. All routes
// are saved in surface coordinates, regardless of the active view.
const here=(p,c,layer)=>layer?E.mirror(p,c):c;
const cellChart=(p,c)=>p.echoes.includes(c)?1:p.goals.includes(c)?0:-1;
const wrong=(p,t,c)=>cellChart(p,c)===Number(!t.layer);
function chartSVG(p,t,layer,mini=false){
 const n=p.n,w=100*n,accent=layer?blue:coral,last=t.path.at(-1);
 const dots=c=>{const i=here(p,c,layer);return [50+(i%n)*100,50+100*Math.floor(i/n)]};
 const circle=(r,fill,stroke='none',width=2,extra='')=>'<circle r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" '+extra+'/>';
 const line=(d,s,sw,ext='')=>'<path d="'+d+'" stroke="'+s+'" fill="none" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round" '+ext+'/>';
 const name=mini?'sm':'lg';
 let chart='<svg viewBox="0 0 '+w+' '+w+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="water'+name+'" x2=".7" y2="1"><stop stop-color="'+(layer?'#213854':'#154652')+'"/><stop offset="1" stop-color="'+(layer?'#122a3d':'#0b2a35')+'"/></linearGradient><radialGradient id="pearl'+name+'" cx=".25" cy=".3" r=".75"><stop stop-color="white"/><stop offset=".55" stop-color="#eae5fe"/><stop offset="1" stop-color="#9e9bb7"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#water'+name+')"/>';
 // A fine bathymetric ground around the surveyed hazards.
 if(!mini)for(const c of [...p.rocks,...p.reefs]){
    const [x,y]=dots(c);
    chart+='<g transform="translate('+x+' '+y+')" opacity=".14">'+seq(8,k=>{
      const rad=28+k*10;
      return line(seq(66,i=>{const a=i*Math.PI/32,R=rad*(1+.22*Math.sin(a*3+c)+.06*Math.sin(a*7+k*.18));return (i?'L':'M')+(R*Math.cos(a)*1.25).toFixed(1)+' '+(R*Math.sin(a)).toFixed(1)}),'#b4d8d3',1)
    })+'</g>';
 }
 chart+=seq(n,i=>{const x=50+i*100;return line('M50 '+x+'H'+(w-50)+'M'+x+' 50V'+(w-50),'#9fc6c8',mini?3:1.5,'opacity=".36" stroke-dasharray="3 6"')});
 const route=t.path.map(c=>dots(c).join(' ')).join('L');
 if(t.path.length>1)chart+=line('M'+route,accent,mini?16:11,'opacity=".18"')+line('M'+route,accent,mini?10:5)+line('M'+route,ivory,2,'stroke-dasharray="8 26" class="stream"');
 chart+=seq(n*n,c=>{
   const [x,y]=dots(c),visit=t.path.includes(c),origin=c===p.start,final=c===p.end;
   const rank=p.order.indexOf(c),echo=p.echoes.includes(c),color=echo?blue:gold,gate=p.gates.find(g=>g.cell===c);
   const next=!E.step(p,t.path,c),tag=echo?'Echo':'Surface';
   let s='';
   if(c===hint&&!mini)s+=circle(40,'#fff3c32c','#fff2ad',3,'stroke-dasharray="5 4"');
   if(p.rocks.includes(c)||p.reefs.includes(c)){
      const reef=p.reefs.includes(c);
      s+=circle(23,'#081d28ba',reef?'#6495a4':'#688a91',1.6,reef?'stroke-dasharray="5 4"':'')+
      line('M-8-8 8 8M-8 8 8-8','#a0b5ba',4);
   }else if(rank>=0){
      const ghost=echo!==layer&&!visit;
      s+='<path d="M0-28 28 0 0 28-28 0Z" stroke="'+color+'" stroke-width="3.5" fill="'+(ghost?ink:color)+'" '+(ghost?'stroke-dasharray="6 4"':'')+'/>';
      if(visit)s+=line('M-10 0 -3 7 11-7',ink,4);
      else if(p.ordered)s+='<text text-anchor="middle" y="8" font-family="sans-serif" font-weight="bold" font-size="23" fill="'+(ghost?color:ink)+'">'+(rank+1)+'</text>';
      else s+=circle(6,ghost?color:ink);
   }else if(c===p.pearl){
     s+=circle(21,'none','#e6e0fa',1.5,'stroke-dasharray="2 5"')+circle(14,'url(#pearl'+name+')','#fff6f2',1.5);
     if(visit)s+=line('M-7 0 -2 5 7-5',ink,3);
   }else if(final){
     s+=circle(25,ink,ivory,3)+circle(16,ink,ivory,2)+circle(5,ivory);
   }else if(gate&&!visit){
     const open=E.open(gate,t.path.length),col=open?'#8ef3c0':'#ff997d';
     s+=circle(25,ink,col,2)+line('M-11-11V11M11-11V11'+(open?'':'M-9-7 9 7M9-7-9 7'),col,4);
     s+=seq(4,i=>'<circle cx="'+(i*9-13.5)+'" cy="34" r="3.4" fill="'+(E.open(gate,t.path.length+i)?'#8ef3c0':'#e57968')+'"/>');
   }else if(c!==last){
     if(!mini&&next&&!visit)s+=circle(16,'#9de3db0e','#acdbda85',1.6);
     s+=circle(origin?10:visit?6:mini?8:5,origin?ink:visit?accent:next?'#e2f6ed':'#74999e',origin?accent:'none',3);
   }
   if(last===c){
      if(!mini)s+=circle(27,'none',accent,2,'class="beacon"');
      if(rank>=0||c===p.pearl||final)s+=circle(33,'none',accent,4);
      else s+=circle(22,accent,ink,3)+circle(12,ink)+circle(6,ivory);
   }
   return '<g transform="translate('+x+' '+y+')">'+s+'</g>';
 });
 return chart+'<rect x="1" y="1" width="'+(w-2)+'" height="'+(w-2)+'" rx="17" fill="none" stroke="#aedddc4a" stroke-width="2"/></svg>';
}
function say(s,kind=''){
 const f=$('#feedback');f.className=kind;f.textContent=s;
 if(kind==='warn'){const b=$('#board');b.classList.remove('error');void b.offsetWidth;b.classList.add('error')}
}
function draw(msg,cls=''){
 const p=board,t=track(),s=E.status(p,t.path),a=s.won,dual=!!p.echoes.length;
 const name=t.layer?'Echo':'Surface',other=t.layer?'Surface':'Echo',next=s.next;
 const feedback=()=>{
   if(a)return (s.pearl?'Pearl recovered':'Signal received')+' · '+(s.moves===(s.pearl?p.perfect:p.par)?'Shortest route':s.moves+' moves')+(s.pearl&&!expert?' · Memory unlocked':'');
   if(!E.solve(p,t.path))return 'No passage from here. Undo or ask for a hint.';
   if(s.found===s.total)return 'All markers found. Reach the white double ring'+(p.exact?' on move '+p.exact:'')+'.';
   if(next!==null&&wrong(p,t,next)||p.order.every(c=>t.path.includes(c)||wrong(p,t,c)))return 'Switch to '+other+' to collect '+(next===null?'the remaining markers.':'marker '+(s.found+1)+'.');
   if(p.gates.length)return 'Open bars admit you. The dots show this move and the next three.';
   if(!dual)return s.pearl?'Pearl found. Finish this route to keep it.':'The white pearl is an optional memory. Avoid the crosses.';
   return p.ordered?'Find marker '+(s.found+1)+' on '+name+'.':'Solid diamonds are active. Switch charts for outlines.';
 };
 $('.work').classList.toggle('return',t.layer);
 $('#stats').innerHTML='<span class="metric">'+icon('mark',16)+s.found+' / '+s.total+'</span><span class="metric">'+(p.exact?'Moves '+s.moves+' / '+p.exact:'Moves '+s.moves+' · Par '+p.par)+'</span><span class="metric">'+icon('pearl',17)+(s.pearl?'Found':'Optional')+'</span>';
 $('#board').innerHTML=chartSVG(p,t,t.layer);
 $('#readout').innerHTML=dual&&!a?btn('switch',chartSVG(p,t,!t.layer,true)+'<span><b>'+name+' &nbsp;→&nbsp; Switch to '+other+'</b>'+p.flip+' reflection</span>'+icon('swap'),'switch','aria-label="Switch to '+other+'"'):'';
 let msg2=msg||feedback();
 say(msg2,cls||(a?'win':''));
 const disabled=t.path.length===1?'disabled':'';
 $('#foot').innerHTML=a?'<div class="solved">'+btn('retry',icon('retry',17)+'Retry','secondary')+go('done',expert?'Log crossing':s.pearl?'Read memory':'Continue')+'</div>':
 '<div class="toolrow">'+btn('undo',icon('undo',17)+'Undo','',disabled)+btn('retry',icon('retry',17)+'Reset','',disabled)+btn('hint',icon('hint',17)+'Hint')+btn('legend',icon('help',17)+'Key')+'</div>';
 persist();
}
function step(c,drag=false){
 const t=track(),p=board,b=t.path;
 if(c===b.at(-1)||E.status(p,b).won)return;
 const idx=b.indexOf(c);
 if(idx>=0&&(!drag||idx===b.length-2)){t.path=b.slice(0,idx+1);hint=-1;draw();return}
 const err=E.step(p,b,c);
 if(err){if(!drag)say(err,'warn');return}
 if(wrong(p,t,c)){hint=c;draw('Switch to '+(t.layer?'Surface':'Echo')+' for this diamond. The route will turn with you.','warn');gesture=null;return}
 b.push(c);hint=-1;
 if(p.order.includes(c)||p.pearl===c||c===p.end)ping();
 draw();
}
function flip(){
 const t=track();if(!board.echoes.length||E.status(board,t.path).won)return;
 t.layer=!t.layer;gesture=null;const el=$('#board');el.classList.remove('flip');void el.offsetWidth;el.classList.add('flip');
 draw(hint!==-1?'Follow the ring of light on this chart.':'');
}
function reset(undo){
 let t=track();
 if(undo&&t.path.length>1)t.path.pop();else if(!undo)t.path=[board.start];
 if(!undo)t.layer=false;
 hint=-1;gesture=null;draw();
}
function suggest(pearl){
 let t=track(),h=E.hint(board,t.path,pearl);if(!h)return;
 const undo=t.path.length-h.keep;
 t.path=t.path.slice(0,h.keep);hint=h.cell;
 const flip=wrong(board,t,hint);
 if(flip)t.layer=!t.layer;
 draw((undo?'Rewound '+undo+' moves. ':'')+(flip?'Switched charts. ':'')+'Move to the glowing circle.');
}
function complete(){
 const t=track(),p=board,s=E.status(p,t.path);
 if(!s.won)return;
 const best=save.best[p.id]||{};
 const kind=s.pearl?'pearl':'regular';
 best[kind]=Math.min(best[kind]||Infinity,s.moves);
 save.best[p.id]=best;
 if(expert){expert=false;save.expert=null;home=!r;render();open('journal',2);return}
 const i=2*r.ch+t.leg;
 r.catch[i]=s.pearl;
 if(s.pearl)save.mem[i]=true;
 const next=t.leg?'choice':'find';
 stage(next);
 if(s.pearl)open('memory',i,1);
}
function choose(i){
 r.answers[r.ch]=i;save.archive=Math.max(save.archive,r.ch+1);stage('result');
}
function nextChapter(){
 if(r.ch===11){if(!save.ends.includes(result()))save.ends.push(result());stage('end');return}
 r.ch++;stage('intro');
}
function restore(i){
 save.backup=r;
 r={ch:i,stage:'choice',track:null,answers:r.answers.slice(0,i),catch:r.catch.slice(0,i*2+2)};
 stage('choice');
}
function locate(e){
 const b=$('#board').getBoundingClientRect(),n=board.n;
 const x=(e.clientX-b.left)*n/b.width,y=(e.clientY-b.top)*n/b.height;
 if(x<0||x>=n||y<0||y>=n)return null;
 return {x,y,c:here(board,Math.floor(x)+n*Math.floor(y),track().layer)};
}
A.addEventListener('pointerdown',e=>{
 const el=e.target.closest('#board');
 if(!el||!e.isPrimary||e.button!==0)return;
 e.preventDefault();
 const pos=locate(e);if(!pos)return;
 el.setPointerCapture(e.pointerId);el.focus({preventScroll:true});
 gesture={id:e.pointerId,...pos};step(pos.c);
});
A.addEventListener('pointermove',e=>{
 if(!gesture||e.pointerId!==gesture.id||!board)return;
 const pos=locate(e);if(!pos)return;
 const t=track(),n=board.n;
 if(pos.c===gesture.c)return;
 if(Math.abs(pos.x%1-.5)>.44||Math.abs(pos.y%1-.5)>.44)return;
 gesture.c=pos.c;
 // Fill skipped straight segments on fast swipes, never infer a turn.
 const prev=here(board,t.path.at(-1),t.layer),end=here(board,pos.c,t.layer);
 const dx=end%n-prev%n,dy=Math.floor(end/n)-Math.floor(prev/n);
 if(dx&&dy)return;
 const delta=Math.sign(dx)+n*Math.sign(dy);
 for(let i=prev;gesture&&i!==end;){
   i+=delta;let c=here(board,i,t.layer);step(c,true);if(t.path.at(-1)!==c)break;
 }
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])A.addEventListener(event,()=>gesture=null);
document.addEventListener('keydown',e=>{
 if(D.open||!board||e.altKey||e.metaKey||e.ctrlKey||e.target.closest('button')&&[' ','Enter'].includes(e.key))return;
 const n=board.n,t=track(),d={ArrowUp:-n,ArrowDown:n,ArrowLeft:-1,ArrowRight:1}[e.key];
 if(d){e.preventDefault();const i=here(board,t.path.at(-1),t.layer)+d;if(i>=0&&i<n*n)step(here(board,i,t.layer))}
 else if(e.key===' '){e.preventDefault();flip()}
 else if(e.key==='Backspace'){e.preventDefault();reset(true)}
 else if(e.key.toLowerCase()==='h'&&!E.status(board,t.path).won)open('hint');
});


const about=['You are Lin Wai, a hydrographic surveyor on your last day at work. Your sounder has found a second sea floor under Victoria Harbour.',
 'Trace one continuous line from the orange pulse. Drag through adjacent points, or tap them one at a time. Move horizontally or vertically. Avoid crosses and collect every diamond before reaching the white double ring.',
 'After the first chart, two shorelines share the line. Gold diamonds belong to Surface and blue ones to Echo. When a diamond is dashed, switch charts before entering it. The little chart previews the turn.',
 'Pearls are optional. Recover twelve passenger accounts to give the passengers a vote. Give six of the eleven sheets to one side to put it in charge. Your last decision settles the crossing.'];
const desc=['Begin with a pulse','Stay on the water','Read the reflection','Decide who has a voice'];
function journal(tab){
 const tabs='<div class="tabs">'+['Voyage','People','Expert','Endings'].map((v,i)=>btn('tab:'+i,v,tab===i?'chosen':'')).join('')+'</div>';
 const unlocked=save.archive;
 const head=quiet('Six sheets decide who controls the chart. Twelve pearls give passengers a vote.');
 if(tab===1)return tabs+title('Crew')+'<div class="list">'+S.cast.map((c,i)=>item('cast:'+i,c.name,c.role,still(...[[0,1],[9,4],[0,6],[3,1]][i]))).join('')+'</div>'+title('Passenger accounts · '+save.mem.filter(Boolean).length+' / 24')+(save.mem.some(Boolean)?'<div class="list">'+save.mem.map((m,i)=>m?item('memory:'+i,'Voice '+num(i+1),S.chapters[i>>1].place,icon('pearl')):'').join('')+'</div>':quiet('Collect a pearl and finish the chart to record a witness here.'));
 if(tab===2)return tabs+title('Independent surveys')+quiet('Each signed entry opens an extra crossing. These surveys have their own records and leave the story untouched.')+'<div class="list">'+seq(12,i=>{
    if(i>=unlocked)return locked(i,'Sign entry '+num(i+1));
    const p=E.get(i+1,2),b=save.best[p.id],m=save.expert?.ch===i;
    return item('expert:'+i,(m?'Resume · ':'')+label(i),b?(b.regular?'Best '+b.regular+' moves  ':'')+(b.pearl?'Pearl '+b.pearl+' / '+p.perfect:''):'Par '+p.par+' · Pearl route '+p.perfect,b?icon('check'):no(i));
 })+'</div>';
 if(tab===3)return tabs+title('Crossings · '+save.ends.length+' / 8')+head+'<div class="list">'+S.endings.map((e,i)=>save.ends.includes(i)?item('ending:'+i,e.title,e.clue,still(12,i)):locked(i,save.ends.length?e.clue:'Unknown ending')).join('')+'</div>'+restart();
 return tabs+(r?ledger()+head:quiet('Your charts, illustrations and decisions will be kept here.'))+title('Field notes · '+unlocked*12+' / 144 plates')+'<div class="list">'+seq(12,i=>i<unlocked?item('book:'+i,S.chapters[i].title,label(i)+(r?.answers[i]!=null?' · '+S.chapters[i].choices[r.answers[i]].label:''),still(i,0)):r?.ch===i?item('resume',S.chapters[i].title,'In progress · Resume',still(i,0)):locked(i,'Uncharted'))+'</div>'+restart()+quiet(writes?'Progress saves in this browser on this device.':'Storage is off. Progress lasts only in this tab.');
}
function restart(){
 return (r?go('resume',r.stage==='end'?'View ending':'Resume story'):'')+
 (save.backup?go('restore','Swap to previous voyage','secondary'):'')+(r?btn('new','Start a new voyage','under'):'');
}
const no=i=>'<b class="number">'+num(i+1)+'</b>';
const locked=(i,text)=>'<div class="listitem row muted">'+no(i)+'<span>'+text+'</span>'+icon('lock',16)+'</div>';
const pager=(act,i,n)=>'<div class="byline">'+ib(act+':'+((i+n-1)%n),'back','Previous')+'<span class="small">'+num(i+1)+' / '+num(n)+'</span>'+ib(act+':'+((i+1)%n),'arrow','Next')+'</div>';
function page(key,i=0,j=0){
 let name='',body='',large=false,c=S.chapters[i];
 switch(key){
 case 'help':
   name='How to play';body=desc.map((x,k)=>title(x)+('<p>'+about[k]+'</p>')).join('')+go('legend','Chart key','secondary')+quiet('No timer. Retrace your line or tap a visited point to undo. On a keyboard, use arrows to move, Space to switch, H for hints and Backspace to undo.')+quiet('A fictional harbour. The charts and story are imagined and unsuitable for navigation.')+btn('close','Back to game','secondary');break;
 case 'legend':
   name='Chart key';
   body=title('The route')+para('A pulsing circle marks your position. Connect the diamonds and finish on the double ring. Numbers give the order. Crosses are impassable on both charts.')+title('The reflection')+para('Choose Surface for gold diamonds and Echo for blue. A dashed diamond belongs to the other chart. Switch as often as you like. Each switch reflects your entire line and costs no moves.')+title('Pearls and par')+para('A white pearl holds a memory. Take a detour to collect it. Par is the shortest ordinary route. A fixed move count means you must arrive on that exact move.')+title('Gates')+para('Two green bars are open. Crossed coral bars are closed. The four dots underneath forecast entry on the next four moves, starting on the left. A chart switch leaves them unchanged.')+btn('close','Back to game','secondary');break;
 case 'hint':
   name='A bearing';body=title('Survey note')+para(board.tip)+quiet('Show one move. If this route is blocked, the hint will undo only the steps needed to find a way through.')+go('show:0','Hint toward the receiver')+go('show:1','Hint with the pearl','secondary');break;
 case 'journal':
   name='Field book';body=journal(i);break;
 case 'cast':{
   const person=S.cast[i];name=person.name;body=still(...[[0,1],[9,4],[0,6],[3,1]][i])+title(person.role)+para(person.bio);break}
 case 'book':{
   const a=r?.answers[i];name=c.place;
   const best=[0,1].map(k=>{const p=E.get(i+1,k,r?.answers[i-1]||0),b=save.best[p.id];if(!b)return '';return 'Signal '+(k+1)+' · '+[b.regular?'Best '+b.regular+' / Par '+p.par:'',b.pearl?'Pearl '+b.pearl+' / '+p.perfect:''].filter(Boolean).join(' · ')}).filter(Boolean);
   body=title('Entry '+num(i+1))+ '<h3>'+c.title+'</h3>'+(a!=null?para(c.choices[a].result)+quiet(best.join('  •  '))+go('rewind:'+i,'Change this decision','secondary'):'')+go('expert:'+i,'Expert crossing')+
   title('Scene gallery')+'<div class="twocol">'+seq(9,k=>btn('gallery:'+i+':'+k,still(i,k),'','aria-label="Scene '+(k+1)+'"'))+'</div>'+title('Survey plates')+'<div class="twocol">'+seq(12,k=>{const m=Plates.get(12*i+k);return btn('plate:'+i+':'+k,m.svg+m.title)})+'</div>';break}
 case 'plate':{
   const m=Plates.get(12*i+j);large=true;name='Survey plate';body='<div class="print">'+m.svg+'</div>'+pager('plate:'+i,j,12)+'<h3>'+m.title+'</h3>'+para(m.note);break}
 case 'gallery':
   large=true;name=label(i);body=still(i,j)+pager('gallery:'+i,j,9);break;
 case 'photo':
   large=true;name=label(i);body=still(i,j)+btn('close','Return to the story');break;
 case 'memory':
   name='Voice '+num(i+1)+' / 24';body=still(i>>1,i%2?5:3)+title(S.chapters[i>>1].place)+para(S.chapters[i>>1].memories[i%2])+(j?quiet(count()>=12?'The passengers have a vote.':(12-count())+' more '+(count()===11?'voice':'voices')+' for a passenger vote.')+go('close','Continue'):'');break;
 case 'ending':
   name='Ending '+num(i+1);body=still(12,i)+'<h3>'+S.endings[i].title+'</h3>'+para(S.endings[i].text)+quiet(S.endings[i].clue);break;
 case 'rewind':
   name='Return to entry '+num(i+1)+'?';body=para('Decide again at '+label(i)+'. Keep your pearls up to that decision and your full collection. This voyage replaces the previous backup. You can swap back in the field book.')+go('branch:'+i,'Revisit the choice')+btn('close','Cancel');break;
 case 'new':
   name='Start again?';body=para('Begin with a blank chart. Keep your unlocked endings, plates, records and memories. Your current voyage replaces the last backup.')+go('begin','Begin again')+btn('close','Cancel');break;
 case 'replaceExpert':
   name='Change crossing?';body=para('This starts a fresh expert crossing. Your unfinished expert line will be cleared. The story stays where you left it.')+go('changeExpert:'+i,'Start crossing')+btn('close','Cancel');break;
 }
 D.className=large?'picture':'';
 D.innerHTML='<div class="modalhead">'+(stack.length>1?ib('back','back','Previous page'):'')+'<h2>'+name+'</h2>'+ib('close','close','Close')+'</div><div class="contents">'+body+'</div>';
 if(!D.open)D.showModal();D.scrollTop=0;
}
function open(...args){
 if(D.open&&stack.length)stack.at(-1).y=D.scrollTop;
 stack.push({args});page(...args);
}
function replace(...args){stack.pop();open(...args)}
function close(){D.close();stack=[]}
D.addEventListener('click',e=>{if(e.target===D){
 const b=D.getBoundingClientRect();if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)close();
}});
D.addEventListener('cancel',()=>stack=[]);
D.addEventListener('touchstart',e=>{if(e.touches.length===1)D.sx=e.touches[0].clientX},{passive:true});
D.addEventListener('touchend',e=>{
 const d=e.changedTouches[0].clientX-D.sx;
 if(Math.abs(d)>60&&e.target.closest('.still,.print'))D.querySelectorAll('.byline button')[d<0?1:0]?.click();
},{passive:true});
function startExpert(i){
 if(save.expert?.ch!==i)save.expert=challenge(i,2);
 home=false;expert=true;render();
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-act]');if(!button||button.disabled)return;
 const [act,x,y]=button.dataset.act.split(':'),i=Number(x)||0,j=Number(y)||0;
 switch(act){
 case 'sound':save.sound=!save.sound;persist();sound(true);button.outerHTML=soundButton();break;
 case 'home':home=true;expert=false;render();break;
 case 'begin':save.backup=r;r=null;
 // falls through
 case 'start':case 'resume':if(!r)r=fresh();expert=false;home=false;sound();render();break;
 case 'chart':r.stage='chart';r.track=challenge(r.ch,i);render();break;
 case 'switch':flip();break;
 case 'undo':reset(true);break;
 case 'retry':reset(false);break;
 case 'show':close();suggest(!!i);break;
 case 'done':complete();break;
 case 'decide':choose(i);break;
 case 'next':nextChapter();break;
 case 'close':close();break;
 case 'back':stack.pop();page(...stack.at(-1).args);D.scrollTop=stack.at(-1).y||0;break;
 case 'tab':replace('journal',i);break;
 case 'expert':
   if(save.expert&&save.expert.ch!==i&&save.expert.path.length>1)open('replaceExpert',i);
   else startExpert(i);break;
 case 'changeExpert':startExpert(i);break;
 case 'exitExpert':expert=false;home=!r;render();open('journal',2);break;
 case 'branch':restore(i);break;
 case 'restore':[r,save.backup]=[save.backup,r];home=false;expert=false;render();break;
 case 'gallery':case 'plate':if(stack.at(-1)?.args[0]===act)replace(act,i,j);else open(act,i,j);break;
 case 'photo':case 'book':case 'journal':case 'cast':case 'memory':case 'ending':case 'help':case 'legend':case 'hint':case 'rewind':case 'new':open(act,i,j);break;
 }
});
render();
})();
