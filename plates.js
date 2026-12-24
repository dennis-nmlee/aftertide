/* AFTERTIDE • Wai's field plates. Standalone original SVG illustrations.
   These are fictional observations at arbitrary scales, never charts for navigation. */
(function(root){
'use strict';
const blue='#193e50', red='#aa402c', cream='#f8efd8', sky='#b8cfc5', mist='#dce0cb', deep='#517e82', jade='#85aca9', gold='#e7b779';
const pi=Math.PI, {sin,cos,exp,atan2,hypot}=Math;
const n=x=>Math.round(x*10)/10, pt=(x,y)=>n(x)+','+n(y);
const seq=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
const coords=(k,f)=>Array.from({length:k},(_,i)=>pt(...f(i))).join(' ');
const stroke=(c,w)=>' stroke="'+c+'" stroke-width="'+w+'"';
const path=(d,c=blue,w=2,f='none',more='')=>'<path d="'+d+'" fill="'+f+'"'+stroke(c,w)+' '+more+'/>';
const l=(x,y,u,v,c=blue,w=2,opt)=>path('M'+pt(x,y)+'L'+pt(u,v),c,w,'none',opt);
const box=(x,y,w,h,f=cream,c=blue,a=2)=>'<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+f+'"'+stroke(c,a)+'/>';
const dot=(x,y,r,f=cream,c=blue,a=2)=>'<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r)+'" fill="'+f+'"'+stroke(c,a)+'/>';
const polygon=(d,f=cream,c=blue,w=2)=>path('M'+d+'Z',c,w,f);
const group=(t,body)=>'<g transform="'+t+'">'+body+'</g>';
const shift=(x,y,body,k=1,rot=0)=>group('translate('+pt(x,y)+') scale('+k+') rotate('+rot+')',body);
const turn=(a,x,y,body)=>group('rotate('+a+' '+pt(x,y)+')',body);
const dash='stroke-dasharray="9 7"';
const disk=(x,y,r=6,c=red)=>dot(x,y,r,c,cream,2);
const target=(x,y,k=1)=>shift(x,y,dot(0,0,15,cream,red,2)+l(-22,0,22,0,red)+l(0,22,0,-22,red)+disk(0,0,7),k);
const star=(x,y,r,c=blue)=>polygon(coords(8,i=>[x+sin(i*pi/4)*(i%2?r/5:r),y+cos(i*pi/4)*(i%2?r/5:r)]),c,c,1);
const lines=(x,y,w,count,dy=6,c=blue,a=1)=>path(seq(count,i=>'M'+pt(x,y+i*dy)+'h'+w),c,a);
const sea=(y,k=0)=>box(0,y,600,400-y,sky,sky,0)+path(seq(18,i=>'M0 '+(y+i*7)+'h600'),deep,.9)+
  path(seq(38,i=>'M'+pt((i*109+k*47)%640-40,y+5+((i*17+k)%107))+'h'+(12+i%6*10)),cream,2.5);
const beams=(x,y,w,h,k,c=blue)=>path('M'+pt(x,y)+' '+coords(k*2,i=>[x+w*(i+1)/(k*2),y+(1-i%2)*h]),c,1.9);
const markBoat=(x,y,deg=0,k=1)=>shift(x,y,path('M-8 14 Q-13 -5 0 -22 Q13 -5 8 14Z',blue,2.3,cream)+box(-5,-6,10,13,red,red),k,deg);
const wave=(x,a,w)=>exp(-(((x-a)/w)**2));
const profile=(fn,step=5)=>'M'+coords(1+600/step,i=>[i*step,fn(i*step)]);
const fillDown=(fn,f,c=blue,w=2,step=5)=>path(profile(fn,step)+'V410H0Z',c,w,f);

// I. Depth contours. Major and minor lines come from nested deformations of a sounding basin.
function relief(j,{cut,etch}){
 const [title,note]=[
  ['The channel within','The pale tongue is the last bit of bank between the two hollows.'],
  ['Under the turning pool','A round pocket of deep water sits where the old tugs used to turn.'],
  ['The seam','Three isolated lows fall on a line that the surface gives away at low tide.'],
  ['A sloping floor','On the steep side of the bank I can cover four contours in a boat length.'],
  ['The hinge','Halfway across the basin the channel bends towards open water.'],
  ['Pilot’s elbow','The shoulder bulging from the east forced us to turn early.'],
  ['Finger basins','I could almost fit the teeth of my comb between these narrow cuts.'],
  ['Two soundings apart','The deepest patch lies a little south of the basin I drew last winter.'],
  ['A deep crossing','Two long trenches nearly meet under the ferry lane.'],
  ['Borrow pits','The gravel scows left four dark thumbprints on the old chart.'],
  ['Flooded gully','A valley on the land survey can still be followed a long way offshore.'],
  ['The last hollow','On the last pass the instrument traced a bowl beneath the mooring.']
 ][j];
 const lists=[
 [[108,177,192,83,-43],[459,226,185,112,-33]],
 [[333,174,188,173,5],[23,365,118,75,30]],
 [[81,335,112,104,-28],[300,190,128,102,-22],[504,35,96,83,-42]],
 [[172,182,352,132,20]],
 [[160,245,181,119,25],[470,195,200,83,-57]],
 [[368,281,317,125,23],[118,27,181,62,29]],
 [[66,144,270,55,-85],[192,193,251,50,-87],[345,263,234,78,-89],[504,148,232,62,-87]],
 [[302,188,299,162,-8]],
 [[166,170,280,80,-55],[432,244,254,85,47]],
 [[129,90,84,105,7],[339,77,128,67,12],[245,305,136,101,6],[480,256,83,119,13]],
 [[289,183,427,98,-31]],
 [[358,159,229,211,-28]]
 ];
 let b=box(-1,-1,602,402,cream,'none')+box(0,0,600,400,etch,'none');
 b+=lists[j].map(([x,y,u,v,a],i)=>{
   const contours=seq(12,z=>{
    const t=1-z*.076;
    return polygon(coords(40,m=>{
      const q=m*pi/20,r=t*(1+.09*sin((j%4+2)*q+i)+.045*cos(q*7+j)+.018*sin(q*13+i));
      return [u*(r*cos(q)+(1-t)*.2*cos(j)),v*(r*sin(q)+(1-t)*.41*sin(j+1))];
    }),[mist,mist,sky,sky,jade,jade,jade,deep,deep,deep,blue,blue][z],z>7?cream:blue,z%3===0?2.3:1);
   });
   return shift(x,y,contours,1,a);
 }).join('');
 const y1=54+j*43%260,y2=315-j*37%245;
 b+=l(0,y1,600,y2,cream,6)+l(0,y1,600,y2,red,3,dash);
 for(let i=1;i<=4;i++)b+=target(i*120,y1+(y2-y1)*i/5,.8);
 return [title,note,b];
}

// II. Two observed water-level traces on the same time axis.
function tides(j,{etch}){
 const [title,note,k,d,ratio,skew,phase,shift2,base]=[
 ['A late tide','Our red station reaches high water after the blue one.',2,.39,.9,.07,1,.2,0],
 ['Double crest','For an hour the water fell and then rose to the same step again.',1.5,0,.75,-.49,0,0,0],
 ['The longer fall','The steep short rise is followed by a long way down.',2,.16,.86,.33,1.55,1.2,0],
 ['Afternoon slackening','The second rise hardly wets the top of the landing.',2,.18,.95,.12,2,.15,.4],
 ['Opposite sides','At high water on one gauge the other is almost at its bottom mark.',1.3,2.87,.74,.09,0,.1,0],
 ['Surge at the quay','The sheltered gauge rises above its usual curve in the middle of the watch.',2.6,.16,.8,.1,1.2,.25,.2],
 ['The muted basin','Inside the lock, the red trace barely moves.',1.95,.16,.18,.11,.2,0,0],
 ['After the wake','The little oscillations continue after the launch has gone.',1.23,.08,.94,.03,3,0,0],
 ['One long rise','My entire shift fits on the rising side of the trace.',.52,.28,.75,.02,3.1,0,0],
 ['The meeting point','The two gauges agree twice before the next high water.',1.13,1.32,1,-.08,.45,0,0],
 ['Rough water','Only the inner station gives a clean line through the squall.',1.8,.5,.9,.08,.5,.55,.06],
 ['Old brass zero','A constant gap between traces made us check the height of the zero marks.',2.3,0,1,.12,1.4,.3,0]
 ][j];
 const trace=(x,r)=>{
  const t=x/600,theta=k*2*pi*t-phase-r*d;
  let a=(cos(theta)+skew*cos(2*theta+shift2))*(r?ratio:1)+base*sin(theta*.5);
  if(j===3)a-=.52*wave(t,.65,.21);
  if(j===5&&r)a+=.83*wave(t,.5,.2);
  if(j===7&&r)a+=.36*wave(t,.63,.2)*cos(111*t);
  if(j===10&&!r)a+=.22*sin(140*t)+.13*cos(185*t);
  if(j===11)a+=r?.33:-.33;
  return 200-92*a;
 };
 let b=box(0,0,600,400,cream,'none')+fillDown(x=>trace(x,0),mist,blue,1,3)+fillDown(x=>trace(x,0),etch,blue,1,3);
 b+=path(seq(25,i=>'M'+i*25+' 20v360')+seq(15,i=>'M20 '+(25+i*25)+'h560'),jade,.85);
 b+=path(seq(5,i=>'M'+(100+i*100)+' 20v360')+'M20 200h560',deep,1.5,'none',dash);
 b+=path(profile(x=>trace(x,0),3),blue,4)+path(profile(x=>trace(x,1),3),cream,8)+path(profile(x=>trace(x,1),3),red,4);
 const t=1+(j*3)%6;
 for(let i=1;i<=7;i++){
  const x=75*i;
  for(let r=0;r<2;r++) b+=dot(x,trace(x,r),i===t?9:4.5,cream,r?red:blue,2.8);
 }
 b+=l(75*t,27,75*t,373,red,1.5,dash)+polygon(pt(75*t-9,27)+'h18l-9 12',red,red);
 return [title,note,b];
}

// III. Sketches of the pilot's horizon.
function skyline(j,{cut,etch}){
 const [title,note]=[
 ['North Point','From midstream the old pier looks like a small white comb.'],
 ['Hung Hom','The crane jibs made good marks until the men came back from lunch.'],
 ['Quarry Bay','Even the tallest flats here still have a mountain at their backs.'],
 ['Central','The long pale tower cuts the Peak in two from this heading.'],
 ['Kai Tak','Rain has taken away the far end of the runway.'],
 ['The fairway','The sun drops into the gap between the two headlands.'],
 ['Above the market','On clear nights I can count the lit windows up to our landing.'],
 ['Western anchorage','I lost the masts in the first band of rain.'],
 ['Kowloon Public Pier','The water held the last of the sky after the windows went dark.'],
 ['In the roadstead','The fog took half the wheel and left me its hub.'],
 ['Control station','The red beacon floats on a pool of reflected light.'],
 ['Lei Yue Mun','The channel opens if you keep the bright water between the ridges.']
 ][j];
 const night=j>=6&&j<11;
 let b=box(0,0,600,400,night?blue:cream,'none')+lines(0,46,600,24,9,night?deep:sky,.85);
 let x=[411,160,422,150,92,304,415,325,260,302,473,274][j];
 let y=[108,85,102,104,170,185,84,90,100,160,133,180][j];
 b+=dot(x,y,[46,36,42,39,51,83,32,34,35,42,37,67][j],night?cream:red,'none');
 for(let a=0;a<3;a++){
  const base=135+55*a;
  const fn=t=>base+18*sin(t/78+j+a)+13*sin(t/35-j-a)+2*sin(t*.21+a)+26*cos(t/126+j+a*2)+(j===11||j===5?142*wave(t,300,139):0);
  b+=fillDown(fn,[night?deep:mist,night?jade:sky,deep][a],night?sky:blue,1.3)+fillDown(fn,etch,'none',0);
 }
 function flat(x,w,h,t,c=cream,roof=0){
  return box(x,t-h,w,h,c,blue,2)+box(x+w*.69,t-h,w*.31,h,deep,blue,1.2)+
   (roof?box(x+w*.21,t-h-9,w*.45,9,cream)+l(x+w*.47,t-h-9,x+w*.47,t-h-roof):'')+
   path(seq(Math.max(0,Math.floor((h-7)/10)),i=>'M'+pt(x+4,t-h+7+i*10)+'h'+n(w*.69-8)),night?gold:blue,2.8);
 }
 function oldPier(x,w,h){
  return seq(9,i=>box(x+i*w/9,276,8,30,blue))+box(x-5,276-h,w+10,h,cream)+polygon(pt(x-12,276-h)+'l24 -16h'+(w-24)+'l24 16',red)+
   seq(8,i=>box(x+4+i*w/8,280-h,w/8-9,h-8,blue,blue,1));
 }
 function crane(x,y,k){
  return shift(x,y,polygon('-31,0 -7,-118 7,-118 30,0 15,0 0,-78 -15,0',red)+box(-56,-103,180,11,cream)+beams(-56,-103,180,11,9)+l(-46,-103,1,-160)+l(1,-160,106,-103)+l(1,-160,1,-90,red,7)+l(115,-90,115,-43)+box(109,-44,12,10,red)+box(-40,-93,32,25,red),k);
 }
 if(j!==11&&j!==5&&j!==9)for(let i=0;i<21;i++){
  let h=25+((i*37+j*61)%81);
  if(j===4||j===10)h*=.55;
  b+=flat(i*30-15,31,h,292,night?blue:sky,12);
 }
 if(!j||j===8)b+=oldPier(j?156:82,j?335:277,j?51:36);
 if(j===1)b+=crane(130,292,1.35)+crane(380,292,1.05);
 if(j===2)for(let i=0;i<5;i++)b+=flat(183+i*53,51,142+28*cos(i*1.5),294,cream,20);
 if(j===3)b+=flat(271,82,203,294,cream,34)+polygon('271,90 285,68 338,68 353,90',cream)+flat(407,54,134,294);
 if(j===4) b+=box(51,257,558,37,sky)+lines(51,261,558,5,5)+seq(12,i=>l(65+i*48,256,65+i*48,235,red,3)+disk(65+i*48,235,4));
 if(j===6) b+=flat(49,120,178,294,blue,24)+flat(180,110,227,294,blue,28)+flat(296,87,126,294,blue,15)+box(185,182,54,7,red,cream,1);
 if(j===7)b+=crane(334,292,.95)+polygon('202,266 475,266 451,296 232,296',blue,cream);
 if(j===9)b+=dot(218,178,103,'none',cream,5)+seq(20,i=>turn(i*18,218,178,l(218,178,218,75,cream,1.5)+box(210,69,16,12,red,cream,1)))+polygon('145,305 218,175 290,305 276,305 218,199 160,305',cream)+dot(218,178,11,red,cream);
 if(j===10)b+=flat(142,271,83,294,blue)+box(244,181,71,30,cream)+l(277,180,277,108,blue,6)+disk(277,108,7)+star(277,108,41,red);
 if(j===11)b+=polygon('0,189 119,229 204,281 268,290 275,315 0,315',blue)+polygon('600,151 461,218 431,253 351,291 333,321 600,321',blue);
 if(j===9) b+=lines(0,168,600,17,8,cream,6);
 b+=sea(294,j);
 if(j===4||j===7)b+=path(seq(75,i=>'M'+pt(i*61%672,i*27%321)+'l-27 55'),cream,1.45);
 if(j===5||j===11||j===10)b+=path(seq(14,i=>'M'+pt((j===10?277:x)-i*2+7*cos(i*2)-9,297+i*6)+'h'+(18+i*4)),red,2.8);
 return [title,note,b];
}

// IV. Beacon elevations and the light rhythm through two repetitions.
// The top strip is a time trace, not a rendering of a beam across the sky.
function lights(j,{cut,etch}){
 const [title,note,flashes,shape,paint]=[
 ['One each time','One brief flash in each cycle gives me time to look away.',[1,5],0,'stripe'],
 ['Two close together','The second flash follows almost on the heels of the first.',[1,1,1,6],1,'base'],
 ['Three in a group','I count to three before the longer stretch of dark.',[1,1,1,1,1,5],2,'top'],
 ['Even time','Light and dark hold for exactly the same length of time.',[2,2],3,'middle'],
 ['A long interval','The longer the eclipse, the more time a launch has to cross the light unseen.',[1,9],4,'full'],
 ['A single eclipse','The lantern stays bright for most of the cycle.',[5,1],5,'hoop'],
 ['Two and one','The orphan flash is part of the group.',[1,1,1,3,1,5],1,'stripe'],
 ['A pair of eclipses','Two quick gaps break a long stretch of light.',[6,1,1,1],3,'base'],
 ['A slower pulse','A long glow is followed by a slightly longer dark.',[3,4],5,'middle'],
 ['Every fourth flash','The fourth pulse is the last before the pause.',[1,1,1,1,1,1,1,5],4,'top'],
 ['Three and one','The fourth flash comes after the first three have faded.',[1,1,1,1,1,3,1,6],0,'hoop'],
 ['An uneven pair','The first pulse is short enough to miss in a blink.',[1,2,4,5],2,'full']
 ][j];
 let b=box(0,0,600,400,cream,'none')+lines(0,97,600,35,7,sky,1)+sea(325,j);
 if(j>5)b+=path(profile(t=>287-33*sin(t/79+j)-10*cos(t/34+j)-5*sin(t/9))+'V325H0Z',deep,1,sky);
 const x=[220,370,279,202,413,295,202,357,211,315,389,242][j],a=[24,29,32,28,19,33][shape],u=[50,36,66,45,19,50][shape];
 let pos=48;
 b+=box(40,37,520,38,blue);
 for(let r=0;r<2;r++)flashes.forEach((t,i)=>{
  const w=t*250/flashes.reduce((p,q)=>p+q);
  if(!(i%2)) b+=box(pos,44,w,24,gold,'none');
  pos+=w;
 });
 b+=l(298,33,298,79,red,3);
 b+=polygon('0,350 '+pt(x-98,327)+'l38 -23h129l29 12L600 355V400H0',sky)+polygon('0,350 '+pt(x-98,327)+'l38 -23h129l29 12L600 355V400H0',cut);
 let t=polygon('-23,159 -23,124 0,103 23,124 23,159',cream)+l(-29,124,29,124,red,6)+l(0,104,0,91,blue,3)+dot(0,90,4,red);
 t+=box(-18,129,36,24,gold)+l(-9,130,-9,153)+l(9,130,9,153);
 t+=polygon('-'+a+',173 '+a+',173 '+u+',309 -'+u+',309',paint==='full'?red:cream);
 if(shape===2||shape===5)t+=polygon('-'+a+',173 '+a+',173 '+u+',309 -'+u+',309',etch);
 if(shape===3)t+=path('M-28 173L42 296M28 173L-42 296M-33 234H33',blue,4);
 if(j===8)t+=box(-47,221,94,36,red)+box(-53,215,106,9,cream)+box(-34,231,17,16,cream)+box(16,231,17,16,cream)+polygon('-57,247 -103,262 -103,309 -57,309',cream)+lines(-98,271,35,6,7,deep,2)+l(-103,256,-57,241,red,6);
 if(j===7)t+=box(-59,272,118,36,cream)+box(-66,260,132,14,red);
 if(j===9)t+=polygon('-64,314 -43,267 43,267 64,314',deep)+l(-46,269,46,269,red,5);
 if(j===11)t+=box(55,260,87,50,cream)+polygon('47,261 96,227 149,261',red)+box(80,274,35,20,sky);
 if(paint!=='full'&&shape!==3)for(let i=0;i<6;i++){
  if(!({stripe:i%2===0,base:i>3,top:i<2,middle:i===2||i===3,hoop:i===1||i===4})[paint])continue;
  const v=a+i*(u-a)/6,w=v+(u-a)/6,y=173+i*22.66;
  t+=polygon(pt(-v,y)+' '+pt(v,y)+' '+pt(w,y+22.66)+' '+pt(-w,y+22.66),red,blue,1);
 }
 if(shape!==3)t+=polygon('0,173 '+a+',173 '+u+',309 0,309',cut,'none')+box(-8,275,16,34,blue)+seq(2,i=>box(-5,191+i*43,10,16,blue,cream,1));
 t+=box(-a-14,159,2*a+28,14,cream)+beams(-a-14,159,2*a+28,14,6)+l(-a-14,155,-a-14,133)+l(a+14,155,a+14,133);
 let right=x<300?1:-1;
 t+=group('scale('+right+' 1)',polygon('24,135 420,82 420,199 24,149',gold,red,1)+path('M25 142H434',red,2,'none',dash));
 t+=box(-u-10,307,2*u+20,11,blue);
 if(shape===0||shape===4)t+=shift(-(u+50),251,box(-39,16,78,47,cream)+polygon('-49,16 0,-7 49,16',red)+box(-12,30,21,33,blue));
 b+=shift(x,0,t);
 return [title,note,b];
}

// V. Sight lines, chart marks and a bearing rose.
function bearings(j,{cut,etch}){
 const [title,note,x,y,marks]=[
 ['The open angle','I like my two sight lines to cut each other squarely.',360,240,[[130,240],[360,70]]],
 ['Almost in line','With these two marks so close together, a small error puts us well up the channel.',240,275,[[421,55],[478,74]]],
 ['Three ways home','I took a third bearing to check the first pair.',315,149,[[76,61],[480,77],[440,315]]],
 ['The western pair','The two western marks bracket the position we made at noon.',432,203,[[106,69],[157,325]]],
 ['On the transit','The near tower hides the foot of the far one from this line.',161,275,[[361,175],[501,105],[146,65]]],
 ['A mark astern','At dusk we used a third mark behind the boat.',285,204,[[443,70],[481,339],[95,188]]],
 ['The northern fix','The line from the headland crosses the jetty bearing on the northern edge of the bay.',258,123,[[534,130],[277,327]]],
 ['Close to the mole','The nearest mark swung quickly as we passed it.',357,246,[[451,196],[203,72],[88,279]]],
 ['Behind the pier','From here the eastern transit cuts across the pier bearing.',145,192,[[365,192],[498,192],[129,69]]],
 ['Through the mist','Two marks south of the vessel came clear for just a moment.',298,99,[[106,322],[502,305]]],
 ['Beside the sill','Our position fell a little east of the line between the two outer marks.',398,162,[[359,69],[367,347],[81,177]]],
 ['The final crossing','The wide cut between the marks gave me a fix I could draw without a ruler.',294,262,[[135,75],[507,91]]]
 ][j];
 let b=box(0,0,600,400,mist,'none')+path(seq(11,i=>'M'+(50*i+50)+' 20V380')+seq(7,i=>'M20 '+(50*i+50)+'H580'),jade,1);
 // Show the headland behind the first sight, with the boat in open water.
 const [headX,headY]=marks[j%marks.length];
 const angle=atan2(headY-y,headX-x)*180/pi;
 const projection=coords(33,i=>{
  const offset=i*24-384;
  return [12+56*(1-wave(offset,0,65))+17*sin(offset/42+j)+7*sin(offset/22+j),offset];
 });
 const coast='M'+projection+'L650 384 L650 -384 Z';
 b+=shift(headX,headY,shift(-15,0,path(coast,deep,1,sky))+path(coast,blue,2,cream)+shift(14,0,path(coast,deep,1,etch)),1,angle);
 for(let i=0;i<marks.length;i++){
  let [a,v]=marks[i];
  let land=coords(22,t=>{
   const q=t*pi/11,r=1+.19*cos(q*5+j+i)+.1*sin(9*q+j);
   return [cos(q)*r*(36+i*8),sin(q)*r*(21+i*7)];
  });
  b+=shift(a,v,polygon(land,sky,deep,1)+group('scale(.74)',polygon(land,cream)+polygon(land,cut,'none')),1,(j*61+i*17)%140);
 }
 b+=dot(x,y,86,'none',deep,1)+dot(x,y,75,'none',deep,1)+
    seq(48,i=>turn(i*7.5,x,y,l(x,y-86,x,y-(i%6?80:71),blue,i%6?1:2)))+
    seq(8,i=>turn(i*45,x,y,polygon(pt(x,y-(i%2?45:68))+'l8 '+(i%2?45:68)+'h-16',cream,deep,1)+polygon(pt(x,y-(i%2?45:68))+'v'+(i%2?45:68)+'h8',i?blue:red,'none')));
 for(let i=0;i<marks.length;i++){
  const [a,v]=marks[i],d=atan2(v-y,a-x);
  b+=l(x-115*cos(d),y-115*sin(d),a,v,cream,6)+l(x-115*cos(d),y-115*sin(d),a,v,red,2.7,i===2?dash:'')+target(a,v,.83);
 }
 b+=markBoat(x,y,(j*71+27)%360,.96);
 return [title,note,b];
}

// VI. Across-track soundings in profile.
function sections(j,{cut,etch}){
 const [title,note,f,x,width]=[
 ['An old scarp','The bottom drops away just beyond the edge of the landing.',t=>170+134/(1+exp((211-t)/9)),207,148],
 ['The sill','At low water this raised lip separates the dock from the harbour.',t=>278-121*exp(-(((t-346)/39)**4)),335,118],
 ['Silt and shell','The little ridges flatten as they approach the deeper water.',t=>213+75*t/600+23*cos(t/14)*(1-t/600),145,127],
 ['Stone steps','Each shelf is deep enough to cast an acoustic shadow behind the next edge.',t=>158+48*Math.floor(t/172),288,151],
 ['Scour hole','A small hollow opened beside the toe of the wall.',t=>208+119*wave(t,405,52)-47*wave(t,480,42),422,121],
 ['Between banks','We ran one line down the middle and two more along the banks.',t=>153+137*exp(-(((t-309)/161)**4)),279,219],
 ['A buried run','The ridge follows the path of a pipe on my old drawing.',t=>260-72*wave(t,205,26)+28*sin(t/99),200,96],
 ['A fresh cut','The cut is wide enough for the ship, but the corner is still proud.',t=>209+99*exp(-(((t-315)/180)**8))-28*wave(t,158,31),181,135],
 ['A drowned flight','Where the landing used to be, the bottom still rises in small equal steps.',t=>312-23*Math.floor(t/85),422,132],
 ['Twin peaks','A second rock broke the smooth return as we came off the first.',t=>308-126*wave(t,213,57)-98*wave(t,359,46),303,186],
 ['One high return','We ran the line again before deciding what to do with the spike.',t=>291+12*sin(t/65)-119*wave(t,408,8),399,122],
 ['Least depth','The top of that narrow ridge matters more to a keel than the deep water beside it.',t=>294-168*wave(t,272,28)-61*wave(t,379,73),267,149]
 ][j];
 const floor=t=>f(t)+2*cos(t/7)+2.2*sin(t/13);
 let b=box(0,0,600,400,cream,'none')+box(0,90,600,310,sky,'none')+lines(0,91,600,42,7,deep,.8);
 b+=polygon(pt(x,91)+' '+coords(1+2*width,i=>[x-width+i,floor(x-width+i)]),mist,red,1.5);
 for(let i=-6;i<=6;i++){
  const a=x+width*i/6;
  b+=l(x,91,a,floor(a),i?deep:red,i?1.4:3);
 }
 b+=fillDown(floor,cream,blue,3,2)+fillDown(floor,cut,'none',0,2)+fillDown(t=>floor(t)*.83+89,deep,blue,2,2)+fillDown(t=>floor(t)*.83+89,etch,'none',0,2);
 for(let i=-6;i<=6;i++){
  const a=x+width*i/6;
  b+=disk(a,floor(a),4);
 }
 b+=shift(x,90,polygon('-61,-19 65,-19 45,0 -52,0',blue)+box(-30,-38,53,19,cream)+l(-36,-38,30,-38,red,5)+seq(3,i=>box(-26+i*16,-33,11,8,deep))+l(-7,-40,-7,-57)+disk(-7,-57,4));
 b+=l(0,91,600,91)+disk(x,92,4);
 return [title,note,b];
}

// VII. Vessels as seen from the launch.
function vessels(j,{cut,etch}){
 const [title,note]=[
 ['Double-ended ferry','At the pier the deckhand walks the length of the boat to become the bowman.'],
 ['Dockyard tug','The big tyres on the bow leave black crescents on pale hulls.'],
 ['Water boat','The hose on its reel told me more than the silhouette.'],
 ['The timber junk','The battens divide the sail into a neat stack of fans.'],
 ['Container feeder','There is a sharp little skyline on the hatch covers.'],
 ['Pilot launch','The pilot steps across while the two boats are still moving.'],
 ['The market sampan','Before breakfast the baskets are already coming ashore.'],
 ['Grab dredger','Each time the grab breaks the surface it brings up a little of the bottom.'],
 ['A harbour tender','I watched them lift the buoy clear of its own reflection.'],
 ['Passenger catamaran','From this side the second hull disappears behind the first.'],
 ['Survey launch','The transducer pole goes over the side once we clear the pier.'],
 ['Out past the head','The yacht took down her headsail in the lee of the point.']
 ][j];
 let b=box(0,0,600,400,cream,'none')+lines(0,65,600,32,7,sky,.85)+sea(289,j);
 const deck=(x,y,w,h,k,c=cream)=>box(x,y,w,h,c)+l(x-5,y,x+w+5,y,blue,5)+seq(k,i=>box(x+5+i*(w-5)/k,y+6,(w-5)/k-6,h*.49,deep));
 const antenna=(x,y,h)=>l(x,y,x,y-h,blue,3)+l(x-15,y-h+13,x+15,y-h+13)+disk(x,y-h,4);
 const tire=(x,y)=>dot(x,y,16,blue)+dot(x,y,7,deep,cream,2);
 const hull=(x,y,w,c=blue)=>polygon(pt(x,y)+'h'+w+'l-'+(289-y)+' '+(289-y)+'H'+(x+21),c)+l(x,y+6,x+w-7,y+6,cream,3);
 switch(j){
  case 0:
   b+=hull(61,242,478)+deck(91,198,418,43,16)+deck(109,163,382,35,14,sky)+deck(120,132,65,31,3)+deck(415,132,65,31,3)+box(264,107,61,56,red)+box(263,102,63,12,blue)+antenna(214,163,98)+antenna(380,163,98);
   break;
  case 1:
   b+=hull(119,222,381,red)+deck(221,175,179,48,7)+deck(278,127,111,48,4)+antenna(326,123,69)+box(213,96,40,76,blue)+box(213,120,40,19,red)+seq(7,i=>tire(167+i*43,241))+tire(481,232);
   break;
  case 2:
   b+=hull(56,235,475)+deck(112,191,134,45,4)+deck(141,144,86,47,4)+antenna(173,140,77)+box(262,211,193,24,sky)+seq(6,i=>dot(347,183,48-i*7.5,i===5?red:gold,blue,2.4))+path('M348 135H472Q492 135 492 168V221',blue,6);
   break;
  case 3:
   b+=polygon('95,221 Q284,273 512,226 L451,289H152Z',blue)+deck(119,192,116,34,4)+l(268,252,268,51,blue,6)+l(410,238,410,90,blue,5);
   for(let i=0;i<2;i++)b+=shift(268+i*142,223,polygon('-87,-12 -84,-125 -23,-173 60,-125 71,-3',red)+seq(6,t=>l(-86,-13-t*22,70-t*2,-6-t*23,cream,2.4))+l(-22,-173,0,-11,blue,3),i?.73:1);
   break;
  case 4:
   b+=hull(38,222,531,blue)+deck(78,140,85,82,3)+deck(75,110,91,32,5)+antenna(122,108,54);
   for(let i=0;i<5;i++)for(let z=0;z<2+i%3;z++)b+=shift(177+i*68,190-z*32,box(0,0,66,31,[red,sky,gold,cream][(i+z)%4])+path(seq(9,t=>'M'+(5+t*7)+' 4v22'),blue,1.1));
   break;
  case 5:
   b+=polygon('80,235 317,235 505,193 443,288 110,288',red)+polygon('163,229 215,168 330,168 389,217 313,229',cream)+seq(4,i=>box(212+i*32,176,25,31,blue))+antenna(263,165,98)+l(313,231,492,194,blue,7)+seq(3,i=>disk(168+i*38,256,8,blue));
   break;
  case 6:
   b+=path('M64 215 Q276 278 537 215L466 286H115Z',blue,3,deep)+path('M99 224Q113 74 274 136Q318 160 325 239H191Z',blue,3,gold)+path('M195 240Q208 102 275 135Q312 159 325 239Z',blue,3,blue)+path('M119 224Q135 111 210 123 M146 228Q160 119 236 127 M171 235Q183 129 258 129')+seq(3,i=>polygon(pt(335+i*52,215-i*7)+'h47l-5 29h-36',gold))+l(445,258,531,122,red,6);
   break;
  case 7:
   b+=hull(68,236,330)+deck(99,173,95,62,4)+box(231,175,92,61,red)+shift(279,177,box(0,0,188,21,cream)+beams(0,0,188,21,9),1,-36)+l(439,78,439,198)+l(445,82,445,198)+polygon('445,181 476,231 445,255 414,231',red)+l(445,181,445,255);
   break;
  case 8:
   b+=hull(61,229,414)+deck(112,165,168,63,7)+antenna(183,160,81)+l(351,229,351,93,blue,12)+l(351,94,530,94,red,13)+l(351,157,489,94,blue,6)+l(520,99,520,169)+polygon('520,143 548,210 492,210',red)+box(481,208,78,22,red)+l(520,231,520,277,blue,4);
   break;
  case 9:
   b+=polygon('45,228 416,228 558,249 530,289 88,289',blue)+polygon('73,228 133,163 384,163 491,237',cream)+deck(126,182,275,48,10)+deck(194,134,125,47,4)+antenna(233,133,68)+path('M70 258H432L521 270',red,8);
   break;
  case 10:
   b+=hull(99,226,421)+deck(237,154,172,72,6)+antenna(295,154,78)+path('M161 224V125H215V225',blue,8)+l(189,125,189,220,red,3)+l(335,191,335,337,red,8)+box(313,322,44,22,blue)+dot(375,215,19,red,cream,4)+dot(375,215,9,cream);
   break;
  case 11:
   b+=hull(89,247,422,deep)+l(348,247,348,54,blue,6)+l(113,247,348,54)+l(348,54,495,249)+polygon('340,64 133,219 340,219',cream)+polygon('340,64 266,123 340,159',red)+l(341,220,123,220,blue,4)+deck(231,221,117,27,4);
 }
 b+=l(0,289,600,289,blue,2.4)+path(seq(17,i=>'M'+pt(126+i*23,295+(i%4)*6)+'h'+(21+i%5*7)),deep,3.3);
 return [title,note,b];
}

// VIII. The paths of drifters released across a reach.
function drifts(j,{cut,etch}){
 const [title,note,axis,width,direction]=[
 ['Setting north','All our floats finished north of their starting line.',x=>275-x*.24,x=>88,1],
 ['Leaving the dock','On the ebb the floats fanned out as they cleared the entrance.',x=>204+20*sin(x/96),x=>51+82/(1+exp((270-x)/30)),1],
 ['A crooked reach','The outer float took the longer path around the first bend.',x=>202+62*cos(x/105),x=>76,-1],
 ['Pressed to the wall','The floats gathered along the north wall beside the bend.',x=>180-50*wave(x,211,99),x=>115-61*wave(x,210,119),1],
 ['River mouth','The floats came off the river in a close group and finished widely spaced.',x=>182+27*sin(x/82),x=>37+x*.16,1],
 ['Under the span','When we swept back under the span the floats lay close together.',x=>202+17*cos(x/118),x=>121-83*wave(x,302,93),-1],
 ['Room to turn','The boats swung easily where the reach widens.',x=>190+12*cos(x/55),x=>67+73*wave(x,290,111),1],
 ['Off the bank','A tongue of sand pushes the whole stream to the south.',x=>184+74*wave(x,345,130),x=>121-55*wave(x,345,130),1],
 ['Against the tide','The launch had to work upstream through both narrows.',x=>204+35*cos(x/90),x=>95-45*wave(x,167,66)-47*wave(x,420,68),-1],
 ['Southbound drift','The drifting corks described a broad curve across the basin.',x=>194-84*Math.tanh((x-321)/119),x=>68,-1],
 ['The second bend','Each change of course showed up first on the outer line.',x=>200+48*cos(x/54),x=>77+16*cos(x/87),1],
 ['Eastern gate','Even from the flat the thin thread of fast water is visible near the gate.',x=>196+21*cos(x/87),x=>126-94*wave(x,440,89),1]
 ][j];
 let b=box(0,0,600,400,mist,'none');
 for(const s of [-1,1]){
  const bank=x=>axis(x)+s*(width(x)+17+4*sin(x/15)+2*cos(x/5));
  for(let i=0;i<3;i++)b+=path(profile(x=>bank(x)+i*s*17)+'V'+(s===1?410:-10)+'H0Z',blue,i?1:2.4,[cream,sky,cut][i]);
 }
 for(let i=0;i<15;i++){
  const f=x=>axis(x)+(i/7-1)*width(x);
  const c=i===7?red:i%2?deep:blue;
  b+=path(profile(f),c,i===7?3.5:i%2?1:1.5);
  if(i%3===1||i===7)for(let z=0;z<3;z++){
   const x=54+z*172+(j*109+i*27)%134;
   b+=shift(x,f(x),polygon('9,0 -6,-4 -3,0 -6,4',c,c,1),i===7?1.3:1,atan2(f(x+2)-f(x-2),4)*180/pi+(direction===-1?180:0));
  }
 }
 for(let x=75;x<580;x+=102)b+=disk(x,axis(x),5);
 return [title,note,b];
}

// IX. Track plans. The heavy tint marks coverage, the red thread the vessel's course.
function plans(j,{cut,etch}){
 const [title,note]=[
 ['A first set of lines','I start with a long run across an easy patch of bottom.'],
 ['Inside the dock','At the closed end we had to back down each line.'],
 ['Five short runs','A fan of short lines gave us a first look round the outfall.'],
 ['Following a wall','The offset lines preserve the bends in the edge of the quay.'],
 ['Beyond the runway','We ran square to the old landing strip.'],
 ['Overlap','The second swath repeats a strip from the first.'],
 ['A known point','We came home over the same spot from four directions.'],
 ['Dredge limit','A box round the work area gave us an edge to check again.'],
 ['Down the fairway','We followed each bend first on one side and then on the other.'],
 ['Crosslines','An independent pass across our long lines let us compare the depths.'],
 ['A closer look','We halved the spacing where the high return appeared.'],
 ['Boxing the rock','Each turn brings the launch one line closer to the centre.']
 ][j];
 let b=box(0,0,600,400,mist,'none')+path(seq(13,i=>'M'+(i*49)+' 0v400')+seq(9,i=>'M0 '+(i*49)+'h600'),jade,1);
 const strip=(p,w=42,c=red)=>{
  const d='M'+p.map(([x,y])=>pt(x,y)).join(' ');
  let a=path(d,deep,w,'none','stroke-opacity=".32"')+path(d,cream,6)+path(d,c,2.7);
  for(let t=1;t<p.length;t++){
   const [x,y]=p[t-1],[X,Y]=p[t];
   if(hypot(x-X,y-Y)>100)a+=shift((x+X)/2,(y+Y)/2,polygon('10,0 -7,-5 -3,0 -7,5',c,c,1),1,atan2(Y-y,X-x)*180/pi);
  }
  return a+disk(...p[0],5,blue)+disk(...p[p.length-1],5,c);
 };
 function parallel(k,x,y,last,spacing,vertical=false){
  return Array.from({length:2*k},(_,i)=>{
   const p=[(i%4===0||i%4===3)?x:last,y+Math.floor(i/2)*spacing];
   return vertical?p.reverse():p;
  });
 }
 let end=[516,300],a=90;
 switch(j){
  case 0:b+=strip(parallel(5,84,72,516,57),55);break;
  case 1:
   b+=polygon('0,33 531,33 531,365 0,365 0,335 495,335 495,66 0,66',cut);
   for(let i=0;i<5;i++)b+=strip([[84,95+i*52],[452,95+i*52],[84,107+i*52]],20);
   end=[84,315];a=-90;break;
  case 2:
   for(let t=-2;t<=2;t++)b+=strip([[300,328],[300+t*118,70+11*t*t]],29);
   end=[536,114];a=50;break;
  case 3:
   b+=polygon('0,0 0,151 180,151 238,70 406,70 450,124 600,124 600,0',cut);
   for(let i=0;i<4;i++)b+=strip([[54,194],[199,194],[258,113],[391,113],[435,167],[538,167]].map(([x,y])=>[x,y+48*i]),44);
   end=[538,311];break;
  case 4:b+=strip(parallel(9,63,94,337,51,true),45);end=[502,337];a=180;break;
  case 5:b+=strip(parallel(5,82,84,518,58),88);end=[518,316];break;
  case 6:b+=strip([[85,65],[510,330],[510,65],[85,330],[85,198],[510,198],[300,66],[300,330]],37);end=[300,330];a=180;break;
  case 7:b+=strip([[100,300],[100,75],[499,75],[499,300],[100,300]],59)+strip([[179,138],[417,138],[417,237],[179,237],[179,138]],43,blue);end=[179,138];a=0;break;
  case 8:b+=strip([[73,196],[193,119],[330,119],[439,201],[532,201],[532,288],[407,288],[302,211],[220,211],[98,283]],73);end=[98,283];a=-119;break;
  case 9:b+=strip(parallel(6,65,69,535,51),45)+strip([[153,353],[153,44],[408,44],[408,353]],34,blue);end=[408,353];a=180;break;
  case 10:b+=strip(parallel(4,68,76,530,82),71)+strip(parallel(5,116,281,275,39,true),33,blue)+target(359,198);end=[437,275];a=180;break;
  case 11:b+=strip([[69,328],[69,68],[535,68],[535,328],[115,328],[115,116],[485,116],[485,282],[164,282],[164,162],[431,162],[431,233],[213,233],[213,203],[342,203]],41);end=[342,203];break;
 }
 return [title,note,b+markBoat(...end,a,1.07)];
}

// X. Two editions of a shoreline.
function shores(j,{cut,etch}){
 const [title,note,bank,project]=[
 ['New landing','The end of the old pier is halfway down the new one.','0,129H600','91,115H436V181H349V325H176V181H91'],
 ['The filled slip','A long inlet in the first edition disappears under a shed in the second.','0,283H130V85H311V233H600','104,69H343V272H302V309H107'],
 ['Buried outfall','A stream once met the sea where a bus turns today.','0,173H186L201,0H254L244,145L364,131L600,196','107,115H356V228H107'],
 ['The new street','The promenade follows three small bays drawn as one long wall.','0,218Q133,-25 235,151Q310,47 416,165Q505,74 600,195','0,41H600V228H0'],
 ['The long strip','The runway points back to a corner of the original bay.','0,310L94,237L143,99L251,60L352,82L489,61L600,106','93,91L151,42L531,296L477,347'],
 ['A second basin','The angular arm shelters a pocket of water once open to the fairway.','0,160L162,95L290,140L600,112','99,59H198V240H475V315H99'],
 ['Market frontage','The old steps run down into dry ground on the newer sheet.','0,217H98V167H194V104H402V143H529V207H600','81,94H537V235H81'],
 ['Shelter arms','The two arms leave an entrance just wide enough to turn through.','0,223L135,132L350,87L600,215','63,135H132V265H235V321H63Z M466,135H535V321H325V265H466'],
 ['The straight cut','The new wall cuts the small creek off from the harbour.','0,171H198V61H393V167H600','129,131H462V244H129'],
 ['At the old steps','We used to queue here when the boat came in from the east.','0,163L133,102L289,143L560,99L600,115','201,72H313V252H451V308H131V252H201'],
 ['Sea gate','A low wall leaves a narrow opening where the two basins meet.','0,326H100V119H438V286H600','69,204H236V279H69Z M324,204H547V279H324'],
 ['Last piece of hillside','The point in the early survey survives as a bend in the road.','0,95L216,153L320,294L369,141L600,52','0,73H242L369,305L256,351L141,179H0']
 ][j];
 let b=box(0,0,600,400,sky,'none')+lines(0,0,600,50,8,deep,.8);
 const d='M'+bank+'V-12H0Z',e='M'+project+'Z';
 b+=path(d,blue,2,cream)+path(d,blue,2,etch)+path(e,blue,3,gold)+path(e,blue,2,cut);
 b+=path('M'+bank,cream,6)+path('M'+bank,red,3.4,'none',dash);
 return [title,note,b];
}

// XI. Kit bag. An instrument, demonstration, or sample from the day's work.
function instruments(j,{cut,etch}){
 const [title,note]=[
 ['Out and back','I halve the travel time before turning it into range.'],
 ['Bar check','We hang a metal bar at a measured depth beneath the sounder and compare the reading.'],
 ['The gauge zero','To use this staff I need to know how its zero relates to chart datum.'],
 ['Lead and line','A dab of grease in the hollow of the lead can bring back a sample.'],
 ['Through the layers','A profile tells us how the speed of sound changes with depth.'],
 ['The outer beams','Where our two fans overlap we get two looks at the same patch of bottom.'],
 ['A level sight','The telescope carries a horizontal line of sight across the gap between two staffs.'],
 ['Heave','As the launch rises on a swell the instrument moves farther from a level bottom.'],
 ['The grab','A handful of mud tells us something the echo cannot settle on its own.'],
 ['Dividers','I walk the spacing between the lines with a pair of brass points.'],
 ['Suspect returns','A lone high point deserves a second look before it goes in the reject drawer.'],
 ['The safety margin','My pencil goes to the shallowest verified point in the way of the ship.']
 ][j];
 let b=box(0,0,600,400,cream,'none')+lines(0,63,600,29,10,sky,.7);
 const rod=(x,y,h)=>box(x,y,43,h,cream)+seq(Math.floor(h/22),i=>box(x+1,y+22*i+1,22,20,i%2?cream:red,'none')+l(x+25,y+22*i+1,x+43,y+22*i+1))+path(seq(Math.floor(h/5.5),i=>'M'+pt(x+32,y+i*5.5)+'h11'),blue,1);
 const cap=(x,y)=>shift(x,y,box(-19,-39,38,34,deep)+box(-49,-10,98,19,blue)+box(-38,10,76,10,red)+l(-66,-39,66,-39,blue,5));
 const base=(y,h=60)=>box(0,y,600,h,sky)+box(0,y,600,h,cut);
 const arr=(x,y,length,dir=1,c=red)=>shift(x,y,l(0,0,0,length,c,3)+polygon(pt(0,length)+'l-7 -14h14',c,c),1,dir===1?0:180);
 switch(j){
  case 0:b+=cap(300,90)+base(316,84)+arr(284,122,182)+arr(316,304,182,-1,blue)+seq(4,i=>path('M'+pt(250-i*24,134+i*29)+'q'+(50+i*24)+' '+(21+i*9)+' '+(100+i*48)+' 0',deep,2))+disk(300,316,8);break;
  case 1:b+=cap(300,85)+l(152,49,152,291,blue,3)+l(448,49,448,291,blue,3)+box(88,291,424,29,deep)+box(88,291,424,29,cut)+polygon('300,107 216,290 384,290',gold,red,2)+seq(9,i=>l(146,71+i*25,158,71+i*25,red,4)+l(442,71+i*25,454,71+i*25,red,4))+dot(152,289,8)+dot(448,289,8);break;
  case 2:
   b+=box(64,69,146,269,sky)+box(64,69,146,269,cut)+rod(228,43,305)+box(76,91,169,15,blue)+box(76,264,169,15,blue)+path('M15 180Q65 165 115 180T215 180T315 180T415 180T515 180T615 180V357H15Z',deep,2,sky,'fill-opacity=".55"')+l(205,324,560,324,red,3,dash)+polygon('454,324 433,290 475,290',red);
   break;
  case 3:
   b+=seq(8,i=>dot(217+i*5,188,100-i*3,'none',blue,5)+dot(217+i*5,188,100-i*3,'none',gold,2.9))+path('M231 88Q443 8 443 138',blue,5)+dot(443,146,13,gold)+polygon('423,160 463,160 493,314 393,314',deep)+polygon('443,160 463,160 493,314 443,314',cut)+box(393,310,100,15,gold)+seq(6,i=>disk(410+i*13,329+i%2*4,4,blue));
   break;
  case 4:
   b+=box(246,58,289,290,mist)+box(246,128,289,114,sky,'none')+box(246,242,289,106,jade,'none')+path('M312 58L324 111Q325 177 457 211T423 348',red,4)+l(154,15,154,112,blue,4)+box(109,112,90,167,cut)+box(130,120,48,149,deep)+box(99,102,110,21,red)+box(99,269,110,21,red)+l(100,188,203,188,blue,6)+arr(154,298,40);
   break;
  case 5:
   b+=base(308,100);
   for(let r=0;r<2;r++){
    const x=185+r*230;
    b+=polygon(pt(x,94)+'l-145 214h290',r?gold:sky,r?red:blue,2,'fill-opacity=".64"')+seq(11,i=>l(x,94,x-145+i*29,308,r?red:blue,1.4))+cap(x,77);
   }
   b+=box(270,304,60,8,red,red);
   break;
  case 6:b+=rod(79,68,280)+rod(468,49,231)+box(53,348,88,18,blue)+box(443,280,92,18,blue)+l(79,119,511,119,red,3,dash)+polygon('288,169 202,344 219,344 300,181 379,344 396,344 312,169',gold)+box(289,177,19,171,gold)+box(269,119,62,57,deep)+box(217,98,164,42,sky)+box(201,93,33,52,blue)+box(381,105,25,30,blue)+dot(298,143,15,gold);break;
  case 7:b+=base(317,89)+fillDown(x=>136+54*cos((x-147)*pi/159),sky,deep,3).replace('fill="'+sky+'"','fill="'+sky+'" fill-opacity=".45"')+l(19,136,581,136,red,2,dash);
   for(const x of [147,465,306]){
    const y=x===306?82:190;
    b+=shift(x,y,polygon('-54,-26 54,-26 38,0 -41,0',blue)+box(-26,-46,41,20,cream)+l(-34,-45,25,-45,red,4))+arr(x,y+5,305-y,1,blue);
   }
   break;
  case 8:b+=base(320,89)+l(300,15,300,106,blue,4)+dot(300,106,18,gold)+path('M300 120L157 217M300 120L443 217',blue,6)+path('M300 191L149 211Q140 313 250 322Z',blue,3,deep)+path('M300 191L451 211Q460 313 350 322Z',blue,3,deep)+polygon('300,180 349,246 251,246',gold)+dot(300,194,21,red)+dot(300,194,8,cream)+seq(7,i=>disk(267+i*11,289+(i*17)%30,5,blue));break;
  case 9:
   b+=turn(-9,300,200,box(110,61,380,275,mist)+box(110,61,380,275,etch)+path(seq(6,i=>'M'+pt(132,97+i*40)+'h337'),deep,1.8));
   b+=polygon('287,80 172,281 185,290 311,96',gold)+polygon('313,80 428,281 415,290 289,96',gold)+polygon('172,281 185,290 145,335',blue)+polygon('415,290 428,281 455,335',blue)+dot(300,84,34,gold)+dot(300,84,19,blue)+dot(300,84,8,cream)+path('M235 163Q300 205 365 163',blue,5);
   break;
  case 10:
   b+=path(seq(17,i=>'M'+(60+i*30)+' 54v284')+'M54 339H546',deep,1);
   for(let r=0;r<3;r++)b+=seq(39,i=>disk(64+i*12,216+r*10+32*cos(i/7)+8*sin(i*37+r*13),4.1,r===1?blue:deep));
   b+=l(326,69,326,190,red,2,dash)+target(326,85,1.45)+l(157,139,157,241,red,2,dash)+target(157,142,.96);
   break;
  case 11:
   b+=fillDown(x=>326-99*wave(x,358,55)-41*wave(x,190,54),sky)+fillDown(x=>326-99*wave(x,358,55)-41*wave(x,190,54),cut)+polygon('63,74 519,74 458,151 106,151',blue)+l(73,88,507,88,cream,5)+l(0,115,599,115,deep,2)+l(100,151,552,151,red,2,dash)+l(346,227,552,227,red,2,dash)+arr(512,157,63)+arr(512,220,63,-1)+target(358,227,.8);
 }
 return [title,note,b];
}

// XII. Things remembered by the people on board.
function keepsakes(j,{cut,etch}){
 const [title,note]=[
 ['Father’s watch','On the day she became master he kept the seconds in his head.'],
 ['Two equal loops','Kit undid the bow and tied it all over again.'],
 ['The orange','My half grew smaller every time he told the story.'],
 ['At closing time','The weight of the key surprised me even more than the invitation.'],
 ['Lisbon','I had six months to find the right words and used the back of an envelope.'],
 ['The last bowl','The boy slept with a grain of sugar on his cheek.'],
 ['The stamp','It took two days for the ink to come off her wrist.'],
 ['New soles','He left the good shoes on this side.'],
 ['Borrowed pearls','I held them in both hands until the bus came.'],
 ['Bamboo and circles','She had to practise losing to her father.'],
 ['A drawer for mistakes','Mei filed even the marks we had agreed to rub out.'],
 ['The dark one','For years I thought it was her favourite.']
 ][j];
 let b=box(0,0,600,400,cream,'none')+dot(300,200,155,mist,deep,1)+dot(300,200,149,etch,deep,1);
 const shadow=(x,y,u,v)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+cut+'"/>';
 const pip=(x,y,k,c)=>dot(x,y,k,c)+dot(x,y,k*.64,cream,c)+dot(x,y,k*.33,c,'none');
 switch(j){
  case 0:
   b+=turn(34,300,200,box(256,29,88,342,red)+box(264,29,72,342,cut)+box(411,182,23,36,gold)+dot(300,200,117,gold)+dot(300,200,104,cream)+seq(60,i=>turn(i*6,300,200,l(300,101,300,i%5?108:118,blue,i%5?1:4)))+l(300,200,239,166,blue,7)+l(300,200,352,131,blue,4)+l(280,189,380,247,red,2)+dot(300,200,8,gold));
   break;
  case 1:
   b+=shadow(304,303,203,24)+path('M121 284V132Q160 177 220 124L277 101Q306 180 418 206Q496 220 493 282Z',blue,4,red)+path('M120 277Q215 300 497 271L490 305H121Z',blue,3,cream)+path('M311 278Q351 204 415 207Q490 213 490 272Z',blue,3,gold)+path('M135 145Q167 176 217 128L261 106',cream,7)+seq(3,i=>dot(237+i*28,158+i*21,9,blue,cream)+l(237+i*28,158+i*21,289+i*28,120+i*21,cream,6))+path('M272 140C211 76 178 50 170 87S240 134 272 140C360 73 412 84 398 111S342 140 272 140L194 215M272 140Q309 184 360 173',cream,6)+dot(272,140,10,gold);
   break;
  case 2:
   b+=shadow(300,306,171,29)+dot(243,195,116,red)+dot(243,195,114,cut,'none')+path('M239 85Q271 28 355 49Q324 115 239 85Z',blue,2,deep)+l(239,85,332,57,cream)+dot(368,228,101,gold)+dot(368,228,95,cream)+seq(10,i=>turn(i*36,368,228,path('M368 217L346 145Q369 131 390 145Z',red,1.5,gold)+l(368,208,368,155,red,1.3)));
   break;
  case 3:
   b+=turn(-28,300,200,box(197,179,279,43,gold)+polygon('389,221 389,285 412,285 412,254 432,254 432,278 465,278 465,221',gold)+l(274,192,467,192,cream,5)+box(251,164,23,73,gold)+dot(179,200,86,gold)+dot(179,200,71,cut)+dot(179,200,51,cream)+dot(179,200,46,mist)+l(104,157,68,113,red,6)+l(110,151,147,54,red,6));
   break;
  case 4:
   b+=turn(-9,300,200,box(132,103,353,225,cut,'none')+box(119,86,353,225,cream)+polygon('119,311 289,166 472,311',mist)+polygon('119,86 296,233 472,86',cream)+dot(296,223,27,red)+star(296,223,21,cream)+lines(249,117,100,5,9,blue,1.4))+turn(23,358,268,box(330,251,191,16,red)+polygon('330,251 306,259 330,267',gold)+box(500,251,11,16,gold));
   break;
  case 5:
   b+=shadow(300,297,145,26)+path('M116 183Q146 303 300 307Q454 303 484 183Z',blue,3,cream)+path('M120 194Q300 345 480 194',blue,5)+box(241,296,118,13,blue)+shadow(300,183,185,67)+'<ellipse cx="300" cy="183" rx="183" ry="67" fill="'+red+'" stroke="'+blue+'" stroke-width="4"/>'+seq(26,i=>dot(300+sin(i*5)*(76+i*2),180+cos(i*7)*(20+i),7,gold,blue,1))+path('M358 182Q349 128 408 119L513 62Q544 56 528 84L437 171Q410 208 358 182Z',blue,3,cream)+path('M362 169Q380 114 431 153Q410 191 362 169Z',deep,2,sky);
   break;
  case 6:
   b+=shadow(300,290,174,29)+turn(-11,300,200,path('M230 222Q297 208 243 113C194 29 405 29 357 113Q303 208 370 222Z',blue,3,red)+path('M276 95Q286 74 322 82',gold,7)+box(174,213,252,67,gold)+box(161,269,278,19,blue)+box(170,288,260,13,red)+box(186,223,228,35,cut));
   break;
  case 7:
   for(const d of [-1,1])b+=shift(300+89*d,199,path('M-53 -4Q-84 -133 0 -136Q78 -140 62 -13L48 106Q-6 154 -52 106Z',blue,3,deep)+path('M-49 -4Q-78 -124 0 -127Q72 -132 55 -13L43 100Q-6 144 -46 100Z',blue,2,gold)+path('M-58 -12Q-69 -142 3 -135Q81 -137 66 -11Q6 -62 -58 -12Z',blue,3,red)+path('M-56 -26Q3 -77 67 -24',cream,4)+lines(-33,9,66,12,7,blue,1),1,d*15);
   break;
  case 8:
   b+=turn(-21,300,200,box(183,86,234,228,blue)+box(202,103,196,193,deep)+seq(32,i=>dot(300+151*cos(i*pi/16),199+107*sin(i*pi/16),i===23?11:13,cream)+dot(302+151*cos(i*pi/16),195+107*sin(i*pi/16),4,gold,'none'))+box(272,81,56,21,gold)+dot(300,91,8,red));
   break;
  case 9:
   b+=turn(-14,237,180,box(137,89,161,208,deep)+box(130,73,161,208,cream)+pip(211,178,55,red)+pip(211,178,28,deep))+turn(14,373,222,box(305,136,161,208,deep)+box(298,120,161,208,cream)+seq(6,i=>shift(342+i%2*70,159+Math.floor(i/2)*64,box(-8,-20,16,40,i%2?red:deep)+l(-15,0,15,0,blue,5)+l(-12,-21,12,-21,blue,5)+l(-12,21,12,21,blue,5))));
   break;
  case 10:
   b+=polygon('120,91 479,91 521,267 79,267',deep)+polygon('142,107 458,107 490,251 107,251',blue);
   for(let i=0;i<3;i++)b+=shift(300,140+i*35,box(-145,-62,290,145,cream)+lines(-123,-40,246,8,12,deep,1)+path('M-114 11L-64 34 -11 26 16 -46 44 31 97 18',red,3),1,[3,-4,6][i]);
   b+=box(75,241,450,89,gold)+box(78,245,443,79,cut)+box(246,258,108,51,blue)+box(254,265,92,28,cream)+l(263,302,337,302,gold,5);
   break;
  case 11:
   b+=shadow(300,287,213,45)+path('M74 231Q311 339 526 231L453 297Q276 354 145 297Z',blue,3,cream);
   for(let i=0;i<2;i++)b+=shift(213+i*169,209+i*23,path('M-103 -26L-84 37Q-37 70 84 37L103 -26Z',blue,3,gold)+seq(9,t=>l(-88+t*22,-20,-73+t*18,37,red,2))+polygon(coords(40,t=>[cos(t*pi/20)*(t%2?108:100),sin(t*pi/20)*(t%2?59:53)-27]),i?gold:deep)+polygon(coords(40,t=>[cos(t*pi/20)*82,sin(t*pi/20)*39-26]),i?gold:blue)+seq(6,t=>dot(cos(t)*51,sin(t)*22-27,5,i?red:deep,'none')),1,i?6:-12);
 }
 return [title,note,b];
}

const subjects=[relief,tides,skyline,lights,bearings,sections,vessels,drifts,plans,shores,instruments,keepsakes];
function get(i){
 if(!Number.isInteger(i)||i<0||i>=144)throw new RangeError('Field plate index must be 0–143');
 const key='waiPlate'+i;
 const [title,note,art]=subjects[i%12](Math.floor(i/12),{cut:'url(#'+key+'A)',etch:'url(#'+key+'B)'});
 const pattern=(a,color,degree,distance,w)=>'<pattern id="'+key+a+'" patternUnits="userSpaceOnUse" width="'+distance+'" height="'+distance+'" patternTransform="rotate('+degree+')">'+l(0,0,0,distance,color,w*2)+'</pattern>';
 const frame=box(14,14,572,372,'none',blue,2)+box(19,19,562,362,'none',blue,1)+path(
  seq(27,k=>'M'+(40+20*k)+' 14v'+(k%5===3?11:6)+'M'+(40+20*k)+' 386v-'+(k%5===3?11:6))+
  seq(17,k=>'M14 '+(40+20*k)+'h'+(k%5===3?11:6)+'M586 '+(40+20*k)+'h-'+(k%5===3?11:6)),blue,1.2);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" role="img" aria-label="'+title+'" stroke-linejoin="round" stroke-linecap="round"><defs>'+
  pattern('A',blue,35,6,1.15)+pattern('B',deep,-37,8,.82)+'<clipPath id="'+key+'C">'+box(19,19,562,362,cream,'none')+'</clipPath></defs>'+
  box(0,0,600,400,cream,'none')+'<g clip-path="url(#'+key+'C)">'+art+'</g>'+frame+'</svg>';
 return {svg,title,note};
}
const plates=Object.freeze({get});
if(typeof module!=='undefined'&&module.exports)module.exports=plates;
if(root)root.Plates=plates;
})(typeof window==='undefined'?null:window);
