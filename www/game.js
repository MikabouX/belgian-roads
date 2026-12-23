/* Belgian Roads. Inclut three.js (licence MIT, https://threejs.org). */
(()=>{var gx=Object.defineProperty;var El=(n,e)=>{for(var t in e)gx(n,t,{get:e[t],enumerable:!0})};var Qh={};El(Qh,{PPOS:()=>bn,S:()=>u,TUT:()=>Ur,clamp:()=>cn,doContinue:()=>jh,emit:()=>Pe,frame:()=>Kh,initState:()=>Wh,kmh:()=>Cl,move:()=>hi,objMet:()=>Ya,objectives:()=>kr,on:()=>Lt,pick:()=>wt,progress:()=>$a,rand:()=>ze,setMode:()=>Oi,shift:()=>zi,startBonus:()=>$h,startEndless:()=>qh,startLevel:()=>Xh,startTitle:()=>Fr,stepWorld:()=>Zh,unlocked:()=>Vh,update:()=>rm,useCornets:()=>Nl,useRoadstar:()=>Za,vel:()=>Fi});var ut=[-5.25,-1.75,1.75,5.2],Nh=[-12.2,-15.7,-19.2],Dh=[.75,1,1.3],qp=[.7,1,1.7],$p=[-3.5,0,3.45],is={aube:{g:["#26346c","#8a5c99","#f08c7c","#ffd59c"],sun:{x:.74,y:.86,r:19,c:"#fff3d6",h:"#ffc48c"},key:"#ffc9a0",keyI:2.5,amb:"#8f86c8",gnd:"#8a6a62",ambI:1.55,haze:"#f3bfa0",cloud:["#ffdccd","#e3a0a4"],sil:["#b393ad","#7a648f"],lights:.45},jour:{g:["#2374cf","#5aa9ee","#a9daf6","#dff1f8"],sun:{x:.24,y:.32,r:15,c:"#fffbe8",h:"#fffadc"},key:"#fff1d2",keyI:3.1,amb:"#b8dcff",gnd:"#8fa56a",ambI:1.5,haze:"#cfe8f2",cloud:["#ffffff","#d3e5f2"],sil:["#a3c6d6","#7aa7bb"],lights:0},dore:{g:["#35579b","#d98f76","#ffc169","#ffe3a4"],sun:{x:.3,y:.78,r:23,c:"#fff6cf",h:"#ffd682"},key:"#ffcf8a",keyI:3.1,amb:"#b09acb",gnd:"#a07a4a",ambI:1.35,haze:"#ffd08c",cloud:["#ffe3b5","#f2a878"],sil:["#cf9565","#96615a"],lights:.2},pluie:{g:["#27304f","#4b5273","#7b7a90","#a9a0a8"],sun:null,key:"#b9c4e2",keyI:1.25,amb:"#8d9ac4",gnd:"#4b5060",ambI:1.75,haze:"#8f909f",cloud:["#5f6480","#3f4664"],sil:["#646884","#454a69"],lights:.8,rain:1,wet:1},nuit:{g:["#050919","#0e1838","#1b2c5a","#31457a"],sun:{x:.24,y:.3,r:13,c:"#f4f1dc",h:"#becdff",moon:1},key:"#9db4ff",keyI:.95,amb:"#4c60a8",gnd:"#232c4a",ambI:1.35,haze:"#2a3c69",cloud:["#22305c","#172148"],sil:["#17244d","#0d1736"],lights:1,stars:1,wet:.35},lever:{g:["#15385f","#3d7996","#f3a25c","#ffe1a6"],sun:{x:.62,y:.9,r:26,c:"#fff0c0",h:"#ffbe6e"},key:"#ffc387",keyI:2.6,amb:"#86a6c6",gnd:"#7d7a5a",ambI:1.5,haze:"#f0bd8c",cloud:["#ffca9a","#cb8b8b"],sil:["#6a8799","#415f77"],lights:.4}},Lr={bxl:{sky:"aube",hill:.35,grass:"#7fae66",fields:["#7fae66","#8ab56c","#6fa05e"],deco:{tree:5,house:6,tower:4,bush:3,poplar:1,frit:.6}},mons:{sky:"jour",hill:.7,grass:"#78bb52",fields:["#86c458","#e3d252","#6bb050","#c1a068","#9bd066"],deco:{tree:5,poplar:5,cow:3,house:2,turbine:1.4,bush:3,frit:.7}},val:{sky:"dore",hill:.6,grass:"#a9b554",fields:["#ecc956","#ddb547","#bdbd59","#cf9048"],deco:{poplar:4,hay:5,tree:3,house:1.5,pylon:1,bush:2,frit:.6}},liege:{sky:"pluie",hill:1.1,grass:"#6b9a56",fields:["#6b9a56","#5c8a4f","#78a25c"],deco:{tree:6,fir:3,pylon:1.5,house:2.5,bush:3,frit:.5}},ard:{sky:"nuit",hill:1.7,grass:"#55915a",fields:["#477f4e","#528c56"],deco:{fir:12,tree:2,bush:2,house:.7,frit:.2}},anv:{sky:"lever",hill:.2,grass:"#8cc165",fields:["#8cc165","#a5d06c","#7ab45a","#d0cb62"],deco:{poplar:5,cow:4,windmill:1.2,turbine:1.4,tree:2,house:1.5,bush:2,frit:.6}},bfr:{sky:"jour",sk:"val",hill:.8,grass:"#9ac658",fields:["#ecc956","#9ac658","#ddb547","#b9ca59"],deco:{poplar:4,hay:5,tree:3,house:1,bush:2}},bde:{sky:"jour",sk:"mons",hill:1,grass:"#68b04e",fields:["#68b04e","#86c658","#589c45"],deco:{fir:5,tree:4,turbine:2,bush:2,house:.6}},blux:{sky:"dore",sk:"liege",hill:1.3,grass:"#84aa53",fields:["#84aa53","#abb855","#6c9c55"],deco:{fir:6,tree:4,house:1,bush:2}},bnl:{sky:"jour",sk:"anv",hill:.05,grass:"#8cc165",fields:["#ea4b46","#f6da46","#8cc165","#f488b4","#a5d06c"],deco:{windmill:2,poplar:4,cow:4,turbine:1,bush:2,house:1},red:1}},Ln=[{id:"bxl",route:"R0",ring:!0,km:14,len:2200,jam:4,works:6,folk:["manneken"],theme:"bxl",obj:[{k:"cub",n:60},{k:"crash",n:1}],sched:[]},{id:"mons",route:"E19",km:55,len:3e3,jam:8,works:12,folk:["gilles","giants"],theme:"mons",obj:[{k:"amb",n:2},{k:"holes",n:0}],sched:[[.24,"amb"],[.5,"amb"],[.74,"amb"]]},{id:"val",route:"E19",km:35,len:3600,country:"fr",jam:9,works:12,folk:["dragon","gilles"],theme:"val",bonus:"fr",obj:[{k:"near",n:5},{k:"flash",n:0}],sched:[[.3,"cam"],[.62,"cam"]]},{id:"liege",route:"E40",km:45,len:4200,country:"de",jam:11,works:14,folk:["tchantches","moussis"],theme:"liege",bonus:"de",obj:[{k:"cub",n:130},{k:"crash",n:1}],sched:[]},{id:"ard",route:"E411",km:130,len:4800,country:"lux",jam:7,works:16,folk:["stilts","moussis"],theme:"ard",bonus:"lux",obj:[{k:"fast",n:1200},{k:"holes",n:0}],sched:[]},{id:"anv",route:"E19",km:50,len:5400,country:"nl",jam:12,works:12,folk:["brabo","giants"],theme:"anv",bonus:"nl",boss:!0,obj:[{k:"near",n:8},{k:"crash",n:2}],sched:[]}],Yp=[[{k:"cub",n:90},{k:"crash",n:0}],[{k:"near",n:6},{k:"crash",n:0}],[{k:"cub",n:120},{k:"holes",n:0}],[{k:"fast",n:1500},{k:"crash",n:0}],[{k:"cub",n:170},{k:"crash",n:1}],[{k:"near",n:12},{k:"crash",n:1}]],jp=["nuit","dore","pluie","nuit","lever","nuit"],ss={fr:{item:"croissant",theme:"bfr",len:1450,speed:31,route:"A2"},de:{item:"bretzel",theme:"bde",len:2800,speed:68,route:"A44"},lux:{item:"jerrycan",theme:"blux",len:1350,speed:31,route:"A6"},nl:{item:"stroopwafel",theme:"bnl",len:1150,speed:27,route:"A16"}},Zp={cam:1,pepe:1,tracteur:1,praline:1,speeder:2,speculoos:2,pistolet:2,caravan:3,choux:3,mayo:3,boar:4,ice:4,fog:4,convoi:5},Nr=["#d9423f","#f2f2ee","#2f74c4","#2c3038","#9aa3b0","#eeb43a","#3f9a5d","#7d3f86","#dd6a34","#1f8f95"],Dr=["#4fb0f0","#e8413a","#ffd02e","#3fae5f","#f07ab2","#f4f1e8","#2b3040","#8d5bd6"],ui=[{id:"titine",price:0,paint:0,perk:null},{id:"camion",price:300,paint:1,perk:"cornet"},{id:"break",price:700,paint:3,perk:"life"},{id:"cuistax",price:1200,paint:2,perk:"magnet"},{id:"tracteur",price:1900,paint:3,perk:"holes"},{id:"roadstar",price:2800,paint:1,perk:"rocket"}],Uh=["manneken","gilles","giants","dragon","tchantches","moussis","stilts","brabo"],kh=20;var Bh={};function Lt(n,e){(Bh[n]=Bh[n]||[]).push(e)}function Pe(n,...e){let t=Bh[n];if(t)for(let i of t)i(...e)}var St=(n,e)=>Pe("sfx",n,e),pt=(n,e,t)=>Pe("msg",n,e,t),cr=(n,e)=>Pe("pop",n,e),ze=(n,e)=>n+Math.random()*(e-n),wt=n=>n[Math.floor(Math.random()*n.length)],cn=(n,e,t)=>n<e?e:n>t?t:n,as=n=>{n=n.slice();for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n};function Jp(n){let e=0;for(let i of n)e+=i[1];let t=Math.random()*e;for(let i of n)if((t-=i[1])<0)return i[0];return n[0][0]}var u={mode:"boot",player:{lane:2,x:ut[2],vx:0,inv:0,lift:0,hop:0}},bn=()=>u.pos+10,Kp=()=>({cub:0,crash:0,holes:0,amb:0,near:0,flash:0,fast:0,mult:1,cpCrash:0,passed:0,said:{}}),Fi=()=>u.speed*Dh[u.gear]*(u.fly>0?1.12:1)*(1-.55*u.drag),Cl=()=>u.bonus&&u.bonus.kind==="de"?Math.round([220,260,300][u.gear]*(1-.55*u.drag)):Math.round(120*Dh[u.gear]*(1-.55*u.drag)),Vh=n=>u.tour>0||u.endless||u.level>=Zp[n],$a=()=>u.bonus?u.dist/u.bonus.len:u.endless?u.dist%u.leg/u.leg:u.dist/u.lv.len,kr=(n,e)=>e?Yp[n]:Ln[n].obj;function Ya(n,e=u.st){return n.k==="crash"||n.k==="holes"||n.k==="flash"?e[n.k]<=n.n:e[n.k]>=n.n}function Wh(){Object.assign(u,{mode:"title",level:0,tour:0,d:0,lv:Ln[0],endless:!1,leg:1500,score:0,lives:3,maxLives:3,dist:0,speed:24,base:24,pos:0,nextSpawn:0,objs:[],deco:[],bridges:[],opp:[],amb:null,bau:0,shake:0,flash:0,stop:0,drag:0,continued:!1,t:0,sirenT:0,gear:1,cornets:0,roadstars:0,fly:0,decoNext:0,oppNext:0,bridgeNext:200,vibT:2,camBeep:0,mult:1,multP:0,laneEnd:[0,0,0,0],smoothFrom:1e9,bonus:null,star:0,slow:0,mayo:0,lock:0,fog:0,fogT:0,fogNext:0,radioNext:0,newsT:0,sprint:!1,st:Kp(),marks:[],sched:[],nearC:null,buf:null,tut:null,boss:null,bossDone:!1,bossDist:0,theme:"bxl",sky:"aube",tunnel:0,legN:0,perk:null}),u.player={lane:2,x:ut[2],vx:0,inv:0,lift:0,hop:0}}function ja(n,e){u.theme=n,u.sky=e||Lr[n].sky,Pe("theme",n,u.sky)}function Il(){for(u.deco=[],u.opp=[],u.decoNext=u.pos-16;u.decoNext<u.pos+330+20;)Qp();for(let n=u.pos+10;n<u.pos+330;n+=ze(25,70))em(n);u.oppNext=u.pos}function Pl(){u.dist=0,u.objs=[],u.bridges=[],u.amb=null,u.bau=0,u.gear=1,u.fly=0,u.mult=1,u.multP=0,u.star=0,u.slow=0,u.mayo=0,u.lock=0,u.fog=0,u.fogT=0,u.sprint=!1,u.st=Kp(),u.drag=0,u.stop=0,u.boss=null,u.bossDone=!1,u.laneEnd=[0,0,0,0],u.smoothFrom=1e9,u.marks=[],u.sched=[],u.nearC=null,u.buf=null,u.tut=null,u.tunnel=0,Object.assign(u.player,{lane:2,x:ut[2],vx:0,inv:0,lift:0,hop:0}),Pe("reset")}function Ll(n){for(;n<520;)n+=nm(n);u.nextSpawn=u.pos+(n-520)}function Xh(n){u.level=n.level,u.tour=n.tour||0,u.endless=!1,u.perk=n.perk||null;let e=u.lv=Ln[u.level],t=u.d=u.level+u.tour*5;u.bonus=null,u.score=0,u.continued=!1,u.maxLives=u.lives=u.perk==="life"?4:3,u.cornets=u.perk==="cornet"?1:0,u.roadstars=u.perk==="rocket"?1:0,u.base=u.speed=t===0?24:Math.min(40,26.5+t*2.3),Pl(),ja(e.theme,u.tour?jp[u.level]:null),Il(),u.marks=[{at:165,kind:"gantry",city:"to",km:e.km},{at:e.len/3,kind:"gantry",city:"mid0",km:Math.round(e.km*2/3),cp:1},{at:e.len*2/3,kind:"gantry",city:"mid1",km:Math.max(1,Math.round(e.km/3)),cp:2},{at:e.len,kind:"gantry",city:"to",final:!0,country:e.country}],e.id==="bxl"&&u.marks.push({at:e.len*.47,kind:"tunnel",len:170}),u.marks.sort((i,s)=>i.at-s.at),u.sched=e.sched.map(i=>({at:i[0]*e.len,kind:i[1]})),u.bridgeNext=u.pos+260,u.radioNext=13,u.fogNext=ze(10,25),u.newsT=u.tour===0&&u.level>0?3.4:0,n.tutorial?(u.tut={step:0,t:0},u.nextSpawn=1e9):Ll(t===0?150:110),Oi("play"),Pe("start","level")}function qh(n){u.level=0,u.tour=0,u.endless=!0,u.perk=n.perk||null,u.d=1,u.legN=0,u.lv={id:"ring",route:"R0",ring:!0,len:1e9,km:0,jam:8,works:10,folk:Ln[0].folk,theme:"bxl"},u.bonus=null,u.score=0,u.continued=!1,u.maxLives=u.lives=u.perk==="life"?4:3,u.cornets=u.perk==="cornet"?1:0,u.roadstars=u.perk==="rocket"?1:0,u.base=u.speed=28.5,Pl(),ja("bxl"),Il(),u.marks=[{at:u.leg-130,kind:"tunnel",len:180,leg:!0}],u.bridgeNext=u.pos+200,u.radioNext=10,u.fogNext=ze(10,25),u.newsT=0,Ll(110),Oi("play"),Pe("start","endless")}var xx=["bxl","mons","val","liege","ard","anv"];function vx(){u.legN++,u.d=Math.min(11,1+u.legN),u.base=Math.min(40,26.5+u.d*2);let n=u.legN%6,e=Ln[n];u.lv={...u.lv,folk:e.folk,theme:e.theme,jam:e.jam,works:e.works,id:e.id},ja(xx[n],u.legN>=6?wt(Object.keys(is)):null),u.deco=u.deco.filter(t=>t.s<bn()-5),u.decoNext=bn()+20,u.marks.push({at:u.leg*(u.legN+1)-130,kind:"tunnel",len:180,leg:!0})}function $h(n){let e=ss[n];if(u.bonus={kind:n,n:0,len:e.len},u.base=u.speed=e.speed,Pl(),ja(e.theme),u.smoothFrom=-1e9,Il(),u.marks=[{at:90,kind:"vms",bonus:n}],n==="fr")for(let t=330;t<e.len-120;t+=380)u.marks.push({at:t,kind:"toll",open:Math.floor(Math.random()*4)});u.marks.push({at:e.len,kind:"gantry",final:!0,bonusEnd:!0}),u.bridgeNext=u.pos+200,u.radioNext=1e9,u.newsT=0,Ll(110),Oi("play"),Pe("start","bonus")}function Fr(n="mons",e){u.bonus=null,u.lv=Ln[1],u.level=1,u.endless=!1,Pl(),ja(n,e),Il(),u.nextSpawn=u.pos,u.bridgeNext=u.pos+90,Oi("title")}function Oi(n){u.mode=n,Pe("mode",n)}function Qp(){let n=Lr[u.theme],e=u.decoNext;if(u.decoNext+=ze(3.4,7.4),bx(e,6))return;let t=Math.random()<.4,i=!t&&Math.random()<.012?"aire":Jp(Object.entries(n.deco)),s=t?-25-ze(2,40):10.6+ze(0,42);if(i==="aire"?s=14+ze(0,4):(i==="house"||i==="tower"||i==="frit")&&(s=t?-32-ze(0,26):17+ze(0,26)),(i==="turbine"||i==="pylon"||i==="windmill")&&(s+=t?-16:16),i==="frit"&&t)return;let r={kind:i,x:s,s:e,sc:ze(.8,1.25),seed:Math.random()*100,v:Math.random()};if(i==="tower"&&(r.h=ze(15,32)),u.deco.push(r),i==="poplar"&&Math.random()<.6)for(let a=1;a<5;a++)u.deco.push({kind:i,x:s,s:e+a*5.5,sc:r.sc*ze(.92,1.06),seed:r.seed+a,v:r.v})}function em(n){u.opp.push({lane:Math.floor(Math.random()*3),s:n,spd:-u.speed*ze(.75,1),color:wt(Nr),van:Math.random()<.2})}function bx(n,e=0){return u.bridges.some(t=>t.kind==="tunnel"&&n>t.s-e&&n<t.s+t.len+e)}function tm(){let n=u.pos+330+20;if(u.bridges.some(t=>Math.abs(t.s+(t.len||0)/2-n)<45+(t.len||0)/2))return;if(!u.bonus&&Math.random()<.27){u.bridges.push({kind:"vms",s:n,n:Math.random()});return}let e=!u.bonus&&Math.random()<.72?wt(u.lv.folk):null;u.bridges.push({kind:"bridge",s:n,folk:e,fx:ze(-3,3)-(e==="dragon"?3.2:1.6)*330/(u.speed*1.05),tag:Math.random()<.3})}function nm(n){if(u.bonus)return _x(n);if(u.boss&&u.boss.st!=="dead")return 12;let e=u.d,t=u.speed,i=u.lv,s=bn(),r=s+n,a=u.endless?.3+.5*$a():(u.dist+n)/i.len,o=a<.2?1.35:a>.86?.78:1-(a-.2)*.28,l=(ze(27,38)-Math.min(11,e*1.25)+(e===0?9:0))*o;if(u.dist+n>i.len-45)return l;let c=g=>s+n*(1-g/t),f=g=>r>u.laneEnd[g]+20,p=(g,S=5)=>{u.laneEnd[g]=r+S},d=as([0,1,2].filter(f)),h=Math.max(0,[0,1,2].filter(f).length-1),v=Vh,M=i.id==="ard"||u.tour>0,x=Jp([["traffic",28],["hole",16],["works",i.works],["acc",6],["truck",9],["panne",5],["jam",e>0?i.jam:3],["frite",u.perk==="cornet"?17:12],["gaufre",5],["roadstar",3.5],["cam",v("cam")?5:0],["amb",u.amb||u.mode!=="play"?0:e>0?6:3],["pepe",v("pepe")?5:0],["tracteur",v("tracteur")?4:0],["speeder",v("speeder")&&u.mode==="play"&&!u.objs.some(g=>g.type==="speeder")?8:0],["caravan",v("caravan")?5:0],["choux",v("choux")?4:0],["convoi",v("convoi")?4:0],["boar",v("boar")&&M?5:0],["ice",v("ice")&&M?6:0],["praline",v("praline")?3:0],["speculoos",v("speculoos")?3:0],["pistolet",v("pistolet")?u.lives<u.maxLives?2.4:.8:0],["mayo",v("mayo")?3:0]]);u.sched.length&&u.dist+n*.2>=u.sched[0].at&&!(u.sched[0].kind==="amb"&&(u.amb||u.mode!=="play"))&&(x=u.sched.shift().kind);let m=g=>(u.objs.push(g),g),b=(g,S,E,I,y,R)=>{m({type:g,lane:S,x:ut[S],s:c(E),w:I,l:y,spd:E,v0:E,hit:!0,solid:!0,seed:Math.random(),...R}),p(S,y+2)},w=(g,S)=>m({type:g,lane:S,x:ut[S],s:r,w:1.9,l:1.9,spd:0,bonus:!0,seed:Math.random()});switch(x){case"pepe":{let g=d.find(S=>S<2);g!==void 0&&h>0&&b("pepe",g,t*.24,2,3.4);break}case"tracteur":f(3)&&b("tracteur",3,t*.16,2.3,4.2);break;case"speeder":m({type:"speeder",lane:-1,x:ut[2],s:s-14,w:2,l:3.6,spd:0,hit:!1,solid:!0,free:!0,warn:1.4}),St("horn2");break;case"caravan":{let g=d[0];g!==void 0&&h>0&&(b("caravan",g,t*.38,2.2,9,{free:!0,ph:Math.random()*6,color:wt(["#9aa3b0","#f2f2ee","#2f74c4"])}),l+=4);break}case"choux":{let g=d.find(S=>S>0);g!==void 0&&h>0&&(b("truck",g,t*.42,2.5,11,{choux:7,drop:0,color:"#3f9a5d"}),l+=8);break}case"convoi":{if(!f(0)||!f(1)||!f(2))break;let g=t*.3,S=c(g),E=m({type:"convoi",lane:1,x:0,s:S,w:5.4,l:14,spd:g,v0:g,hit:!0,solid:!0,free:!0});m({type:"ghost",lane:2,x:ut[2],s:S,w:0,l:14,spd:g,hit:!1,solid:!0,free:!0,parent:E}),p(1,18),p(2,18),l+=14;break}case"boar":m({type:"boar",lane:-1,x:11,s:r,w:1.7,l:1.4,spd:0,hit:!0,free:!0,dir:-1});break;case"ice":as([0,1,2,3].filter(f)).slice(0,Math.random()<.5?2:1).forEach(g=>{m({type:"ice",lane:g,x:ut[g],s:r,w:3,l:7,spd:0,hit:!0}),p(g,7)});break;case"frite":case"gaufre":case"roadstar":case"praline":case"speculoos":case"pistolet":case"mayo":{let g=wt([0,1,2,3]);f(g)&&(w(x,g),p(g,1)),l*=.72;break}case"traffic":{let g=Math.min(h,Math.random()<.3+e*.05?2:1);d.slice(0,g).forEach(S=>{let E=t*ze(.42,.62);Al(S,c(E)+ze(0,3),E),p(S)});break}case"hole":{let g=Math.random()<.35+e*.04?2:1,S=0;for(let E of as([0,1,2,3].filter(f)).slice(0,g)){if(E<3){if(S>=h)continue;S++}m({type:"hole",lane:E,x:ut[E]+ze(-.5,.5),s:r,w:2.3,l:2.2,spd:0,hit:!0,seed:Math.random()*10}),p(E,3)}break}case"works":{let g=d[0],S=ze(30,46);g!==void 0&&h>0&&(m({type:"works",lane:g,x:ut[g],s:r,w:3.3,l:S,spd:0,hit:!0,solid:!0,seed:Math.random()}),p(g,S),l+=S*.35);break}case"acc":{let g=d[0];g!==void 0&&h>0&&(m({type:"acc",lane:g,x:ut[g],s:r,w:3.4,l:8.5,spd:0,hit:!0,solid:!0,c1:wt(Nr),c2:wt(Nr)}),p(g,9));break}case"truck":{let g=d.find(S=>S>0);g!==void 0&&h>0&&(b("truck",g,t*ze(.38,.5),2.5,11,{color:wt(["#d9423f","#2f74c4","#eeb43a","#3f9a5d"])}),l+=5);break}case"panne":f(3)&&(m({type:"panne",lane:3,x:ut[3],s:r,w:2,l:3.4,spd:0,hit:!0,color:wt(Nr)}),p(3));break;case"jam":{if(!f(0)||!f(1)||!f(2))break;let g=3+Math.min(3,Math.floor(e/2)),S=t*.14;for(let E=0;E<g;E++)[0,1,2].forEach(I=>Al(I,c(S)+E*6.2+ze(0,1),S,!0));[0,1,2].forEach(E=>p(E,g*6.2)),v("cam")&&Math.random()<.55&&m({type:"police",lane:-1,x:9.6,s:r+g*3.5,w:2,l:3.4,spd:0}),m({type:"jamsign",lane:-1,x:8.8,s:r-45,w:1,l:.2,spd:0}),u.laneEnd[3]<r&&Gh(3,r,6),l+=g*6.2+14;break}case"cam":u.objs.some(g=>g.type==="cam")||m({type:"cam",lane:-1,x:8.6,s:r,w:1,l:.5,spd:0}),l*=.8;break;case"amb":{let g=u.player.lane===3?2:u.player.lane;u.amb={lane:g,x:ut[g],s:0,w:2.2,l:6,warn:2,passed:!1},l*=.8;break}}if(x!=="jam"&&Math.random()<.5){let g=as([0,1,2,2,1,0,3].filter(S=>u.laneEnd[S]<r));g.length&&Gh(g[0],r+2,Math.min(7,Math.floor((l-4)/4.2)),g)}return l}function Gh(n,e,t,i){let s=i&&Math.random()<.3?cn(n+wt([-1,1]),0,2):n;u.laneEnd[s]>=e&&(s=n);for(let r=0;r<t;r++){let a=r<t/2?n:s;u.objs.push({type:"cub",lane:a,x:ut[a],s:e+r*4.2,w:2,l:1.4,spd:0,bonus:!0,seed:r})}}function _x(n){let e=u.bonus,t=ss[e.kind],i=u.speed,s=bn(),r=s+n,a=u.dist+n,o=ze(30,44);if(a>e.len-40)return o;if(u.marks.concat(u.bridges).some(f=>f.kind==="toll"&&(f.at!==void 0?Math.abs(a-f.at):Math.abs(r-f.s))<44))return 20;let l=f=>s+n*(1-f/i),c=(f,p,d)=>u.objs.push({type:"item",item:t.item,lane:f,x:ut[f],s:p,w:2,l:1.8,spd:0,bonus:!0,seed:d});if(Math.random()<.55){let f=Math.random()<.45,p=Math.floor(Math.random()*4);for(let d=0;d<6;d++)f&&d%2===0&&d&&(p=cn(p+wt([-1,1]),0,3)),c(p,r+d*6,d);o+=30}else e.kind==="nl"?as([0,1,2,3]).slice(0,Math.random()<.4?2:1).forEach(f=>{let p=ze(4,7);u.objs.push({type:"velo",lane:f,x:ut[f]+ze(-.6,.6),s:l(p),w:1,l:1.8,spd:p,hit:!0,free:!0,seed:Math.random()*9,color:wt(["#ff7a1a","#2f74c4","#e8413a","#3f9a5d"])})}):(as([0,1,2]).slice(0,Math.random()<.35?2:1).forEach(f=>{if(e.kind==="de"&&f>0&&Math.random()<.5){let p=i*.3;u.objs.push({type:"truck",lane:f,x:ut[f],s:l(p),w:2.5,l:11,spd:p,v0:p,hit:!0,solid:!0,color:wt(["#d9423f","#2f74c4","#eeb43a"])})}else{let p=i*ze(.35,.5);Al(f,l(p),p)}}),c(Math.floor(Math.random()*4),r+18,0));return o}function Al(n,e,t,i){u.objs.push({type:"car",lane:n,x:ut[n],s:e,w:2,l:3.4,spd:t,v0:t,color:wt(Nr),v:Math.floor(Math.random()*4),hit:!0,solid:!0,jam:i})}function Fh(n){let e=u.player,t=bn();return Math.abs(e.x-n.x)<(2+n.w)/2-.4&&n.s<t+3.2-.5&&n.s+n.l>t+.5}function Oh(n){u.bonus||(u.multP+=n,u.multP>=6&&u.mult<5&&(u.multP-=6,u.mult++,u.st.mult=Math.max(u.st.mult,u.mult),St("mult",u.mult),Pe("mult",u.mult),u.mult===5&&Ss("mult5","good")),u.multP=Math.min(u.multP,6))}var rs=(n,e)=>{let t=Math.round(n*u.mult);u.score+=t,cr("+"+t,e)},Tl=n=>{u.score=Math.max(0,u.score-n)};function Ss(n,e){u.st.said[n]||(u.st.said[n]=1,pt("say."+n,e))}function Yh(n,e){let t=n.x>u.player.x+.3?1:n.x<u.player.x-.3?-1:wt([-1,1]);n.ko={vx:t*ze(5,10),vy:e?3:ze(5,9),y:0,r:0,vr:t*ze(3,8),t:0},n.hit=!1,n.solid=!1}var im={car:1,pepe:1,panne:1,chou:1,bcone:1,baril:1,velo:0,speeder:1};function Hh(n,e){let t=u.player;if(!(t.inv>0||u.fly>0||u.star>0)){if(u.nearC=null,Pe("impact",n),e&&im[n]&&Yh(e),u.bonus){let i=Math.min(3,u.bonus.n);u.bonus.n-=i,t.inv=1.2,u.shake=.4,u.drag=.6,pt("crash."+n,"bad"),i&&cr("\u2212"+i,"bad"),St("crash",.6),Pe("vib",[120,50,120]);return}if(u.mult=1,u.multP=0,Pe("mult",1),u.cornets>0){u.cornets--,t.inv=1.4,u.shake=.3,Pe("skills"),pt("shield","gold"),St("shield"),Pe("burst",t.x,1,12,"fries",26),Pe("vib",80);return}u.st.crash++,u.st.cpCrash++,u.lives--,t.inv=2,u.shake=.55,u.stop=.09,u.drag=1,pt("crash."+n,"bad"),St(n==="hole"?"thump":"crash",1),Pe("burst",t.x,1,10+3.4,"spark",26),Pe("vib",[220,70,260]),u.lives<=0&&yx()}}function yx(){u.mode="dying",Pe("dying")}function jh(){u.continued=!0,u.lives=1,u.player.inv=3,u.drag=0,u.shake=0,u.objs=u.objs.filter(n=>n.s-u.pos>110||!n.hit),u.amb=null,u.boss&&(u.boss.off=Math.max(u.boss.off,Xa)),Oi("play")}function hi(n){if(u.mode!=="play")return;if(u.lock>0){u.buf=n;return}let e=u.player,t=cn(e.lane+n,0,3),i=e.lane;if(t===i)return;e.lane=t,St("lane",t===3);let s=bn()+3.2,r=Fi(),a=u.objs.find(o=>o.hit&&!o.bonus&&o.type!=="ice"&&Math.abs(o.x-ut[i])<1.8&&o.s>s-.5&&o.s-s<(r-(o.spd||0))*.36+1);a&&!u.fly&&u.star<=0&&(u.nearC={o:a,t:.5}),u.tut&&qa(n>0?"right":"left")}function zi(n){if(u.mode!=="play")return;let e=cn(u.gear+n,0,2);e!==u.gear&&(u.gear=e,St("gear",e)),u.tut&&n>0&&qa("up"),u.tut&&n<0&&qa("down")}function Nl(){if(u.mode!=="play"||u.cornets<3)return!1;u.cornets-=3;let n=0;for(let e of u.objs){let t=e.s-u.pos;t+e.l>2&&t<150&&e.hit&&(Pe("burst",e.x,1.2,t+e.l/2,"fries",14),Yh(e),e.ko.vy+=4,im[e.type]||(e.gone=!0),n++)}return u.objs=u.objs.filter(e=>!e.gone),u.amb&&u.amb.warn<=0&&(u.amb=null),u.shake=.35,u.flash=.2,rs(n*40,"gold"),u.boss&&u.boss.st!=="dead"&&Jh(3),Pe("burst",u.player.x,2,14,"fries",60),Pe("skills"),pt("storm","gold"),St("storm"),Pe("vib",[60,40,60,40,120]),!0}function Za(){return u.mode!=="play"||u.roadstars<1||u.fly>0?!1:(u.roadstars--,u.flyMax=u.fly=u.perk==="rocket"?5.4:3.8,pt("fly","gold"),St("rocket"),Pe("skills"),Pe("vib",150),!0)}var Ur=["right","left","up","down","cub"];function qa(n){if(Ur[u.tut.step]===n){if(u.tut.step++,u.tut.t=0,St("good"),Ur[u.tut.step]==="cub"){let e=bn();[0,1,2].forEach(t=>Gh(t,e+45+t*24,5)),u.tut.need=u.st.cub+5}u.tut.step>=Ur.length?(u.tut=null,Pe("tut","done"),Mx()):Pe("tut",Ur[u.tut.step])}}function Mx(){u.objs=u.objs.filter(n=>n.s<u.pos+100),Ll(130)}function Zh(n,e){for(u.t+=n,u.pos+=e*n;u.pos+330+20>=u.decoNext;)Qp();u.pos>=u.oppNext&&(em(u.pos+330+10),u.oppNext=u.pos+ze(8,30));for(let s of u.opp)s.s+=s.spd*n;let t=u.pos-16;u.opp=u.opp.filter(s=>s.s>t),u.deco=u.deco.filter(s=>s.s>t-6),u.bridges=u.bridges.filter(s=>s.s+(s.len||0)>t-8);for(let s of u.bridges)s.folk&&(s.fx+=(s.folk==="dragon"?3.2:1.6)*n);let i=u.objs.filter(s=>s.solid);for(let s of u.objs){if(s.ko){let r=s.ko;r.t+=n,r.vy-=22*n,r.y+=r.vy*n,r.y<0&&(r.y=0,r.vy*=-.35,r.vx*=.6,r.vr*=.5),s.x+=r.vx*n,r.r+=r.vr*n,s.s+=e*.55*Math.max(0,1-r.t)*n,r.t>2.2&&(s.dead=!0);continue}if(!s.free&&(s.spd>0||s.v0)){if(!s.jam){let r=null;for(let o of i){if(o===s||o.lane!==s.lane||o.s<=s.s)continue;o.s-(s.s+s.l)<13&&o.spd<s.v0&&(!r||o.s<r.s)&&(r=o)}let a=u.amb&&u.amb.warn<=0&&u.amb.lane===s.lane&&s.s>u.amb.s&&s.s-u.amb.s<50;if(r||a){let o=!1;if(s.type==="car"&&(a||s.s-u.pos>70)){for(let l of as([s.lane-1,s.lane+1]))if(!(l<0||l>2)&&!i.some(c=>c!==s&&c.lane===l&&c.s<s.s+s.l+15&&c.s+c.l>s.s-11)){s.lane=l,s.blink=l>s.lane?1:-1,o=!0;break}}!o&&r&&(s.spd=Math.max(r.spd,s.spd-26*n),s.brake=!0)}else s.spd=Math.min(s.v0,s.spd+8*n),s.brake=!1;s.x+=(ut[s.lane]-s.x)*Math.min(1,n*2.6)}s.s+=s.spd*n}}}var Xa=18;function Sx(){let n=9+u.tour*4;u.boss={off:330,x:0,tx:0,hp:n,max:n,st:"arrive",t:0,atk:2.2,weak:3,chargeNext:6,moveT:3,hitT:0,beep:0},u.bossDist=u.dist,u.objs=u.objs.filter(e=>e.s-u.pos<70),u.amb=null,Pe("boss","start"),Pe("vib",[200,100,200,100,400])}var sm=(n,e)=>Math.abs(ut[n]-e)<3;function wx(){let n=u.boss,e=bn(),t=[0,1,2,3].filter(i=>sm(i,n.tx));as(t).slice(0,Math.random()<.45+(1-n.hp/n.max)*.4?2:1).forEach(i=>{let s=wt(["bcone","bcone","hole","baril"]),r=e+n.off-1.5,a=Fi()*.66;u.objs.push({type:s,lane:i,x:ut[i]+ze(-.4,.4),s:r,w:s==="hole"?2.3:1.5,l:s==="hole"?2.2:1,spd:a,drop:!0,free:!0,hit:!0,seed:Math.random()*10})}),St("drop")}function Jh(n){let e=u.boss;if(!(!e||e.st==="dead"))if(e.hp=Math.max(0,e.hp-n),e.hitT=.45,u.shake=.3,Pe("burst",e.x,3,e.off+10,"spark",24),St("bosshit"),Pe("vib",90),e.hp<=0){e.st="dead",u.flash=.45,u.shake=.8,u.stop=.16;let t=5e3*(1+u.tour);u.score+=t,Pe("burst",e.x,4,e.off+10,"confetti",120),Pe("burst",e.x,3,e.off+10,"smoke",30),pt("boss.dead","gold",{n:t}),Pe("boss","dead"),Pe("vib",[100,50,100,50,500])}else pt(n>1?"boss.storm":"boss.hit","gold")}function Ex(n,e){let t=u.boss,i=u.player,s=bn(),r=1-t.hp/t.max;switch(t.t+=n,t.hitT=Math.max(0,t.hitT-n),t.st){case"arrive":t.off+=(Xa-t.off)*Math.min(1,n*1.1),t.off<Xa+3&&(t.st="fight");break;case"fight":if(t.moveT-=n,t.moveT<=0&&(t.moveT=ze(2,3.4)-r*.8,t.tx=wt($p.filter(a=>a!==t.tx))),t.atk-=n,t.atk<=0&&(t.atk=ze(1.1,1.8)-r*.5,wx()),t.weak-=n,t.weak<=0){t.weak=ze(3,4.4);let a=wt([0,1,2,3].filter(o=>!sm(o,t.tx)));u.objs.push({type:"finchantier",lane:a,x:ut[a],s:s+t.off+ze(-2,4),w:2,l:1.8,spd:Fi()*.66,drop:!0,free:!0,bonus:!0,seed:0})}t.hp<=t.max*.6&&(t.chargeNext-=n,t.chargeNext<=0&&(t.st="warn",t.warn=1.5,t.tx=t.x,pt("boss.back","bad")));break;case"warn":t.warn-=n,t.beep-=n,t.beep<=0&&(t.beep=.24,St("beep")),t.warn<=0&&(t.st="charge",t.rammed=!1);break;case"charge":t.off-=40*n,t.off<=1.5&&(t.st="back");break;case"back":t.off+=22*n,t.off>=Xa&&(t.off=Xa,t.st="fight",t.chargeNext=ze(5.5,8.5)-r*2.5);break;case"dead":t.off+=14*n,t.x+=(t.x>=0?1:-1)*8*n,t.off>90&&(u.boss=null);return}t.x+=(t.tx-t.x)*Math.min(1,n*1.6),t.off<3&&!t.rammed&&Math.abs(i.x-t.x)<3.9&&u.fly<=0&&(t.rammed=!0,u.star>0?(pt("boss.star","gold"),Jh(2)):Hh("boss"))}function Tx(n){let e=u.st.cpCrash===0;u.st.cpCrash=0,e&&rs(250,"good"),pt(e?"cp.clean":"cp.pass",e?"good":"info",{city:n.city}),St("checkpoint"),Pe("checkpoint"),n.cp===2&&(u.st.holes===0?Ss("noholes","good"):u.st.crash===0&&Ss("clean","good"))}function Ax(n){let e=bn()+(n.at-u.dist),t={...n,s:e};n.kind==="tunnel"?(u.bridges=u.bridges.filter(i=>i.s+10<e-20||i.s>e+n.len+25),u.deco=u.deco.filter(i=>i.s<e-6||i.s>e+n.len+6)):u.bridges=u.bridges.filter(i=>i.kind==="tunnel"||Math.abs(i.s-e)>30),n.final&&(n.country||n.bonusEnd)&&(u.smoothFrom=Math.min(u.smoothFrom,e-40)),u.bridges.push(t)}function rm(n){let e=u.player,t=u.lv,i=u.bonus,s=i?i.len:t.len,r=$a();if(u.stop>0){u.stop-=n;return}i||(u.speed=u.base*(1+.1*r+(!u.endless&&r>.86?.06:0))),!i&&t.boss&&!u.boss&&!u.bossDone&&r>=.8&&(u.bossDone=!0,Sx());let a=u.boss&&u.boss.st!=="dead";u.drag=Math.max(0,u.drag-n*.85);let o=Fi();Zh(n,o);let l=bn(),c=e.x;if(u.lock>0&&(u.lock=Math.max(0,u.lock-n),u.lock===0&&u.buf)){let h=u.buf;u.buf=null,hi(h)}if(e.x+=(ut[e.lane]-e.x)*Math.min(1,n*(u.lock>0?6:13)),e.vx+=((e.x-c)/Math.max(n,.001)-e.vx)*Math.min(1,n*18),e.inv=Math.max(0,e.inv-n),e.hop=Math.max(0,e.hop-n*2.4),u.fly>0&&(u.fly-=n,u.fly<=0&&(u.fly=0,e.inv=Math.max(e.inv,.9),St("land"),Pe("burst",e.x,.2,10+1.5,"dust",16))),e.lift+=((u.fly>.25?1:0)-e.lift)*Math.min(1,n*6),u.shake=Math.max(0,u.shake-n),u.flash=Math.max(0,u.flash-n),u.tut||(u.dist+=o*n),a&&(u.dist=Math.min(u.dist,u.bossDist)),u.tut||(u.score+=o*n*(1+u.d*.2)*qp[u.gear]*(i?.5:u.mult)),u.gear===2&&!i&&(u.st.fast+=o*n),u.nearC&&(u.nearC.t-=n,u.nearC.t<=0&&(u.nearC=null,u.st.near++,rs(60,"near"),Oh(2),St("near"),Pe("near"),u.st.near===5&&Ss("near5","good"))),u.boss&&Ex(n,o),u.mode!=="play")return;for(;u.marks.length&&u.marks[0].at-u.dist<=345;)Ax(u.marks.shift());u.pos>=u.nextSpawn&&(u.nextSpawn=u.pos+nm(520)),u.pos>=u.bridgeNext&&u.dist<s-330-60&&!a&&(tm(),u.bridgeNext=u.pos+ze(170,300)),u.tunnel=0;for(let h of u.bridges)if(h.folk&&!h.announced&&h.s-u.pos<80&&(h.announced=!0,pt("folk."+h.folk,"folk"),Pe("folk",h.folk)),h.cp&&!h.done&&h.s<=l&&(h.done=!0,Tx(h)),h.kind==="tunnel"&&(l>h.s-6&&l<h.s+h.len&&(u.tunnel=1),h.leg&&!h.done&&l>h.s+45&&(h.done=!0,vx(),Pe("leg",u.legN)),!h.warned&&h.s-l<90&&(h.warned=!0,pt("tunnel","info"))),h.kind==="toll"&&!h.done&&(!h.hint&&h.s-l<170&&(h.hint=!0,pt("toll.hint","good")),h.s<=l+1.5))if(h.done=!0,e.lane===h.open)u.score+=500,cr("+500","good"),pt("toll.ok","good"),St("good"),Pe("vib",30);else{let v=Math.min(3,i.n);i.n-=v,Tl(150),u.shake=.45,u.drag=.5,pt("toll.no","bad"),v&&cr("\u2212"+v,"bad"),St("crash",.6),Pe("burst",e.x,1,10+3.4,"spark",16),Pe("vib",[160,60,160])}u.newsT>0&&(u.newsT-=n,u.newsT<=0&&Pe("radio","news",u.level)),u.radioNext-=n,!i&&!a&&!u.tut&&u.radioNext<=0&&(Pe("radio","traffic",t.id),u.radioNext=ze(24,36)),!i&&!u.endless&&!u.sprint&&r>.86&&!a&&(u.sprint=!0,pt(t.country?"sprint.border":"sprint.city","gold",{city:"to"}),St("sprint"),Pe("sprint"));let f=!i&&Vh("fog")&&(t.id==="ard"||u.tour>0&&is[u.sky].lights>.5);u.fogNext-=n,u.fogT-=n,f&&u.fogNext<=0&&(u.fogT=ze(6,10),u.fogNext=ze(18,32),pt("fog","info")),u.fog+=((u.fogT>0?1:0)-u.fog)*Math.min(1,n*1.1);let p=u.mayo>0?9:u.perk==="magnet"?5.2:0;for(let h of u.objs){if(h.ko)continue;h.drop&&(h.s+=h.spd*n);let v=h.s-u.pos;switch(h.type){case"speeder":if(h.warn>0){if(h.warn-=n,h.s=l-14,h.warn<=0){let x=as([e.lane-1,e.lane+1].filter(m=>m>=0&&m<=3)).find(m=>!u.objs.some(b=>b!==h&&b.solid&&b.lane===m&&b.s<l+30&&b.s+b.l>l-16));x===void 0?h.dead=!0:(h.lane=x,h.x=ut[x],h.hit=!0,h.right=x>e.lane,h.color=wt(["#16181d","#262a33","#4a0f12"]),St("whoosh"))}}else if(!h.dead){if(h.spd=o+13,h.s+=h.spd*n,!h.cut&&h.s>l+4.5){h.cut=!0;let M=e.lane;M!==h.lane&&M<3&&!u.objs.some(x=>x!==h&&x.solid&&x.lane===M&&x.s>l&&x.s<l+32)&&(h.lane=M,h.cutT=.9),pt(h.right?"speeder.right":"speeder.left","warn"),Pe("word",2)}h.cutT=Math.max(0,(h.cutT||0)-n),h.x+=(ut[h.lane]-h.x)*Math.min(1,n*(h.cut?5:3))}break;case"caravan":h.s+=h.spd*n,h.x=ut[h.lane]+Math.sin(u.t*1.4+h.ph)*1.9;break;case"convoi":h.s+=h.spd*n;break;case"ghost":h.s=h.parent.s;break;case"velo":h.s+=h.spd*n,h.x+=Math.sin(u.t*3+h.seed)*.25*n;break;case"boar":v<95&&(h.moving||(h.moving=!0,pt("boar","warn"),St("boar")),h.x+=h.dir*7*n);break;case"truck":if(h.choux>0&&v>16&&v<150&&(h.drop2=(h.drop2||0)-n,h.drop2<=0)){h.drop2=.55,h.choux--;let M=cn(h.lane+wt([-1,0,1]),0,3);u.objs.push({type:"chou",lane:M,x:ut[M]+ze(-.8,.8),s:h.s-1.5,w:1.1,l:1,spd:0,hit:!0,seed:Math.random()*6}),h.announced||(h.announced=!0,pt("choux","warn"))}break;case"police":!h.checked&&h.s<=l+2&&(h.checked=!0,e.lane===3&&!u.fly&&(u.flash=.3,Tl(300),u.st.flash++,cr("\u2212300","bad"),pt("flash.bau","warn"),St("shutter"),Pe("vib",120)));break;case"cam":if(!h.checked){let M=h.s-l;M<230&&(u.camBeep-=n,h.warned||(h.warned=!0,u.camBeep=0),u.camBeep<=0&&(u.camBeep=Math.max(.18,M/110),St("radar"))),M<=2&&(h.checked=!0,u.gear===2&&!u.fly?(u.flash=.4,Tl(400),u.st.flash++,cr("\u2212400","bad"),pt("flash.cam","warn",{n:Cl()}),St("shutter"),Pe("vib",150)):(rs(50,"good"),pt("flash.ok","good")))}break}if(u.st.flash>=2&&Ss("flash2","warn"),p&&h.bonus&&!h.taken&&v>0&&v<45&&(u.mayo>0||h.type==="cub"||h.type==="item")&&Math.abs(h.x-e.x)<p&&(h.x+=(e.x-h.x)*Math.min(1,n*3.5)),h.hit&&Fh(h)){if(u.fly>0)continue;if(h.type==="ice"){h.hit=!1,u.star<=0&&(e.lane=cn(e.lane+(e.lane===0?1:e.lane===3?-1:wt([-1,1])),0,3),u.lock=.7,pt("ice","ice"),St("skid"),Pe("vib",60));continue}if(u.star>0){Pe("burst",h.x,1,v,"spark",14),Yh(h),rs(50,"gold"),St("smash");continue}if(h.type==="hole"&&u.perk==="holes"){h.hit=!1,e.hop=1,St("thump",.5),rs(20,"good");continue}if(e.inv>0){h.type!=="works"&&h.type!=="convoi"&&(h.hit=h.type==="hole"?!1:h.hit);continue}if(h.hit=!1,h.type==="hole"&&(e.hop=1,u.st.holes++,Pe("hen",h.x,v+1),u.st.holes===3&&Ss("holes3","warn")),Hh(h.type,h),u.mode!=="play")return}h.solid&&h.spd>0&&!h.passed&&h.s+h.l<l&&h.type!=="ghost"&&h.type!=="speeder"&&(h.passed=!0,h.hit&&(u.st.passed++,Oh(1))),h.bonus&&!h.taken&&Fh(h)&&(h.taken=!0,Rx(h))}u.objs=u.objs.filter(h=>h.s+h.l>u.pos-16&&!h.taken&&!h.dead&&h.s<u.pos+330+260);let d=u.amb;if(d)if(d.warn>0)d.warn-=n,u.sirenT-=n,d.s=u.pos-14,u.sirenT<=0&&(u.sirenT=.9,St("siren"));else{if(d.s+=(o+Math.max(9,.32*o))*n,Fh(d)&&!d.blocked&&!u.fly&&u.star<=0&&e.inv<=0&&(d.blocked=!0,Hh("amb"),u.mode!=="play"))return;!d.passed&&!d.blocked&&d.s>l+3.2&&(d.passed=!0,u.st.amb++,rs(150,"good"),Oh(2),pt("amb.ok","good"),St("good"),u.st.amb===3&&Ss("amb3","good"),u.st.amb===5&&Ss("amb5","good")),d.s-u.pos>220&&(u.amb=null)}e.lane===3&&!u.fly&&!u.tut&&!i?(u.bau+=n,u.bau>3.4&&(u.bau=0,Tl(150),cr("\u2212150","bad"),pt("bau","warn"),St("bad"),Pe("vib",100))):u.bau=0,!i&&t.country&&!u.endless&&u.dist>t.len*.72&&(u.vibT-=n,u.vibT<=0&&(u.vibT=ze(1.2,2.8),Pe("vib",35))),u.dist>=s&&Oi(i?"bonusdone":"leveldone")}function Rx(n){let e=[n.x,1.4,n.s-u.pos];switch(n.type){case"cub":u.st.cub++,u.score+=10*u.mult,St("coin"),Pe("cub"),u.tut&&Ur[u.tut.step]==="cub"&&u.st.cub>=u.tut.need&&qa("cub");return;case"item":{let t=u.bonus;t.n++,u.score+=40,St("coin"),t.n%10===0&&pt("bonus.count","gold",{n:t.n,item:ss[t.kind].item});return}case"frite":u.cornets++,pt(u.cornets===3?"got.frite3":"got.frite","gold",{n:u.cornets});break;case"gaufre":rs(300,"gold"),pt("got.gaufre","gold");break;case"roadstar":u.roadstars++,pt("got.roadstar","gold");break;case"praline":u.star=5,pt("got.praline","gold");break;case"speculoos":u.slow=4.5,pt("got.speculoos","gold");break;case"pistolet":u.lives<u.maxLives+1?(u.lives++,pt("got.pistolet","good"),Pe("lives")):rs(400,"good");break;case"mayo":u.mayo=8,pt("got.mayo","gold");break;case"finchantier":Pe("burst",...e,"gold",16),Jh(1),Pe("vib",25);return}Pe("burst",...e,"gold",18),St("power",n.type),Pe("skills"),Pe("vib",25)}function Kh(n){if(u.mode==="play"){let e=u.star>0,t=u.mayo>0;u.star=Math.max(0,u.star-n),u.slow=Math.max(0,u.slow-n),u.mayo=Math.max(0,u.mayo-n),e&&u.star<=0&&(u.player.inv=Math.max(u.player.inv,.8)),t&&u.mayo<=0&&pt("mayoend","info"),u.tut&&(u.tut.t+=n,u.tut.step===4&&u.tut.t>9&&qa("cub")),rm(n*(u.slow>0?.5:1))}else if(u.mode==="dying"){u.t+=n,u.shake=Math.max(0,u.shake-n),u.flash=Math.max(0,u.flash-n),u.drag=1;let e=Fi()*Math.max(0,u.dieV=(u.dieV===void 0?1:u.dieV)-n*1.1);u.pos+=e*n}else if(u.mode==="title"){if(Zh(n,20),u.player.lane=2,u.player.x=ut[2],u.player.vx=0,u.player.inv=0,u.pos>=u.nextSpawn){let e=Math.random()<.5?0:1,t=20*ze(.45,.62);u.objs.some(i=>i.lane===e&&i.s>u.pos+150)||Al(e,u.pos+240,t),u.nextSpawn=u.pos+ze(14,40)}u.pos>=u.bridgeNext&&(tm(),u.bridgeNext=u.pos+ze(260,420)),u.objs=u.objs.filter(e=>e.s+e.l>u.pos-16&&!e.dead)}else u.t+=n*.3;u.mode!=="dying"&&(u.dieV=void 0)}var uh={};El(uh,{burst:()=>pn,clearSigns:()=>Qd,dbg:()=>S2,draw:()=>ep,grass:()=>ip,guy:()=>Wd,init:()=>Jd,resize:()=>Da,screenPos:()=>tp,setQuality:()=>ch,setSignText:()=>$d,skyColors:()=>np,theme:()=>Kd,thumb:()=>M2,view:()=>at});var Bm=0,Ff=1,Gm=2;var vr=1,Hm=2,pa=3,zs=0,jn=1,pi=2,$i=0,ma=1,br=2,Of=3,zf=4,$c=5;var _r=100,Vm=101,Wm=102,Xm=103,qm=104,$m=200,Yc=201,Ym=202,jm=203,Bf=204,ko=205,Zm=206,Jm=207,Km=208,Qm=209,e0=210,t0=211,n0=212,i0=213,s0=214,ac=0,oc=1,lc=2,ea=3,cc=4,uc=5,hc=6,fc=7,jc=0,r0=1,a0=2,Ti=0,Gf=1,Hf=2,Vf=3,Fo=4,Wf=5,Xf=6,qf=7;var $f=300,Bs=301,yr=302,Zc=303,Jc=304,Oo=306,Is=1e3,Gi=1001,dc=1002,yn=1003,o0=1004;var zo=1005;var un=1006,Kc=1007;var Yi=1008;var ti=1009,Yf=1010,jf=1011,ga=1012,Qc=1013,Ai=1014,mi=1015,Ri=1016,eu=1017,tu=1018,xa=1020,Zf=35902,Jf=35899,Kf=1021,Qf=1022,gi=1023,Vi=1026,Gs=1027,nu=1028,iu=1029,Hs=1030,su=1031;var ru=1033,Bo=33776,Go=33777,Ho=33778,Vo=33779,au=35840,ou=35841,lu=35842,cu=35843,uu=36196,hu=37492,fu=37496,du=37488,pu=37489,Wo=37490,mu=37491,gu=37808,xu=37809,vu=37810,bu=37811,_u=37812,yu=37813,Mu=37814,Su=37815,wu=37816,Eu=37817,Tu=37818,Au=37819,Ru=37820,Cu=37821,Iu=36492,Pu=36494,Lu=36495,Nu=36283,Du=36284,Xo=36285,Uu=36286;var co=2300,pc=2301,sc=2302,Tf=2303,Af=2400,Rf=2401,Cf=2402;var l0=3200;var ku=0,c0=1,xs="",rn="srgb",uo="srgb-linear",ho="linear",Ct="srgb";var rc=7680;var u0=519,h0=512,f0=513,d0=514,Fu=515,p0=516,m0=517,Ou=518,g0=519,x0=35044,zu=35048;var ed="300 es",Ei=2e3,ta=2001;function Cx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ix(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function v0(){let n=fo("canvas");return n.style.display="block",n}var am={},na=null;function td(...n){let e="THREE."+n.shift();na?na("log",e,...n):console.log(e,...n)}function b0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=b0(n);let e="THREE."+n.shift();if(na)na("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=b0(n);let e="THREE."+n.shift();if(na)na("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mr(...n){let e=n.join(" ");e in am||(am[e]=!0,Xe(...n))}function _0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var y0={[ac]:oc,[lc]:hc,[cc]:fc,[ea]:uc,[oc]:ac,[hc]:lc,[fc]:cc,[uc]:ea},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],om=1234567,ro=Math.PI/180,ia=180/Math.PI;function Mr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function nd(n,e){return(n%e+e)%e}function Px(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Lx(n,e,t){return n!==e?(t-n)/(e-n):0}function ao(n,e,t){return(1-t)*n+t*e}function Nx(n,e,t,i){return ao(n,e,1-Math.exp(-t*i))}function Dx(n,e=1){return e-Math.abs(nd(n,e*2)-e)}function Ux(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function kx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Fx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ox(n,e){return n+Math.random()*(e-n)}function zx(n){return n*(.5-Math.random())}function Bx(n){n!==void 0&&(om=n);let e=om+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gx(n){return n*ro}function Hx(n){return n*ia}function Vx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qx(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),p=r((e-i)/2),d=a((e-i)/2),h=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*p,l*d,o*c);break;case"YZY":n.set(l*d,o*f,l*p,o*c);break;case"ZXZ":n.set(l*p,l*d,o*f,o*c);break;case"XZX":n.set(o*f,l*v,l*h,o*c);break;case"YXY":n.set(l*h,o*f,l*v,o*c);break;case"ZYZ":n.set(l*v,l*h,o*f,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Bu={DEG2RAD:ro,RAD2DEG:ia,generateUUID:Mr,clamp:lt,euclideanModulo:nd,mapLinear:Px,inverseLerp:Lx,lerp:ao,damp:Nx,pingpong:Dx,smoothstep:Ux,smootherstep:kx,randInt:Fx,randFloat:Ox,randFloatSpread:zx,seededRandom:Bx,degToRad:Gx,radToDeg:Hx,isPowerOfTwo:Vx,ceilPowerOfTwo:Wx,floorPowerOfTwo:Xx,setQuaternionFromProperEuler:qx,normalize:Wn,denormalize:Kr},ld=class ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;var ue=ld,qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],d=r[a+0],h=r[a+1],v=r[a+2],M=r[a+3];if(p!==M||l!==d||c!==h||f!==v){let x=l*d+c*h+f*v+p*M;x<0&&(d=-d,h=-h,v=-v,M=-M,x=-x);let m=1-o;if(x<.9995){let b=Math.acos(x),w=Math.sin(b);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w,l=l*m+d*o,c=c*m+h*o,f=f*m+v*o,p=p*m+M*o}else{l=l*m+d*o,c=c*m+h*o,f=f*m+v*o,p=p*m+M*o;let b=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=b,c*=b,f*=b,p*=b}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=r[a],d=r[a+1],h=r[a+2],v=r[a+3];return e[t]=o*v+f*p+l*h-c*d,e[t+1]=l*v+f*d+c*p-o*h,e[t+2]=c*v+f*h+o*d-l*p,e[t+3]=f*v-o*p-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(r/2),d=l(i/2),h=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*f*p+c*h*v,this._y=c*h*p-d*f*v,this._z=c*f*v+d*h*p,this._w=c*f*p-d*h*v;break;case"YXZ":this._x=d*f*p+c*h*v,this._y=c*h*p-d*f*v,this._z=c*f*v-d*h*p,this._w=c*f*p+d*h*v;break;case"ZXY":this._x=d*f*p-c*h*v,this._y=c*h*p+d*f*v,this._z=c*f*v+d*h*p,this._w=c*f*p-d*h*v;break;case"ZYX":this._x=d*f*p-c*h*v,this._y=c*h*p+d*f*v,this._z=c*f*v-d*h*p,this._w=c*f*p+d*h*v;break;case"YZX":this._x=d*f*p+c*h*v,this._y=c*h*p+d*f*v,this._z=c*f*v-d*h*p,this._w=c*f*p-d*h*v;break;case"XZY":this._x=d*f*p-c*h*v,this._y=c*h*p-d*f*v,this._z=c*f*v+d*h*p,this._w=c*f*p+d*h*v;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],p=t[10],d=i+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*f,this.y=i+l*f+o*c-r*p,this.z=s+l*p+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ef.copy(this).projectOnVector(e),this.sub(ef)}reflect(e){return this.sub(ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;var L=cd,ef=new L,lm=new qn,ud=class ud{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],d=i[2],h=i[5],v=i[8],M=s[0],x=s[3],m=s[6],b=s[1],w=s[4],g=s[7],S=s[2],E=s[5],I=s[8];return r[0]=a*M+o*b+l*S,r[3]=a*x+o*w+l*E,r[6]=a*m+o*g+l*I,r[1]=c*M+f*b+p*S,r[4]=c*x+f*w+p*E,r[7]=c*m+f*g+p*I,r[2]=d*M+h*b+v*S,r[5]=d*x+h*w+v*E,r[8]=d*m+h*g+v*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=f*a-o*c,d=o*l-f*r,h=c*r-a*l,v=t*p+i*d+s*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=p*M,e[1]=(s*c-f*i)*M,e[2]=(o*i-s*a)*M,e[3]=d*M,e[4]=(f*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=h*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tf.makeScale(e,t)),this}rotate(e){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tf.makeRotation(-e)),this}translate(e,t){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ud.prototype.isMatrix3=!0;var nt=ud,tf=new nt,cm=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),um=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $x(){let n={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[uo]:{primaries:e,whitePoint:i,transfer:ho,toXYZ:cm,fromXYZ:um,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:cm,fromXYZ:um,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var mt=$x();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Or,mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Or===void 0&&(Or=fo("canvas")),Or.width=e.width,Or.height=e.height;let s=Or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Or}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fs(t[i]/255)*255):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yx=0,sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nf(s[a].image)):r.push(nf(s[a]))}else r=nf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var jx=0,sf=new L,$n=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=un,a=Yi,o=gi,l=ti,c=n.DEFAULT_ANISOTROPY,f=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Mr(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Is:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Is:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=$f;$n.DEFAULT_ANISOTROPY=1;var hd=class hd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],p=l[8],d=l[1],h=l[5],v=l[9],M=l[2],x=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-M)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+M)<.1&&Math.abs(v+x)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,g=(h+1)/2,S=(m+1)/2,E=(f+d)/4,I=(p+M)/4,y=(v+x)/4;return w>g&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=I/i):g>S?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=E/s,r=y/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=I/r,s=y/r),this.set(i,s,r,t),this}let b=Math.sqrt((x-v)*(x-v)+(p-M)*(p-M)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(x-v)/b,this.y=(p-M)/b,this.z=(d-f)/b,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hd.prototype.isVector4=!0;var $t=hd,gc=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new $n(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends gc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},po=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,i,s,r,a,o,l,c,f,p,d,h,v,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,p,d,h,v,M,x)}set(e,t,i,s,r,a,o,l,c,f,p,d,h,v,M,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=p,m[14]=d,m[3]=h,m[7]=v,m[11]=M,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/zr.setFromMatrixColumn(e,0).length(),r=1/zr.setFromMatrixColumn(e,1).length(),a=1/zr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*f,h=a*p,v=o*f,M=o*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=h+v*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=v+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,h=l*p,v=c*f,M=c*p;t[0]=d+M*o,t[4]=v*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=h*o-v,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,h=l*p,v=c*f,M=c*p;t[0]=d-M*o,t[4]=-a*p,t[8]=v+h*o,t[1]=h+v*o,t[5]=a*f,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,h=a*p,v=o*f,M=o*p;t[0]=l*f,t[4]=v*c-h,t[8]=d*c+M,t[1]=l*p,t[5]=M*c+d,t[9]=h*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,v=o*l,M=o*c;t[0]=l*f,t[4]=M-d*p,t[8]=v*p+h,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*p+v,t[10]=d-M*p}else if(e.order==="XZY"){let d=a*l,h=a*c,v=o*l,M=o*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=d*p+M,t[5]=a*f,t[9]=h*p-v,t[2]=v*p-h,t[6]=o*f,t[10]=M*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zx,e,Jx)}lookAt(e,t,i){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ws.crossVectors(i,ii),ws.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ws.crossVectors(i,ii)),ws.normalize(),Dl.crossVectors(ii,ws),s[0]=ws.x,s[4]=Dl.x,s[8]=ii.x,s[1]=ws.y,s[5]=Dl.y,s[9]=ii.y,s[2]=ws.z,s[6]=Dl.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],d=i[9],h=i[13],v=i[2],M=i[6],x=i[10],m=i[14],b=i[3],w=i[7],g=i[11],S=i[15],E=s[0],I=s[4],y=s[8],R=s[12],P=s[1],N=s[5],O=s[9],H=s[13],U=s[2],G=s[6],Y=s[10],$=s[14],re=s[3],j=s[7],Q=s[11],ee=s[15];return r[0]=a*E+o*P+l*U+c*re,r[4]=a*I+o*N+l*G+c*j,r[8]=a*y+o*O+l*Y+c*Q,r[12]=a*R+o*H+l*$+c*ee,r[1]=f*E+p*P+d*U+h*re,r[5]=f*I+p*N+d*G+h*j,r[9]=f*y+p*O+d*Y+h*Q,r[13]=f*R+p*H+d*$+h*ee,r[2]=v*E+M*P+x*U+m*re,r[6]=v*I+M*N+x*G+m*j,r[10]=v*y+M*O+x*Y+m*Q,r[14]=v*R+M*H+x*$+m*ee,r[3]=b*E+w*P+g*U+S*re,r[7]=b*I+w*N+g*G+S*j,r[11]=b*y+w*O+g*Y+S*Q,r[15]=b*R+w*H+g*$+S*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],p=e[6],d=e[10],h=e[14],v=e[3],M=e[7],x=e[11],m=e[15],b=l*h-c*d,w=o*h-c*p,g=o*d-l*p,S=a*h-c*f,E=a*d-l*f,I=a*p-o*f;return t*(M*b-x*w+m*g)-i*(v*b-x*S+m*E)+s*(v*w-M*S+m*I)-r*(v*g-M*E+x*I)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=e[9],d=e[10],h=e[11],v=e[12],M=e[13],x=e[14],m=e[15],b=t*o-i*a,w=t*l-s*a,g=t*c-r*a,S=i*l-s*o,E=i*c-r*o,I=s*c-r*l,y=f*M-p*v,R=f*x-d*v,P=f*m-h*v,N=p*x-d*M,O=p*m-h*M,H=d*m-h*x,U=b*H-w*O+g*N+S*P-E*R+I*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return e[0]=(o*H-l*O+c*N)*G,e[1]=(s*O-i*H-r*N)*G,e[2]=(M*I-x*E+m*S)*G,e[3]=(d*E-p*I-h*S)*G,e[4]=(l*P-a*H-c*R)*G,e[5]=(t*H-s*P+r*R)*G,e[6]=(x*g-v*I-m*w)*G,e[7]=(f*I-d*g+h*w)*G,e[8]=(a*O-o*P+c*y)*G,e[9]=(i*P-t*O-r*y)*G,e[10]=(v*E-M*g+m*b)*G,e[11]=(p*g-f*E-h*b)*G,e[12]=(o*R-a*N-l*y)*G,e[13]=(t*N-i*R+s*y)*G,e[14]=(M*w-v*S-x*b)*G,e[15]=(f*S-p*w+d*b)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,p=o+o,d=r*c,h=r*f,v=r*p,M=a*f,x=a*p,m=o*p,b=l*c,w=l*f,g=l*p,S=i.x,E=i.y,I=i.z;return s[0]=(1-(M+m))*S,s[1]=(h+g)*S,s[2]=(v-w)*S,s[3]=0,s[4]=(h-g)*E,s[5]=(1-(d+m))*E,s[6]=(x+b)*E,s[7]=0,s[8]=(v+w)*I,s[9]=(x-b)*I,s[10]=(1-(d+M))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),l=zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let c=1/a,f=1/o,p=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=f,yi.elements[5]*=f,yi.elements[6]*=f,yi.elements[8]*=p,yi.elements[9]*=p,yi.elements[10]*=p,t.setFromRotationMatrix(yi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ei,l=!1){let c=this.elements,f=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),v,M;if(l)v=r/(a-r),M=a*r/(a-r);else if(o===Ei)v=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ta)v=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ei,l=!1){let c=this.elements,f=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),v,M;if(l)v=1/(a-r),M=a/(a-r);else if(o===Ei)v=-2/(a-r),M=-(a+r)/(a-r);else if(o===ta)v=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;var _t=qc,zr=new L,yi=new _t,Zx=new L(0,0,0),Jx=new L(1,1,1),ws=new L,Dl=new L,ii=new L,hm=new _t,fm=new qn,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fm.setFromEuler(this),this.setFromQuaternion(fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kx=0,dm=new L,Br=new qn,os=new _t,Ul=new L,Ja=new L,Qx=new L,e1=new qn,pm=new L(1,0,0),mm=new L(0,1,0),gm=new L(0,0,1),xm={type:"added"},t1={type:"removed"},Gr={type:"childadded",child:null},rf={type:"childremoved",child:null},Tn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new ri,i=new qn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new nt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(pm,e)}rotateY(e){return this.rotateOnAxis(mm,e)}rotateZ(e){return this.rotateOnAxis(gm,e)}translateOnAxis(e,t){return dm.copy(e).applyQuaternion(this.quaternion),this.position.add(dm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pm,e)}translateY(e){return this.translateOnAxis(mm,e)}translateZ(e){return this.translateOnAxis(gm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ul.copy(e):Ul.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Ja,Ul,this.up):os.lookAt(Ul,Ja,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(os),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xm),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t1),rf.child=e,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xm),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,Qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tn.DEFAULT_UP=new L(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pr=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},n1={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,i),m=this._getHandJoint(c,M);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,v=.005;c.inputState.pinching&&d>h+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},M0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},kl={h:0,s:0,l:0};function af(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=nd(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=af(a,r,e+1/3),this.g=af(a,r,e),this.b=af(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=M0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return mt.workingToColorSpace(Dn.copy(this),e),Math.round(lt(Dn.r*255,0,255))*65536+Math.round(lt(Dn.g*255,0,255))*256+Math.round(lt(Dn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=rn){mt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(kl);let i=ao(Es.h,kl.h,t),s=ao(Es.s,kl.s,t),r=ao(Es.l,kl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new $e;$e.NAMES=M0;var go=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},aa=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new L,ls=new L,of=new L,cs=new L,Hr=new L,Vr=new L,vm=new L,lf=new L,cf=new L,uf=new L,hf=new $t,ff=new $t,df=new $t,Cs=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Mi.subVectors(s,t),ls.subVectors(i,t),of.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot(ls),l=Mi.dot(of),c=ls.dot(ls),f=ls.dot(of),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(c*l-o*f)*d,v=(a*f-o*l)*d;return r.set(1-h-v,v,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return hf.setScalar(0),ff.setScalar(0),df.setScalar(0),hf.fromBufferAttribute(e,t),ff.fromBufferAttribute(e,i),df.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hf,r.x),a.addScaledVector(ff,r.y),a.addScaledVector(df,r.z),a}static isFrontFacing(e,t,i,s){return Mi.subVectors(i,t),ls.subVectors(e,t),Mi.cross(ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Mi.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Hr.subVectors(s,i),Vr.subVectors(r,i),lf.subVectors(e,i);let l=Hr.dot(lf),c=Vr.dot(lf);if(l<=0&&c<=0)return t.copy(i);cf.subVectors(e,s);let f=Hr.dot(cf),p=Vr.dot(cf);if(f>=0&&p<=f)return t.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Hr,a);uf.subVectors(e,r);let h=Hr.dot(uf),v=Vr.dot(uf);if(v>=0&&h<=v)return t.copy(r);let M=h*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Vr,o);let x=f*v-h*p;if(x<=0&&p-f>=0&&h-v>=0)return vm.subVectors(r,s),o=(p-f)/(p-f+(h-v)),t.copy(s).addScaledVector(vm,o);let m=1/(x+M+d);return a=M*m,o=d*m,t.copy(i).addScaledVector(Hr,a).addScaledVector(Vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ka),Ol.subVectors(this.max,Ka),Wr.subVectors(e.a,Ka),Xr.subVectors(e.b,Ka),qr.subVectors(e.c,Ka),Ts.subVectors(Xr,Wr),As.subVectors(qr,Xr),ur.subVectors(Wr,qr);let t=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-ur.z,ur.y,Ts.z,0,-Ts.x,As.z,0,-As.x,ur.z,0,-ur.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-ur.y,ur.x,0];return!pf(t,Wr,Xr,qr,Ol)||(t=[1,0,0,0,1,0,0,0,1],!pf(t,Wr,Xr,qr,Ol))?!1:(zl.crossVectors(Ts,As),t=[zl.x,zl.y,zl.z],pf(t,Wr,Xr,qr,Ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new L,new L,new L,new L,new L,new L,new L,new L],Si=new L,Fl=new Xi,Wr=new L,Xr=new L,qr=new L,Ts=new L,As=new L,ur=new L,Ka=new L,Ol=new L,zl=new L,hr=new L;function pf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hr.fromArray(n,r);let o=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),l=e.dot(hr),c=t.dot(hr),f=i.dot(hr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var sn=new L,Bl=new ue,i1=0,Xn=class extends Wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=x0,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXY(t,Bl.x,Bl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),s=Wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),s=Wn(s,this.array),r=Wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var xo=class extends Xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vo=class extends Xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tt=class extends Xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},s1=new Xi,Qa=new L,mf=new L,ds=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):s1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);let t=Qa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(mf)),this.expandByPoint(Qa.copy(e.center).sub(mf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},r1=0,fi=new _t,gf=new Tn,$r=new L,si=new Xi,eo=new Xi,_n=new L,Xt=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?vo:xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return gf.lookAt(e),gf.updateMatrix(),this.applyMatrix4(gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(si.min,eo.min),si.expandByPoint(_n),_n.addVectors(si.max,eo.max),si.expandByPoint(_n)):(si.expandByPoint(eo.min),si.expandByPoint(eo.max))}si.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(_n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)_n.fromBufferAttribute(o,c),l&&($r.fromBufferAttribute(e,c),_n.add($r)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new L,l[y]=new L;let c=new L,f=new L,p=new L,d=new ue,h=new ue,v=new ue,M=new L,x=new L;function m(y,R,P){c.fromBufferAttribute(i,y),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,P),d.fromBufferAttribute(r,y),h.fromBufferAttribute(r,R),v.fromBufferAttribute(r,P),f.sub(c),p.sub(c),h.sub(d),v.sub(d);let N=1/(h.x*v.y-v.x*h.y);isFinite(N)&&(M.copy(f).multiplyScalar(v.y).addScaledVector(p,-h.y).multiplyScalar(N),x.copy(p).multiplyScalar(h.x).addScaledVector(f,-v.x).multiplyScalar(N),o[y].add(M),o[R].add(M),o[P].add(M),l[y].add(x),l[R].add(x),l[P].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let y=0,R=b.length;y<R;++y){let P=b[y],N=P.start,O=P.count;for(let H=N,U=N+O;H<U;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new L,g=new L,S=new L,E=new L;function I(y){S.fromBufferAttribute(s,y),E.copy(S);let R=o[y];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),g.crossVectors(E,R);let N=g.dot(l[y])<0?-1:1;a.setXYZW(y,w.x,w.y,w.z,N)}for(let y=0,R=b.length;y<R;++y){let P=b[y],N=P.start,O=P.count;for(let H=N,U=N+O;H<U;H+=3)I(e.getX(H+0)),I(e.getX(H+1)),I(e.getX(H+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,f=new L,p=new L;if(e)for(let d=0,h=e.count;d<h;d+=3){let v=e.getX(d+0),M=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,x),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f),h=0,v=0;for(let M=0,x=l.length;M<x;M++){o.isInterleavedBufferAttribute?h=l[M]*o.data.stride+o.offset:h=l[M]*f;for(let m=0;m<f;m++)d[v++]=c[h++]}return new Xn(d,f,p)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,p=c.length;f<p;f++){let d=c[f],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],p=r[c];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xf=new L,a1=new L,o1=new nt,wi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xf.subVectors(i,t).cross(a1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(xf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||o1.getNormalMatrix(e),s=this.coplanarPoint(xf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},l1=0,ps=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=ma,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bf,this.blendDst=ko,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hs=new L,vf=new L,Gl=new L,Hl=new L,bo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vf.copy(e).add(t).multiplyScalar(.5),Gl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(vf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Gl),o=Hl.dot(this.direction),l=-Hl.dot(Gl),c=Hl.lengthSq(),f=Math.abs(1-a*a),p,d,h,v;if(f>0)if(p=a*l-o,d=a*o-l,v=r*f,p>=0)if(d>=-v)if(d<=v){let M=1/f;p*=M,d*=M,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-v?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=v?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(vf).addScaledVector(Gl,d),h}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,v=t.x-a.x,M=t.y-a.y,x=t.z-a.z,m=i.x-a.x,b=i.y-a.y,w=i.z-a.z,g=Math.abs(l),S=Math.abs(c),E=Math.abs(f),I,y,R,P,N,O,H,U,G,Y,$,re;if(g>=S&&g>=E?(R=l,O=p,G=v,re=m,l>=0?(I=c,y=f,P=d,N=h,H=M,U=x,Y=b,$=w):(I=f,y=c,P=h,N=d,H=x,U=M,Y=w,$=b)):S>=E?(R=c,O=d,G=M,re=b,c>=0?(I=f,y=l,P=h,N=p,H=x,U=v,Y=w,$=m):(I=l,y=f,P=p,N=h,H=v,U=x,Y=m,$=w)):(R=f,O=h,G=x,re=w,f>=0?(I=l,y=c,P=p,N=d,H=v,U=M,Y=m,$=b):(I=c,y=l,P=d,N=p,H=M,U=v,Y=b,$=m)),R===0)return null;let j=I/R,Q=y/R,ee=1/R,Ne=P-j*O,Ae=N-Q*O,vt=H-j*G,ht=U-Q*G,yt=Y-j*re,K=$-Q*re,ie=yt*ht-K*vt,Me=Ne*K-Ae*yt,Je=vt*Ae-ht*Ne;if(s){if(ie<0||Me<0||Je<0)return null}else if((ie<0||Me<0||Je<0)&&(ie>0||Me>0||Je>0))return null;let Re=ie+Me+Je;if(Re===0)return null;let Qe=ee*(ie*O+Me*G+Je*re);return(Re>0?Qe<0:Qe>0)?null:this.at(Qe/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bm=new _t,fr=new bo,Vl=new ds,_m=new L,Wl=new L,Xl=new L,ql=new L,bf=new L,$l=new L,ym=new L,Yl=new L,en=class extends Tn{constructor(e=new Xt,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){$l.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],p=r[l];f!==0&&(bf.fromBufferAttribute(p,e),a?$l.addScaledVector(bf,f):$l.addScaledVector(bf.sub(t),f))}t.add($l)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(Vl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Vl,_m)===null||fr.origin.distanceToSquared(_m)>(e.far-e.near)**2))&&(bm.copy(r).invert(),fr.copy(e.ray).applyMatrix4(bm),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=d.length;v<M;v++){let x=d[v],m=a[x.materialIndex],b=Math.max(x.start,h.start),w=Math.min(o.count,Math.min(x.start+x.count,h.start+h.count));for(let g=b,S=w;g<S;g+=3){let E=o.getX(g),I=o.getX(g+1),y=o.getX(g+2);s=jl(this,m,e,i,c,f,p,E,I,y),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),M=Math.min(o.count,h.start+h.count);for(let x=v,m=M;x<m;x+=3){let b=o.getX(x),w=o.getX(x+1),g=o.getX(x+2);s=jl(this,a,e,i,c,f,p,b,w,g),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,M=d.length;v<M;v++){let x=d[v],m=a[x.materialIndex],b=Math.max(x.start,h.start),w=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let g=b,S=w;g<S;g+=3){let E=g,I=g+1,y=g+2;s=jl(this,m,e,i,c,f,p,E,I,y),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),M=Math.min(l.count,h.start+h.count);for(let x=v,m=M;x<m;x+=3){let b=x,w=x+1,g=x+2;s=jl(this,a,e,i,c,f,p,b,w,g),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function c1(n,e,t,i,s,r,a,o){let l;if(e.side===jn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===zs,o),l===null)return null;Yl.copy(o),Yl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yl);return c<t.near||c>t.far?null:{distance:c,point:Yl.clone(),object:n}}function jl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Wl),n.getVertexPosition(l,Xl),n.getVertexPosition(c,ql);let f=c1(n,e,t,i,Wl,Xl,ql,ym);if(f){let p=new L;Cs.getBarycoord(ym,Wl,Xl,ql,p),s&&(f.uv=Cs.getInterpolatedAttribute(s,o,l,c,p,new ue)),r&&(f.uv1=Cs.getInterpolatedAttribute(r,o,l,c,p,new ue)),a&&(f.normal=Cs.getInterpolatedAttribute(a,o,l,c,p,new L),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Cs.getNormal(Wl,Xl,ql,d.normal),f.face=d,f.barycoord=p}return f}var gr=class extends $n{constructor(e=null,t=1,i=1,s,r,a,o,l,c=yn,f=yn,p,d){super(null,a,o,l,c,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends Xn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new _t,Mm=new _t,Zl=[],Sm=new Xi,u1=new _t,to=new en,no=new ds,oa=class extends en{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,u1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),Sm.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(Sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),no.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(i),e.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),Mm.multiplyMatrices(i,Yr),to.matrixWorld=Mm,to.raycast(e,Zl);for(let a=0,o=Zl.length;a<o;a++){let l=Zl[a];l.instanceId=r,l.object=this,t.push(l)}Zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,nu,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new ds,h1=new ue(.5,.5),Jl=new L,la=class{constructor(e=new wi,t=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],p=r[5],d=r[6],h=r[7],v=r[8],M=r[9],x=r[10],m=r[11],b=r[12],w=r[13],g=r[14],S=r[15];if(s[0].setComponents(c-a,h-f,m-v,S-b).normalize(),s[1].setComponents(c+a,h+f,m+v,S+b).normalize(),s[2].setComponents(c+o,h+p,m+M,S+w).normalize(),s[3].setComponents(c-o,h-p,m-M,S-w).normalize(),i)s[4].setComponents(l,d,x,g).normalize(),s[5].setComponents(c-l,h-d,m-x,S-g).normalize();else if(s[4].setComponents(c-l,h-d,m-x,S-g).normalize(),t===Ei)s[5].setComponents(c+l,h+d,m+x,S+g).normalize();else if(t===ta)s[5].setComponents(l,d,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=h1.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jl.x=s.normal.x>0?e.max.x:e.min.x,Jl.y=s.normal.y>0?e.max.y:e.min.y,Jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vc=class extends ps{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bc=new L,_c=new L,wm=new _t,io=new bo,Kl=new ds,_f=new L,Em=new L,yc=class extends Tn{constructor(e=new Xt,t=new vc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)bc.fromBufferAttribute(t,s-1),_c.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=bc.distanceTo(_c);e.setAttribute("lineDistance",new tt(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,e.ray.intersectsSphere(Kl)===!1)return;wm.copy(s).invert(),io.copy(e.ray).applyMatrix4(wm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let h=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let M=h,x=v-1;M<x;M+=c){let m=f.getX(M),b=f.getX(M+1),w=Ql(this,e,io,l,m,b,M);w&&t.push(w)}if(this.isLineLoop){let M=f.getX(v-1),x=f.getX(h),m=Ql(this,e,io,l,M,x,v-1);m&&t.push(m)}}else{let h=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let M=h,x=v-1;M<x;M+=c){let m=Ql(this,e,io,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=Ql(this,e,io,l,v-1,h,v-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ql(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(bc.fromBufferAttribute(o,s),_c.fromBufferAttribute(o,r),t.distanceSqToSegment(bc,_c,_f,Em)>i)return;_f.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_f);if(!(c<e.near||c>e.far))return{distance:c,point:Em.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Tm=new L,Am=new L,_o=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Tm.fromBufferAttribute(t,s),Am.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tm.distanceTo(Am);e.setAttribute("lineDistance",new tt(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yo=class extends $n{constructor(e=[],t=Bs,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ms=class extends $n{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends $n{constructor(e,t,i=Ai,s,r,a,o=yn,l=yn,c,f=Vi,p=1){if(f!==Vi&&f!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mc=class extends Ls{constructor(e,t=Ai,i=Bs,s,r,a=yn,o=yn,l,c=Vi){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mo=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class n extends Xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],p=[],d=0,h=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2));function v(M,x,m,b,w,g,S,E,I,y,R){let P=g/I,N=S/y,O=g/2,H=S/2,U=E/2,G=I+1,Y=y+1,$=0,re=0,j=new L;for(let Q=0;Q<Y;Q++){let ee=Q*N-H;for(let Ne=0;Ne<G;Ne++){let Ae=Ne*P-O;j[M]=Ae*b,j[x]=ee*w,j[m]=U,c.push(j.x,j.y,j.z),j[M]=0,j[x]=0,j[m]=E>0?1:-1,f.push(j.x,j.y,j.z),p.push(Ne/I),p.push(1-Q/y),$+=1}}for(let Q=0;Q<y;Q++)for(let ee=0;ee<I;ee++){let Ne=d+ee+G*Q,Ae=d+ee+G*(Q+1),vt=d+(ee+1)+G*(Q+1),ht=d+(ee+1)+G*Q;l.push(Ne,Ae,ht),l.push(Ae,vt,ht),re+=6}o.addGroup(h,re,R),h+=re,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gt=class n extends Xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],d=[],h=[],v=0,M=[],x=i/2,m=0;b(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(h,2));function b(){let g=new L,S=new L,E=0,I=(t-e)/i;for(let y=0;y<=r;y++){let R=[],P=y/r,N=P*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,U=H*l+o,G=Math.sin(U),Y=Math.cos(U);S.x=N*G,S.y=-P*i+x,S.z=N*Y,p.push(S.x,S.y,S.z),g.set(G,I,Y).normalize(),d.push(g.x,g.y,g.z),h.push(H,1-P),R.push(v++)}M.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let P=M[R][y],N=M[R+1][y],O=M[R+1][y+1],H=M[R][y+1];(e>0||R!==0)&&(f.push(P,N,H),E+=3),(t>0||R!==r-1)&&(f.push(N,O,H),E+=3)}c.addGroup(m,E,0),m+=E}function w(g){let S=v,E=new ue,I=new L,y=0,R=g===!0?e:t,P=g===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,x*P,0),d.push(0,P,0),h.push(.5,.5),v++;let N=v;for(let O=0;O<=s;O++){let U=O/s*l+o,G=Math.cos(U),Y=Math.sin(U);I.x=R*Y,I.y=x*P,I.z=R*G,p.push(I.x,I.y,I.z),d.push(0,P,0),E.x=G*.5+.5,E.y=Y*.5*P+.5,h.push(E.x,E.y),v++}for(let O=0;O<s;O++){let H=S+O,U=N+O;g===!0?f.push(U,U+1,H):f.push(U+1,U,H),y+=3}c.addGroup(m,y,g===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tn=class n extends gt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sc=class n extends Xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let w=new L,g=new L,S=new L;for(let E=0;E<t.length;E+=3)h(t[E+0],w),h(t[E+1],g),h(t[E+2],S),l(w,g,S,b)}function l(b,w,g,S){let E=S+1,I=[];for(let y=0;y<=E;y++){I[y]=[];let R=b.clone().lerp(g,y/E),P=w.clone().lerp(g,y/E),N=E-y;for(let O=0;O<=N;O++)O===0&&y===E?I[y][O]=R:I[y][O]=R.clone().lerp(P,O/N)}for(let y=0;y<E;y++)for(let R=0;R<2*(E-y)-1;R++){let P=Math.floor(R/2);R%2===0?(d(I[y][P+1]),d(I[y+1][P]),d(I[y][P])):(d(I[y][P+1]),d(I[y+1][P+1]),d(I[y+1][P]))}}function c(b){let w=new L;for(let g=0;g<r.length;g+=3)w.x=r[g+0],w.y=r[g+1],w.z=r[g+2],w.normalize().multiplyScalar(b),r[g+0]=w.x,r[g+1]=w.y,r[g+2]=w.z}function f(){let b=new L;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];let g=x(b)/2/Math.PI+.5,S=m(b)/Math.PI+.5;a.push(g,1-S)}v(),p()}function p(){for(let b=0;b<a.length;b+=6){let w=a[b+0],g=a[b+2],S=a[b+4],E=Math.max(w,g,S),I=Math.min(w,g,S);E>.9&&I<.1&&(w<.2&&(a[b+0]+=1),g<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function h(b,w){let g=b*3;w.x=e[g+0],w.y=e[g+1],w.z=e[g+2]}function v(){let b=new L,w=new L,g=new L,S=new L,E=new ue,I=new ue,y=new ue;for(let R=0,P=0;R<r.length;R+=9,P+=6){b.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),g.set(r[R+6],r[R+7],r[R+8]),E.set(a[P+0],a[P+1]),I.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),S.copy(b).add(w).add(g).divideScalar(3);let N=x(S);M(E,P+0,b,N),M(I,P+2,w,N),M(y,P+4,g,N)}}function M(b,w,g,S){S<0&&b.x===1&&(a[w]=b.x-1),g.x===0&&g.z===0&&(a[w]=S/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,h=(a-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new _t;for(let h=0;h<=e;h++){let v=h/e;s[h]=this.getTangentAt(v,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(lt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,v))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(lt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],h*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ca=class extends oi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*p+this.aX,c=d*p+h*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wc=class extends ca{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function id(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,p){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+p)+(l-o)/p;d*=f,h*=f,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Rm=new L,Cm=new L,yf=new id,Mf=new id,Sf=new id,Ec=class extends oi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Cm.subVectors(s[0],s[1]).add(s[0]),c=Cm);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Rm.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Rm),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(p),h),M=Math.pow(p.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h);M<1e-4&&(M=1),v<1e-4&&(v=M),x<1e-4&&(x=M),yf.initNonuniformCatmullRom(c.x,p.x,d.x,f.x,v,M,x),Mf.initNonuniformCatmullRom(c.y,p.y,d.y,f.y,v,M,x),Sf.initNonuniformCatmullRom(c.z,p.z,d.z,f.z,v,M,x)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(c.x,p.x,d.x,f.x,this.tension),Mf.initCatmullRom(c.y,p.y,d.y,f.y,this.tension),Sf.initCatmullRom(c.z,p.z,d.z,f.z,this.tension));return i.set(yf.calc(l),Mf.calc(l),Sf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Im(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function f1(n,e){let t=1-n;return t*t*e}function d1(n,e){return 2*(1-n)*n*e}function p1(n,e){return n*n*e}function oo(n,e,t,i){return f1(n,e)+d1(n,t)+p1(n,i)}function m1(n,e){let t=1-n;return t*t*t*e}function g1(n,e){let t=1-n;return 3*t*t*n*e}function x1(n,e){return 3*(1-n)*n*n*e}function v1(n,e){return n*n*n*e}function lo(n,e,t,i,s){return m1(n,e)+g1(n,t)+x1(n,i)+v1(n,s)}var So=class extends oi{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,s.x,r.x,a.x,o.x),lo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends oi{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,s.x,r.x,a.x,o.x),lo(e,s.y,r.y,a.y,o.y),lo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends oi{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends oi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends oi{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(oo(e,s.x,r.x,a.x),oo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends oi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(oo(e,s.x,r.x,a.x),oo(e,s.y,r.y,a.y),oo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Im(o,l.x,c.x,f.x,p.x),Im(o,l.y,c.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},If=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Ec,CubicBezierCurve:So,CubicBezierCurve3:Tc,EllipseCurve:ca,LineCurve:wo,LineCurve3:Ac,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:Rc,SplineCurve:To}),Cc=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new If[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new If[s.type]().fromJSON(s))}return this}},Ao=class extends Cc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new wo(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Eo(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new So(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new To(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ca(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fn=class extends Ao{constructor(e){super(e),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ao().fromJSON(s))}return this}};function b1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=S0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=w1(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,p=l;for(let d=t;d<s;d+=t){let h=n[d],v=n[d+1];h<o&&(o=h),v<l&&(l=v),h>f&&(f=h),v>p&&(p=v)}c=Math.max(f-o,p-l),c=c!==0?32767/c:0}return Ro(r,a,t,o,l,c,0),a}function S0(n,e,t,i,s){let r;if(s===U1(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Pm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Pm(a/i|0,n[a],n[a+1],r);return r&&ua(r,r.next)&&(Io(r),r=r.next),r}function xr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ua(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ro(n,e,t,i,s,r,a){if(!n)return;!a&&r&&C1(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?y1(n,i,s,r):_1(n)){e.push(l.i,n.i,c.i),Io(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=M1(xr(n),e),Ro(n,e,t,i,s,r,2)):a===2&&S1(n,e,t,i,s,r):Ro(xr(n),e,t,i,s,r,1);break}}}function _1(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c),v=i.next;for(;v!==e;){if(v.x>=f&&v.x<=d&&v.y>=p&&v.y<=h&&so(s,o,r,l,a,c,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function y1(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,p=r.y,d=a.y,h=Math.min(o,l,c),v=Math.min(f,p,d),M=Math.max(o,l,c),x=Math.max(f,p,d),m=Pf(h,v,e,t,i),b=Pf(M,x,e,t,i),w=n.prevZ,g=n.nextZ;for(;w&&w.z>=m&&g&&g.z<=b;){if(w.x>=h&&w.x<=M&&w.y>=v&&w.y<=x&&w!==s&&w!==a&&so(o,f,l,p,c,d,w.x,w.y)&&Zt(w.prev,w,w.next)>=0||(w=w.prevZ,g.x>=h&&g.x<=M&&g.y>=v&&g.y<=x&&g!==s&&g!==a&&so(o,f,l,p,c,d,g.x,g.y)&&Zt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;w&&w.z>=m;){if(w.x>=h&&w.x<=M&&w.y>=v&&w.y<=x&&w!==s&&w!==a&&so(o,f,l,p,c,d,w.x,w.y)&&Zt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;g&&g.z<=b;){if(g.x>=h&&g.x<=M&&g.y>=v&&g.y<=x&&g!==s&&g!==a&&so(o,f,l,p,c,d,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function M1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ua(i,s)&&E0(i,t,t.next,s)&&Co(i,s)&&Co(s,i)&&(e.push(i.i,t.i,s.i),Io(t),Io(t.next),t=n=s),t=t.next}while(t!==n);return xr(t)}function S1(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&L1(a,o)){let l=T0(a,o);a=xr(a,a.next),l=xr(l,l.next),Ro(a,e,t,i,s,r,0),Ro(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function w1(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=S0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(P1(c))}s.sort(E1);for(let r=0;r<s.length;r++)t=T1(s[r],t);return t}function E1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function T1(n,e){let t=A1(n,e);if(!t)return e;let i=T0(t,n);return xr(i,i.next),xr(t,t.next)}function A1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ua(n,t))return t;do{if(ua(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&w0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Co(t,n)&&(p<f||p===f&&(t.x>a.x||t.x===a.x&&R1(a,t)))&&(a=t,f=p)}t=t.next}while(t!==o);return a}function R1(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function C1(n,e,t,i){let s=n;do s.z===0&&(s.z=Pf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,I1(s)}function I1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Pf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function P1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function w0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function so(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&w0(n,e,t,i,s,r,a,o)}function L1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!N1(n,e)&&(Co(n,e)&&Co(e,n)&&D1(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||ua(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ua(n,e){return n.x===e.x&&n.y===e.y}function E0(n,e,t,i){let s=tc(Zt(n,e,t)),r=tc(Zt(n,e,i)),a=tc(Zt(t,i,n)),o=tc(Zt(t,i,e));return!!(s!==r&&a!==o||s===0&&ec(n,t,e)||r===0&&ec(n,i,e)||a===0&&ec(t,n,i)||o===0&&ec(t,e,i))}function ec(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function tc(n){return n>0?1:n<0?-1:0}function N1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Co(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function D1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function T0(n,e){let t=Lf(n.i,n.x,n.y),i=Lf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Pm(n,e,t,i){let s=Lf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U1(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Nf=class{static triangulate(e,t,i=2){return b1(e,t,i)}},Hi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Lm(e),Nm(i,e);let a=e.length;t.forEach(Lm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Nm(i,t[l]);let o=Nf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Nm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var qi=class n extends Xt{constructor(e=new Fn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:h-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:k1,w,g=!1,S,E,I,y;if(m){w=m.getSpacedPoints(f),g=!0,d=!1;let se=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(f,se),E=new L,I=new L,y=new L}d||(x=0,h=0,v=0,M=0);let R=o.extractPoints(c),P=R.shape,N=R.holes;if(!Hi.isClockWise(P)){P=P.reverse();for(let se=0,oe=N.length;se<oe;se++){let le=N[se];Hi.isClockWise(le)&&(N[se]=le.reverse())}}function H(se){let le=10000000000000001e-36,ce=se[0];for(let pe=1;pe<=se.length;pe++){let je=pe%se.length,We=se[je],et=We.x-ce.x,it=We.y-ce.y,D=et*et+it*it,Tt=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(ce.x),Math.abs(ce.y)),ft=le*Tt*Tt;if(D<=ft){se.splice(je,1),pe--;continue}ce=We}}H(P),N.forEach(H);let U=N.length,G=P;for(let se=0;se<U;se++){let oe=N[se];P=P.concat(oe)}function Y(se,oe,le){return oe||Ke("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(oe,le)}let $=P.length;function re(se,oe,le){let ce,pe,je,We=se.x-oe.x,et=se.y-oe.y,it=le.x-se.x,D=le.y-se.y,Tt=We*We+et*et,ft=We*D-et*it;if(Math.abs(ft)>Number.EPSILON){let C=Math.sqrt(Tt),_=Math.sqrt(it*it+D*D),z=oe.x-et/C,X=oe.y+We/C,Z=le.x-D/_,he=le.y+it/_,de=((Z-z)*D-(he-X)*it)/(We*D-et*it);ce=z+We*de-se.x,pe=X+et*de-se.y;let J=ce*ce+pe*pe;if(J<=2)return new ue(ce,pe);je=Math.sqrt(J/2)}else{let C=!1;We>Number.EPSILON?it>Number.EPSILON&&(C=!0):We<-Number.EPSILON?it<-Number.EPSILON&&(C=!0):Math.sign(et)===Math.sign(D)&&(C=!0),C?(ce=-et,pe=We,je=Math.sqrt(Tt)):(ce=We,pe=et,je=Math.sqrt(Tt/2))}return new ue(ce/je,pe/je)}let j=[];for(let se=0,oe=G.length,le=oe-1,ce=se+1;se<oe;se++,le++,ce++)le===oe&&(le=0),ce===oe&&(ce=0),j[se]=re(G[se],G[le],G[ce]);let Q=[],ee,Ne=j.concat();for(let se=0,oe=U;se<oe;se++){let le=N[se];ee=[];for(let ce=0,pe=le.length,je=pe-1,We=ce+1;ce<pe;ce++,je++,We++)je===pe&&(je=0),We===pe&&(We=0),ee[ce]=re(le[ce],le[je],le[We]);Q.push(ee),Ne=Ne.concat(ee)}let Ae;if(x===0)Ae=Hi.triangulateShape(G,N);else{let se=[],oe=[];for(let le=0;le<x;le++){let ce=le/x,pe=h*Math.cos(ce*Math.PI/2),je=v*Math.sin(ce*Math.PI/2)+M;for(let We=0,et=G.length;We<et;We++){let it=Y(G[We],j[We],je);Me(it.x,it.y,-pe),ce===0&&se.push(it)}for(let We=0,et=U;We<et;We++){let it=N[We];ee=Q[We];let D=[];for(let Tt=0,ft=it.length;Tt<ft;Tt++){let C=Y(it[Tt],ee[Tt],je);Me(C.x,C.y,-pe),ce===0&&D.push(C)}ce===0&&oe.push(D)}}Ae=Hi.triangulateShape(se,oe)}let vt=Ae.length,ht=v+M;for(let se=0;se<$;se++){let oe=d?Y(P[se],Ne[se],ht):P[se];g?(I.copy(S.normals[0]).multiplyScalar(oe.x),E.copy(S.binormals[0]).multiplyScalar(oe.y),y.copy(w[0]).add(I).add(E),Me(y.x,y.y,y.z)):Me(oe.x,oe.y,0)}for(let se=1;se<=f;se++)for(let oe=0;oe<$;oe++){let le=d?Y(P[oe],Ne[oe],ht):P[oe];g?(I.copy(S.normals[se]).multiplyScalar(le.x),E.copy(S.binormals[se]).multiplyScalar(le.y),y.copy(w[se]).add(I).add(E),Me(y.x,y.y,y.z)):Me(le.x,le.y,p/f*se)}for(let se=x-1;se>=0;se--){let oe=se/x,le=h*Math.cos(oe*Math.PI/2),ce=v*Math.sin(oe*Math.PI/2)+M;for(let pe=0,je=G.length;pe<je;pe++){let We=Y(G[pe],j[pe],ce);Me(We.x,We.y,p+le)}for(let pe=0,je=N.length;pe<je;pe++){let We=N[pe];ee=Q[pe];for(let et=0,it=We.length;et<it;et++){let D=Y(We[et],ee[et],ce);g?Me(D.x,D.y+w[f-1].y,w[f-1].x+le):Me(D.x,D.y,p+le)}}}yt(),K();function yt(){let se=s.length/3;if(d){let oe=0,le=$*oe;for(let ce=0;ce<vt;ce++){let pe=Ae[ce];Je(pe[2]+le,pe[1]+le,pe[0]+le)}oe=f+x*2,le=$*oe;for(let ce=0;ce<vt;ce++){let pe=Ae[ce];Je(pe[0]+le,pe[1]+le,pe[2]+le)}}else{for(let oe=0;oe<vt;oe++){let le=Ae[oe];Je(le[2],le[1],le[0])}for(let oe=0;oe<vt;oe++){let le=Ae[oe];Je(le[0]+$*f,le[1]+$*f,le[2]+$*f)}}i.addGroup(se,s.length/3-se,0)}function K(){let se=s.length/3,oe=0;ie(G,oe),oe+=G.length;for(let le=0,ce=N.length;le<ce;le++){let pe=N[le];ie(pe,oe),oe+=pe.length}i.addGroup(se,s.length/3-se,1)}function ie(se,oe){let le=se.length;for(;--le>=0;){let ce=le,pe=le-1;pe<0&&(pe=se.length-1);for(let je=0,We=f+x*2;je<We;je++){let et=$*je,it=$*(je+1),D=oe+ce+et,Tt=oe+pe+et,ft=oe+pe+it,C=oe+ce+it;Re(D,Tt,ft,C)}}}function Me(se,oe,le){l.push(se),l.push(oe),l.push(le)}function Je(se,oe,le){Qe(se),Qe(oe),Qe(le);let ce=s.length/3,pe=b.generateTopUV(i,s,ce-3,ce-2,ce-1);Pt(pe[0]),Pt(pe[1]),Pt(pe[2])}function Re(se,oe,le,ce){Qe(se),Qe(oe),Qe(ce),Qe(oe),Qe(le),Qe(ce);let pe=s.length/3,je=b.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);Pt(je[0]),Pt(je[1]),Pt(je[3]),Pt(je[1]),Pt(je[2]),Pt(je[3])}function Qe(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Pt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return F1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new If[s.type]().fromJSON(s)),new n(i,e.options)}},k1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],p=e[i*3+2],d=e[s*3],h=e[s*3+1],v=e[s*3+2],M=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-p),new ue(d,1-v),new ue(M,1-m)]:[new ue(o,1-l),new ue(f,1-p),new ue(h,1-v),new ue(x,1-m)]}};function F1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Po=class n extends Sc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ha=class n extends Xt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,p=new L,d=new ue,h=new L,v=new L,M=new L,x=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,h.x=m*1,h.y=-x,h.z=m*0,M.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:x=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,h.x=m*1,h.y=-x,h.z=m*0,v.copy(h),h.x+=M.x,h.y+=M.y,h.z+=M.z,h.normalize(),l.push(h.x,h.y,h.z),M.copy(v)}for(let b=0;b<=t;b++){let w=i+b*f*s,g=Math.sin(w),S=Math.cos(w);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*g,p.y=e[E].y,p.z=e[E].x*S,a.push(p.x,p.y,p.z),d.x=b/t,d.y=E/(e.length-1),o.push(d.x,d.y);let I=l[3*E+0]*g,y=l[3*E+1],R=l[3*E+0]*S;c.push(I,y,R)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let g=w+b*e.length,S=g,E=g+e.length,I=g+e.length+1,y=g+1;r.push(S,E,y),r.push(I,y,E)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var di=class n extends Xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=e/o,d=t/l,h=[],v=[],M=[],x=[];for(let m=0;m<f;m++){let b=m*d-a;for(let w=0;w<c;w++){let g=w*p-r;v.push(g,-b,0),M.push(0,0,1),x.push(w/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let w=b+c*m,g=b+c*(m+1),S=b+1+c*(m+1),E=b+1+c*m;h.push(w,g,E),h.push(g,S,E)}this.setIndex(h),this.setAttribute("position",new tt(v,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var gs=class n extends Xt{constructor(e=new Fn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function c(f){let p=s.length/3,d=f.extractPoints(t),h=d.shape,v=d.holes;Hi.isClockWise(h)===!1&&(h=h.reverse());for(let x=0,m=v.length;x<m;x++){let b=v[x];Hi.isClockWise(b)===!0&&(v[x]=b.reverse())}let M=Hi.triangulateShape(h,v);for(let x=0,m=v.length;x<m;x++){let b=v[x];h=h.concat(b)}for(let x=0,m=h.length;x<m;x++){let b=h[x];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let x=0,m=M.length;x<m;x++){let b=M[x],w=b[0]+p,g=b[1]+p,S=b[2]+p;i.push(w,g,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return O1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function O1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ns=class n extends Xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],p=new L,d=new L,h=[],v=[],M=[],x=[];for(let m=0;m<=i;m++){let b=[],w=m/i,g=a+w*o,S=e*Math.cos(g),E=Math.sqrt(e*e-S*S),I=0;m===0&&a===0?I=.5/t:m===i&&l===Math.PI&&(I=-.5/t);for(let y=0;y<=t;y++){let R=y/t,P=s+R*r;p.x=-E*Math.cos(P),p.y=S,p.z=E*Math.sin(P),v.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),x.push(R+I,1-w),b.push(c++)}f.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let w=f[m][b+1],g=f[m][b],S=f[m+1][b],E=f[m+1][b+1];(m!==0||a>0)&&h.push(w,g,E),(m!==i-1||l<Math.PI)&&h.push(g,S,E)}this.setIndex(h),this.setAttribute("position",new tt(v,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lo=class n extends Xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],d=new L,h=new L,v=new L;for(let M=0;M<=i;M++){let x=a+M/i*o;for(let m=0;m<=s;m++){let b=m/s*r;h.x=(e+t*Math.cos(x))*Math.cos(b),h.y=(e+t*Math.cos(x))*Math.sin(b),h.z=t*Math.sin(x),c.push(h.x,h.y,h.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),v.subVectors(h,d).normalize(),f.push(v.x,v.y,v.z),p.push(m/s),p.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){let m=(s+1)*M+x-1,b=(s+1)*(M-1)+x-1,w=(s+1)*(M-1)+x,g=(s+1)*M+x;l.push(m,b,g),l.push(b,w,g)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Dm(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Dm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function zn(n){let e={};for(let t=0;t<n.length;t++){let i=Sr(n[t]);for(let s in i)e[s]=i[s]}return e}function Dm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function z1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var A0={clone:Sr,merge:zn},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=G1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=z1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ic=class extends On{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ds=class extends ps{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ku,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=jc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pc=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lc=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nc=class extends Us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rf:r=e,o=2*t-i;break;case Cf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rf:a=e,l=2*i-t;break;case Cf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,v=(i-t)/(s-t),M=v*v,x=M*v,m=-d*x+2*d*M-d*v,b=(1+d)*x+(-1.5-2*d)*M+(-.5+d)*v+1,w=(-1-h)*x+(1.5+h)*M+.5*v,g=h*x-h*M;for(let S=0;S!==o;++S)r[S]=m*a[f+S]+b*a[c+S]+w*a[l+S]+g*a[p+S];return r}},Dc=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),p=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*f;return r}},Uc=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kc=class extends Us{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let v=(i-t)/(s-t),M=1-v;for(let x=0;x!==o;++x)r[x]=a[c+x]*M+a[l+x]*v;return r}let d=o*2,h=e-1;for(let v=0;v!==o;++v){let M=a[c+v],x=a[l+v],m=h*d+v*2,b=p[m],w=p[m+1],g=e*d+v*2,S=f[g],E=f[g+1],I=V1(i,t,b,S,s);r[v]=R0(I,M,w,E,x)}return r}};function R0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function H1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function V1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=R0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=H1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),wf(e.settings)&&(i.settings={inTangents:jr(e.settings.inTangents,Array),outTangents:jr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case pc:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case Tf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return Tf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;wf(this.settings)&&(Um(this.settings.inTangents,e),Um(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ix(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,h=p+i;for(let v=0;v!==i;++v){let M=t[p+v];if(M!==t[d+v]||M!==t[h+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,wf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Um(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=pc;var ks=class extends li{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=co;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Fc.prototype.ValueTypeName="color";var Oc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Oc.prototype.ValueTypeName="number";var zc=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},No=class extends li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends li{constructor(e,t,i){super(e,t,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=co;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Bc.prototype.ValueTypeName="vector";var Gc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],v=c[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C0=new Gc,Hc=class{constructor(e){this.manager=e!==void 0?e:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Do=class extends Tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fa=class extends Do{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ef=new _t,km=new L,Fm=new L,Vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;km.setFromMatrixPosition(e.matrixWorld),t.position.copy(km),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ta||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nc=new L,ic=new qn,Bi=new L,Uo=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(nc,ic,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new L,Om=new ue,zm=new ue,Un=class extends Uo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,Om,zm),t.subVectors(zm,Om)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Os=class extends Uo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Df=class extends Vc{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zr=-90,Jr=1,Wc=class extends Tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Zr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new Un(Zr,Jr,e,t);r.layers=this.layers,this.add(r);let a=new Un(Zr,Jr,e,t);a.layers=this.layers,this.add(a);let o=new Un(Zr,Jr,e,t);o.layers=this.layers,this.add(o);let l=new Un(Zr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new Un(Zr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,h),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Xc=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var rd="\\[\\]\\.:\\/",W1=new RegExp("["+rd+"]","g"),ad="[^"+rd+"]",X1="[^"+rd.replace("\\.","")+"]",q1=/((?:WC+[\/:])*)/.source.replace("WC",ad),$1=/(WCOD+)?/.source.replace("WCOD",X1),Y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),j1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),Z1=new RegExp("^"+q1+$1+Y1+j1+"$"),J1=["material","materials","bones","map"],Uf=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W1,"")}static parseTrackName(e){let t=Z1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Uf;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y2=new Float32Array(1);var fd=class fd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};fd.prototype.isMatrix2=!0;var kf=fd;function od(n,e,t,i){let s=K1(i);switch(t){case Kf:return n*e;case nu:return n*e/s.components*s.byteLength;case iu:return n*e/s.components*s.byteLength;case Hs:return n*e*2/s.components*s.byteLength;case su:return n*e*2/s.components*s.byteLength;case Qf:return n*e*3/s.components*s.byteLength;case gi:return n*e*4/s.components*s.byteLength;case ru:return n*e*4/s.components*s.byteLength;case Bo:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:case cu:return Math.max(n,16)*Math.max(e,8)/4;case au:case lu:return Math.max(n,8)*Math.max(e,8)/2;case uu:case hu:case du:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fu:case Wo:case mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ru:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Iu:case Pu:case Lu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nu:case Du:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xo:case Uu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K1(n){switch(n){case ti:case Yf:return{byteLength:1,components:1};case ga:case jf:case Ri:return{byteLength:2,components:1};case eu:case tu:return{byteLength:2,components:4};case Ai:case Qc:case mi:return{byteLength:4,components:1};case Zf:case Jf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function J0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rv(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,f);else{p.sort((h,v)=>h.start-v.start);let d=0;for(let h=1;h<p.length;h++){let v=p[d],M=p[h];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++d,p[d]=M)}p.length=d+1;for(let h=0,v=p.length;h<v;h++){let M=p[h];n.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var av=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_v=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Iv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$v=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Kv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ib=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ib=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ub=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$b=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,d_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,p_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,m_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,__=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,y_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,E_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,A_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,P_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,U_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:av,alphahash_pars_fragment:ov,alphamap_fragment:lv,alphamap_pars_fragment:cv,alphatest_fragment:uv,alphatest_pars_fragment:hv,aomap_fragment:fv,aomap_pars_fragment:dv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:xv,bsdfs:vv,iridescence_fragment:bv,bumpmap_pars_fragment:_v,clipping_planes_fragment:yv,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:wv,color_fragment:Ev,color_pars_fragment:Tv,color_pars_vertex:Av,color_vertex:Rv,common:Cv,cube_uv_reflection_fragment:Iv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Lv,displacementmap_vertex:Nv,emissivemap_fragment:Dv,emissivemap_pars_fragment:Uv,colorspace_fragment:kv,colorspace_pars_fragment:Fv,envmap_fragment:Ov,envmap_common_pars_fragment:zv,envmap_pars_fragment:Bv,envmap_pars_vertex:Gv,envmap_physical_pars_fragment:Kv,envmap_vertex:Hv,fog_vertex:Vv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:qv,gradientmap_pars_fragment:$v,lightmap_pars_fragment:Yv,lights_lambert_fragment:jv,lights_lambert_pars_fragment:Zv,lights_pars_begin:Jv,lights_toon_fragment:Qv,lights_toon_pars_fragment:eb,lights_phong_fragment:tb,lights_phong_pars_fragment:nb,lights_physical_fragment:ib,lights_physical_pars_fragment:sb,lights_fragment_begin:rb,lights_fragment_maps:ab,lights_fragment_end:ob,lightprobes_pars_fragment:lb,logdepthbuf_fragment:cb,logdepthbuf_pars_fragment:ub,logdepthbuf_pars_vertex:hb,logdepthbuf_vertex:fb,map_fragment:db,map_pars_fragment:pb,map_particle_fragment:mb,map_particle_pars_fragment:gb,metalnessmap_fragment:xb,metalnessmap_pars_fragment:vb,morphinstance_vertex:bb,morphcolor_vertex:_b,morphnormal_vertex:yb,morphtarget_pars_vertex:Mb,morphtarget_vertex:Sb,normal_fragment_begin:wb,normal_fragment_maps:Eb,normal_pars_fragment:Tb,normal_pars_vertex:Ab,normal_vertex:Rb,normalmap_pars_fragment:Cb,clearcoat_normal_fragment_begin:Ib,clearcoat_normal_fragment_maps:Pb,clearcoat_pars_fragment:Lb,iridescence_pars_fragment:Nb,opaque_fragment:Db,packing:Ub,premultiplied_alpha_fragment:kb,project_vertex:Fb,dithering_fragment:Ob,dithering_pars_fragment:zb,roughnessmap_fragment:Bb,roughnessmap_pars_fragment:Gb,shadowmap_pars_fragment:Hb,shadowmap_pars_vertex:Vb,shadowmap_vertex:Wb,shadowmask_pars_fragment:Xb,skinbase_vertex:qb,skinning_pars_vertex:$b,skinning_vertex:Yb,skinnormal_vertex:jb,specularmap_fragment:Zb,specularmap_pars_fragment:Jb,tonemapping_fragment:Kb,tonemapping_pars_fragment:Qb,transmission_fragment:e_,transmission_pars_fragment:t_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:a_,background_frag:o_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:u_,cube_frag:h_,depth_vert:f_,depth_frag:d_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:x_,linedashed_vert:v_,linedashed_frag:b_,meshbasic_vert:__,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:w_,meshmatcap_frag:E_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:I_,meshphysical_frag:P_,meshtoon_vert:L_,meshtoon_frag:N_,points_vert:D_,points_frag:U_,shadow_vert:k_,shadow_frag:F_,sprite_vert:O_,sprite_frag:z_},ye={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},xi={basic:{uniforms:zn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:zn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:zn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:zn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:zn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new $e(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:zn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:zn([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:zn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:zn([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:zn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:zn([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:zn([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:zn([ye.lights,ye.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};xi.physical={uniforms:zn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Gu={r:0,b:0,g:0},B_=new _t,K0=new nt;K0.set(-1,0,0,0,1,0,0,0,1);function G_(n,e,t,i,s,r){let a=new $e(0),o=s===!0?0:1,l,c,f=null,p=0,d=null;function h(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let g=b.backgroundBlurriness>0;w=e.get(w,g)}return w}function v(b){let w=!1,g=h(b);g===null?x(a,o):g&&g.isColor&&(x(g,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(b,w){let g=h(w);g&&(g.isCubeTexture||g.mapping===Oo)?(c===void 0&&(c=new en(new Yn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Sr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(K0),c.material.toneMapped=mt.getTransfer(g.colorSpace)!==Ct,(f!==g||p!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,p=g.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new en(new di(2,2),new On({name:"BackgroundMaterial",uniforms:Sr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=mt.getTransfer(g.colorSpace)!==Ct,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||p!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=g,p=g.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,w){b.getRGB(Gu,sd(n)),t.buffers.color.setClear(Gu.r,Gu.g,Gu.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,x(a,o)},render:v,addToRenderList:M,dispose:m}}function H_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,O,H,U,G){let Y=!1,$=p(N,U,H,O);r!==$&&(r=$,c(r.object)),Y=h(N,U,H,G),Y&&v(N,U,H,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,g(N,O,H,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function f(N){return n.deleteVertexArray(N)}function p(N,O,H,U){let G=U.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let $=N.isInstancedMesh===!0?N.id:0,re=Y[$];re===void 0&&(re={},Y[$]=re);let j=re[H.id];j===void 0&&(j={},re[H.id]=j);let Q=j[G];return Q===void 0&&(Q=d(l()),j[G]=Q),Q}function d(N){let O=[],H=[],U=[];for(let G=0;G<t;G++)O[G]=0,H[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:U,object:N,attributes:{},index:null}}function h(N,O,H,U){let G=r.attributes,Y=O.attributes,$=0,re=H.getAttributes();for(let j in re)if(re[j].location>=0){let ee=G[j],Ne=Y[j];if(Ne===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Ne=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Ne=N.instanceColor)),ee===void 0||ee.attribute!==Ne||Ne&&ee.data!==Ne.data)return!0;$++}return r.attributesNum!==$||r.index!==U}function v(N,O,H,U){let G={},Y=O.attributes,$=0,re=H.getAttributes();for(let j in re)if(re[j].location>=0){let ee=Y[j];ee===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor));let Ne={};Ne.attribute=ee,ee&&ee.data&&(Ne.data=ee.data),G[j]=Ne,$++}r.attributes=G,r.attributesNum=$,r.index=U}function M(){let N=r.newAttributes;for(let O=0,H=N.length;O<H;O++)N[O]=0}function x(N){m(N,0)}function m(N,O){let H=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;H[N]=1,U[N]===0&&(n.enableVertexAttribArray(N),U[N]=1),G[N]!==O&&(n.vertexAttribDivisor(N,O),G[N]=O)}function b(){let N=r.newAttributes,O=r.enabledAttributes;for(let H=0,U=O.length;H<U;H++)O[H]!==N[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function w(N,O,H,U,G,Y,$){$===!0?n.vertexAttribIPointer(N,O,H,G,Y):n.vertexAttribPointer(N,O,H,U,G,Y)}function g(N,O,H,U){M();let G=U.attributes,Y=H.getAttributes(),$=O.defaultAttributeValues;for(let re in Y){let j=Y[re];if(j.location>=0){let Q=G[re];if(Q===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let ee=Q.normalized,Ne=Q.itemSize,Ae=e.get(Q);if(Ae===void 0)continue;let vt=Ae.buffer,ht=Ae.type,yt=Ae.bytesPerElement,K=ht===n.INT||ht===n.UNSIGNED_INT||Q.gpuType===Qc;if(Q.isInterleavedBufferAttribute){let ie=Q.data,Me=ie.stride,Je=Q.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<j.locationSize;Re++)m(j.location+Re,ie.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<j.locationSize;Re++)x(j.location+Re);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let Re=0;Re<j.locationSize;Re++)w(j.location+Re,Ne/j.locationSize,ht,ee,Me*yt,(Je+Ne/j.locationSize*Re)*yt,K)}else{if(Q.isInstancedBufferAttribute){for(let ie=0;ie<j.locationSize;ie++)m(j.location+ie,Q.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ie=0;ie<j.locationSize;ie++)x(j.location+ie);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let ie=0;ie<j.locationSize;ie++)w(j.location+ie,Ne/j.locationSize,ht,ee,Ne*yt,Ne/j.locationSize*ie*yt,K)}}else if($!==void 0){let ee=$[re];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(j.location,ee);break;case 3:n.vertexAttrib3fv(j.location,ee);break;case 4:n.vertexAttrib4fv(j.location,ee);break;default:n.vertexAttrib1fv(j.location,ee)}}}}b()}function S(){R();for(let N in i){let O=i[N];for(let H in O){let U=O[H];for(let G in U){let Y=U[G];for(let $ in Y)f(Y[$].object),delete Y[$];delete U[G]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let H in O){let U=O[H];for(let G in U){let Y=U[G];for(let $ in Y)f(Y[$].object),delete Y[$];delete U[G]}}delete i[N.id]}function I(N){for(let O in i){let H=i[O];for(let U in H){let G=H[U];if(G[N.id]===void 0)continue;let Y=G[N.id];for(let $ in Y)f(Y[$].object),delete Y[$];delete G[N.id]}}}function y(N){for(let O in i){let H=i[O],U=N.isInstancedMesh===!0?N.id:0,G=H[U];if(G!==void 0){for(let Y in G){let $=G[Y];for(let re in $)f($[re].object),delete $[re];delete G[Y]}delete H[U],Object.keys(H).length===0&&delete i[O]}}}function R(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:x,disableUnusedAttributes:b}}function V_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==gi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let y=I===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ti&&I!==mi&&!y&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Xe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:g,maxSamples:S,samples:E}}function X_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new wi,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||i!==0||s;return s=d,i=p.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,h){let v=p.clippingPlanes,M=p.clipIntersection,x=p.clipShadows,m=n.get(p);if(!s||v===null||v.length===0||r&&!x)r?f(null):c();else{let b=r?0:i,w=b*4,g=m.clippingState||null;l.value=g,g=f(v,d,w,h);for(let S=0;S!==w;++S)g[S]=t[S];m.clippingState=g,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,d,h,v){let M=p!==null?p.length:0,x=null;if(M!==0){if(x=l.value,v!==!0||x===null){let m=h+M*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,g=h;w!==M;++w,g+=4)a.copy(p[w]).applyMatrix4(b,o),a.normal.toArray(x,g),x[g+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var ba=4,q_=6,$_=20,Y_=256,qo=new Os,I0=new $e,dd=null,pd=0,md=0,gd=!1,j_=new L,wr=new L,Vu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=j_}=r;dd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(dd,pd,md),this._renderer.xr.enabled=gd,e.scissorTest=!1,va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:Ri,format:gi,colorSpace:uo,depthBuffer:!1},s=P0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Z_(r)),this._blurMaterial=K_(r,e,t),this._ggxMaterial=J_(r,e,t)}return s}_compileMaterial(e){let t=new en(new Xt,e);this._renderer.compile(t,qo)}_sceneToCubeUV(e,t,i,s,r){let l=new Un(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,h=p.toneMapping;p.getClearColor(I0),p.toneMapping=Ti,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new en(new Yn,new ai({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,x=M.material,m=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,m=!0):(x.color.copy(I0),m=!0);for(let w=0;w<6;w++){let g=w%3;g===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[w],r.y,r.z)):g===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[w]));let S=this._cubeSize;va(s,g*S,w>2?S:0,S,S),p.setRenderTarget(s),m&&p.render(M,l),p.render(e,l)}p.toneMapping=h,p.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Bs||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;va(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,qo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),p=Math.sqrt(c*c-f*f),d=c*1.25,h=p*d,{_lodMax:v}=this,M=this._sizeLods[i],x=3*M*(i>v-ba?i-v+ba:0),m=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=v-t,va(r,x,m,3*M,2*M),s.setRenderTarget(r),s.render(o,qo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=v-i,va(e,x,m,3*M,2*M),s.setRenderTarget(e),s.render(o,qo)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],p=3*f*(s>this._lodMax-ba?s-this._lodMax+ba:0),d=4*(this._cubeSize-f);va(t,p,d,3*f,2*f),a.setRenderTarget(t),a.render(l,qo)}};function Z_(n){let e=[],t=[],i=n,s=n-ba+1+q_;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,f=[l,l,c,l,c,c,l,l,c,c,l,c],p=6,d=6,h=3,v=new Float32Array(h*d*p),M=new Float32Array(h*d*p);for(let m=0;m<p;m++){let b=m%3*2/3-1,w=m>2?0:-1,g=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];v.set(g,h*d*m);for(let S=0;S<d;S++){let E=f[S*2]*2-1,I=f[S*2+1]*2-1;m===0?wr.set(1,I,E):m===1?wr.set(-E,1,-I):m===2?wr.set(-E,I,1):m===3?wr.set(-1,I,-E):m===4?wr.set(-E,-1,I):wr.set(E,I,-1),wr.toArray(M,(m*d+S)*h)}}let x=new Xt;x.setAttribute("position",new Xn(v,h)),x.setAttribute("outputDirection",new Xn(M,h)),t.push(new en(x,null)),i>ba&&i--}return{lodMeshes:t,sizeLods:e}}function P0(n,e,t){let i=new kn(n,e,t);return i.texture.mapping=Oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function va(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function J_(n,e,t){return new On({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Y_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:qu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function K_(n,e,t){return new On({name:"SphericalGaussianBlur",defines:{SAMPLES:$_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:qu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function L0(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function N0(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function qu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Wu=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Yn(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:$i});r.uniforms.tEquirect.value=t;let a=new en(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=un),new Wc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function Q_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Zc||h===Jc)if(e.has(d)){let v=e.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let M=new Wu(v.height);return M.fromEquirectangularTexture(n,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,v=h===Zc||h===Jc,M=h===Bs||h===yr;if(v||M){let x=t.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Vu(n)),x=v?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let b=d.image;return v&&b&&b.height>0||M&&b&&l(b)?(i===null&&(i=new Vu(n)),x=v?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function o(d,h){return h===Zc?d.mapping=Bs:h===Jc&&(d.mapping=yr),d}function l(d){let h=0,v=6;for(let M=0;M<v;M++)d[M]!==void 0&&h++;return h===v}function c(d){let h=d.target;h.removeEventListener("dispose",c);let v=e.get(h);v!==void 0&&(e.delete(h),v.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let v=t.get(h);v!==void 0&&(t.delete(h),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function ey(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mr("WebGLRenderer: "+i+" extension not supported."),s}}}function ty(n,e,t,i){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete s[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function c(p){let d=[],h=p.index,v=p.attributes.position,M=0;if(v===void 0)return;if(h!==null){let b=h.array;M=h.version;for(let w=0,g=b.length;w<g;w+=3){let S=b[w+0],E=b[w+1],I=b[w+2];d.push(S,E,E,I,I,S)}}else{let b=v.array;M=v.version;for(let w=0,g=b.length/3-1;w<g;w+=3){let S=w+0,E=w+1,I=w+2;d.push(S,E,E,I,I,S)}}let x=new(v.count>=65535?vo:xo)(d,1);x.version=M;let m=r.get(p);m&&e.remove(m),r.set(p,x)}function f(p){let d=r.get(p);if(d){let h=p.index;h!==null&&d.version<h.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function ny(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function c(p,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,p*a,h),t.update(d,i,h))}function f(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,h);let M=0;for(let x=0;x<h;x++)M+=d[x];t.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function iy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function sy(n,e,t){let i=new WeakMap,s=new $t;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==p){let R=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;h===!0&&(w=1),v===!0&&(w=2),M===!0&&(w=3);let g=o.attributes.position.count*w,S=1;g>e.maxTextureSize&&(S=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*S*4*p),I=new po(E,g,S,p);I.type=mi,I.needsUpdate=!0;let y=w*4;for(let P=0;P<p;P++){let N=x[P],O=m[P],H=b[P],U=g*S*4*P;for(let G=0;G<N.count;G++){let Y=G*y;h===!0&&(s.fromBufferAttribute(N,G),E[U+Y+0]=s.x,E[U+Y+1]=s.y,E[U+Y+2]=s.z,E[U+Y+3]=0),v===!0&&(s.fromBufferAttribute(O,G),E[U+Y+4]=s.x,E[U+Y+5]=s.y,E[U+Y+6]=s.z,E[U+Y+7]=0),M===!0&&(s.fromBufferAttribute(H,G),E[U+Y+8]=s.x,E[U+Y+9]=s.y,E[U+Y+10]=s.z,E[U+Y+11]=H.itemSize===4?s.w:1)}}d={count:p,texture:I,size:new ue(g,S)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let M=0;M<c.length;M++)h+=c[M];let v=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ry(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var ay={[Gf]:"LINEAR_TONE_MAPPING",[Hf]:"REINHARD_TONE_MAPPING",[Vf]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[Xf]:"AGX_TONE_MAPPING",[qf]:"NEUTRAL_TONE_MAPPING",[Wf]:"CUSTOM_TONE_MAPPING"};function oy(n,e,t,i,s,r){let a=new kn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Xt;c.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new tt([0,2,0,0,2,0],2));let f=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new en(c,f),d=new Os(-1,1,1,-1,0,1),h=null,v=null,M=!1,x,m=null,b=[],w=!1;this.setSize=function(g,S){a.setSize(g,S),o!==null&&o.setSize(g,S),l!==null&&l.setSize(g,S);for(let E=0;E<b.length;E++){let I=b[E];I.setSize&&I.setSize(g,S)}},this.setEffects=function(g){b=g,w=b.length>0&&b[0].isRenderPass===!0;let S=a.width,E=a.height;b.length>0&&o===null&&(o=new kn(S,E,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new kn(S,E,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<b.length;I++){let y=b[I];y.setSize&&y.setSize(S,E)}},this.begin=function(g,S){if(M||g.toneMapping===Ti&&b.length===0)return!1;if(m=S,S!==null){let E=S.width,I=S.height;(a.width!==E||a.height!==I)&&this.setSize(E,I)}return w===!1&&g.setRenderTarget(a),x=g.toneMapping,g.toneMapping=Ti,!0},this.hasRenderPass=function(){return w},this.end=function(g,S){g.toneMapping=x,M=!0;let E=a,I=o;for(let y=0;y<b.length;y++){let R=b[y];R.enabled!==!1&&(R.render(g,I,E,S),R.needsSwap!==!1&&(E=I,I=I===o?l:o))}if(h!==g.outputColorSpace||v!==g.toneMapping){h=g.outputColorSpace,v=g.toneMapping,f.defines={},mt.getTransfer(h)===Ct&&(f.defines.SRGB_TRANSFER="");let y=ay[v];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,g.setRenderTarget(m),g.render(p,d),m=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var Q0=new $n,bd=new Ls(1,1),eg=new po,tg=new xc,ng=new yo,D0=[],U0=[],k0=new Float32Array(16),F0=new Float32Array(9),O0=new Float32Array(4);function ya(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=D0[s];if(r===void 0&&(r=new Float32Array(s),D0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $u(n,e){let t=U0[e];t===void 0&&(t=new Int32Array(e),U0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;O0.set(i),n.uniformMatrix2fv(this.addr,!1,O0),fn(t,i)}}function dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;F0.set(i),n.uniformMatrix3fv(this.addr,!1,F0),fn(t,i)}}function py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;k0.set(i),n.uniformMatrix4fv(this.addr,!1,k0),fn(t,i)}}function my(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function by(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function Sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bd.compareFunction=t.isReversedDepthBuffer()?Ou:Fu,r=bd):r=Q0,t.setTexture2D(e||r,s)}function wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tg,s)}function Ey(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ng,s)}function Ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||eg,s)}function Ay(n){switch(n){case 5126:return ly;case 35664:return cy;case 35665:return uy;case 35666:return hy;case 35674:return fy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return by;case 36294:return _y;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ry(n,e){n.uniform1fv(this.addr,e)}function Cy(n,e){let t=ya(e,this.size,2);n.uniform2fv(this.addr,t)}function Iy(n,e){let t=ya(e,this.size,3);n.uniform3fv(this.addr,t)}function Py(n,e){let t=ya(e,this.size,4);n.uniform4fv(this.addr,t)}function Ly(n,e){let t=ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ny(n,e){let t=ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dy(n,e){let t=ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Uy(n,e){n.uniform1iv(this.addr,e)}function ky(n,e){n.uniform2iv(this.addr,e)}function Fy(n,e){n.uniform3iv(this.addr,e)}function Oy(n,e){n.uniform4iv(this.addr,e)}function zy(n,e){n.uniform1uiv(this.addr,e)}function By(n,e){n.uniform2uiv(this.addr,e)}function Gy(n,e){n.uniform3uiv(this.addr,e)}function Hy(n,e){n.uniform4uiv(this.addr,e)}function Vy(n,e,t){let i=this.cache,s=e.length,r=$u(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=bd:a=Q0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wy(n,e,t){let i=this.cache,s=e.length,r=$u(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tg,r[a])}function Xy(n,e,t){let i=this.cache,s=e.length,r=$u(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ng,r[a])}function qy(n,e,t){let i=this.cache,s=e.length,r=$u(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||eg,r[a])}function $y(n){switch(n){case 5126:return Ry;case 35664:return Cy;case 35665:return Iy;case 35666:return Py;case 35674:return Ly;case 35675:return Ny;case 35676:return Dy;case 5124:case 35670:return Uy;case 35667:case 35671:return ky;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return By;case 36295:return Gy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}var _d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ay(t.type)}},yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$y(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},xd=/(\w+)(\])?(\[|\.)?/g;function z0(n,e){n.seq.push(e),n.map[e.id]=e}function Yy(n,e,t){let i=n.name,s=i.length;for(xd.lastIndex=0;;){let r=xd.exec(i),a=xd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){z0(t,c===void 0?new _d(o,n,e):new yd(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Md(o),z0(t,p)),t=p}}}var _a=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function B0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jy=37297,Zy=0;function Jy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var G0=new nt;function Ky(n){mt._getMatrix(G0,mt.workingColorSpace,n);let e=`mat3( ${G0.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case ho:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function H0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jy(n.getShaderSource(e),o)}else return r}function Qy(n,e){let t=Ky(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var eM={[Gf]:"Linear",[Hf]:"Reinhard",[Vf]:"Cineon",[Fo]:"ACESFilmic",[Xf]:"AgX",[qf]:"Neutral",[Wf]:"Custom"};function tM(n,e){let t=eM[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hu=new L;function nM(){mt.getLuminanceCoefficients(Hu);let n=Hu.x.toFixed(4),e=Hu.y.toFixed(4),t=Hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function sM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Yo(n){return n!==""}function V0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function W0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(n){return n.replace(aM,lM)}var oM=new Map;function lM(n,e){let t=qe[e];if(t===void 0){let i=oM.get(e);if(i!==void 0)t=qe[i],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Sd(t)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(n){return n.replace(cM,uM)}function uM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hM={[vr]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function fM(n){return hM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dM={[Bs]:"ENVMAP_TYPE_CUBE",[yr]:"ENVMAP_TYPE_CUBE",[Oo]:"ENVMAP_TYPE_CUBE_UV"};function pM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":dM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var mM={[yr]:"ENVMAP_MODE_REFRACTION"};function gM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[jc]:"ENVMAP_BLENDING_MULTIPLY",[r0]:"ENVMAP_BLENDING_MIX",[a0]:"ENVMAP_BLENDING_ADD"};function vM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xM[n.combine]||"ENVMAP_BLENDING_NONE"}function bM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _M(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=fM(t),c=pM(t),f=gM(t),p=vM(t),d=bM(t),h=iM(t),v=sM(r),M=s.createProgram(),x,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Yo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Yo).join(`
`),m.length>0&&(m+=`
`)):(x=[q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),m=[q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ti?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),a=Sd(a),a=V0(a,t),a=W0(a,t),o=Sd(o),o=V0(o,t),o=W0(o,t),a=X0(a),o=X0(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=b+x+a,g=b+m+o,S=B0(s,s.VERTEX_SHADER,w),E=B0(s,s.FRAGMENT_SHADER,g);s.attachShader(M,S),s.attachShader(M,E),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(N){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(M)||"",H=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(E)||"",G=O.trim(),Y=H.trim(),$=U.trim(),re=!0,j=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,S,E);else{let Q=H0(s,S,"vertex"),ee=H0(s,E,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+Q+`
`+ee)}else G!==""?Xe("WebGLProgram: Program Info Log:",G):(Y===""||$==="")&&(j=!1);j&&(N.diagnostics={runnable:re,programLog:G,vertexShader:{log:Y,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(S),s.deleteShader(E),y=new _a(s,M),R=rM(s,M)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(M,jy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zy++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=E,this}var yM=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ed(e),t.set(e,i)),i}},Ed=class{constructor(e){this.id=yM++,this.code=e,this.usedTimes=0}};function MM(n){return n===Hs||n===Wo||n===Xo}function SM(n,e,t,i,s,r){let a=new mo,o=new wd,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,d=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function M(y,R,P,N,O,H){let U=N.fog,G=O.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,re=e.get(y.envMap||Y,$),j=re&&re.mapping===Oo?re.image.height:null,Q=h[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&Xe("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ne=ee!==void 0?ee.length:0,Ae=0;G.morphAttributes.position!==void 0&&(Ae=1),G.morphAttributes.normal!==void 0&&(Ae=2),G.morphAttributes.color!==void 0&&(Ae=3);let vt,ht,yt,K;if(Q){let Ot=xi[Q];vt=Ot.vertexShader,ht=Ot.fragmentShader}else{vt=y.vertexShader,ht=y.fragmentShader;let Ot=o.getVertexShaderStage(y),At=o.getFragmentShaderStage(y);o.update(y,Ot,At),yt=Ot.id,K=At.id}let ie=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Je=O.isInstancedMesh===!0,Re=O.isBatchedMesh===!0,Qe=!!y.map,Pt=!!y.matcap,se=!!re,oe=!!y.aoMap,le=!!y.lightMap,ce=!!y.bumpMap&&y.wireframe===!1,pe=!!y.normalMap,je=!!y.displacementMap,We=!!y.emissiveMap,et=!!y.metalnessMap,it=!!y.roughnessMap,D=y.anisotropy>0,Tt=y.clearcoat>0,ft=y.dispersion>0,C=y.retroreflectivity>0,_=y.iridescence>0,z=y.sheen>0,X=y.transmission>0,Z=D&&!!y.anisotropyMap,he=Tt&&!!y.clearcoatMap,de=Tt&&!!y.clearcoatNormalMap,J=Tt&&!!y.clearcoatRoughnessMap,ne=_&&!!y.iridescenceMap,me=_&&!!y.iridescenceThicknessMap,Ge=z&&!!y.sheenColorMap,_e=z&&!!y.sheenRoughnessMap,ge=!!y.specularMap,He=!!y.specularColorMap,Ze=!!y.specularIntensityMap,rt=X&&!!y.transmissionMap,F=X&&!!y.thicknessMap,xe=!!y.gradientMap,te=!!y.alphaMap,ve=y.alphaTest>0,Te=!!y.alphaHash,ae=!!y.extensions,Ve=Ti;y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let Fe={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:vt,fragmentShader:ht,defines:y.defines,customVertexShaderID:yt,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Re,batchingColor:Re&&O._colorsTexture!==null,instancing:Je,instancingColor:Je&&O.instanceColor!==null,instancingMorph:Je&&O.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Qe,matcap:Pt,envMap:se,envMapMode:se&&re.mapping,envMapCubeUVHeight:j,aoMap:oe,lightMap:le,bumpMap:ce,normalMap:pe,displacementMap:je,emissiveMap:We,normalMapObjectSpace:pe&&y.normalMapType===c0,normalMapTangentSpace:pe&&y.normalMapType===ku,packedNormalMap:pe&&y.normalMapType===ku&&MM(y.normalMap.format),metalnessMap:et,roughnessMap:it,anisotropy:D,anisotropyMap:Z,clearcoat:Tt,clearcoatMap:he,clearcoatNormalMap:de,clearcoatRoughnessMap:J,dispersion:ft,retroreflection:C,iridescence:_,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:z,sheenColorMap:Ge,sheenRoughnessMap:_e,specularMap:ge,specularColorMap:He,specularIntensityMap:Ze,transmission:X,transmissionMap:rt,thicknessMap:F,gradientMap:xe,opaque:y.transparent===!1&&y.blending===ma&&y.alphaToCoverage===!1,alphaMap:te,alphaTest:ve,alphaHash:Te,combine:y.combine,mapUv:Qe&&v(y.map.channel),aoMapUv:oe&&v(y.aoMap.channel),lightMapUv:le&&v(y.lightMap.channel),bumpMapUv:ce&&v(y.bumpMap.channel),normalMapUv:pe&&v(y.normalMap.channel),displacementMapUv:je&&v(y.displacementMap.channel),emissiveMapUv:We&&v(y.emissiveMap.channel),metalnessMapUv:et&&v(y.metalnessMap.channel),roughnessMapUv:it&&v(y.roughnessMap.channel),anisotropyMapUv:Z&&v(y.anisotropyMap.channel),clearcoatMapUv:he&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(y.sheenRoughnessMap.channel),specularMapUv:ge&&v(y.specularMap.channel),specularColorMapUv:He&&v(y.specularColorMap.channel),specularIntensityMapUv:Ze&&v(y.specularIntensityMap.channel),transmissionMapUv:rt&&v(y.transmissionMap.channel),thicknessMapUv:F&&v(y.thicknessMap.channel),alphaMapUv:te&&v(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(pe||D),vertexNormals:!!G.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Qe||te),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&pe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Ae,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Qe&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Ct,decodeVideoTextureEmissive:We&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pi,flipSided:y.side===jn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function x(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)R.push(P),R.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(R,y),b(R,y),R.push(n.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function m(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapCubeUVHeight),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.morphAttributeCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function b(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function w(y){let R=h[y.type],P;if(R){let N=xi[R];P=A0.clone(N.uniforms)}else P=y.uniforms;return P}function g(y,R){let P=f.get(R);return P!==void 0?++P.usedTimes:(P=new _M(n,R,y,s),c.push(P),f.set(R,P)),P}function S(y){if(--y.usedTimes===0){let R=c.indexOf(y);c[R]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function I(){o.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:w,acquireProgram:g,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:I}}function wM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function EM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Y0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,v,M,x,m){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:h,material:v,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:x,group:m},n[e]=b):(b.id=d.id,b.object=d,b.geometry=h,b.material=v,b.materialVariant=a(d),b.groupOrder=M,b.renderOrder=d.renderOrder,b.z=x,b.group=m),e++,b}function l(d,h,v,M,x,m,b){b.reversedDepth===!0&&(x=-x);let w=o(d,h,v,M,x,m);v.transmission>0?i.push(w):v.transparent===!0?s.push(w):t.push(w)}function c(d,h,v,M,x,m){let b=o(d,h,v,M,x,m);v.transmission>0?i.unshift(b):v.transparent===!0?s.unshift(b):t.unshift(b)}function f(d,h){t.length>1&&t.sort(d||EM),i.length>1&&i.sort(h||$0),s.length>1&&s.sort(h||$0)}function p(){for(let d=e,h=n.length;d<h;d++){let v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function TM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Y0,n.set(i,[a])):s>=r.length?(a=new Y0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function AM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new $e};break;case"SpotLight":t={position:new L,direction:new L,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function RM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var CM=0;function IM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function PM(n){let e=new AM,t=RM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new _t,a=new _t;function o(c){let f=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let h=0,v=0,M=0,x=0,m=0,b=0,w=0,g=0,S=0,E=0,I=0,y=0,R=0,P=0;c.sort(IM);for(let O=0,H=c.length;O<H;O++){let U=c[O],G=U.color,Y=U.intensity,$=U.distance,re=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Hs?re=U.shadow.map.texture:re=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=G.r*Y,p+=G.g*Y,d+=G.b*Y;else if(U.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(U.sh.coefficients[j],Y);P++}else if(U.isSunLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,ee=t.get(U);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[v]=ee,i.sunShadowMap[v]=re;let Ne=Q.getViewportCount();for(let Ae=0;Ae<Ne;Ae++)i.sunShadowMatrix[M+Ae]=Q.getMatrix(Ae),i.sunShadowCascade[M+Ae]=Q._cascadeData[Ae];M+=Ne,v++}i.sun[h]=j,h++}else if(U.isDirectionalLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,ee=t.get(U);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,i.directionalShadow[x]=ee,i.directionalShadowMap[x]=re,i.directionalShadowMatrix[x]=U.shadow.matrix,S++}i.directional[x]=j,x++}else if(U.isSpotLight){let j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(G).multiplyScalar(Y),j.distance=$,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,i.spot[b]=j;let Q=U.shadow;if(U.map&&(i.spotLightMap[y]=U.map,y++,Q.updateMatrices(U),U.castShadow&&R++),i.spotLightMatrix[b]=Q.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,i.spotShadow[b]=ee,i.spotShadowMap[b]=re,I++}b++}else if(U.isRectAreaLight){let j=e.get(U);j.color.copy(G).multiplyScalar(Y),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),i.rectArea[w]=j,w++}else if(U.isPointLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let Q=U.shadow,ee=t.get(U);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=re,i.pointShadowMatrix[m]=U.shadow.matrix,E++}i.point[m]=j,m++}else if(U.isHemisphereLight){let j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(Y),j.groundColor.copy(U.groundColor).multiplyScalar(Y),i.hemi[g]=j,g++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;let N=i.hash;(N.sunLength!==h||N.directionalLength!==x||N.pointLength!==m||N.spotLength!==b||N.rectAreaLength!==w||N.hemiLength!==g||N.numSunShadows!==v||N.numDirectionalShadows!==S||N.numPointShadows!==E||N.numSpotShadows!==I||N.numSpotMaps!==y||N.numLightProbes!==P)&&(i.sun.length=h,i.directional.length=x,i.spot.length=b,i.rectArea.length=w,i.point.length=m,i.hemi.length=g,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,N.sunLength=h,N.directionalLength=x,N.pointLength=m,N.spotLength=b,N.rectAreaLength=w,N.hemiLength=g,N.numSunShadows=v,N.numDirectionalShadows=S,N.numPointShadows=E,N.numSpotShadows=I,N.numSpotMaps=y,N.numLightProbes=P,i.version=CM++)}function l(c,f){let p=0,d=0,h=0,v=0,M=0,x=0,m=f.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let g=c[b];if(g.isSunLight){let S=i.sun[p];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(m),p++}else if(g.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(g.isSpotLight){let S=i.spot[v];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let S=i.rectArea[M];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(g.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(g.width*.5,0,0),S.halfHeight.set(0,g.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(g.isPointLight){let S=i.point[h];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function j0(n){let e=new PM(n),t=[],i=[],s=[];function r(d){p.camera=d,t.length=0,i.length=0,s.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function f(d){e.setupView(t,d)}let p={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function LM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new j0(n),e.set(s,[o])):r>=a.length?(o=new j0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var NM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,UM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],kM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Z0=new _t,$o=new L,vd=new L;function FM(n,e,t){let i=new la,s=new ue,r=new ue,a=new $t,o=new Pc,l=new Lc,c={},f=t.maxTextureSize,p={[zs]:jn,[jn]:zs,[pi]:pi},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:NM,fragmentShader:DM}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let v=new Xt;v.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new en(v,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let m=this.type;this.render=function(E,I,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Hm&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let R=n.getRenderTarget(),P=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending($i),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=m!==this.type;H&&I.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=E.length;U<G;U++){let Y=E[U],$=Y.shadow;if($===void 0){Xe("WebGLShadowMap:",Y,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let re=$.getFrameExtents();s.multiply(re),r.copy($.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/re.x),s.x=r.x*re.x,$.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/re.y),s.y=r.y*re.y,$.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=j,$.map===null||H===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===pa){if(Y.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new kn(s.x,s.y,{format:Hs,type:Ri,minFilter:un,magFilter:un,generateMipmaps:!1}),$.map.texture.name=Y.name+".shadowMap",$.map.depthTexture=new Ls(s.x,s.y,mi),$.map.depthTexture.name=Y.name+".shadowMapDepth",$.map.depthTexture.format=Vi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=yn,$.map.depthTexture.magFilter=yn}else Y.isPointLight?($.map=new Wu(s.x),$.map.depthTexture=new Mc(s.x,Ai)):($.map=new kn(s.x,s.y),$.map.depthTexture=new Ls(s.x,s.y,Ai)),$.map.depthTexture.name=Y.name+".shadowMap",$.map.depthTexture.format=Vi,this.type===vr?($.map.depthTexture.compareFunction=j?Ou:Fu,$.map.depthTexture.minFilter=un,$.map.depthTexture.magFilter=un):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=yn,$.map.depthTexture.magFilter=yn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let Q=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Y.isPointLight!==!0&&$.updateMatrices(Y,y);for(let ee=0;ee<Q;ee++){let Ne=$.getCamera(ee);if(Y.isPointLight){let Ae=$.camera,vt=$.matrix,ht=Y.distance||Ae.far;ht!==Ae.far&&(Ae.far=ht,Ae.updateProjectionMatrix()),$o.setFromMatrixPosition(Y.matrixWorld),Ae.position.copy($o),vd.copy(Ae.position),vd.add(UM[ee]),Ae.up.copy(kM[ee]),Ae.lookAt(vd),Ae.updateMatrixWorld(),vt.makeTranslation(-$o.x,-$o.y,-$o.z),Z0.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Z0,Ae.coordinateSystem,Ae.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,ee),n.clear();else{ee===0&&(n.setRenderTarget($.map),n.clear());let Ae=$.getViewport(ee);a.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),O.viewport(a)}i=$.getFrustum(ee),g(I,y,Ne,Y,this.type)}$.isPointLightShadow!==!0&&this.type===pa&&b($,y),$.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(R,P,N)};function b(E,I){let y=e.update(M);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new kn(s.x,s.y,{format:Hs,type:Ri}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,y,d,M,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,y,h,M,null)}function w(E,I,y,R){let P=null,N=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)P=N;else if(P=y.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=P.uuid,H=I.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let G=U[H];G===void 0&&(G=P.clone(),U[H]=G,I.addEventListener("dispose",S)),P=G}if(P.visible=I.visible,P.wireframe=I.wireframe,R===pa?P.side=I.shadowSide!==null?I.shadowSide:I.side:P.side=I.shadowSide!==null?I.shadowSide:p[I.side],P.alphaMap=I.alphaMap,P.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,P.map=I.map,P.clipShadows=I.clipShadows,P.clippingPlanes=I.clippingPlanes,P.clipIntersection=I.clipIntersection,P.displacementMap=I.displacementMap,P.displacementScale=I.displacementScale,P.displacementBias=I.displacementBias,P.wireframeLinewidth=I.wireframeLinewidth,P.linewidth=I.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=y}return P}function g(E,I,y,R,P){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===pa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let H=e.update(E),U=E.material;if(Array.isArray(U)){let G=H.groups;for(let Y=0,$=G.length;Y<$;Y++){let re=G[Y],j=U[re.materialIndex];if(j&&j.visible){let Q=w(E,j,R,P);E.onBeforeShadow(n,E,I,y,H,Q,re),n.renderBufferDirect(y,null,H,Q,E,re),E.onAfterShadow(n,E,I,y,H,Q,re)}}}else if(U.visible){let G=w(E,U,R,P);E.onBeforeShadow(n,E,I,y,H,G,null),n.renderBufferDirect(y,null,H,G,E,null),E.onAfterShadow(n,E,I,y,H,G,null)}}let O=E.children;for(let H=0,U=O.length;H<U;H++)g(O[H],I,y,R,P)}function S(E){E.target.removeEventListener("dispose",S);for(let y in c){let R=c[y],P=E.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function OM(n,e){function t(){let F=!1,xe=new $t,te=null,ve=new $t(0,0,0,0);return{setMask:function(Te){te!==Te&&!F&&(n.colorMask(Te,Te,Te,Te),te=Te)},setLocked:function(Te){F=Te},setClear:function(Te,ae,Ve,Fe,Ot){Ot===!0&&(Te*=Fe,ae*=Fe,Ve*=Fe),xe.set(Te,ae,Ve,Fe),ve.equals(xe)===!1&&(n.clearColor(Te,ae,Ve,Fe),ve.copy(xe))},reset:function(){F=!1,te=null,ve.set(-1,0,0,0)}}}function i(){let F=!1,xe=!1,te=null,ve=null,Te=null;return{setReversed:function(ae){if(xe!==ae){let Ve=e.get("EXT_clip_control");ae?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),xe=ae;let Fe=Te;Te=null,this.setClear(Fe)}},getReversed:function(){return xe},setTest:function(ae){ae?ie(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(ae){te!==ae&&!F&&(n.depthMask(ae),te=ae)},setFunc:function(ae){if(xe&&(ae=y0[ae]),ve!==ae){switch(ae){case ac:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case lc:n.depthFunc(n.LESS);break;case ea:n.depthFunc(n.LEQUAL);break;case cc:n.depthFunc(n.EQUAL);break;case uc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=ae}},setLocked:function(ae){F=ae},setClear:function(ae){Te!==ae&&(Te=ae,xe&&(ae=1-ae),n.clearDepth(ae))},reset:function(){F=!1,te=null,ve=null,Te=null,xe=!1}}}function s(){let F=!1,xe=null,te=null,ve=null,Te=null,ae=null,Ve=null,Fe=null,Ot=null;return{setTest:function(At){F||(At?ie(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(At){xe!==At&&!F&&(n.stencilMask(At),xe=At)},setFunc:function(At,_i,Ui){(te!==At||ve!==_i||Te!==Ui)&&(n.stencilFunc(At,_i,Ui),te=At,ve=_i,Te=Ui)},setOp:function(At,_i,Ui){(ae!==At||Ve!==_i||Fe!==Ui)&&(n.stencilOp(At,_i,Ui),ae=At,Ve=_i,Fe=Ui)},setLocked:function(At){F=At},setClear:function(At){Ot!==At&&(n.clearStencil(At),Ot=At)},reset:function(){F=!1,xe=null,te=null,ve=null,Te=null,ae=null,Ve=null,Fe=null,Ot=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},p={},d={},h=new WeakMap,v=[],M=null,x=!1,m=null,b=null,w=null,g=null,S=null,E=null,I=null,y=new $e(0,0,0),R=0,P=!1,N=null,O=null,H=null,U=null,G=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,re=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=re>=1):j.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=re>=2);let Q=null,ee={},Ne=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),vt=new $t().fromArray(Ne),ht=new $t().fromArray(Ae);function yt(F,xe,te,ve){let Te=new Uint8Array(4),ae=n.createTexture();n.bindTexture(F,ae),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<te;Ve++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(xe+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return ae}let K={};K[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(ea),ce(!1),pe(Ff),ie(n.CULL_FACE),oe($i);function ie(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function Me(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function Je(F,xe){return d[F]!==xe?(n.bindFramebuffer(F,xe),d[F]=xe,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=xe),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function Re(F,xe){let te=v,ve=!1;if(F){te=h.get(xe),te===void 0&&(te=[],h.set(xe,te));let Te=F.textures;if(te.length!==Te.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ve=Te.length;ae<Ve;ae++)te[ae]=n.COLOR_ATTACHMENT0+ae;te.length=Te.length,ve=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ve=!0);ve&&n.drawBuffers(te)}function Qe(F){return M!==F?(n.useProgram(F),M=F,!0):!1}let Pt={[_r]:n.FUNC_ADD,[Vm]:n.FUNC_SUBTRACT,[Wm]:n.FUNC_REVERSE_SUBTRACT};Pt[Xm]=n.MIN,Pt[qm]=n.MAX;let se={[$m]:n.ZERO,[Yc]:n.ONE,[Ym]:n.SRC_COLOR,[Bf]:n.SRC_ALPHA,[e0]:n.SRC_ALPHA_SATURATE,[Km]:n.DST_COLOR,[Zm]:n.DST_ALPHA,[jm]:n.ONE_MINUS_SRC_COLOR,[ko]:n.ONE_MINUS_SRC_ALPHA,[Qm]:n.ONE_MINUS_DST_COLOR,[Jm]:n.ONE_MINUS_DST_ALPHA,[t0]:n.CONSTANT_COLOR,[n0]:n.ONE_MINUS_CONSTANT_COLOR,[i0]:n.CONSTANT_ALPHA,[s0]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(F,xe,te,ve,Te,ae,Ve,Fe,Ot,At){if(F===$i){x===!0&&(Me(n.BLEND),x=!1);return}if(x===!1&&(ie(n.BLEND),x=!0),F!==$c){if(F!==m||At!==P){if((b!==_r||S!==_r)&&(n.blendEquation(n.FUNC_ADD),b=_r,S=_r),At)switch(F){case ma:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case br:n.blendFunc(n.ONE,n.ONE);break;case Of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",F);break}else switch(F){case ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Of:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zf:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",F);break}w=null,g=null,E=null,I=null,y.set(0,0,0),R=0,m=F,P=At}return}Te=Te||xe,ae=ae||te,Ve=Ve||ve,(xe!==b||Te!==S)&&(n.blendEquationSeparate(Pt[xe],Pt[Te]),b=xe,S=Te),(te!==w||ve!==g||ae!==E||Ve!==I)&&(n.blendFuncSeparate(se[te],se[ve],se[ae],se[Ve]),w=te,g=ve,E=ae,I=Ve),(Fe.equals(y)===!1||Ot!==R)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Ot),y.copy(Fe),R=Ot),m=F,P=!1}function le(F,xe){F.side===pi?Me(n.CULL_FACE):ie(n.CULL_FACE);let te=F.side===jn;xe&&(te=!te),ce(te),F.blending===ma&&F.transparent===!1?oe($i):oe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),We(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function pe(F){F!==Bm?(ie(n.CULL_FACE),F!==O&&(F===Ff?n.cullFace(n.BACK):F===Gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),O=F}function je(F){F!==H&&($&&n.lineWidth(F),H=F)}function We(F,xe,te){F?(ie(n.POLYGON_OFFSET_FILL),(U!==xe||G!==te)&&(U=xe,G=te,a.getReversed()&&(xe=-xe),n.polygonOffset(xe,te))):Me(n.POLYGON_OFFSET_FILL)}function et(F){F?ie(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function it(F){F===void 0&&(F=n.TEXTURE0+Y-1),Q!==F&&(n.activeTexture(F),Q=F)}function D(F,xe,te){te===void 0&&(Q===null?te=n.TEXTURE0+Y-1:te=Q);let ve=ee[te];ve===void 0&&(ve={type:void 0,texture:void 0},ee[te]=ve),(ve.type!==F||ve.texture!==xe)&&(Q!==te&&(n.activeTexture(te),Q=te),n.bindTexture(F,xe||K[F]),ve.type=F,ve.texture=xe)}function Tt(){let F=ee[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ft(){try{n.compressedTexImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function _(){try{n.texSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function z(){try{n.texSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function he(){try{n.texStorage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function de(){try{n.texStorage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function J(){try{n.texImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function ne(){try{n.texImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function me(F){return p[F]!==void 0?p[F]:n.getParameter(F)}function Ge(F,xe){p[F]!==xe&&(n.pixelStorei(F,xe),p[F]=xe)}function _e(F){vt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),vt.copy(F))}function ge(F){ht.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ht.copy(F))}function He(F,xe){let te=c.get(xe);te===void 0&&(te=new WeakMap,c.set(xe,te));let ve=te.get(F);ve===void 0&&(ve=n.getUniformBlockIndex(xe,F.name),te.set(F,ve))}function Ze(F,xe){let ve=c.get(xe).get(F);l.get(xe)!==ve&&(n.uniformBlockBinding(xe,ve,F.__bindingPointIndex),l.set(xe,ve))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},p={},Q=null,ee={},d={},h=new WeakMap,v=[],M=null,x=!1,m=null,b=null,w=null,g=null,S=null,E=null,I=null,y=new $e(0,0,0),R=0,P=!1,N=null,O=null,H=null,U=null,G=null,vt.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Me,bindFramebuffer:Je,drawBuffers:Re,useProgram:Qe,setBlending:oe,setMaterial:le,setFlipSided:ce,setCullFace:pe,setLineWidth:je,setPolygonOffset:We,setScissorTest:et,activeTexture:it,bindTexture:D,unbindTexture:Tt,compressedTexImage2D:ft,compressedTexImage3D:C,texImage2D:J,texImage3D:ne,pixelStorei:Ge,getParameter:me,updateUBOMapping:He,uniformBlockBinding:Ze,texStorage2D:he,texStorage3D:de,texSubImage2D:_,texSubImage3D:z,compressedTexSubImage2D:X,compressedTexSubImage3D:Z,scissor:_e,viewport:ge,reset:rt}}function zM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,f=new WeakMap,p=new Set,d,h=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(C,_){return v?new OffscreenCanvas(C,_):fo("canvas")}function x(C,_,z){let X=1,Z=ft(C);if((Z.width>z||Z.height>z)&&(X=z/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(X*Z.width),de=Math.floor(X*Z.height);d===void 0&&(d=M(he,de));let J=_?M(he,de):d;return J.width=he,J.height=de,J.getContext("2d").drawImage(C,0,0,he,de),Xe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+he+"x"+de+")."),J}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function m(C){return C.generateMipmaps}function b(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(C,_,z,X,Z,he=!1){if(C!==null){if(n[C]!==void 0)return n[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;X&&(de=e.get("EXT_texture_norm16"),de||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===n.RED&&(z===n.FLOAT&&(J=n.R32F),z===n.HALF_FLOAT&&(J=n.R16F),z===n.UNSIGNED_BYTE&&(J=n.R8),z===n.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),z===n.SHORT&&de&&(J=de.R16_SNORM_EXT)),_===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.R8UI),z===n.UNSIGNED_SHORT&&(J=n.R16UI),z===n.UNSIGNED_INT&&(J=n.R32UI),z===n.BYTE&&(J=n.R8I),z===n.SHORT&&(J=n.R16I),z===n.INT&&(J=n.R32I)),_===n.RG&&(z===n.FLOAT&&(J=n.RG32F),z===n.HALF_FLOAT&&(J=n.RG16F),z===n.UNSIGNED_BYTE&&(J=n.RG8),z===n.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),z===n.SHORT&&de&&(J=de.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RG8UI),z===n.UNSIGNED_SHORT&&(J=n.RG16UI),z===n.UNSIGNED_INT&&(J=n.RG32UI),z===n.BYTE&&(J=n.RG8I),z===n.SHORT&&(J=n.RG16I),z===n.INT&&(J=n.RG32I)),_===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),z===n.UNSIGNED_INT&&(J=n.RGB32UI),z===n.BYTE&&(J=n.RGB8I),z===n.SHORT&&(J=n.RGB16I),z===n.INT&&(J=n.RGB32I)),_===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),z===n.UNSIGNED_INT&&(J=n.RGBA32UI),z===n.BYTE&&(J=n.RGBA8I),z===n.SHORT&&(J=n.RGBA16I),z===n.INT&&(J=n.RGBA32I)),_===n.RGB&&(z===n.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),z===n.SHORT&&de&&(J=de.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),_===n.RGBA){let ne=he?ho:mt.getTransfer(Z);z===n.FLOAT&&(J=n.RGBA32F),z===n.HALF_FLOAT&&(J=n.RGBA16F),z===n.UNSIGNED_BYTE&&(J=ne===Ct?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),z===n.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function S(C,_){let z;return C?_===null||_===Ai||_===xa?z=n.DEPTH24_STENCIL8:_===mi?z=n.DEPTH32F_STENCIL8:_===ga&&(z=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ai||_===xa?z=n.DEPTH_COMPONENT24:_===mi?z=n.DEPTH_COMPONENT32F:_===ga&&(z=n.DEPTH_COMPONENT16),z}function E(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==un?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function I(C){let _=C.target;_.removeEventListener("dispose",I),R(_),_.isVideoTexture&&f.delete(_),_.isHTMLTexture&&p.delete(_)}function y(C){let _=C.target;_.removeEventListener("dispose",y),N(_)}function R(C){let _=i.get(C);if(_.__webglInit===void 0)return;let z=C.source,X=h.get(z);if(X){let Z=X[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&P(C),Object.keys(X).length===0&&h.delete(z)}i.remove(C)}function P(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let z=C.source,X=h.get(z);delete X[_.__cacheKey],a.memory.textures--}function N(C){let _=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let Z=0;Z<_.__webglFramebuffer[X].length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[X][Z]);else n.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)n.deleteFramebuffer(_.__webglFramebuffer[X]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=C.textures;for(let X=0,Z=z.length;X<Z;X++){let he=i.get(z[X]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(z[X])}i.remove(C)}let O=0;function H(){O=0}function U(){return O}function G(C){O=C}function Y(){let C=O;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function $(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function re(C,_){let z=i.get(C);if(C.isVideoTexture&&D(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let X=C.image;if(X===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(z,C,_);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+_)}function j(C,_){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Me(z,C,_);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+_)}function Q(C,_){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Me(z,C,_);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+_)}function ee(C,_){let z=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&z.__version!==C.version){Je(z,C,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+_)}let Ne={[Is]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[dc]:n.MIRRORED_REPEAT},Ae={[yn]:n.NEAREST,[o0]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Kc]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},vt={[h0]:n.NEVER,[g0]:n.ALWAYS,[f0]:n.LESS,[Fu]:n.LEQUAL,[d0]:n.EQUAL,[Ou]:n.GEQUAL,[p0]:n.GREATER,[m0]:n.NOTEQUAL};function ht(C,_){if(_.type===mi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===un||_.magFilter===Kc||_.magFilter===zo||_.magFilter===Yi||_.minFilter===un||_.minFilter===Kc||_.minFilter===zo||_.minFilter===Yi)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ne[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ne[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ne[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ae[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ae[_.minFilter]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===yn||_.minFilter!==zo&&_.minFilter!==Yi||_.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function yt(C,_){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",I));let X=_.source,Z=h.get(X);Z===void 0&&(Z={},h.set(X,Z));let he=$(_);if(he!==C.__cacheKey){Z[he]===void 0&&(Z[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[he].usedTimes++;let de=Z[C.__cacheKey];de!==void 0&&(Z[C.__cacheKey].usedTimes--,de.usedTimes===0&&P(_)),C.__cacheKey=he,C.__webglTexture=Z[he].texture}return z}function K(C,_,z){return Math.floor(Math.floor(C/z)/_)}function ie(C,_,z,X){let he=C.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,z,X,_.data);else{he.sort((Ge,_e)=>Ge.start-_e.start);let de=0;for(let Ge=1;Ge<he.length;Ge++){let _e=he[de],ge=he[Ge],He=_e.start+_e.count,Ze=K(ge.start,_.width,4),rt=K(_e.start,_.width,4);ge.start<=He+1&&Ze===rt&&K(ge.start+ge.count-1,_.width,4)===Ze?_e.count=Math.max(_e.count,ge.start+ge.count-_e.start):(++de,he[de]=ge)}he.length=de+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Ge=0,_e=he.length;Ge<_e;Ge++){let ge=he[Ge],He=Math.floor(ge.start/4),Ze=Math.ceil(ge.count/4),rt=He%_.width,F=Math.floor(He/_.width),xe=Ze,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),t.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,rt,F,xe,te,z,X,_.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Me(C,_,z){let X=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(X=n.TEXTURE_3D);let Z=yt(C,_),he=_.source;t.bindTexture(X,C.__webglTexture,n.TEXTURE0+z);let de=i.get(he);if(he.version!==de.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let te=mt.getPrimaries(mt.workingColorSpace),ve=_.colorSpace===xs?null:mt.getPrimaries(_.colorSpace),Te=_.colorSpace===xs||te===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ne=x(_.image,!1,s.maxTextureSize);ne=Tt(_,ne);let me=r.convert(_.format,_.colorSpace),Ge=r.convert(_.type),_e=g(_.internalFormat,me,Ge,_.normalized,_.colorSpace,_.isVideoTexture);ht(X,_);let ge,He=_.mipmaps,Ze=_.isVideoTexture!==!0,rt=de.__version===void 0||Z===!0,F=he.dataReady,xe=E(_,ne);if(_.isDepthTexture)_e=S(_.format===Gs,_.type),rt&&(Ze?t.texStorage2D(n.TEXTURE_2D,1,_e,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,_e,ne.width,ne.height,0,me,Ge,null));else if(_.isDataTexture)if(He.length>0){Ze&&rt&&t.texStorage2D(n.TEXTURE_2D,xe,_e,He[0].width,He[0].height);for(let te=0,ve=He.length;te<ve;te++)ge=He[te],Ze?F&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ge.width,ge.height,me,Ge,ge.data):t.texImage2D(n.TEXTURE_2D,te,_e,ge.width,ge.height,0,me,Ge,ge.data);_.generateMipmaps=!1}else Ze?(rt&&t.texStorage2D(n.TEXTURE_2D,xe,_e,ne.width,ne.height),F&&ie(_,ne,me,Ge)):t.texImage2D(n.TEXTURE_2D,0,_e,ne.width,ne.height,0,me,Ge,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ze&&rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,_e,He[0].width,He[0].height,ne.depth);for(let te=0,ve=He.length;te<ve;te++)if(ge=He[te],_.format!==gi)if(me!==null)if(Ze){if(F)if(_.layerUpdates.size>0){let Te=od(ge.width,ge.height,_.format,_.type);for(let ae of _.layerUpdates){let Ve=ge.data.subarray(ae*Te/ge.data.BYTES_PER_ELEMENT,(ae+1)*Te/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,ae,ge.width,ge.height,1,me,Ve)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ge.width,ge.height,ne.depth,me,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,_e,ge.width,ge.height,ne.depth,0,ge.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ge.width,ge.height,ne.depth,me,Ge,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,_e,ge.width,ge.height,ne.depth,0,me,Ge,ge.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ze&&rt&&t.texStorage2D(n.TEXTURE_2D,xe,_e,He[0].width,He[0].height);for(let te=0,ve=He.length;te<ve;te++)ge=He[te],_.format!==gi?me!==null?Ze?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,te,_e,ge.width,ge.height,0,ge.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?F&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ge.width,ge.height,me,Ge,ge.data):t.texImage2D(n.TEXTURE_2D,te,_e,ge.width,ge.height,0,me,Ge,ge.data)}else if(_.isDataArrayTexture)if(Ze){if(rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,_e,ne.width,ne.height,ne.depth),F)if(_.layerUpdates.size>0){let te=od(ne.width,ne.height,_.format,_.type);for(let ve of _.layerUpdates){let Te=ne.data.subarray(ve*te/ne.data.BYTES_PER_ELEMENT,(ve+1)*te/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,ne.width,ne.height,1,me,Ge,Te)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Ge,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,_e,ne.width,ne.height,ne.depth,0,me,Ge,ne.data);else if(_.isData3DTexture)Ze?(rt&&t.texStorage3D(n.TEXTURE_3D,xe,_e,ne.width,ne.height,ne.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Ge,ne.data)):t.texImage3D(n.TEXTURE_3D,0,_e,ne.width,ne.height,ne.depth,0,me,Ge,ne.data);else if(_.isFramebufferTexture){if(rt)if(Ze)t.texStorage2D(n.TEXTURE_2D,xe,_e,ne.width,ne.height);else{let te=ne.width,ve=ne.height;for(let Te=0;Te<xe;Te++)t.texImage2D(n.TEXTURE_2D,Te,_e,te,ve,0,me,Ge,null),te>>=1,ve>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let te=n.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ne.parentNode!==te){te.appendChild(ne),p.add(_),te.onpaint=ve=>{let Te=ve.changedElements;for(let ae of p)Te.includes(ae.image)&&(ae.needsUpdate=!0)},te.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let Te=n.RGBA,ae=n.RGBA,Ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Te,ae,Ve,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ze&&rt){let te=ft(He[0]);t.texStorage2D(n.TEXTURE_2D,xe,_e,te.width,te.height)}for(let te=0,ve=He.length;te<ve;te++)ge=He[te],Ze?F&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,me,Ge,ge):t.texImage2D(n.TEXTURE_2D,te,_e,me,Ge,ge);_.generateMipmaps=!1}else if(Ze){if(rt){let te=ft(ne);t.texStorage2D(n.TEXTURE_2D,xe,_e,te.width,te.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ge,ne)}else t.texImage2D(n.TEXTURE_2D,0,_e,me,Ge,ne);m(_)&&b(X),de.__version=he.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Je(C,_,z){if(_.image.length!==6)return;let X=yt(C,_),Z=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let he=i.get(Z);if(Z.version!==he.__version||X===!0){t.activeTexture(n.TEXTURE0+z);let de=mt.getPrimaries(mt.workingColorSpace),J=_.colorSpace===xs?null:mt.getPrimaries(_.colorSpace),ne=_.colorSpace===xs||de===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let me=_.isCompressedTexture||_.image[0].isCompressedTexture,Ge=_.image[0]&&_.image[0].isDataTexture,_e=[];for(let ae=0;ae<6;ae++)!me&&!Ge?_e[ae]=x(_.image[ae],!0,s.maxCubemapSize):_e[ae]=Ge?_.image[ae].image:_.image[ae],_e[ae]=Tt(_,_e[ae]);let ge=_e[0],He=r.convert(_.format,_.colorSpace),Ze=r.convert(_.type),rt=g(_.internalFormat,He,Ze,_.normalized,_.colorSpace),F=_.isVideoTexture!==!0,xe=he.__version===void 0||X===!0,te=Z.dataReady,ve=E(_,ge);ht(n.TEXTURE_CUBE_MAP,_);let Te;if(me){F&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,rt,ge.width,ge.height);for(let ae=0;ae<6;ae++){Te=_e[ae].mipmaps;for(let Ve=0;Ve<Te.length;Ve++){let Fe=Te[Ve];_.format!==gi?He!==null?F?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,0,0,Fe.width,Fe.height,He,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,rt,Fe.width,Fe.height,0,Fe.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,0,0,Fe.width,Fe.height,He,Ze,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,rt,Fe.width,Fe.height,0,He,Ze,Fe.data)}}}else{if(Te=_.mipmaps,F&&xe){Te.length>0&&ve++;let ae=ft(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,rt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ge){F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,_e[ae].width,_e[ae].height,He,Ze,_e[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,rt,_e[ae].width,_e[ae].height,0,He,Ze,_e[ae].data);for(let Ve=0;Ve<Te.length;Ve++){let Ot=Te[Ve].image[ae].image;F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,0,0,Ot.width,Ot.height,He,Ze,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,rt,Ot.width,Ot.height,0,He,Ze,Ot.data)}}else{F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,He,Ze,_e[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,rt,He,Ze,_e[ae]);for(let Ve=0;Ve<Te.length;Ve++){let Fe=Te[Ve];F?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,0,0,He,Ze,Fe.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,rt,He,Ze,Fe.image[ae])}}}m(_)&&b(n.TEXTURE_CUBE_MAP),he.__version=Z.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Re(C,_,z,X,Z,he){let de=r.convert(z.format,z.colorSpace),J=r.convert(z.type),ne=g(z.internalFormat,de,J,z.normalized,z.colorSpace),me=i.get(_),Ge=i.get(z);if(Ge.__renderTarget=_,!me.__hasExternalTextures){let _e=Math.max(1,_.width>>he),ge=Math.max(1,_.height>>he);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,he,ne,_e,ge,_.depth,0,de,J,null):t.texImage2D(Z,he,ne,_e,ge,0,de,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),it(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,Z,Ge.__webglTexture,0,et(_)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,Z,Ge.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(C,_,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){let X=_.depthTexture,Z=X&&X.isDepthTexture?X.type:null,he=S(_.stencilBuffer,Z),de=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;it(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(_),he,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(_),he,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,he,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,C)}else{let X=_.textures;for(let Z=0;Z<X.length;Z++){let he=X[Z],de=r.convert(he.format,he.colorSpace),J=r.convert(he.type),ne=g(he.internalFormat,de,J,he.normalized,he.colorSpace);it(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(_),ne,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(_),ne,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ne,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(C,_,z){let X=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(_.depthTexture);if(Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,_.depthTexture.addEventListener("dispose",I)),Z.__webglTexture===void 0){Z.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ht(n.TEXTURE_CUBE_MAP,_.depthTexture);let me=r.convert(_.depthTexture.format),Ge=r.convert(_.depthTexture.type),_e;_.depthTexture.format===Vi?_e=n.DEPTH_COMPONENT24:_.depthTexture.format===Gs&&(_e=n.DEPTH24_STENCIL8);for(let ge=0;ge<6;ge++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,_e,_.width,_.height,0,me,Ge,null)}}else re(_.depthTexture,0);let he=Z.__webglTexture,de=et(_),J=X?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ne=_.depthTexture.format===Gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Vi)it(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,J,he,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,ne,J,he,0);else if(_.depthTexture.format===Gs)it(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,J,he,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,ne,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(C){let _=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let X=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),X){let Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=X}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let X=0;X<6;X++)Pt(_.__webglFramebuffer[X],C,X);else{let X=C.texture.mipmaps;X&&X.length>0?Pt(_.__webglFramebuffer[0],C,0):Pt(_.__webglFramebuffer,C,0)}else if(z){_.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[X]),_.__webglDepthbuffer[X]===void 0)_.__webglDepthbuffer[X]=n.createRenderbuffer(),Qe(_.__webglDepthbuffer[X],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,he)}}else{let X=C.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Qe(_.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(C,_,z){let X=i.get(C);_!==void 0&&Re(X.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&se(C)}function le(C){let _=C.texture,z=i.get(C),X=i.get(_);C.addEventListener("dispose",y);let Z=C.textures,he=C.isWebGLCubeRenderTarget===!0,de=Z.length>1;if(de||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=_.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let ne=0;ne<_.mipmaps.length;ne++)z.__webglFramebuffer[J][ne]=n.createFramebuffer()}else z.__webglFramebuffer[J]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)z.__webglFramebuffer[J]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(de)for(let J=0,ne=Z.length;J<ne;J++){let me=i.get(Z[J]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&it(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){let ne=Z[J];z.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let me=r.convert(ne.format,ne.colorSpace),Ge=r.convert(ne.type),_e=g(ne.internalFormat,me,Ge,ne.normalized,ne.colorSpace,C.isXRRenderTarget===!0),ge=et(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,_e,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,z.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Qe(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),ht(n.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps&&_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)Re(z.__webglFramebuffer[J][ne],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ne);else Re(z.__webglFramebuffer[J],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(_)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let J=0,ne=Z.length;J<ne;J++){let me=Z[J],Ge=i.get(me),_e=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,Ge.__webglTexture),ht(_e,me),Re(z.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+J,_e,0),m(me)&&b(_e)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,X.__webglTexture),ht(J,_),_.mipmaps&&_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)Re(z.__webglFramebuffer[ne],C,_,n.COLOR_ATTACHMENT0,J,ne);else Re(z.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,J,0);m(_)&&b(J),t.unbindTexture()}C.depthBuffer&&se(C)}function ce(C){let _=C.textures;for(let z=0,X=_.length;z<X;z++){let Z=_[z];if(m(Z)){let he=w(C),de=i.get(Z).__webglTexture;t.bindTexture(he,de),b(he),t.unbindTexture()}}}let pe=[],je=[];function We(C){if(C.samples>0){if(it(C)===!1){let _=C.textures,z=C.width,X=C.height,Z=n.COLOR_BUFFER_BIT,he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(C),J=_.length>1;if(J)for(let me=0;me<_.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let ne=C.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let me=0;me<_.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[me]);let Ge=i.get(_[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,z,X,0,0,z,X,Z,n.NEAREST),l===!0&&(pe.length=0,je.length=0,pe.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(pe.push(he),je.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,je)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<_.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,de.__webglColorRenderbuffer[me]);let Ge=i.get(_[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function et(C){return Math.min(s.maxSamples,C.samples)}function it(C){let _=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function D(C){let _=a.render.frame;f.get(C)!==_&&(f.set(C,_),C.update())}function Tt(C,_){let z=C.colorSpace,X=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==uo&&z!==xs&&(mt.getTransfer(z)===Ct?(X!==gi||Z!==ti)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",z)),_}function ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.getTextureUnits=U,this.setTextureUnits=G,this.setTexture2D=re,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=ee,this.rebindTextures=oe,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=it,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function BM(n,e){function t(i,s=xs){let r,a=mt.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yf)return n.BYTE;if(i===jf)return n.SHORT;if(i===ga)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Ri)return n.HALF_FLOAT;if(i===Kf)return n.ALPHA;if(i===Qf)return n.RGB;if(i===gi)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===iu)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===su)return n.RG_INTEGER;if(i===ru)return n.RGBA_INTEGER;if(i===Bo||i===Go||i===Ho||i===Vo)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===ou||i===lu||i===cu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ou)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uu||i===hu||i===fu||i===du||i===pu||i===Wo||i===mu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uu||i===hu)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===du)return r.COMPRESSED_R11_EAC;if(i===pu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wo)return r.COMPRESSED_RG11_EAC;if(i===mu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gu||i===xu||i===vu||i===bu||i===_u||i===yu||i===Mu||i===Su||i===wu||i===Eu||i===Tu||i===Au||i===Ru||i===Cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_u)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Su)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Au)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ru)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cu)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Iu||i===Pu||i===Lu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Iu)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nu||i===Du||i===Xo||i===Uu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new On({vertexShader:GM,fragmentShader:HM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends Wi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,h=null,v=null,M=typeof XRWebGLBinding<"u",x=new Td,m={},b=t.getContextAttributes(),w=null,g=null,S=[],E=[],I=new ue,y=null,R=null,P=new Un;P.viewport=new $t;let N=new Un;N.viewport=new $t;let O=[P,N],H=new Xc,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=S[K];return ie===void 0&&(ie=new ra,S[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=S[K];return ie===void 0&&(ie=new ra,S[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=S[K];return ie===void 0&&(ie=new ra,S[K]=ie),ie.getHandSpace()};function Y(K){let ie=E.indexOf(K.inputSource);if(ie===-1)return;let Me=S[ie];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||a),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",re);for(let K=0;K<S.length;K++){let ie=E[K];ie!==null&&(E[K]=null,S[K].disconnect(ie))}U=null,G=null,x.reset();for(let K in m)delete m[K];if(e.setRenderTarget(w),h=null,d=null,p=null,s=null,g=null,yt.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(I.width,I.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",$),s.addEventListener("inputsourceschange",re),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(I),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Je=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=b.stencil?Gs:Vi,Je=b.stencil?xa:Ai);let Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new kn(d.textureWidth,d.textureHeight,{format:gi,type:ti,depthTexture:new Ls(d.textureWidth,d.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),g=new kn(h.framebufferWidth,h.framebufferHeight,{format:gi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function re(K){for(let ie=0;ie<K.removed.length;ie++){let Me=K.removed[ie],Je=E.indexOf(Me);Je>=0&&(E[Je]=null,S[Je].disconnect(Me))}for(let ie=0;ie<K.added.length;ie++){let Me=K.added[ie],Je=E.indexOf(Me);if(Je===-1){for(let Qe=0;Qe<S.length;Qe++)if(Qe>=E.length){E.push(Me),Je=Qe;break}else if(E[Qe]===null){E[Qe]=Me,Je=Qe;break}if(Je===-1)break}let Re=S[Je];Re&&Re.connect(Me)}}let j=new L,Q=new L;function ee(K,ie,Me){j.setFromMatrixPosition(ie.matrixWorld),Q.setFromMatrixPosition(Me.matrixWorld);let Je=j.distanceTo(Q),Re=ie.projectionMatrix.elements,Qe=Me.projectionMatrix.elements,Pt=Re[14]/(Re[10]-1),se=Re[14]/(Re[10]+1),oe=(Re[9]+1)/Re[5],le=(Re[9]-1)/Re[5],ce=(Re[8]-1)/Re[0],pe=(Qe[8]+1)/Qe[0],je=Pt*ce,We=Pt*pe,et=Je/(-ce+pe),it=et*-ce;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(it),K.translateZ(et),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Re[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let D=Pt+et,Tt=se+et,ft=je-it,C=We+(Je-it),_=oe*se/Tt*D,z=le*se/Tt*D;K.projectionMatrix.makePerspective(ft,C,_,z,D,Tt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ne(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ie=K.near,Me=K.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),H.near=N.near=P.near=ie,H.far=N.far=P.far=Me,(U!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),U=H.near,G=H.far),H.layers.mask=K.layers.mask|6,P.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Je=K.parent,Re=H.cameras;Ne(H,Je);for(let Qe=0;Qe<Re.length;Qe++)Ne(Re[Qe],Je);Re.length===2?ee(H,P,N):H.projectionMatrix.copy(P.projectionMatrix),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),Ae(K,H,Je)};function Ae(K,ie,Me){Me===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ia*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(K){return m[K]};let vt=null;function ht(K,ie){if(f=ie.getViewerPose(c||a),v=ie,f!==null){let Me=f.views;h!==null&&(e.setRenderTargetFramebuffer(g,h.framebuffer),e.setRenderTarget(g));let Je=!1;Me.length!==H.cameras.length&&(H.cameras.length=0,Je=!0);for(let se=0;se<Me.length;se++){let oe=Me[se],le=null;if(h!==null)le=h.getViewport(oe);else{let pe=p.getViewSubImage(d,oe);le=pe.viewport,se===0&&(e.setRenderTargetTextures(g,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(g))}let ce=O[se];ce===void 0&&(ce=new Un,ce.layers.enable(se),ce.viewport=new $t,O[se]=ce),ce.matrix.fromArray(oe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(oe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(le.x,le.y,le.width,le.height),se===0&&(H.matrix.copy(ce.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Je===!0&&H.cameras.push(ce)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=i.getBinding();let se=p.getDepthInformation(Me[0]);se&&se.isValid&&se.texture&&x.init(se,s.renderState)}if(Re&&Re.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let se=0;se<Me.length;se++){let oe=Me[se].camera;if(oe){let le=m[oe];le||(le=new Mo,m[oe]=le);let ce=p.getCameraImage(oe);le.sourceTexture=ce}}}}for(let Me=0;Me<S.length;Me++){let Je=E[Me],Re=S[Me];Je!==null&&Re!==void 0&&Re.update(Je,ie,c||a)}vt&&vt(K,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),v=null}let yt=new J0;yt.setAnimationLoop(ht),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}},VM=new _t,ig=new nt;ig.set(-1,0,0,0,1,0,0,0,1);function WM(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,sd(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,w,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),p(x,m)):m.isMeshPhongMaterial?(r(x,m),f(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&h(x,m,g)):m.isMeshMatcapMaterial?(r(x,m),v(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),M(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,b,w):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===jn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===jn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=e.get(m),w=b.envMap,g=b.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(g)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ig),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,b,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=w*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function p(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function h(x,m,b){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,m){m.matcap&&(x.matcap.value=m.matcap)}function M(x,m){let b=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function XM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,S){let E=S.program;i.uniformBlockBinding(g,E)}function c(g,S){let E=s[g.id];E===void 0&&(x(g),E=f(g),s[g.id]=E,g.addEventListener("dispose",b));let I=S.program;i.updateUBOMapping(g,I);let y=e.render.frame;r[g.id]!==y&&(d(g),r[g.id]=y)}function f(g){let S=p();g.__bindingPointIndex=S;let E=n.createBuffer(),I=g.__size,y=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,I,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,E),E}function p(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let S=s[g.id],E=g.uniforms,I=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,R=E.length;y<R;y++){let P=E[y];if(Array.isArray(P))for(let N=0,O=P.length;N<O;N++)h(P[N],y,N,I);else h(P,y,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(g,S,E,I){if(M(g,S,E,I)===!0){let y=g.__offset,R=g.value;if(Array.isArray(R)){let P=0;for(let N=0;N<R.length;N++){let O=R[N],H=m(O);v(O,g.__data,P),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(R,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,g.__data)}}function v(g,S,E){typeof g=="number"||typeof g=="boolean"?S[0]=g:g.isMatrix3?(S[0]=g.elements[0],S[1]=g.elements[1],S[2]=g.elements[2],S[3]=0,S[4]=g.elements[3],S[5]=g.elements[4],S[6]=g.elements[5],S[7]=0,S[8]=g.elements[6],S[9]=g.elements[7],S[10]=g.elements[8],S[11]=0):ArrayBuffer.isView(g)?S.set(new g.constructor(g.buffer,g.byteOffset,S.length)):g.toArray(S,E)}function M(g,S,E,I){let y=g.value,R=S+"_"+E;if(I[R]===void 0)return typeof y=="number"||typeof y=="boolean"?I[R]=y:ArrayBuffer.isView(y)?I[R]=y.slice():I[R]=y.clone(),!0;{let P=I[R];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return I[R]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function x(g){let S=g.uniforms,E=0,I=16;for(let R=0,P=S.length;R<P;R++){let N=Array.isArray(S[R])?S[R]:[S[R]];for(let O=0,H=N.length;O<H;O++){let U=N[O],G=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,$=G.length;Y<$;Y++){let re=G[Y],j=m(re),Q=E%I,ee=Q%j.boundary,Ne=Q+ee;E+=ee,Ne!==0&&I-Ne<j.storage&&(E+=I-Ne),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=j.storage}}}let y=E%I;return y>0&&(E+=I-y),g.__size=E,g.__cache={},this}function m(g){let S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=48,S.storage=48):g.isMatrix4?(S.boundary=64,S.storage=64):g.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",g),S}function b(g){let S=g.target;S.removeEventListener("dispose",b);let E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function w(){for(let g in s)n.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:l,update:c,dispose:w}}var qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function $M(){return ji===null&&(ji=new gr(qM,16,16,Hs,Ri),ji.name="DFG_LUT",ji.minFilter=un,ji.magFilter=un,ji.wrapS=Gi,ji.wrapT=Gi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Xu=class{constructor(e={}){let{canvas:t=v0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ti}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let M=h,x=new Set([ru,su,iu]),m=new Set([ti,Ai,ga,xa,eu,tu]),b=new Uint32Array(4),w=new Int32Array(4),g=new L,S=null,E=null,I=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,O=null,H=null,U=null,G=null;this._outputColorSpace=rn;let Y=0,$=0,re=null,j=-1,Q=null,ee=new $t,Ne=new $t,Ae=null,vt=new $e(0),ht=0,yt=t.width,K=t.height,ie=1,Me=null,Je=null,Re=new $t(0,0,yt,K),Qe=new $t(0,0,yt,K),Pt=!1,se=new la,oe=!1,le=!1,ce=new _t,pe=new L,je=new $t,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function it(){return re===null?ie:1}let D=i;function Tt(T,k){return t.getContext(T,k)}let ft,C,_,z,X,Z,he,de,J,ne,me,Ge,_e,ge,He,Ze,rt,F,xe,te,ve,Te,ae;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ot,!1),t.addEventListener("webglcontextrestored",At,!1),t.addEventListener("webglcontextcreationerror",_i,!1),D===null){let k="webgl2";if(D=Tt(k,T),D===null)throw Tt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(T){throw t.removeEventListener("webglcontextlost",Ot,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",_i,!1),Ke("WebGLRenderer: "+T.message),T}function Ve(){ft=new ey(D),ft.init(),ve=new BM(D,ft),C=new W_(D,ft,e,ve),_=new OM(D,ft),C.reversedDepthBuffer&&d&&_.buffers.depth.setReversed(!0),H=D.createFramebuffer(),U=D.createFramebuffer(),G=D.createFramebuffer(),z=new iy(D),X=new wM,Z=new zM(D,ft,_,X,C,ve,z),he=new Q_(P),de=new rv(D),Te=new H_(D,de),J=new ty(D,de,z,Te),ne=new ry(D,J,de,Te,z),F=new sy(D,C,Z),He=new X_(X),me=new SM(P,he,ft,C,Te,He),Ge=new WM(P,X),_e=new TM,ge=new LM(ft),rt=new G_(P,he,_,ne,v,l),Ze=new FM(P,ne,C),ae=new XM(D,z,C,_),xe=new V_(D,ft,z),te=new ny(D,ft,z),z.programs=me.programs,P.capabilities=C,P.extensions=ft,P.properties=X,P.renderLists=_e,P.shadowMap=Ze,P.state=_,P.info=z}M!==ti&&(R=new oy(M,t.width,t.height,o,s,r));let Fe=new Ad(P,D);this.xr=Fe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(T){T!==void 0&&(ie=T,this.setSize(yt,K,!1))},this.getSize=function(T){return T.set(yt,K)},this.setSize=function(T,k,q=!0){if(Fe.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,K=k,t.width=Math.floor(T*ie),t.height=Math.floor(k*ie),q===!0&&(t.style.width=T+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(yt*ie,K*ie).floor()},this.setDrawingBufferSize=function(T,k,q){yt=T,K=k,ie=q,t.width=Math.floor(T*q),t.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(M===ti){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(Re)},this.setViewport=function(T,k,q,V){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,k,q,V),_.viewport(ee.copy(Re).multiplyScalar(ie).round())},this.getScissor=function(T){return T.copy(Qe)},this.setScissor=function(T,k,q,V){T.isVector4?Qe.set(T.x,T.y,T.z,T.w):Qe.set(T,k,q,V),_.scissor(Ne.copy(Qe).multiplyScalar(ie).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(T){_.setScissorTest(Pt=T)},this.setOpaqueSort=function(T){Me=T},this.setTransparentSort=function(T){Je=T},this.getClearColor=function(T){return T.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,q=!0){let V=0;if(T){let W=!1;if(re!==null){let we=re.texture.format;W=x.has(we)}if(W){let we=re.texture.type,Ie=m.has(we),Se=rt.getClearColor(),De=rt.getClearAlpha(),Oe=Se.r,ot=Se.g,dt=Se.b;Ie?(b[0]=Oe,b[1]=ot,b[2]=dt,b[3]=De,D.clearBufferuiv(D.COLOR,0,b)):(w[0]=Oe,w[1]=ot,w[2]=dt,w[3]=De,D.clearBufferiv(D.COLOR,0,w))}else V|=D.COLOR_BUFFER_BIT}k&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ot,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",_i,!1),rt.dispose(),_e.dispose(),ge.dispose(),X.dispose(),he.dispose(),ne.dispose(),Te.dispose(),ae.dispose(),me.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Fp),Fe.removeEventListener("sessionend",Op),lr.stop()};function Ot(T){T.preventDefault(),td("WebGLRenderer: Context Lost."),N=!0}function At(){td("WebGLRenderer: Context Restored."),N=!1;let T=z.autoReset,k=Ze.enabled,q=Ze.autoUpdate,V=Ze.needsUpdate,W=Ze.type;Ve(),z.autoReset=T,Ze.enabled=k,Ze.autoUpdate=q,Ze.needsUpdate=V,Ze.type=W}function _i(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ui(T){let k=T.target;k.removeEventListener("dispose",Ui),cx(k)}function cx(T){ux(T),X.remove(T)}function ux(T){let k=X.get(T).programs;k!==void 0&&(k.forEach(function(q){me.releaseProgram(q)}),T.isShaderMaterial&&me.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,V,W,we){k===null&&(k=We);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,Se=dx(T,k,q,V,W);_.setMaterial(V,Ie);let De=q.index,Oe=1;if(V.wireframe===!0){if(De=J.getWireframeAttribute(q),De===void 0)return;Oe=2}let ot=q.drawRange,dt=q.attributes.position,Ue=ot.start*Oe,Rt=(ot.start+ot.count)*Oe;we!==null&&(Ue=Math.max(Ue,we.start*Oe),Rt=Math.min(Rt,(we.start+we.count)*Oe)),De!==null?(Ue=Math.max(Ue,0),Rt=Math.min(Rt,De.count)):dt!=null&&(Ue=Math.max(Ue,0),Rt=Math.min(Rt,dt.count));let nn=Rt-Ue;if(nn<0||nn===1/0)return;Te.setup(W,V,Se,q,De);let Vt,Dt=xe;if(De!==null&&(Vt=de.get(De),Dt=te,Dt.setIndex(Vt)),W.isMesh)V.wireframe===!0?(_.setLineWidth(V.wireframeLinewidth*it()),Dt.setMode(D.LINES)):Dt.setMode(D.TRIANGLES);else if(W.isLine){let Pn=V.linewidth;Pn===void 0&&(Pn=1),_.setLineWidth(Pn*it()),W.isLineSegments?Dt.setMode(D.LINES):W.isLineLoop?Dt.setMode(D.LINE_LOOP):Dt.setMode(D.LINE_STRIP)}else W.isPoints?Dt.setMode(D.POINTS):W.isSprite&&Dt.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Pn=W._multiDrawStarts,Ce=W._multiDrawCounts,Vn=W._multiDrawCount,Mt=De?de.get(De).bytesPerElement:1,ci=X.get(V).currentProgram.getUniforms();for(let ki=0;ki<Vn;ki++)ci.setValue(D,"_gl_DrawID",ki),Dt.render(Pn[ki]/Mt,Ce[ki])}else if(W.isInstancedMesh)Dt.renderInstances(Ue,nn,W.count);else if(q.isInstancedBufferGeometry){let Pn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ce=Math.min(q.instanceCount,Pn);Dt.renderInstances(Ue,nn,Ce)}else Dt.render(Ue,nn)};function kp(T,k,q,V){O!==null&&T.isNodeMaterial&&O.setObject(V,T),oe===!0&&He.setState(T,q,!1),T.transparent===!0&&T.side===pi&&T.forceSinglePass===!1?(T.side=jn,T.needsUpdate=!0,wl(T,k,V),T.side=zs,T.needsUpdate=!0,wl(T,k,V),T.side=pi):wl(T,k,V)}this.compile=function(T,k,q=null){q===null&&(q=T),O!==null&&O.renderStart(T,k,q),E=ge.get(q),E.init(k),y.push(E),q.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),le=this.localClippingEnabled,oe=He.init(this.clippingPlanes,le),oe===!0&&He.setGlobalState(this.clippingPlanes,k),O!==null&&Ze.render(E.state.shadowsArray,q,k);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let we=W.material;if(we)if(Array.isArray(we))for(let Ie=0;Ie<we.length;Ie++){let Se=we[Ie];kp(Se,q,k,W),V.add(Se)}else kp(we,q,k,W),V.add(we)}),E=y.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(T,k,q=null){let V=this.compile(T,k,q);return new Promise(W=>{function we(){if(V.forEach(function(Ie){let De=X.get(Ie).currentProgram;(De===void 0||De.isReady())&&V.delete(Ie)}),V.size===0){W(T);return}setTimeout(we,10)}ft.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ph=null;function hx(T){Ph&&Ph(T)}function Fp(){lr.stop()}function Op(){lr.start()}let lr=new J0;lr.setAnimationLoop(hx),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(T){Ph=T,Fe.setAnimationLoop(T),T===null?lr.stop():lr.start()},Fe.addEventListener("sessionstart",Fp),Fe.addEventListener("sessionend",Op),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(T,k);let q=Fe.enabled===!0&&Fe.isPresenting===!0,V=R!==null&&(re===null||q)&&R.begin(P,re);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(k),k=Fe.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,k,re),E=ge.get(T,y.length),E.init(k),E.state.textureUnits=Z.getTextureUnits(),y.push(E),ce.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),se.setFromProjectionMatrix(ce,Ei,k.reversedDepth),le=this.localClippingEnabled,oe=He.init(this.clippingPlanes,le),S=_e.get(T,I.length),S.init(),I.push(S),Fe.enabled===!0&&Fe.isPresenting===!0){let Ie=P.xr.getDepthSensingMesh();Ie!==null&&Lh(Ie,k,-1/0,P.sortObjects)}Lh(T,k,0,P.sortObjects),S.finish(),O!==null&&O.updateLights(E.state.lightsArray),P.sortObjects===!0&&S.sort(Me,Je),et=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,et&&rt.addToRenderList(S,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&He.beginShadows();let W=E.state.shadowsArray;if(Ze.render(W,T,k),oe===!0&&He.endShadows(),(V&&R.hasRenderPass())===!1){let Ie=S.opaque,Se=S.transmissive;if(E.setupLights(),k.isArrayCamera){let De=k.cameras;if(Se.length>0)for(let Oe=0,ot=De.length;Oe<ot;Oe++){let dt=De[Oe];Bp(Ie,Se,T,dt)}et&&rt.render(T);for(let Oe=0,ot=De.length;Oe<ot;Oe++){let dt=De[Oe];zp(S,T,dt,dt.viewport)}}else Se.length>0&&Bp(Ie,Se,T,k),et&&rt.render(T),zp(S,T,k)}re!==null&&$===0&&(Z.updateMultisampleRenderTarget(re),Z.updateRenderTargetMipmap(re)),V&&R.end(P),T.isScene===!0&&T.onAfterRender(P,T,k),Te.resetDefaultState(),j=-1,Q=null,y.pop(),y.length>0?(E=y[y.length-1],Z.setTextureUnits(E.state.textureUnits),oe===!0&&He.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?S=I[I.length-1]:S=null,O!==null&&O.renderEnd()};function Lh(T,k,q,V){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLightProbeGrid)E.pushLightProbeGrid(T);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(se)){V&&je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ce);let Ie=ne.update(T),Se=T.material;Se.visible&&S.push(T,Ie,Se,q,je.z,null,k)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(se))){let Ie=ne.update(T),Se=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),je.copy(T.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),je.copy(Ie.boundingSphere.center)),je.applyMatrix4(T.matrixWorld).applyMatrix4(ce)),Array.isArray(Se)){let De=Ie.groups;for(let Oe=0,ot=De.length;Oe<ot;Oe++){let dt=De[Oe],Ue=Se[dt.materialIndex];Ue&&Ue.visible&&S.push(T,Ie,Ue,q,je.z,dt,k)}}else Se.visible&&S.push(T,Ie,Se,q,je.z,null,k)}}let we=T.children;for(let Ie=0,Se=we.length;Ie<Se;Ie++)Lh(we[Ie],k,q,V)}function zp(T,k,q,V){let{opaque:W,transmissive:we,transparent:Ie}=T;E.setupLightsView(q),oe===!0&&He.setGlobalState(P.clippingPlanes,q),V&&_.viewport(ee.copy(V)),W.length>0&&Sl(W,k,q),we.length>0&&Sl(we,k,q),Ie.length>0&&Sl(Ie,k,q),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Bp(T,k,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Ue=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new kn(1,1,{generateMipmaps:!0,type:Ue?Ri:ti,minFilter:Yi,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let we=E.state.transmissionRenderTarget[V.id],Ie=V.viewport||ee;we.setSize(Ie.z*P.transmissionResolutionScale,Ie.w*P.transmissionResolutionScale);let Se=P.getRenderTarget(),De=P.getActiveCubeFace(),Oe=P.getActiveMipmapLevel();P.setRenderTarget(we),P.getClearColor(vt),ht=P.getClearAlpha(),ht<1&&P.setClearColor(16777215,.5),P.clear(),et&&rt.render(q);let ot=P.toneMapping;P.toneMapping=Ti;let dt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),oe===!0&&He.setGlobalState(P.clippingPlanes,V),Sl(T,q,V),Z.updateMultisampleRenderTarget(we),Z.updateRenderTargetMipmap(we),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Rt=0,nn=k.length;Rt<nn;Rt++){let Vt=k[Rt],{object:Dt,geometry:Pn,material:Ce,group:Vn}=Vt;if(Ce.side===pi&&Dt.layers.test(V.layers)){let Mt=Ce.side;Ce.side=jn,Ce.needsUpdate=!0,Gp(Dt,q,V,Pn,Ce,Vn),Ce.side=Mt,Ce.needsUpdate=!0,Ue=!0}}Ue===!0&&(Z.updateMultisampleRenderTarget(we),Z.updateRenderTargetMipmap(we))}P.setRenderTarget(Se,De,Oe),P.setClearColor(vt,ht),dt!==void 0&&(V.viewport=dt),P.toneMapping=ot}function Sl(T,k,q){let V=k.isScene===!0?k.overrideMaterial:null;for(let W=0,we=T.length;W<we;W++){let Ie=T[W],{object:Se,geometry:De,group:Oe}=Ie,ot=Ie.material;ot.allowOverride===!0&&V!==null&&(ot=V),Se.layers.test(q.layers)&&Gp(Se,k,q,De,ot,Oe)}}function Gp(T,k,q,V,W,we){O!==null&&W.isNodeMaterial&&O.setObject(T,W),T.onBeforeRender(P,k,q,V,W,we),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(P,k,q,V,T,we),W.transparent===!0&&W.side===pi&&W.forceSinglePass===!1?(W.side=jn,W.needsUpdate=!0,P.renderBufferDirect(q,k,V,W,T,we),W.side=zs,W.needsUpdate=!0,P.renderBufferDirect(q,k,V,W,T,we),W.side=pi):P.renderBufferDirect(q,k,V,W,T,we),T.onAfterRender(P,k,q,V,W,we)}function wl(T,k,q){k.isScene!==!0&&(k=We);let V=X.get(T),W=E.state.lights,we=E.state.shadowsArray,Ie=W.state.version,Se=me.getParameters(T,W.state,we,k,q,E.state.lightProbeGridArray),De=me.getProgramCacheKey(Se),Oe=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=he.get(T.envMap||V.environment,ot),V.envMapRotation=V.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",Ui),Oe=new Map,V.programs=Oe);let dt=Oe.get(De);if(dt!==void 0){if(V.currentProgram===dt&&V.lightsStateVersion===Ie)return Vp(T,Se),dt}else Se.uniforms=me.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,q,Se),T.onBeforeCompile(Se,P),dt=me.acquireProgram(Se,De),Oe.set(De,dt),V.uniforms=Se.uniforms;let Ue=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=He.uniform),Vp(T,Se),V.needsLights=mx(T),V.lightsStateVersion=Ie,V.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),V.lightProbeGrid=E.state.lightProbeGridArray.length>0,V.currentProgram=dt,V.uniformsList=null,dt}function Hp(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=_a.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Vp(T,k){let q=X.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function fx(T,k){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;g.setFromMatrixPosition(k.matrixWorld);for(let q=0,V=T.length;q<V;q++){let W=T[q];if(W.texture!==null&&W.boundingBox.containsPoint(g))return W}return null}function dx(T,k,q,V,W){k.isScene!==!0&&(k=We),Z.resetTextureUnits();let we=k.fog,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,Se=re===null?P.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:mt.workingColorSpace,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Oe=he.get(V.envMap||Ie,De),ot=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,dt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!q.morphAttributes.position,Rt=!!q.morphAttributes.normal,nn=!!q.morphAttributes.color,Vt=Ti;V.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Vt=P.toneMapping);let Dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Pn=Dt!==void 0?Dt.length:0,Ce=X.get(V),Vn=E.state.lights;if(oe===!0&&(le===!0||T!==Q)){let zt=T===Q&&V.id===j;He.setState(V,T,zt)}let Mt=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Vn.state.version||Ce.outputColorSpace!==Se||W.isBatchedMesh&&Ce.batching===!1||!W.isBatchedMesh&&Ce.batching===!0||W.isBatchedMesh&&Ce.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ce.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ce.instancing===!1||!W.isInstancedMesh&&Ce.instancing===!0||W.isSkinnedMesh&&Ce.skinning===!1||!W.isSkinnedMesh&&Ce.skinning===!0||W.isInstancedMesh&&Ce.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ce.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ce.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ce.instancingMorph===!1&&W.morphTexture!==null||Ce.envMap!==Oe||V.fog===!0&&Ce.fog!==we||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==He.numPlanes||Ce.numIntersection!==He.numIntersection)||Ce.vertexAlphas!==ot||Ce.vertexTangents!==dt||Ce.morphTargets!==Ue||Ce.morphNormals!==Rt||Ce.morphColors!==nn||Ce.toneMapping!==Vt||Ce.morphTargetsCount!==Pn||!!Ce.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Mt=!0):(Mt=!0,Ce.__version=V.version);let ci=Ce.currentProgram;Mt===!0&&(ci=wl(V,k,W),O&&V.isNodeMaterial&&O.onUpdateProgram(V,ci,Ce));let ki=!1,_s=!1,Ir=!1,Nt=ci.getUniforms(),Qt=Ce.uniforms;if(_.useProgram(ci.program)&&(ki=!0,_s=!0,Ir=!0),V.id!==j&&(j=V.id,_s=!0),Ce.needsLights){let zt=fx(E.state.lightProbeGridArray,W);Ce.lightProbeGrid!==zt&&(Ce.lightProbeGrid=zt,_s=!0)}if(ki||Q!==T){_.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Nt.setValue(D,"projectionMatrix",T.projectionMatrix),Nt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Ms=Nt.map.cameraPosition;Ms!==void 0&&Ms.setValue(D,pe.setFromMatrixPosition(T.matrixWorld)),C.logarithmicDepthBuffer&&Nt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Nt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,_s=!0,Ir=!0)}if(Ce.needsLights&&(Vn.state.sunShadowMap.length>0&&Nt.setValue(D,"sunShadowMap",Vn.state.sunShadowMap,Z),Vn.state.directionalShadowMap.length>0&&Nt.setValue(D,"directionalShadowMap",Vn.state.directionalShadowMap,Z),Vn.state.spotShadowMap.length>0&&Nt.setValue(D,"spotShadowMap",Vn.state.spotShadowMap,Z),Vn.state.pointShadowMap.length>0&&Nt.setValue(D,"pointShadowMap",Vn.state.pointShadowMap,Z)),W.isSkinnedMesh){Nt.setOptional(D,W,"bindMatrix"),Nt.setOptional(D,W,"bindMatrixInverse");let zt=W.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Nt.setValue(D,"boneTexture",zt.boneTexture,Z))}W.isBatchedMesh&&(Nt.setOptional(D,W,"batchingTexture"),Nt.setValue(D,"batchingTexture",W._matricesTexture,Z),Nt.setOptional(D,W,"batchingIdTexture"),Nt.setValue(D,"batchingIdTexture",W._indirectTexture,Z),Nt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&Nt.setValue(D,"batchingColorTexture",W._colorsTexture,Z));let ys=q.morphAttributes;if((ys.position!==void 0||ys.normal!==void 0||ys.color!==void 0)&&F.update(W,q,ci),(_s||Ce.receiveShadow!==W.receiveShadow)&&(Ce.receiveShadow=W.receiveShadow,Nt.setValue(D,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(Qt.envMapIntensity.value=k.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=$M()),_s){if(Nt.setValue(D,"toneMappingExposure",P.toneMappingExposure),Ce.needsLights&&px(Qt,Ir),we&&V.fog===!0&&Ge.refreshFogUniforms(Qt,we),Ge.refreshMaterialUniforms(Qt,V,ie,K,E.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.lightProbeGrid){let zt=Ce.lightProbeGrid;Qt.probesSH.value=zt.texture,Qt.probesMin.value.copy(zt.boundingBox.min),Qt.probesMax.value.copy(zt.boundingBox.max),Qt.probesResolution.value.copy(zt.resolution)}_a.upload(D,Hp(Ce),Qt,Z)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_a.upload(D,Hp(Ce),Qt,Z),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Nt.setValue(D,"center",W.center),Nt.setValue(D,"modelViewMatrix",W.modelViewMatrix),Nt.setValue(D,"normalMatrix",W.normalMatrix),Nt.setValue(D,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let zt=V.uniformsGroups;for(let Ms=0,Pr=zt.length;Ms<Pr;Ms++){let Xp=zt[Ms];ae.update(Xp,ci),ae.bind(Xp,ci)}}return ci}function px(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function mx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(T,k,q){let V=X.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),X.get(T.texture).__webglTexture=k,X.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let q=X.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,q=0){re=T,Y=k,$=q;let V=null,W=!1,we=!1;if(T){let Se=X.get(T);if(Se.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(D.FRAMEBUFFER,Se.__webglFramebuffer),ee.copy(T.viewport),Ne.copy(T.scissor),Ae=T.scissorTest,_.viewport(ee),_.scissor(Ne),_.setScissorTest(Ae),j=-1;return}else if(Se.__webglFramebuffer===void 0)Z.setupRenderTarget(T);else if(Se.__hasExternalTextures)Z.rebindTextures(T,X.get(T.texture).__webglTexture,X.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ot=T.depthTexture;if(Se.__boundDepthTexture!==ot){if(ot!==null&&X.has(ot)&&(T.width!==ot.image.width||T.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(T)}}let De=T.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(we=!0);let Oe=X.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[k])?V=Oe[k][q]:V=Oe[k],W=!0):T.samples>0&&Z.useMultisampledRTT(T)===!1?V=X.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?V=Oe[q]:V=Oe,ee.copy(T.viewport),Ne.copy(T.scissor),Ae=T.scissorTest}else ee.copy(Re).multiplyScalar(ie).floor(),Ne.copy(Qe).multiplyScalar(ie).floor(),Ae=Pt;if(q!==0&&(V=H),_.bindFramebuffer(D.FRAMEBUFFER,V)&&_.drawBuffers(T,V),_.viewport(ee),_.scissor(Ne),_.setScissorTest(Ae),W){let Se=X.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,q)}else if(we){let Se=k;for(let De=0;De<T.textures.length;De++){let Oe=X.get(T.textures[De]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+De,Oe.__webglTexture,q,Se)}}else if(T!==null&&q!==0){let Se=X.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,q)}j=-1};function Wp(T){let k=X.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=C.textureFormatReadable(T.format),k.__typeReadable=C.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,q,V,W,we,Ie,Se=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(De=De[Ie]),De){_.bindFramebuffer(D.FRAMEBUFFER,De);try{let Oe=T.textures[Se],ot=Oe.format,dt=Oe.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);let Ue=Wp(Oe);if(Ue.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-V&&q>=0&&q<=T.height-W&&D.readPixels(k,q,V,W,ve.convert(ot),ve.convert(dt),we)}finally{let Oe=re!==null?X.get(re).__webglFramebuffer:null;_.bindFramebuffer(D.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,V,W,we,Ie,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(De=De[Ie]),De)if(k>=0&&k<=T.width-V&&q>=0&&q<=T.height-W){_.bindFramebuffer(D.FRAMEBUFFER,De);let Oe=T.textures[Se],ot=Oe.format,dt=Oe.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);let Ue=Wp(Oe);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.bufferData(D.PIXEL_PACK_BUFFER,we.byteLength,D.STREAM_READ),D.readPixels(k,q,V,W,ve.convert(ot),ve.convert(dt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let nn=re!==null?X.get(re).__webglFramebuffer:null;_.bindFramebuffer(D.FRAMEBUFFER,nn);let Vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _0(D,Vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,we),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Rt),D.deleteSync(Vt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,q=0){let V=Math.pow(2,-q),W=Math.floor(T.image.width*V),we=Math.floor(T.image.height*V),Ie=k!==null?k.x:0,Se=k!==null?k.y:0;Z.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Ie,Se,W,we),_.unbindTexture()},this.copyTextureToTexture=function(T,k,q=null,V=null,W=0,we=0){let Ie,Se,De,Oe,ot,dt,Ue,Rt,nn,Vt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(q!==null)Ie=q.max.x-q.min.x,Se=q.max.y-q.min.y,De=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,ot=q.min.y,dt=q.isBox3?q.min.z:0;else{let Qt=Math.pow(2,-W);Ie=Math.floor(Vt.width*Qt),Se=Math.floor(Vt.height*Qt),T.isDataArrayTexture?De=Vt.depth:T.isData3DTexture?De=Math.floor(Vt.depth*Qt):De=1,Oe=0,ot=0,dt=0}V!==null?(Ue=V.x,Rt=V.y,nn=V.z):(Ue=0,Rt=0,nn=0);let Dt=ve.convert(k.format),Pn=ve.convert(k.type),Ce;k.isData3DTexture?(Z.setTexture3D(k,0),Ce=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Z.setTexture2DArray(k,0),Ce=D.TEXTURE_2D_ARRAY):(Z.setTexture2D(k,0),Ce=D.TEXTURE_2D),_.activeTexture(D.TEXTURE0),_.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),_.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let Vn=_.getParameter(D.UNPACK_ROW_LENGTH),Mt=_.getParameter(D.UNPACK_IMAGE_HEIGHT),ci=_.getParameter(D.UNPACK_SKIP_PIXELS),ki=_.getParameter(D.UNPACK_SKIP_ROWS),_s=_.getParameter(D.UNPACK_SKIP_IMAGES);_.pixelStorei(D.UNPACK_ROW_LENGTH,Vt.width),_.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Vt.height),_.pixelStorei(D.UNPACK_SKIP_PIXELS,Oe),_.pixelStorei(D.UNPACK_SKIP_ROWS,ot),_.pixelStorei(D.UNPACK_SKIP_IMAGES,dt);let Ir=T.isDataArrayTexture||T.isData3DTexture,Nt=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Qt=X.get(T),ys=X.get(k),zt=X.get(Qt.__renderTarget),Ms=X.get(ys.__renderTarget);_.bindFramebuffer(D.READ_FRAMEBUFFER,zt.__webglFramebuffer),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ms.__webglFramebuffer);for(let Pr=0;Pr<De;Pr++)Ir&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,X.get(T).__webglTexture,W,dt+Pr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,X.get(k).__webglTexture,we,nn+Pr)),D.blitFramebuffer(Oe,ot,Ie,Se,Ue,Rt,Ie,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);_.bindFramebuffer(D.READ_FRAMEBUFFER,null),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||X.has(T)){let Qt=X.get(T),ys=X.get(k);_.bindFramebuffer(D.READ_FRAMEBUFFER,U),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let zt=0;zt<De;zt++)Ir?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qt.__webglTexture,W,dt+zt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qt.__webglTexture,W),Nt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ys.__webglTexture,we,nn+zt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ys.__webglTexture,we),W!==0?D.blitFramebuffer(Oe,ot,Ie,Se,Ue,Rt,Ie,Se,D.COLOR_BUFFER_BIT,D.NEAREST):Nt?D.copyTexSubImage3D(Ce,we,Ue,Rt,nn+zt,Oe,ot,Ie,Se):D.copyTexSubImage2D(Ce,we,Ue,Rt,Oe,ot,Ie,Se);_.bindFramebuffer(D.READ_FRAMEBUFFER,null),_.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Nt?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ce,we,Ue,Rt,nn,Ie,Se,De,Dt,Pn,Vt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,we,Ue,Rt,nn,Ie,Se,De,Dt,Vt.data):D.texSubImage3D(Ce,we,Ue,Rt,nn,Ie,Se,De,Dt,Pn,Vt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,we,Ue,Rt,Ie,Se,Dt,Pn,Vt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,we,Ue,Rt,Vt.width,Vt.height,Dt,Vt.data):D.texSubImage2D(D.TEXTURE_2D,we,Ue,Rt,Ie,Se,Dt,Pn,Vt);_.pixelStorei(D.UNPACK_ROW_LENGTH,Vn),_.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt),_.pixelStorei(D.UNPACK_SKIP_PIXELS,ci),_.pixelStorei(D.UNPACK_SKIP_ROWS,ki),_.pixelStorei(D.UNPACK_SKIP_IMAGES,_s),we===0&&k.generateMipmaps&&D.generateMipmap(Ce),_.unbindTexture()},this.initRenderTarget=function(T){X.get(T).__webglFramebuffer===void 0&&Z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Z.setTextureCube(T,0):T.isData3DTexture?Z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Z.setTexture2DArray(T,0):Z.setTexture2D(T,0),_.unbindTexture()},this.resetState=function(){Y=0,$=0,re=null,_.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function Yu(n,e=Math.PI/3){let t=n.index?n.toNonIndexed():n,i=t.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let g=0;g<s;g++)r[3*g+0]=i.getX(g),r[3*g+1]=i.getY(g),r[3*g+2]=i.getZ(g)}let a=Math.cos(e),o=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let g=0;g<l;g++){let S=9*g,E=r[S+0],I=r[S+1],y=r[S+2],R=r[S+3],P=r[S+4],N=r[S+5],O=r[S+6],H=r[S+7],U=r[S+8],G=O-R,Y=H-P,$=U-N,re=E-R,j=I-P,Q=y-N,ee=Y*Q-$*j,Ne=$*re-G*Q,Ae=G*j-Y*re,vt=1/(Math.sqrt(ee*ee+Ne*Ne+Ae*Ae)||1);c[3*g+0]=ee*vt,c[3*g+1]=Ne*vt,c[3*g+2]=Ae*vt}let f=new Int32Array(s),p=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let h=d-1,v=new Int32Array(d),M=0;for(let g=0;g<s;g++){let S=3*g,E=Math.trunc(r[S+0]*o),I=Math.trunc(r[S+1]*o),y=Math.trunc(r[S+2]*o),R=(Math.imul(E,73856093)^Math.imul(I,19349663)^Math.imul(y,83492791))&h;for(;;){let P=v[R];if(P===0){let O=3*M;p[O+0]=E,p[O+1]=I,p[O+2]=y,v[R]=M+1,f[g]=M++;break}let N=3*(P-1);if(p[N+0]===E&&p[N+1]===I&&p[N+2]===y){f[g]=P-1;break}R=R+1&h}}let x=new Int32Array(M+1);for(let g=0;g<s;g++)x[f[g]+1]++;for(let g=0;g<M;g++)x[g+1]+=x[g];let m=new Int32Array(s),b=x.slice(0,M);for(let g=0;g<l;g++){let S=3*g;m[b[f[S+0]]++]=g,m[b[f[S+1]]++]=g,m[b[f[S+2]]++]=g}let w=new Float32Array(s*3);for(let g=0;g<l;g++){let S=3*g,E=c[S+0],I=c[S+1],y=c[S+2];for(let R=0;R<3;R++){let P=S+R,N=f[P],O=0,H=0,U=0;for(let Y=x[N],$=x[N+1];Y<$;Y++){let re=3*m[Y],j=c[re+0],Q=c[re+1],ee=c[re+2];E*j+I*Q+y*ee>a&&(O+=j,H+=Q,U+=ee)}let G=1/(Math.sqrt(O*O+H*H+U*U)||1);w[3*P+0]=O*G,w[3*P+1]=H*G,w[3*P+2]=U*G}}return t.setAttribute("normal",new Xn(w,3,!1)),t}var fe=0,Jt=.25,Ee=.5,Be=.75,A=1,ju=new $e,Zu=new _t,Ju=new qn,Id=new ri,sg=new L,Pd=new L,Zi=class{constructor(){this.pos=[],this.nor=[],this.col=[]}geo(e,t,i=A,s=0,r=0,a=0,o={}){if(e.index&&(e=e.toNonIndexed()),Id.set(o.rx||0,o.ry||0,o.rz||0),Ju.setFromEuler(Id),Pd.set(o.sx||1,o.sy||1,o.sz||1),Zu.compose(sg.set(s,r,a),Ju,Pd),e=e.clone().applyMatrix4(Zu),o.warp){let f=e.attributes.position;for(let p=0;p<f.count;p++){let d=o.warp(f.getX(p),f.getY(p),f.getZ(p));f.setXYZ(p,d[0],d[1],d[2])}e=Yu(e,o.crease||.7)}ju.set(t);let l=e.attributes.position.array,c=e.attributes.normal.array;for(let f=0;f<l.length;f+=3)this.pos.push(l[f],l[f+1],l[f+2]),this.nor.push(c[f],c[f+1],c[f+2]),this.col.push(ju.r,ju.g,ju.b,i);return this}box(e,t,i,s,r,a,o,l,c){return this.geo(new Yn(e,t,i),o,l,s,r+t/2,a,c)}rbox(e,t,i,s,r,a,o,l,c=.08,f){let p=new Fn,d=e/2-c,h=t/2-c;p.moveTo(-d,-h),p.lineTo(d,-h),p.lineTo(d,h),p.lineTo(-d,h),p.closePath();let v=new qi(p,{depth:i-2*c,bevelEnabled:!0,bevelThickness:c,bevelSize:c,bevelSegments:2,curveSegments:1});return v.translate(0,0,-(i-2*c)/2),this.geo(Yu(v,.9),o,l,s,r+t/2,a,f)}cyl(e,t,i,s,r,a,o,l,c={}){return this.geo(new gt(t,e,i,c.seg||10,1,!!c.open),o,l,s,r+(c.mid?0:i/2),a,c)}ball(e,t,i,s,r,a,o={}){return this.geo(new Ns(e,o.seg||10,o.seg2||7),r,a,t,i,s,o)}blob(e,t,i,s,r,a,o={}){return this.geo(new Po(e,o.d===void 0?1:o.d),r,a,t,i,s,o)}torus(e,t,i,s,r,a,o,l={}){return this.geo(new Lo(e,t,l.seg||6,l.seg2||14,l.arc||Math.PI*2),a,o,i,s,r,l)}side(e,t,i,s,{r=.08,taper:a=0,y0:o=0,x:l=0,crease:c=.6,warp:f}={}){let p=new Fn;e.forEach((v,M)=>M?p.lineTo(v[0],v[1]):p.moveTo(v[0],v[1])),p.closePath();let d=new qi(p,{depth:t-2*r,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:2,curveSegments:4});d.translate(0,0,-(t-2*r)/2),d.rotateY(Math.PI/2);let h=d.attributes.position;for(let v=0;v<h.count;v++){let M=h.getY(v),x=h.getX(v)*(1-a*Math.max(0,M-o)),m=M,b=h.getZ(v);f&&([x,m,b]=f(x,m,b)),h.setXYZ(v,x+l,m,b)}return this.geo(Yu(d,c),i,s)}wheel(e,t,i=.34,s=.24,r="#c9ced6"){this.geo(new gt(i,i,s,14),"#1b1d22",A,e,i,t,{rz:Math.PI/2});let a=Math.sign(e)||1;return this.geo(new gt(i*.6,i*.52,.05,10),r,Be,e+a*(s/2+.005),i,t,{rz:-a*Math.PI/2}),this}quad(e,t,i,s,r,a,o,l){return this.geo(new di(e,t),a,o,i,s,r,l)}build(){let e=new Xt;return e.setAttribute("position",new tt(this.pos,3)),e.setAttribute("normal",new tt(this.nor,3)),e.setAttribute("color",new tt(this.col,4)),e}},It="#ffffff",qt="#1d2027",Jn="#1c2733",Zn="#ff2a20",Vs="#fff2cc",vi="#dfe4ea",vs="#ff9a1f";function Sa(n,{w:e=1.86,l:t=3.9,belt:i=.92,top:s=1.46,sill:r=.3,body:a,cabin:o,roof:l,r:c=.1,wr:f=.34,wz:p,hub:d,tail:h="bar",color:v=It,mat:M=fe,plate:x=!0}){a=a||[[.02,r],[0,.55],[.06,i-.06],[.2,i],[t-1,i],[t-.25,i-.16],[t-.02,i-.34],[t,r+.1],[t-.06,r]],n.side(a,e,v,M,{r:c,taper:.05,y0:.6}),o=o||[[.22,i-.05],[.5,s-.07],[2.05,s-.07],[2.85,i-.05]],n.side(o,e-.16,Jn,Jt,{r:.06,taper:.2,y0:i}),l=l||[[.44,s-.1],[.56,s],[1.98,s],[2.14,s-.1]],n.side(l,(e-.16)*(1-.2*(s-i))+.05,v,M,{r:.05});let m=o,b=(e-.16)/2,w=b*(1-.2*(s-i));for(let g of[-1,1])Yt(n,g*(b+.005),i-.02,-m[0][0]-.03,g*(w+.005),s-.08,-m[1][0]-.04,.1,v,M),Yt(n,g*(b+.005),i-.02,-m[3][0]+.06,g*(w+.005),s-.08,-m[2][0]+.04,.07,v,M),Yt(n,g*(b+.008),i-.02,-(m[1][0]+m[2][0])/2-.1,g*(w+.008),s-.08,-(m[1][0]+m[2][0])/2,.08,qt,A),n.rbox(.16,.13,.1,g*(e/2+.09),i+.02,-m[3][0]+.42,v,M,.03),n.box(.02,.035,.2,g*(e/2-0),.74,-1.75,vi,Be);if(n.rbox(e+.03,.2,.16,0,r+.02,-.03,qt,A,.05),n.rbox(e+.03,.2,.16,0,r+.02,-t+.04,qt,A,.05),x&&(n.box(.5,.13,.02,0,.56,.012,"#f4f4f0",A),n.box(.44,.02,.022,0,.59,.014,"#a5342f",A),n.box(.44,.02,.022,0,.64,.014,"#a5342f",A)),h==="bar")for(let g of[-1,1])n.rbox(.42,.13,.06,g*(e/2-.27),.7,-.03,Zn,Ee,.025);else if(h==="tall")for(let g of[-1,1])n.rbox(.15,.42,.06,g*(e/2-.13),.6,-.04,Zn,Ee,.03);else if(h==="line")n.rbox(e-.24,.07,.05,0,.76,-.02,Zn,Ee,.02);else if(h==="round")for(let g of[-1,1])for(let S of[0,1])n.geo(new gt(.09,.09,.05,12),S?Zn:vs,Ee,g*(e/2-.2-S*.22),.68,-.01,{rx:Math.PI/2});for(let g of[-1,1])n.rbox(.38,.14,.08,g*(e/2-.28),i-.32,-t+.06,Vs,Ee,.03);p=p||[.72,t-.78];for(let g of p)for(let S of[-1,1])n.geo(new gt(f+.07,f+.07,.1,14),"#14161a",A,S*(e/2-.05),f,-g,{rz:Math.PI/2}),n.wheel(S*(e/2-.09),-g,f,.22,d)}function Yt(n,e,t,i,s,r,a,o,l,c){let f=new L(s-e,r-t,a-i),p=f.length(),d=new Yn(.045,p,o);d.applyQuaternion(new qn().setFromUnitVectors(new L(0,1,0),f.normalize())),d.translate((e+s)/2,(t+r)/2,(i+a)/2),n.geo(d,l,c)}var Bt={};Bt.car0=n=>Sa(n,{l:3.6,w:1.78,belt:.95,top:1.5,tail:"tall",cabin:[[.08,.9],[.3,1.43],[1.95,1.43],[2.7,.9]],roof:[[.24,1.4],[.34,1.5],[1.88,1.5],[2.04,1.4]],body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[2.65,.95],[3.3,.82],[3.58,.6],[3.6,.4],[3.54,.3]]});Bt.car1=n=>Sa(n,{l:4.35,belt:.92,top:1.42,tail:"bar",body:[[.02,.3],[0,.58],[.05,.88],[.2,.94],[1,.94],[3.2,.92],[4,.78],[4.33,.58],[4.35,.4],[4.28,.3]],cabin:[[.75,.88],[1.3,1.36],[2.5,1.36],[3.3,.86]],roof:[[1.2,1.33],[1.34,1.42],[2.44,1.42],[2.62,1.32]],wz:[.82,3.5]});Bt.car2=n=>{Sa(n,{l:4.3,belt:.95,top:1.48,tail:"tall",cabin:[[.05,.9],[.26,1.41],[2.45,1.41],[3.2,.9]],roof:[[.2,1.38],[.3,1.48],[2.38,1.48],[2.55,1.38]],body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[3.2,.95],[3.95,.8],[4.28,.6],[4.3,.4],[4.22,.3]],wz:[.8,3.45]});for(let e of[-1,1])n.box(.05,.05,1.9,e*.62,1.5,-1.35,vi,Be)};Bt.car3=n=>Sa(n,{l:4.1,w:1.94,belt:1.12,top:1.72,sill:.42,wr:.4,tail:"line",cabin:[[.12,1.06],[.42,1.65],[2.3,1.65],[3,1.06]],roof:[[.36,1.62],[.48,1.72],[2.22,1.72],[2.4,1.62]],body:[[.02,.42],[0,.7],[.04,1.08],[.18,1.12],[3,1.12],[3.8,.98],[4.08,.76],[4.1,.5],[4.02,.42]],wz:[.8,3.28]});Bt.speeder=n=>{Sa(n,{l:4.5,w:1.94,belt:.82,top:1.24,sill:.24,tail:"line",wr:.36,hub:"#7d8590",cabin:[[.6,.78],[1.35,1.18],[2.3,1.18],[3.3,.76]],roof:[[1.24,1.15],[1.4,1.24],[2.24,1.24],[2.46,1.15]],body:[[.02,.24],[0,.5],[.05,.8],[.2,.84],[1,.84],[3.2,.8],[4.1,.66],[4.48,.48],[4.5,.32],[4.44,.24]],wz:[.86,3.62]}),n.rbox(1.7,.05,.3,0,1.03,-.22,"#17191e",A,.02);for(let e of[-1,1])n.box(.06,.2,.12,e*.6,.84,-.24,"#17191e",A),n.cyl(.05,.05,.12,e*.55,.34,.06,vi,Be,{rx:Math.PI/2,mid:1})};Bt.van=n=>{n.side([[0,.36],[0,2.2],[.1,2.3],[3.3,2.3],[4,1.45],[4.9,1.2],[5.05,.9],[5.05,.36]],2,It,fe,{r:.09,taper:.04,y0:1}),n.side([[3.36,1.5],[3.36,2.16],[3.46,2.16],[4.06,1.4]],1.96,Jn,Jt,{r:.03,taper:.05,y0:1});for(let e of[-1,1])n.box(.7,.66,.02,e*.42,1.34,.012,Jn,Jt),n.rbox(.13,.5,.05,e*.87,.75,0,Zn,Ee,.03),n.rbox(.3,.16,.06,e*.72,.86,-5.04,Vs,Ee,.03),n.wheel(e*.86,-.95,.37,.24),n.wheel(e*.86,-4.1,.37,.24),n.rbox(.14,.24,.1,e*1.1,1.3,-3.8,qt,A,.03);n.box(.03,1.75,.02,0,.5,.014,qt,A),n.rbox(2.04,.2,.16,0,.32,-.02,qt,A,.05),n.box(.5,.13,.02,0,.56,.07,"#f4f4f0",A)};Bt.pepe=n=>{Sa(n,{l:3.5,w:1.62,belt:.96,top:1.52,color:"#cdbb93",mat:fe,tail:"round",hub:"#e6e2d6",cabin:[[.2,.92],[.42,1.45],[1.9,1.45],[2.35,.92]],roof:[[.36,1.42],[.48,1.52],[1.82,1.52],[1.98,1.42]],body:[[.02,.32],[0,.6],[.06,.92],[.2,.96],[2.4,.96],[3.2,.9],[3.44,.78],[3.5,.45],[3.44,.32]]}),n.ball(.17,-.36,1.23,-.62,"#e7b48f",A),n.cyl(.3,.3,.03,-.36,1.34,-.62,"#6b5338",A),n.cyl(.18,.15,.14,-.36,1.36,-.62,"#6b5338",A),n.box(.9,.02,.3,0,1,-.36,"#8c3b36",A),n.box(.36,.2,.02,.42,.7,.02,"#f4f0e0",A)};Bt.ambulance=n=>{n.side([[0,.36],[0,2.3],[.1,2.4],[3.7,2.4],[4.3,1.5],[5.2,1.24],[5.35,.9],[5.35,.36]],2.06,"#ffe14a",fe,{r:.09,taper:.03,y0:1}),n.side([[3.76,1.56],[3.76,2.24],[3.86,2.24],[4.38,1.46]],2.02,Jn,Jt,{r:.03,taper:.05,y0:1});let e=["#d8402f","#ffe14a"];for(let t=0;t<8;t++)n.box(.255,.3,.02,-.9+t*.257,.72,.016,e[t%2],A);for(let t of[-1,1]){n.box(.6,.55,.02,t*.42,1.5,.014,Jn,Jt),n.rbox(.13,.4,.05,t*.9,1.1,0,Zn,Ee,.03),n.rbox(.3,.16,.06,t*.74,.88,-5.34,Vs,Ee,.03),n.wheel(t*.88,-1,.38,.24),n.wheel(t*.88,-4.4,.38,.24);for(let i=0;i<11;i++)n.box(.02,.26,.32,t*1.032,.8,-.35-i*.325,e[(i+1)%2],A);n.rbox(.5,.18,.3,t*.55,2.42,-.3,"#2b6cff",Ee,.05),n.rbox(.5,.18,.3,t*.55,2.42,-3.4,"#2b6cff",Ee,.05)}n.box(1,.4,.02,0,1.92,.03,"#ffffff",A);for(let t of[-.32,-.08])n.box(.07,.28,.02,t,1.98,.045,"#d8402f",A);for(let[t,i,s,r]of[[.22,2.2,.24,.06],[.31,2.12,.06,.12],[.22,2.09,.24,.06],[.13,2,.06,.12],[.22,1.98,.24,.06]])n.box(s,r,.02,t,i,.045,"#d8402f",A)};Bt.police=n=>{Bt.car2(n);for(let e of[-1,1])n.box(.02,.22,2.6,e*.925,.56,-2,"#2f6fd0",A),n.rbox(.42,.13,.22,e*.3,1.5,-1.5,"#2b6cff",Ee,.04);n.box(1.1,.16,.02,0,.74,.02,"#2f6fd0",A)};Bt.truck=n=>{n.rbox(2.42,2.5,8.2,0,1.05,-4.15,It,fe,.06);for(let e of[-1,1])n.box(1.12,2.2,.02,e*.58,1.2,.012,"#e9ecef",fe);n.box(.03,2.2,.03,0,1.2,.016,qt,A);for(let e of[-1,1])for(let t of[.18,.9])n.box(.035,2.2,.04,e*t,1.2,.02,vi,Be);rg(n),Ld(n,8.45,"#e8ebef")};function rg(n){n.box(2.36,.16,8,0,.86,-4.1,qt,A),n.rbox(2.3,.14,.1,0,.48,-.05,"#b9bec6",Be,.03);for(let e=0;e<8;e++)n.box(.28,.12,.02,-.98+e*.28,.5,.008,e%2?"#f4f4f0":"#d8402f",A);for(let e of[-1,1]){n.rbox(.46,.16,.06,e*.86,.72,-.02,Zn,Ee,.03);for(let t of[-1.3,-2.45,-3.6])n.wheel(e*.95,t,.5,.36);n.box(.03,.5,.55,e*.95,.25,-.7,qt,A)}}function Ld(n,e,t){n.side([[e,.6],[e,3.1],[e+.5,3.4],[e+1.3,3.3],[e+2,2.9],[e+2.15,1.7],[e+2.25,.6]],2.36,t,Be,{r:.1}),n.side([[e+1.95,1.75],[e+1.86,2.8],[e+2.02,2.8],[e+2.2,1.75]],2.2,Jn,Jt,{r:.02});for(let i of[-1,1])n.box(.03,.8,.8,i*1.185,1.85,-e-1.35,Jn,Jt),n.wheel(i*.95,-e-1.6,.5,.36),n.rbox(.36,.2,.06,i*.85,.85,-e-2.26,Vs,Ee,.03),n.rbox(.14,.5,.16,i*1.32,2,-e-1.95,qt,A,.03)}Bt.chouxtruck=n=>{rg(n),Ld(n,8.45,"#3f9a5d");for(let e of[-1,1])n.box(.08,1.1,8.1,e*1.17,1.02,-4.1,"#7a5a3a",A);n.box(2.36,.85,.08,0,1.02,-.05,"#8a6844",A),n.box(2.36,1.1,.08,0,1.02,-8.1,"#7a5a3a",A);for(let e=0;e<46;e++){let t=e*2.4,i=-.4-e%16*.5;n.blob(.36+e%3*.05,Math.sin(t)*.86,1.9+e%5*.09,i,e%2?"#7ec04b":"#5fa53a",A)}};Bt.caravan=n=>{n.side([[0,.55],[-.02,1.2],[.25,2.35],[.6,2.55],[3.4,2.55],[3.85,2.2],[3.95,.55]],2.16,"#f3efe4",Be,{r:.12}),n.box(2.18,.22,3.5,0,1,-1.95,"#d8743a",A),n.rbox(1.3,.62,.06,0,1.45,-.06,Jn,Jt,.05,{rx:.12});for(let t of[-1,1])n.rbox(.16,.32,.06,t*.9,.72,.02,Zn,Ee,.03),n.wheel(t*.95,-2.1,.34,.24),n.box(.02,.55,1,t*1.085,1.45,-1.9,Jn,Jt);n.geo(new gt(.28,.28,.1,12),"#23262d",A,0,.98,.04,{rx:Math.PI/2}),n.box(.1,.1,1.1,0,.45,-4.4,qt,A);let e=new Zi;Bt.car2(e),Tr(n,e,0,0,-4.9)};function Tr(n,e,t,i,s,r=0,a=0,o=1){Zu.compose(sg.set(t,i,s),Ju.setFromEuler(Id.set(0,r,a)),Pd.set(o,o,o));let l=new L;for(let c=0;c<e.pos.length;c+=3)l.set(e.pos[c],e.pos[c+1],e.pos[c+2]).applyMatrix4(Zu),n.pos.push(l.x,l.y,l.z),l.set(e.nor[c],e.nor[c+1],e.nor[c+2]).applyQuaternion(Ju),n.nor.push(l.x,l.y,l.z);for(let c of e.col)n.col.push(c)}Bt.convoi=n=>{n.box(5.2,.3,11.4,0,.85,-5.9,"#d9a514",fe),n.box(5.2,.3,.12,0,.5,-.1,"#f4f4f0",A);for(let t=0;t<9;t++)n.box(.3,.3,.02,-2.4+t*.6,.5,-.02,"#d8402f",A);for(let t of[-1,1]){for(let i=0;i<6;i++)n.wheel(t*2.2,-1.2-i*1.25,.46,.4);n.rbox(.5,.2,.08,t*2.2,.9,0,Zn,Ee,.03),n.rbox(.34,.26,.34,t*2.3,1.16,-.4,vs,Ee,.08)}n.box(3,.62,.06,0,1.2,-.05,"#ffd02e",A),n.geo(new gt(1.7,.7,5.6,14,1),"#f7f3ea",A,0,2.3,-5.9,{rx:Math.PI/2});for(let t=0;t<5;t++)n.geo(new gt(1.72-t*.2,1.63-t*.2,.32,14,1,!0),"#d9352b",A,0,2.3,-3.6-t*1,{rx:Math.PI/2});for(let t=0;t<26;t++){let i=t*2.399,s=1.5*Math.sqrt(t/26);n.rbox(.3,.3,1.9,Math.cos(i)*s,2.15+Math.sin(i)*s,-2.4+t%4*.22,t%3?"#ffd34d":"#f2b92e",A,.04,{rx:Math.sin(i)*.18,ry:-Math.cos(i)*.18})}let e=new Zi;Ld(e,11.8,"#d9a514"),Tr(n,e,0,0,0)};Bt.tracteur=n=>{for(let e of[-1,1])n.wheel(e*.95,-.95,.86,.46,"#e8c23a"),n.wheel(e*.78,-3.25,.48,.3,"#e8c23a"),n.rbox(.52,.1,1.5,e*.9,1.72,-.95,It,fe,.04),n.rbox(.2,.16,.06,e*.9,1.5,-.16,Zn,Ee,.03);n.rbox(.95,.85,2.3,0,.85,-2.75,It,fe,.1),n.box(.9,.5,1.4,0,.7,-1,qt,A),n.side([[.35,1.5],[.42,2.75],[1.75,2.75],[1.9,1.5]],1.25,Jn,Jt,{r:.05}),n.rbox(1.4,.1,1.6,0,2.74,-1.08,It,fe,.04),n.cyl(.06,.06,.9,.3,1.7,-3.1,qt,Be),n.rbox(.24,.16,.24,0,2.85,-.7,vs,Ee,.05),n.box(.6,.3,.06,0,1.05,0,"#ff6a1a",A)};Bt.velo=n=>{for(let t of[-.32,-1.42])n.torus(.33,.035,0,.35,t,qt,A,{ry:Math.PI/2,seg2:16});let e="#e9e9e9";Yt(n,0,.35,-.32,0,.85,-.6,.05,It,fe),Yt(n,0,.42,-.85,0,.85,-.6,.05,It,fe),Yt(n,0,.42,-.85,0,.9,-1.25,.05,It,fe),Yt(n,0,.35,-1.42,0,1.05,-1.22,.05,e,Be),n.box(.5,.04,.05,0,1.03,-1.2,qt,A),n.rbox(.42,.56,.26,0,.98,-.68,It,fe,.08,{rx:-.35}),n.ball(.15,0,1.68,-.95,"#e7b48f",A),n.ball(.17,0,1.74,-.94,"#f4f4f0",A,{sy:.7});for(let t of[-1,1])Yt(n,t*.13,.98,-.62,t*.13,.45,-.8-t*.12,.14,"#2b3a55",A),Yt(n,t*.2,1.42,-.8,t*.22,1.05,-1.18,.09,"#e7b48f",A);n.box(.1,.07,.04,0,.78,-.2,Zn,Ee)};Bt.p_titine=n=>{n.side([[.06,.36],[0,.62],[.1,.9],[.42,1],[2.3,1],[3,.86],[3.34,.66],[3.38,.44],[3.3,.36]],1.36,It,fe,{r:.16}),n.side([[.2,.94],[.36,1.36],[.72,1.66],[1.5,1.7],[2,1.5],[2.4,.94]],1.3,Jn,Jt,{r:.12,taper:.16,y0:1}),n.side([[.26,1.28],[.42,1.52],[.8,1.74],[1.46,1.77],[1.98,1.56],[1.9,1.44],[1.4,1.6],[.8,1.58],[.5,1.4]],1.2,"#f6efdc",Be,{r:.09,taper:.05,y0:1.4});for(let e of[-1,1]){for(let[t,i]of[[.62,1],[2.72,1.05]])n.geo(new Ns(.5*i,14,8,0,Math.PI*2,0,Math.PI/2),It,fe,e*.68,.4,-t,{sx:.46,sz:1.04});n.wheel(e*.72,-.62,.32,.2,"#f4f1e8"),n.wheel(e*.72,-2.72,.32,.2,"#f4f1e8"),Yt(n,e*.655,.95,-.24,e*.57,1.55,-.62,.09,It,fe),Yt(n,e*.655,.95,-2.36,e*.57,1.52,-1.94,.07,It,fe),Yt(n,e*.655,.95,-1.22,e*.57,1.6,-1.2,.06,It,fe),n.ball(.15,e*.52,.82,-3.24,vi,Be,{seg:12}),n.ball(.125,e*.52,.82,-3.31,Vs,Ee,{seg:12}),n.ball(.085,e*.6,.74,-.02,Zn,Ee),n.ball(.06,e*.6,.6,-0,vs,Ee),n.ball(.08,e*.8,1.06,-2.2,vi,Be,{sz:.5})}n.rbox(1.5,.1,.1,0,.42,.04,vi,Be,.04),n.rbox(1.5,.1,.1,0,.42,-3.4,vi,Be,.04),n.box(.46,.13,.02,0,.58,.04,"#f4f4f0",A),n.box(.4,.022,.022,0,.61,.044,"#a5342f",A),n.box(.4,.022,.022,0,.66,.044,"#a5342f",A),n.rbox(.5,.03,.03,0,.88,-.06,vi,Be,.01),n.rbox(.7,.2,.46,0,1.76,-1.1,"#9c6236",A,.05),n.box(.05,.21,.48,-.2,1.76,-1.1,"#5f3b20",A),n.box(.05,.21,.48,.2,1.76,-1.1,"#5f3b20",A)};Bt.p_camion=n=>{n.side([[0,.4],[0,1.95],[.1,2.05],[2.5,2.05],[2.62,1.95],[3.05,1.25],[3.5,1.05],[3.6,.75],[3.6,.4]],1.76,It,fe,{r:.08}),n.side([[2.56,1.3],[2.56,1.85],[2.62,1.85],[3.04,1.22]],1.7,Jn,Jt,{r:.02}),n.box(1.5,.75,.03,0,1,.01,"#fff3d0",Ee),n.box(1.5,.1,.3,0,.9,.14,"#8a5a30",A);for(let e=0;e<7;e++)n.box(.255,.04,.62,-.765+e*.255,1.82,.22,e%2?"#f7f3ea":"#d9352b",A,{rx:.5});for(let e of[-1,1])n.wheel(e*.76,-.7,.34,.22),n.wheel(e*.76,-2.85,.34,.22),n.rbox(.12,.26,.05,e*.79,.56,0,Zn,Ee,.02),n.rbox(.26,.14,.05,e*.62,.72,-3.58,Vs,Ee,.02);n.geo(new gt(.42,.1,1,12),"#f7f3ea",A,0,2.55,-1.3),n.geo(new gt(.43,.34,.24,12,1,!0),"#d9352b",A,0,2.9,-1.3);for(let e=0;e<12;e++){let t=e*2.4,i=.32*Math.sqrt(e/12);n.rbox(.1,.6,.1,Math.cos(t)*i,2.86+e%3*.07,-1.3+Math.sin(t)*i,e%2?"#ffd34d":"#f2b92e",A,.02,{rz:-Math.cos(t)*.25,rx:Math.sin(t)*.25})}n.box(.46,.13,.02,0,.5,.03,"#f4f4f0",A)};Bt.p_break=n=>{let e=new Zi;Bt.car2(e),Tr(n,e,0,0,0,0,0,.86),n.rbox(1,.34,1.5,-.1,1.34,-1.2,"#2b3040",Be,.1),n.rbox(.6,.3,.5,.32,1.34,-.45,"#b5763d",A,.05),n.rbox(.5,.24,.5,-.4,1.68,-1.1,"#3f7f9a",A,.06);for(let t of[-.7,-1.5])n.box(1.35,.04,.06,0,1.31,t,vi,Be);n.ball(.16,.2,1.1,-.2,"#d9a066",A),n.ball(.08,.2,1.05,-.06,"#f0d2a8",A),n.ball(.035,.2,1.07,.015,"#1b1d22",A);for(let t of[-1,1])n.ball(.07,.2+t*.15,1.15,-.22,"#8c5a2f",A,{sy:1.5})};Bt.p_cuistax=n=>{for(let e of[-1,1]){n.torus(.34,.05,e*.72,.39,-.55,qt,A,{ry:Math.PI/2}),n.torus(.34,.05,e*.72,.39,-2.6,qt,A,{ry:Math.PI/2});for(let t of[-.55,-2.6])for(let i=0;i<3;i++)n.box(.02,.66,.02,e*.72,.06,t,vi,Be,{rx:i*Math.PI/3});n.box(.07,.07,2.6,e*.55,.46,-1.6,It,fe),n.box(.05,1.25,.05,e*.6,.75,-.5,It,fe),n.box(.05,1.2,.05,e*.6,.75,-2.1,It,fe),n.ball(.07,e*.58,.55,-.2,Zn,Ee),n.ball(.1,e*.45,.62,-2.95,Vs,Ee)}n.rbox(1.3,.1,.5,0,.72,-.8,It,fe,.04),n.rbox(1.3,.5,.1,0,.8,-.52,It,fe,.04),n.rbox(1.3,.1,.5,0,.72,-1.7,It,fe,.04);for(let e=0;e<8;e++)n.box(.2,.06,2,-.7+e*.2,1.96-Math.abs(e-3.5)*.025,-1.3,e%2?"#f7f3ea":It,e%2?A:fe);for(let e=0;e<8;e++)n.box(.2,.16,.03,-.7+e*.2,1.82,-.3,e%2?It:"#f7f3ea",e%2?fe:A);n.torus(.18,.025,-.3,1.05,-2.2,qt,A,{rx:-.6});for(let[e,t,i]of[[-.3,"#2f74c4","#7a4a26"],[.32,"#d9423f","#e9c46a"]])n.rbox(.36,.5,.26,e,.8,-.85,t,A,.08),n.ball(.17,e,1.46,-.87,"#e7b48f",A),n.ball(.18,e,1.51,-.84,i,A,{sy:.85})};Bt.p_tracteur=n=>{let e=new Zi;Bt.tracteur(e),Tr(n,e,0,0,0,0,0,.84),n.rbox(.9,.5,.5,0,.9,.15,"#a5793f",A,.05)};Bt.p_roadstar=n=>{n.side([[.04,.28],[0,.5],[.08,.78],[.6,.86],[2.1,.8],[3,.64],[3.44,.46],[3.48,.34],[3.4,.28]],1.74,It,fe,{r:.13}),n.side([[.75,.78],[.75,.84],[1.95,.84],[1.95,.78]],1.3,"#2a1a16",A,{r:.03}),n.side([[1.98,.76],[1.62,1.14],[1.68,1.14],[2.12,.76]],1.4,Jn,Jt,{r:.02});for(let e of[-1,1])n.wheel(e*.78,-.66,.34,.24,"#aeb6c0"),n.wheel(e*.78,-2.72,.34,.24,"#aeb6c0"),n.rbox(.46,.42,.14,e*.36,.72,-.92,"#b5763d",A,.06),n.rbox(.38,.1,.06,e*.6,.6,-0,Zn,Ee,.03),n.rbox(.34,.1,.08,e*.6,.5,-3.4,Vs,Ee,.03),n.cyl(.17,.13,.5,e*.42,.42,-.06,vi,Be,{rx:Math.PI/2,mid:1,seg:14}),n.geo(new gt(.13,.13,.02,12),vs,Ee,e*.42,.42,.2,{rx:Math.PI/2});n.ball(.17,-.36,1.22,-1.1,"#f4f4f0",Be),n.box(.24,.1,.06,-.36,1.2,-1.25,Jn,Jt),n.rbox(.36,.3,.24,-.36,.78,-1.1,"#f4f4f0",A,.08),n.box(.46,.12,.02,0,.5,.03,"#f4f4f0",A)};var ag=(n,e,t,i=1)=>{n.box(.44*i,.05,.44*i,e,0,t,"#d9541e",A),n.cyl(.17*i,.05*i,.66*i,e,.04,t,"#ff6a1a",A,{seg:9}),n.cyl(.128*i,.1*i,.16*i,e,.3*i,t,"#ffffff",Ee,{seg:9})},An={};An.hole=n=>{let e=[1.18,1.02,1.2,.95,1.12,1.05,1.22,1,1.14,.98],t=(i,s,r,a)=>{let o=new Fn;e.forEach((l,c)=>{let f=c/e.length*Math.PI*2,p=Math.cos(f)*l*i,d=Math.sin(f)*l*i*.88;c?o.lineTo(p,d):o.moveTo(p,d)}),n.geo(new gs(o),r,a,0,s,-1.05,{rx:-Math.PI/2})};t(1.14,.03,"#7a7470",A),t(1,.036,"#3c3836",A),t(.82,.042,"#1b1918",A),t(.52,.048,"#0c0b0b",A);for(let i=0;i<9;i++){let s=i*2.1;n.blob(.07+i%3*.03,Math.cos(s)*1.25,.05,-1.05+Math.sin(s)*1.1,i%2?"#55504c":"#6d6762",A,{d:0})}};An.cone=n=>ag(n,0,0,1);An.barrier=n=>{for(let e=0;e<6;e++)n.box(.42,.3,.06,-1.05+e*.42,.75,0,e%2?"#f7f7f4":"#e03a26",e%2?Ee:A);for(let e of[-1,1])n.box(.08,1.05,.08,e*1,0,0,"#c9ced6",Be),n.box(.12,.06,.8,e*1,0,0,qt,A),n.ball(.12,e*1,1.2,0,vs,Ee)};An.worksign=n=>{n.box(.08,1.1,.08,0,0,0,"#c9ced6",Be);let e=Ma(.72);n.geo(e,"#e03a26",A,0,1.55,.02),n.geo(Ma(.54),"#ffd42a",Ee,0,1.53,.035),n.box(.07,.3,.02,-.05,1.35,.05,qt,A,{rz:-.3}),n.blob(.09,.14,1.4,.05,qt,A,{d:0}),n.ball(.07,-.08,1.72,.05,qt,A)};function Ma(n){let e=new Fn;return e.moveTo(0,n),e.lineTo(-n*.92,-n*.6),e.lineTo(n*.92,-n*.6),e.closePath(),new gs(e)}An.digger=n=>{for(let e of[-1,1])n.rbox(.42,.5,2.2,e*.68,0,-1.4,qt,A,.12);n.rbox(1.6,.7,1.7,0,.6,-1.3,"#f3b51c",fe,.12),n.side([[1.2,1.2],[1.25,2.1],[2.05,2.1],[2.15,1.2]],.75,Jn,Jt,{r:.04,x:-.4}),n.rbox(.85,.08,.95,-.4,2.1,-1.65,"#f3b51c",fe,.03),Yt(n,.35,1.2,-1.9,.35,2.6,-3,.26,"#f3b51c",fe),Yt(n,.35,2.6,-3,.35,1,-4,.2,"#f3b51c",fe),n.box(.7,.5,.5,.35,.5,-4,"#5b616b",Be),n.ball(.1,-.4,2.26,-1.6,vs,Ee)};An.worker=n=>{for(let e of[-1,1])n.box(.15,.75,.17,e*.1,0,0,"#2b3a55",A);n.rbox(.42,.6,.26,0,.72,0,"#ff7a1a",A,.07),n.box(.43,.08,.27,0,.92,0,"#e9f26a",Ee),n.ball(.14,0,1.47,0,"#e7b48f",A),n.ball(.17,0,1.52,0,"#f3d21c",fe,{sy:.75}),n.box(.1,.5,.1,.27,.8,.06,"#ff7a1a",A,{rz:.25}),n.box(.04,1.3,.04,.38,0,.12,"#a5793f",A),n.box(.2,.26,.03,.38,0,.12,"#8a919c",Be)};An.panneman=n=>{for(let e of[-1,1])n.box(.14,.75,.16,e*.1,0,0,"#3a4358",A);n.rbox(.42,.6,.26,0,.72,0,"#e9f23a",Ee,.07),n.ball(.14,0,1.47,0,"#e7b48f",A),n.ball(.15,0,1.53,-.02,"#5b3a22",A,{sy:.8}),n.box(.1,.5,.1,.3,1.15,0,"#e9f23a",A,{rz:-2.4})};An.triangle=n=>{n.geo(Ma(.42),"#ff2a20",Ee,0,.28,.02),n.geo(Ma(.26),"#ffffff",A,0,.27,.03),n.box(.5,.04,.14,0,0,0,qt,A)};An.boar=n=>{n.blob(.5,0,.62,0,"#4a3628",A,{d:2,sx:1.55,sy:.95,sz:.85}),n.blob(.32,-.78,.58,0,"#3f2d21",A,{sx:1.15}),n.cyl(.16,.12,.24,-1.12,.5,0,"#8a6a55",A,{rz:Math.PI/2,mid:1});for(let e of[-1,1]){n.cyl(.03,.005,.2,-1.05,.5,e*.15,"#f4f1e8",A,{rz:.4}),n.geo(new tn(.09,.2,5),"#3f2d21",A,-.72,.92,e*.17),n.ball(.035,-.98,.68,e*.17,"#ffffff",Ee);for(let t of[-.45,.45])n.cyl(.07,.05,.42,t,0,e*.22,"#2b1f17",A)}for(let e=0;e<6;e++)n.geo(new tn(.08,.26,4),"#2b1f17",A,-.55+e*.2,1.08,0);n.torus(.09,.02,.8,.75,0,"#2b1f17",A)};An.ice=n=>{let e=new Fn;[1,.86,1.04,.9,1,.84,1.02,.92,.98,.88].forEach((i,s)=>{let r=s/10*Math.PI*2,a=Math.cos(r)*1.45*i,o=Math.sin(r)*3.5*i;s?e.lineTo(a,o):e.moveTo(a,o)}),n.geo(new gs(e),"#bfeaff",Jt,0,.03,-3.5,{rx:-Math.PI/2});for(let i=0;i<6;i++)n.box(.05,.012,.9+i%3*.4,-.9+i*.36,.034,-1.6-i*1.7%4.2,"#f2fbff",Ee,{ry:.5-i*.2})};An.chou=n=>{n.blob(.47,0,.48,-.5,"#86cc52",A,{d:2});for(let e=0;e<7;e++)n.torus(.485,.022,0,.48,-.5,"#5a9c34",A,{ry:e*.449,seg:4,seg2:18});for(let e=0;e<6;e++){let t=e*1.05;n.geo(new Ns(.4,8,5,0,2,0,1.6),e%2?"#8fd05a":"#5a9c34",A,Math.cos(t)*.17,.42,-.5+Math.sin(t)*.17,{ry:-t,rz:.5})}};An.baril=n=>{n.cyl(.42,.42,1,0,0,-.5,"#ff6a1a",fe,{seg:14});for(let e of[.2,.58])n.geo(new gt(.43,.43,.2,14,1,!0),"#ffffff",Ee,0,e+.1,-.5)};An.bcone=n=>ag(n,0,-.5,1.9);An.cam=n=>{n.rbox(.55,1.9,.5,0,0,-.2,"#8d949e",fe,.06),n.rbox(.36,.3,.06,0,1.4,.06,"#11141a",Jt,.03),n.rbox(.2,.2,.06,0,1.05,.06,"#ff2a20",Ee,.03),n.box(.56,.16,.52,0,.4,-.2,"#ffd02e",A)};An.jamsign=n=>{n.box(.09,1.7,.09,0,0,0,"#c9ced6",Be),n.geo(Ma(.95),"#e03a26",A,0,2.2,.02),n.geo(Ma(.72),"#ffd42a",Ee,0,2.17,.04);for(let e=0;e<3;e++)n.rbox(.3,.16,.03,(e-1)*.2,1.92+e%2*.2,.06,qt,A,.01)};An.hen=n=>{n.blob(.46,0,0,0,"#f7f4ec",A,{d:2,sy:1.05,sx:.95}),n.blob(.27,0,.5,.12,"#f7f4ec",A,{d:2});for(let e=0;e<3;e++)n.ball(.09,0,.78-Math.abs(e-1)*.05,.22-e*.13,"#e0322a",A);n.geo(new tn(.09,.22,5),"#ffb02e",A,0,.48,.44,{rx:Math.PI/2}),n.ball(.07,0,.34,.36,"#e0322a",A,{sy:1.5});for(let e of[-1,1])n.ball(.1,e*.12,.57,.3,"#ffffff",A),n.ball(.045,e*.105,.56,.39,"#14161a",A),n.box(.18,.05,.05,e*.13,.66,.36,"#6b4a2a",A,{rz:e*.5}),n.geo(new Ns(.34,8,6),"#ebe6da",A,e*.46,.06,-.02,{sx:.35,sy:1,sz:.9,rz:e*.7}),n.cyl(.025,.025,.34,e*.16,-.78,.05,"#ffb02e",A),n.box(.18,.03,.2,e*.16,-.8,.1,"#ffb02e",A);for(let e=0;e<4;e++)n.geo(new tn(.12,.5,5),e%2?"#ebe6da":"#f7f4ec",A,(e-1.5)*.12,.22,-.48,{rx:-.9})};var Bn={};Bn.cub=n=>{let e=[[0,0],[.34,0],[.37,.06],[.33,.2],[.22,.42],[.11,.6],[.05,.68],[0,.7]].map(t=>new ue(t[0],t[1]));n.geo(new ha(e,12),"#c2297f",fe,0,0,0),n.ball(.07,-.12,.44,.16,"#ff9ad4",Ee,{sy:1.6})};Bn.frite=n=>{n.geo(new gt(.5,.06,1.1,14),"#fbf8f0",A,0,.55,0),n.geo(new gt(.515,.4,.26,14,1,!0),"#d9352b",A,0,.96,0),n.geo(new gt(.3,.19,.22,14,1,!0),"#ffd02e",A,0,.55,0,{sx:1.05,sz:1.05});for(let e=0;e<18;e++){let t=e*2.4,i=.4*Math.sqrt(e/18);n.rbox(.13,.75,.13,Math.cos(t)*i,.85+e%4*.07,Math.sin(t)*i,e%3?"#ffd34d":"#f0b429",A,.02,{rz:-Math.cos(t)*.24,rx:Math.sin(t)*.24})}n.blob(.2,.06,1.56,.1,"#fffbe6",fe,{sy:.6})};Bn.gaufre=n=>{n.rbox(1.05,.2,1.3,0,0,0,"#d9973f",A,.05);for(let e=0;e<4;e++)for(let t=0;t<5;t++)n.box(.17,.02,.18,-.37+e*.247,.19,-.5+t*.25,"#a8651f",A);n.blob(.3,0,.32,0,"#fffdf6",fe,{d:2,sy:.7}),n.blob(.18,0,.52,0,"#fffdf6",fe,{sy:.9}),n.ball(.1,.05,.7,0,"#d9262a",fe)};Bn.roadstar=n=>{let e=[[0,1.5],[.12,1.36],[.27,1],[.31,.6],[.28,.2],[.2,.1],[0,.1]].map(t=>new ue(t[0],t[1]));n.geo(new ha(e,14),"#f4f6fa",fe,0,0,0),n.geo(new tn(.2,.42,14),"#e8413a",fe,0,1.42,0),n.ball(.13,0,.92,.22,"#54b4f0",Jt);for(let t=0;t<3;t++){let i=t*2.094;n.box(.05,.5,.36,Math.sin(i)*.38,0,Math.cos(i)*.38,"#e8413a",fe,{ry:i})}n.geo(new tn(.17,.5,10),"#ffb02e",Ee,0,-.14,0,{rx:Math.PI})};Bn.praline=n=>{n.rbox(1,.5,.8,0,0,0,"#5b3018",fe,.16),n.rbox(.74,.14,.54,0,.44,0,"#70401f",fe,.07);for(let e=0;e<4;e++)n.box(.84,.05,.06,0,.56,-.24+e*.16,"#f7ecd8",A,{ry:.4});n.ball(.12,0,.66,0,"#b5763d",fe)};Bn.speculoos=n=>{n.rbox(.95,.18,1.35,0,0,0,"#a5642c",A,.05),n.rbox(.72,.06,1.1,0,.16,0,"#bd7a3b",A,.03),n.ball(.17,0,.24,.32,"#8c4f1f",A,{sy:.4}),n.box(.34,.05,.5,0,.21,-.12,"#8c4f1f",A),n.box(.44,.05,.1,0,.21,.12,"#8c4f1f",A)};Bn.pistolet=n=>{n.blob(.5,0,.3,0,"#e2a24a",A,{d:2,sx:1.15,sy:.72,sz:.9}),n.rbox(1.1,.1,.8,0,.2,0,"#f0c0c8",A,.04),n.box(1.14,.05,.84,0,.18,0,"#7ec04b",A),n.box(.7,.03,.05,0,.63,0,"#b87a2c",A),n.geo(YM(.17),"#ff3b4a",Ee,0,1,0)};function YM(n){let e=new Fn;return e.moveTo(0,-n*1.1),e.bezierCurveTo(-n*2,n*.2,-n*1.2,n*1.6,0,n*.7),e.bezierCurveTo(n*1.2,n*1.6,n*2,n*.2,0,-n*1.1),new qi(e,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1})}Bn.mayo=n=>{n.cyl(.36,.36,.74,0,0,0,"#fdf6d8",fe,{seg:14}),n.cyl(.3,.36,.1,0,.7,0,"#fdf6d8",fe,{seg:14}),n.cyl(.33,.33,.17,0,.8,0,"#2f74c4",fe,{seg:14}),n.geo(new gt(.367,.367,.36,14,1,!0),"#ffd02e",A,0,.36,0),n.geo(new gt(.37,.37,.07,14,1,!0),"#d9352b",A,0,.36,0)};Bn.croissant=n=>{for(let e=-4;e<=4;e++){let t=e*.3;n.blob(.3-Math.abs(e)*.042,Math.sin(t)*.62,.34+Math.abs(e)*0,.5-Math.cos(t)*.62,e%2?"#d98d35":"#eaa94e",A,{d:1,sy:.95})}};Bn.bretzel=n=>{let e="#a5581f";n.torus(.27,.1,-.25,.72,0,e,fe,{seg2:16}),n.torus(.27,.1,.25,.72,0,e,fe,{seg2:16}),n.torus(.44,.1,0,.5,0,e,fe,{seg2:14,arc:Math.PI,rz:Math.PI});for(let t=0;t<7;t++)n.box(.05,.05,.05,-.42+t*.14,.52+t%3*.2,.1,"#ffffff",A)};Bn.jerrycan=n=>{n.rbox(.75,.95,.34,0,0,0,"#3f9a5d",fe,.07),n.box(.62,.05,.36,0,.45,0,"#2f7a48",A,{rz:.8}),n.box(.62,.05,.36,0,.45,0,"#2f7a48",A,{rz:-.8}),n.box(.42,.07,.1,-.05,1.03,0,"#2f7a48",A),n.cyl(.09,.09,.18,.27,.92,0,"#ffd02e",fe)};Bn.stroopwafel=n=>{n.geo(new gt(.52,.52,.1,18),"#c98638",A,0,.5,.06,{rx:Math.PI/2}),n.geo(new gt(.5,.5,.06,18),"#7a3f12",fe,0,.5,0,{rx:Math.PI/2}),n.geo(new gt(.52,.52,.1,18),"#dba04e",A,0,.5,-.06,{rx:Math.PI/2});for(let e=-2;e<=2;e++){let t=Math.sqrt(.25-(e*.18)**2)*2;n.box(.035,t,.02,e*.18,.5-t/2,.12,"#a5642c",A),n.box(t,.035,.02,0,.5+e*.18,.12,"#a5642c",A)}};Bn.finchantier=n=>{n.box(.1,1,.1,0,0,0,"#c9ced6",Be),n.geo(new gt(.62,.62,.08,20),"#f4f4f0",Ee,0,1.4,0,{rx:Math.PI/2}),n.torus(.6,.07,0,1.4,0,"#5b616b",A,{seg2:20});for(let e=0;e<4;e++)n.box(.05,1,.03,-.15+e*.1,.9,.06,"#23262d",A,{rz:-.75})};var Kt={};Kt.tree=n=>{n.cyl(.2,.14,1.9,0,0,0,"#6b4a30",A,{seg:7});let e=["#4f9443","#5fa94e","#6fbb59"];[[0,3.1,0,1.5],[-.85,2.5,.3,1.05],[.9,2.6,.2,1.1],[.15,2.5,.9,1],[0,4,-.1,1]].forEach((t,i)=>n.blob(t[3],t[0],t[1],t[2],e[i%3],A,{d:1}))};Kt.poplar=n=>{n.cyl(.16,.1,1.4,0,0,0,"#6b4a30",A,{seg:6}),n.blob(1,0,4.4,0,"#578f3e",A,{d:2,sx:.85,sy:3.5,sz:.85}),n.blob(.8,.15,3.4,.2,"#69a54a",A,{sy:2.3,sx:.9})};Kt.fir=n=>{n.cyl(.2,.14,1,0,0,0,"#5a3f2a",A,{seg:6});for(let e=0;e<4;e++)n.geo(new tn(1.55-e*.32,2-e*.16,8),e%2?"#2f6a42":"#38784b",A,0,1.7+e*1.12,0,{ry:e*.5})};Kt.bush=n=>{n.blob(.7,0,.42,0,"#5a9a45",A,{d:1,sy:.8}),n.blob(.5,.6,.34,.1,"#6cae52",A,{sy:.85}),n.blob(.45,-.55,.3,.15,"#4f8c3e",A,{sy:.9})};Kt.house=n=>{n.box(6.4,4.6,5.6,0,0,0,It,fe);for(let e=0;e<5;e++)for(let t of[-1,1])n.box(.3,.62,5.6-e*1.12,t*3.05,4.6+e*.62,0,It,fe);n.geo(jM(6.1,2.9,5.7),"#5a5f6b",A,0,4.6,0),n.box(.7,1.5,.7,1.7,6.4,.8,"#a34a34",A),n.box(.8,.12,.8,1.7,7.9,.8,"#c9ced6",A);for(let e of[-1,1])for(let t of[1,3])for(let i of[-1.9,1.9])n.box(1.05,1.2,.08,i,t,e*2.82,"#f4f1e8",A),n.box(.85,1,.1,i,t+.1,e*2.83,"#ffdf9a",Ee);n.box(1.1,2.1,.1,0,0,2.83,"#2f5f4a",A),n.box(.1,1.4,1.2,-3.22,2.7,0,"#f4f1e8",A),n.box(.12,1.2,1,-3.23,2.8,0,"#ffdf9a",Ee),n.box(6.5,.25,5.7,0,0,0,"#8d8a86",A)};function jM(n,e,t){let i=new Fn;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(0,e),i.closePath();let s=new qi(i,{depth:n,bevelEnabled:!1});return s.translate(0,0,-n/2),s.rotateY(Math.PI/2),s}Kt.tower=n=>{n.box(1,1,1,0,0,0,"#c6ccd8",A);let e=9;for(let t=0;t<e;t++)for(let i=0;i<5;i++){let s=(i*7+t*5)%4===0;n.box(.13,.062,1.012,-.38+i*.19,.05+t*.105,0,s?"#ffdf9a":"#5b7391",s?Ee:Jt),n.box(1.012,.062,.13,0,.05+t*.105,-.38+i*.19,(i*3+t)%4===0?"#ffdf9a":"#5b7391",(i*3+t)%4===0?Ee:Jt)}};Kt.frit=n=>{n.rbox(4.6,2.6,2.6,0,.35,0,"#d9352b",fe,.08),n.box(4.7,.35,2.7,0,0,0,"#6a6f7a",A);for(let t of[1.32]){n.box(3.4,1.1,.06,0,1.45,t,"#ffe9b0",Ee),n.box(3.6,.1,.5,0,1.4,t+.2,"#f4f1e8",A);for(let i=0;i<9;i++)n.box(.42,.05,1,-1.7+i*.42,2.75,t+.4,i%2?"#f7f3ea":"#ffd02e",A,{rx:.42});n.rbox(.3,.5,.25,-.6,1.5,t-.1,"#f4f4f0",A,.05),n.ball(.17,-.6,2.15,t-.08,"#e7b48f",A),n.box(.3,.12,.3,-.6,2.27,t-.08,"#ffffff",A)}let e=new Zi;Bn.frite(e),Tr(n,e,0,2.95,0,0,0,1.7)};Kt.cow=n=>{n.rbox(2,1.05,.85,0,.75,0,"#f4f4f2",A,.26),n.blob(.45,.85,1.35,0,"#e4e8ee",A,{d:1}),n.blob(.36,-.4,1.45,.28,"#9aa7ba",A,{sy:.6}),n.blob(.3,.35,1.2,.4,"#8593aa",A,{sz:.3}),n.rbox(.62,.42,.4,-1.3,1.3,0,"#f4f4f2",A,.12),n.box(.18,.28,.36,-1.64,1.33,0,"#e9a5a0",A);for(let e of[-1,1]){for(let t of[-.72,.72])n.box(.2,.8,.2,t,0,e*.27,"#d9dde3",A);n.box(.1,.1,.26,-1.1,1.62,e*.3,"#9aa7ba",A)}n.box(.06,.7,.06,1.03,.8,0,"#9aa7ba",A)};Kt.hay=n=>{n.geo(new gt(.85,.85,1.3,14),"#dfb547",A,0,.85,0,{rz:Math.PI/2});for(let e of[-1,1])for(let t=1;t<4;t++)n.torus(.2*t+.06,.03,e*.66,.85,0,"#b88c2c",A,{ry:Math.PI/2,seg:4,seg2:12})};Kt.pylon=n=>{let e="#aab2bd";for(let t of[-1,1])for(let i of[-1,1])Yt(n,t*1.7,0,i*1.7,t*.35,17,i*.35,.18,e,Be);for(let t=0;t<5;t++){let i=2.5+t*3,s=1.7-i/17*1.35;n.box(s*2,.14,.14,0,i,s,e,Be),n.box(s*2,.14,.14,0,i,-s,e,Be)}n.box(.6,5,.6,0,17,0,e,Be);for(let t of[14.5,18,21.4])n.box(9-(t-14)*.4,.22,.3,0,t,0,e,Be)};Kt.turbine=n=>{n.cyl(.75,.4,26,0,0,0,"#f2f4f6",A,{seg:10}),n.rbox(1.2,1.2,3,0,25.7,-.4,"#f2f4f6",A,.3)};Kt.blades=n=>{for(let e=0;e<3;e++){let t=e*Math.PI*2/3;n.geo(new gt(.08,.55,11,5),"#f7f9fa",A,-Math.sin(t)*5.7,Math.cos(t)*5.7,0,{rz:t,sz:.28})}n.ball(.7,0,0,.1,"#e3e6ea",A)};Kt.windmill=n=>{n.cyl(2.5,1.7,7.4,0,0,0,"#b0603e",A,{seg:10}),n.cyl(2.9,2.9,.25,0,2.6,0,"#e8e2d2",A,{seg:10}),n.blob(1.85,0,7.6,0,"#4a4440",A,{d:1,sy:.85}),n.box(1,2,.2,0,0,2.35,"#e8e2d2",A);for(let e of[-1,1])n.box(.6,.8,.2,e*.8,4.4,1.95,"#ffdf9a",Ee)};Kt.sails=n=>{for(let e=0;e<4;e++){let t=e*Math.PI/2+.3,i=Math.cos(t),s=Math.sin(t);n.geo(new Yn(.18,6.4,.12),"#6b5338",A,-s*3.2,i*3.2,0,{rz:t}),n.geo(new Yn(1.15,5,.06),"#f4efe2",A,-s*3.6+i*.62,i*3.6+s*.62,0,{rz:t})}};Kt.lamp=n=>{n.cyl(.14,.09,9.6,0,0,0,"#9aa3ae",Be,{seg:8});for(let e of[-1,1])Yt(n,0,9.4,0,e*2.4,10.1,0,.1,"#9aa3ae",Be),n.rbox(.9,.14,.34,e*2.6,10.02,0,"#8d949e",Be,.05),n.box(.7,.05,.26,e*2.6,9.98,0,"#ffd9a0",Ee)};Kt.post=n=>{n.box(.1,.78,.12,0,0,0,"#a4abb5",Be),n.box(.05,.09,.1,-.06,.5,.03,vs,Ee)};Kt.km=n=>{n.box(.12,.95,.16,0,0,0,"#f4f4f0",A),n.box(.13,.16,.17,0,.66,0,"#e03a26",Ee)};Kt.aire=n=>{n.box(9,.06,7,0,0,0,"#a5a39d",A),n.box(2.2,.1,.9,0,.74,0,"#a5763d",A);for(let t of[-1,1])n.box(2.2,.09,.35,0,.42,t*.85,"#a5763d",A),n.box(.12,.72,.7,t*.85,0,0,"#7a5530",A);n.box(.14,.5,.35,-.12,0,.55,"#3a4a6a",A),n.rbox(.42,.56,.28,-.02,.5,.85,"#6a7f8f",A,.08),n.ball(.16,-.02,1.22,.82,"#e7b48f",A),n.ball(.17,-.02,1.28,.86,"#7a4a26",A,{sy:.7}),n.cyl(.045,.045,.16,.26,1.02,.55,"#e8413a",fe),n.rbox(.6,1,.5,3.4,0,1.6,"#3f7f55",A,.06),n.box(.12,2.8,.12,-3.6,0,2.8,"#c9ced6",Be),n.box(1.2,1.2,.08,-3.6,2.4,2.8,"#2f6fd0",A),n.box(.12,.7,.02,-3.75,2.65,2.86,"#ffffff",Ee),n.box(.5,.1,.02,-3.55,2.95,2.86,"#ffffff",Ee);let e=new Zi;Kt.tree(e),Tr(n,e,3,0,-2.4,0,0,1.1)};Kt.bale=Kt.hay;var Mn={},Nd=(n,e,t=.8)=>{for(let i of[-1,1])n.box(.2,t,.24,i*.14,0,0,e,A)};Mn.manneken=n=>{n.cyl(.7,.6,.9,0,0,0,"#b9b3a6",A);let e=.9;for(let t of[-1,1])n.box(.18,.7,.2,t*.13,e,0,"#c9a052",Be);n.rbox(.5,.62,.34,0,e+.66,0,"#c22f3a",fe,.1),n.ball(.26,0,e+1.52,0,"#c9a052",Be),n.ball(.28,0,e+1.6,-.04,"#a37c36",Be,{sy:.8}),n.box(.5,.06,.4,0,e+.7,0,"#ffd02e",fe),n.box(.12,.5,.12,.32,e+.75,.05,"#c22f3a",fe,{rz:.5}),n.box(.12,.5,.12,-.32,e+.75,.05,"#c22f3a",fe,{rz:-.5}),n.geo(new tn(.26,.3,8),"#c22f3a",fe,0,e+1.95,0)};Mn.gilles=n=>{Nd(n,"#e8b53a",.7),n.blob(.52,0,1.15,0,"#f2c23a",A,{d:1,sy:1.05});for(let e=0;e<7;e++)n.box(.12,.16,.03,Math.sin(e*2.1)*.32,.85+e%4*.2,.46,e%3===0?"#1d2027":e%3===1?"#d9352b":"#f7f3ea",A,{rz:e});n.cyl(.5,.3,.1,0,1.6,0,"#f7f3ea",A),n.ball(.22,0,1.85,0,"#f0c9a4",A),n.box(.3,.05,.02,0,1.88,.21,"#2f7a48",A),n.box(.2,.03,.02,0,1.77,.21,"#c27a2a",A),n.cyl(.26,.3,.24,0,1.98,0,"#f7f3ea",A);for(let e=0;e<9;e++){let t=e/9*Math.PI*2;n.blob(.28,Math.cos(t)*.4,2.62+e%2*.12,Math.sin(t)*.3,e%2?"#ffffff":"#f3efe6",A,{sy:1.7})}n.blob(.36,0,2.95,0,"#ffffff",A,{sy:1.3}),n.box(.12,.5,.12,.55,1,.1,"#f2c23a",A,{rz:.8}),n.ball(.13,.8,1.02,.15,"#ff8a1f",fe),n.box(.12,.5,.12,-.55,1,.1,"#f2c23a",A,{rz:-.8}),n.cyl(.17,.2,.3,-.78,.85,.1,"#b5763d",A)};Mn.giants=n=>{for(let[e,t,i,s]of[[-.75,"#2f5fae","#ffd02e",1],[.75,"#a02f4a","#f4f1e8",.92]]){n.geo(new gt(.42,.68,1.9*s,10),t,A,e,.95*s,0),n.box(1.2,.14,.06,e,.5,.58,i,A),n.rbox(.95,.75,.5,e,1.85*s,0,t,A,.14),n.box(.7,.12,.52,e,2.1*s,0,i,A),n.ball(.36,e,3*s,0,"#eab892",A,{sy:1.1});for(let r of[-1,1])n.ball(.05,e+r*.13,3.06*s,.32,"#14161a",A),n.box(.18,.8,.18,e+r*.52,1.75*s,.1,t,A,{rz:r*.25});n.box(.18,.04,.03,e,2.86*s,.33,"#a5342f",A)}n.cyl(.3,.36,.36,-.75,3.28,0,"#c9ced6",Be),n.geo(new tn(.12,.4,6),"#d9352b",A,-.75,3.82,0),n.blob(.4,.75,2.98,-.1,"#7a4a26",A,{sy:1.05}),n.ball(.36,.75,2.79,.05,"#eab892",A,{sy:1.05}),n.torus(.3,.05,.75,3.08,0,"#ffd02e",Be,{rx:Math.PI/2})};Mn.dragon=n=>{let e="#3f8f45",t="#5bb25a";for(let i=0;i<7;i++)n.blob(.75-Math.abs(i-3)*.09,-2.4+i*.82,1.05+Math.sin(i*.9)*.14,0,i%2?e:t,A,{d:1});for(let i=0;i<6;i++)n.geo(new tn(.2,.5,4),"#d9352b",A,-2+i*.8,1.95,0);n.blob(.6,3.3,1.7,0,t,A,{sx:1.25}),n.rbox(.9,.28,.6,4,1.5,0,e,A,.1),n.rbox(.8,.16,.5,3.95,1.24,0,"#d9352b",A,.06);for(let i of[-1,1]){n.ball(.16,3.5,2.1,i*.32,"#ffffff",A),n.ball(.08,3.62,2.13,i*.38,"#14161a",A),n.geo(new tn(.1,.4,5),"#ffd02e",A,3.1,2.3,i*.25);for(let s=0;s<3;s++)n.box(.22,.8,.24,-1.6+s*1.5,0,i*.35,"#f4f4f0",A)}Yt(n,-2.9,1.1,0,-6.2,2.2,0,.3,e,A),n.blob(.3,-6.3,2.25,0,"#e8d28a",A,{sx:1.6})};Mn.tchantches=n=>{Nd(n,"#6a6f7a",.8);for(let e of[-1,1])for(let t=0;t<2;t++)n.box(.05,.8,.25,e*.14+(t-.5)*.1,0,0,"#d9dde3",A);n.rbox(.72,.85,.42,0,.78,0,"#2f5fae",A,.12),n.box(.5,.24,.44,0,1.42,.01,"#d9352b",A);for(let e=0;e<4;e++)n.ball(.03,-.15+e*.1,1.52,.235,"#ffffff",A);n.ball(.33,0,1.98,0,"#eab892",A),n.blob(.12,0,1.94,.36,"#d9423f",A);for(let e of[-1,1])n.ball(.045,e*.13,2.04,.29,"#14161a",A),n.box(.16,.7,.16,e*.45,.8,0,"#2f5fae",A,{rz:e*.35});n.cyl(.34,.3,.26,0,2.18,0,"#1b1d22",A),n.cyl(.36,.36,.05,0,2.18,.06,"#1b1d22",A),n.box(.03,1.4,.03,0,2.4,0,"#c9ced6",Be)};Mn.moussis=n=>{n.geo(new tn(.72,2,12),"#ffffff",A,0,1,0),n.rbox(.75,.7,.45,0,1,0,"#ffffff",A,.16),n.ball(.3,0,1.95,0,"#ffffff",A),n.ball(.24,0,1.94,.1,"#f0c9a4",A),n.geo(new tn(.085,.85,8),"#e0322a",fe,0,1.94,.7,{rx:Math.PI/2});for(let e of[-1,1])n.ball(.045,e*.1,2.02,.32,"#14161a",A),n.box(.2,.75,.2,e*.52,1.05,.05,"#ffffff",A,{rz:e*.9});n.ball(.36,0,2.02,-.1,"#ffffff",A),n.torus(.27,.07,0,1.96,.13,"#ffffff",A),n.blob(.2,.95,1.75,.05,"#d9dde3",A,{sy:1.4})};Mn.stilts=n=>{for(let[e,t,i]of[[-.6,"#ffd02e","#1d2027"],[.65,"#d9352b","#f7f3ea"]]){for(let s of[-1,1])n.box(.09,2.1,.09,e+s*.16,0,0,"#c8955a",A),n.box(.16,.7,.18,e+s*.13,1.5,0,"#f7f3ea",A);n.rbox(.5,.62,.3,e,2.15,0,t,A,.08),n.box(.51,.12,.31,e,2.3,0,i,A),n.ball(.18,e,2.96,0,"#eab892",A),n.cyl(.2,.2,.1,e,3.04,0,i,A),n.box(.13,.55,.13,e-.33,2.3,.06,t,A,{rz:-.7}),n.box(.13,.55,.13,e+.33,2.3,.06,t,A,{rz:.7})}};Mn.brabo=n=>{n.blob(.9,0,.3,0,"#8a8f86",A,{sy:.7});let e="#4f8f80";for(let t of[-1,1])n.box(.2,.85,.24,t*.18,.85,t*.08,e,fe,{rz:t*.12});n.rbox(.52,.7,.32,0,1.62,0,e,fe,.1),n.ball(.21,0,2.52,0,e,fe),n.box(.14,.7,.14,.42,2.05,-.05,e,fe,{rz:-.9}),n.box(.14,.6,.14,-.38,1.8,0,e,fe,{rz:-.8}),n.rbox(.34,.16,.34,.85,2.7,-.05,"#d9a14a",fe,.05);for(let t=0;t<4;t++)n.box(.06,.28,.08,.72+t*.09,2.84,-.05,"#d9a14a",fe);n.geo(new tn(.23,.2,8),e,fe,0,2.74,0)};Mn.fan=n=>{Nd(n,"#2b3a55",.75),n.rbox(.46,.62,.28,0,.74,0,It,fe,.08),n.ball(.17,0,1.55,0,"#eab892",A),n.ball(.18,0,1.6,-.03,"#5b3a22",A,{sy:.85});for(let e of[-1,1])n.box(.12,.55,.12,e*.32,1.2,0,It,fe,{rz:-e*.5})};var Er="#f3b51c";Mn.boss=n=>{for(let e of[-1,1]){n.rbox(1.15,1.5,7.2,e*2.45,0,-3.8,"#22252c",A,.3);for(let t=0;t<6;t++)n.geo(new gt(.52,.52,.16,12),"#7d8590",Be,e*3.05,.75,-1-t*1.12,{rz:Math.PI/2});for(let t=0;t<12;t++)n.box(1.18,.1,.3,e*2.45,1.48,-.6-t*.58,"#363b45",A)}n.rbox(5.4,1.7,5.4,0,1.55,-3.7,Er,fe,.2),n.rbox(4.2,1.6,3.6,0,3.2,-4,Er,fe,.2);for(let e=0;e<12;e++)n.box(.44,.5,.05,-2.42+e*.44,1.75,-.96,e%2?"#1d2027":"#f7f7f4",A,{rz:0});n.rbox(2.4,1.3,2,-.7,4.7,-3.6,"#23262d",Jt,.15),n.rbox(2.7,.22,2.3,-.7,6,-3.6,Er,fe,.08);for(let e of[-1,1])n.geo(new gt(.5,.5,.2,16),"#23262d",A,e*1.15,3.85,-2.2,{rx:Math.PI/2}),n.box(1.15,.24,.24,e*1.15,4.28,-2.12,"#23262d",A,{rz:e*.38});n.rbox(3,.62,.12,0,2.55,-.98,"#23262d",A,.05);for(let e=0;e<7;e++)n.geo(new tn(.17,.36,4),"#f4f4f0",A,-1.2+e*.4,2.98,-.92,{rx:Math.PI,ry:Math.PI/4});for(let e=0;e<6;e++)n.geo(new tn(.17,.34,4),"#f4f4f0",A,-1+e*.4,2.72,-.92,{ry:Math.PI/4});for(let e of[-1,1])n.cyl(.2,.2,1.7,e*1.7,4.7,-5.3,"#4a505c",Be),n.rbox(.5,.42,.5,e*2.2,3.3,-1.6,vs,Ee,.12)};Mn.bosseye=n=>{n.geo(new gt(.42,.42,.1,16),It,Ee,0,0,0,{rx:Math.PI/2})};Mn.bossarm=n=>{n.ball(.55,0,0,0,"#5b616b",Be),Yt(n,0,0,0,0,2.6,-1.6,.85,Er,fe),Yt(n,.2,0,0,.2,2.6,-1.6,.85,Er,fe),Yt(n,-.2,0,0,-.2,2.6,-1.6,.85,Er,fe),n.ball(.45,0,2.6,-1.6,"#5b616b",Be);for(let e of[-.14,0,.14])Yt(n,e,2.6,-1.6,e,.9,1.4,.6,Er,fe);n.rbox(1.5,.9,.8,0,.1,1.5,"#5b616b",Be,.12);for(let e=0;e<5;e++)n.geo(new tn(.12,.4,4),"#c9ced6",Be,-.6+e*.3,-.05,1.75,{rx:Math.PI})};Mn.guyset=n=>{n.box(11,.08,6.4,0,-.06,-.4,"#a9a69e",A),n.box(2.3,.09,.84,0,.72,.12,"#b07f45",A);for(let t=0;t<4;t++)n.box(2.3,.012,.015,0,.808,-.2+t*.21,"#7a5530",A);for(let t of[-.66,.9])n.box(2.3,.08,.34,0,.4,t,"#b07f45",A);for(let t of[-.85,.85])Yt(n,t,0,-.66,t,.72,.1,.12,"#7a5530",A),Yt(n,t,0,.9,t,.72,.14,.12,"#7a5530",A),n.box(.1,.08,1.7,t,.34,.12,"#7a5530",A);n.rbox(.62,1.05,.55,2.5,0,-.9,"#3f7f55",A,.07),n.box(.4,.12,.03,2.5,.72,-.61,"#14161a",A),n.box(.09,2.9,.09,-2.5,0,-1.4,"#c9ced6",Be),n.rbox(.95,.95,.07,-2.5,2.25,-1.36,"#0b53b0",A,.03),n.box(.12,.58,.02,-2.62,2.43,-1.31,"#ffffff",Ee),n.torus(.13,.05,-2.5,2.86,-1.31,"#ffffff",Ee,{seg2:16});let e=new Zi;Bn.frite(e),Tr(n,e,.55,.8,.14,.4,0,.34),n.cyl(.045,.045,.15,-.62,.81,.02,"#c8102e",fe,{rz:1.5})};Mn.guybody=n=>{for(let e of[-1,1])Yt(n,e*.13,.53,-.05,e*.15,.53,.4,.19,"#2e4f9a",A),n.rbox(.17,.2,.5,e*.14,.43,.17,"#2e4f9a",A,.05),n.rbox(.15,.5,.17,e*.15,.03,.4,"#2e4f9a",A,.05),n.box(.02,.5,.03,e*.23,.03,.4,"#ffffff",A),n.rbox(.15,.11,.3,e*.15,-.02,.46,"#f2f2ee",A,.04);n.blob(.3,0,.76,.04,"#f7f5ee",A,{d:2,sy:1.05,sz:.95}),n.rbox(.5,.42,.28,0,.82,-.02,"#f7f5ee",A,.1),n.ball(.1,0,1.2,0,"#e9b98f",A);for(let e of[-1,1])n.ball(.1,e*.27,1.14,-.01,"#e9b98f",A)};Mn.guyhead=n=>{n.ball(.185,0,.17,.02,"#e9b98f",A,{seg:14,seg2:10}),n.ball(.2,0,.22,-.03,"#3b2a20",A,{sy:.78}),n.ball(.05,0,.15,.2,"#e2a27a",A),n.rbox(.2,.05,.06,0,.075,.18,"#3b2a20",A,.02);for(let e of[-1,1])n.ball(.024,e*.07,.2,.185,"#14161a",A),n.box(.075,.018,.03,e*.07,.245,.185,"#3b2a20",A,{rz:e*-.15}),n.ball(.045,e*.185,.16,0,"#e2a27a",A)};Mn.limb=n=>n.geo(new gt(.052,.064,1,9),"#e9b98f",A,0,.5,0);Mn.can=n=>{n.cyl(.062,.062,.2,0,0,0,"#c8102e",fe,{seg:14}),n.geo(new gt(.063,.063,.07,14,1,!0),"#ffffff",fe,0,.1,0);for(let e of[0,.195])n.cyl(.058,.058,.012,0,e,0,"#d4a531",Be,{seg:14})};var Dd={...Bt,...An,...Bn,...Kt,...Mn},Cd={};function Ud(n){if(!Cd[n]){let e=new Zi;Dd[n](e),Cd[n]=e.build()}return Cd[n]}var kd={gaufre:1,speculoos:1.15,praline:.6,croissant:-.1},og={cub:1,frite:.95,gaufre:.95,roadstar:.95,praline:1,speculoos:.95,pistolet:1,mayo:1.15,croissant:1,bretzel:1,jerrycan:1,stroopwafel:1.15,finchantier:1};var Qu=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},Ji=(n,e)=>{let t=parseInt(n.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`},Ku=1,Kn=()=>(Ku=Ku*16807%2147483647)/2147483647,Ii=4096,Zo=768,eh=.84;function lg(n,e){n=n||Qu(Ii,Zo);let t=n.getContext("2d"),i=is[e],s=Zo*eh;Ku=7;let r=t.createLinearGradient(0,0,0,s);if(i.g.forEach((o,l)=>r.addColorStop([.12,.5,.82,1][l],o)),t.fillStyle=r,t.fillRect(0,0,Ii,s+1),t.fillStyle=i.haze,t.fillRect(0,s,Ii,Zo-s),i.stars)for(let o=0;o<900;o++){t.fillStyle=`rgba(255,255,255,${.25+Kn()*.75})`;let l=Kn()<.06?1.6:.8;t.fillRect(Kn()*Ii,Math.pow(Kn(),1.3)*s*.92,l,l)}if(i.sun){let o=Ii*(.5+(i.sun.x-.5)*.13),l=s*(.36+i.sun.y*.62),c=i.sun.r*.9,f=t.createRadialGradient(o,l,c*.6,o,l,c*11);if(f.addColorStop(0,Ji(i.sun.h,.85)),f.addColorStop(.25,Ji(i.sun.h,.35)),f.addColorStop(1,Ji(i.sun.h,0)),t.fillStyle=f,t.fillRect(o-c*11,0,c*22,s),t.fillStyle=i.sun.c,t.beginPath(),t.arc(o,l,c,0,7),t.fill(),i.sun.moon){t.fillStyle="rgba(150,160,190,.35)";for(let[p,d,h]of[[-.3,-.2,.22],[.25,.1,.16],[-.05,.4,.13]])t.beginPath(),t.arc(o+p*c,l+d*c,h*c,0,7),t.fill()}}let a=i.rain?70:i.stars?16:34;for(let o=0;o<a;o++){let l=s*(i.rain?.06+Kn()*.8:.26+Kn()*.64),c=(170+Kn()*330)*(.34+(1-l/s)*.95)*(i.rain?1.7:1),f=Kn()*Ii,p=Kn()*1e6|0;for(let d of[0,-Ii,Ii])ZM(t,f+d,l,c,i.cloud,p,i.rain||i.stars?.55:.95)}return n}var wa;function ZM(n,e,t,i,s,r,a){if(e<-i||e>Ii+i)return;let o=r+11,l=()=>(o=(o*16807+7)%2147483647)/2147483647,c=i*.2,f=Math.ceil(i*1.5),p=Math.ceil(c*3.6);wa=wa||Qu(8,8),wa.width=f,wa.height=p;let d=wa.getContext("2d"),h=f/2,v=p*.72,M=(b,w,g,S,E)=>{let I=d.createRadialGradient(b,w,g*.35,b,w,g);I.addColorStop(0,Ji(S,E)),I.addColorStop(.6,Ji(S,E*.8)),I.addColorStop(1,Ji(S,0)),d.fillStyle=I,d.beginPath(),d.ellipse(b,w,g*1.25,g,0,0,7),d.fill()},x=[];for(let b=0;b<30;b++){let w=l()*2-1,g=1-w*w;x.push([h+w*i*.5,v-g*c*(.1+l()*1.15),c*(.22+g*.46)*(.7+l()*.6)])}for(let b of x)M(b[0],b[1],b[2],s[0],1);d.globalCompositeOperation="source-atop";let m=d.createLinearGradient(0,v-c*1.1,0,v+c*.35);m.addColorStop(0,Ji(s[1],0)),m.addColorStop(1,Ji(s[1],1)),d.fillStyle=m,d.fillRect(0,0,f,p);for(let b of x.slice(0,14))M(b[0]-b[2]*.2,b[1]-b[2]*.45,b[2]*.75,s[0],.55);d.globalCompositeOperation="source-over",n.globalAlpha=a,n.drawImage(wa,e-h,t-v),n.globalAlpha=1}var Ci=4096,Jo=256;function cg(n,e,t){n=n||Qu(Ci,Jo);let i=n.getContext("2d"),s=is[t],[r,a]=s.sil,o=Jo;i.clearRect(0,0,Ci,Jo),Ku=21;let l=s.lights>.4,c={bxl:.35,mons:.5,val:.55,liege:1,ard:1.35,anv:.12}[e],f=(b,w,g,S)=>{i.fillStyle=g,i.beginPath(),i.moveTo(0,o);for(let E=0;E<=Ci;E+=8){let I=E/Ci*Math.PI*2;i.lineTo(E,o-b-w*(.5+.28*Math.sin(I*S+1)+.16*Math.sin(I*(S*2+1)+2)+.08*Math.sin(I*(S*5)+4)))}i.lineTo(Ci,o),i.fill()};f(12,74*c,r,5);let p=(b,w,g)=>{i.fillStyle=w,i.beginPath(),g.forEach((S,E)=>E?i.lineTo(b+S[0],o-S[1]):i.moveTo(b+S[0],o-S[1])),i.closePath(),i.fill()},d=(b,w,g,S,E=0)=>{i.fillStyle=S,i.fillRect(b,o-E-g,w,g)},h=(b,w,g,S)=>{if(l){i.fillStyle="rgba(255,214,140,.8)";for(let E=b+4;E<b+w-4;E+=8)for(let I=g;I<S;I+=9)Kn()<.4&&i.fillRect(E,o-I,3,4)}},v=(b,w,g,S,E)=>{for(let I=0;I<b;I++){let y=18+Kn()*34,R=w+Kn()*(g-w),P=Kn()*Ci;d(P,y,R,S),E||p(P,S,[[0,R],[y/2,R+10],[y,R]]),h(P,y,12,R-4)}},M=(b,w,g)=>{for(let S=0;S<b;S++){let E=Kn()*Ci,I=14+Kn()*18;g?p(E,w,[[-7,0],[0,I*1.7],[7,0]]):(i.fillStyle=w,i.beginPath(),i.ellipse(E,o-I*.6,13,I*.6,0,0,7),i.fill())}},x=(b,w)=>{for(let g of[0,.5])w((b+g)%1*Ci)};if(e==="bxl")v(90,22,58,r),v(26,60,118,a,!0),v(80,14,34,a),x(.235,b=>{d(b,26,118,a),d(b+4,18,128,a),h(b,26,16,116)}),x(.262,b=>{d(b,30,92,a),h(b,30,16,90)}),x(.21,b=>{d(b-46,92,40,a);for(let w of[-30,0,30])i.clearRect(b+w-9,o-30,18,30),i.fillStyle=a;for(let w of[-30,0,30])i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(b+w,o-30,9,Math.PI,0),i.fill(),i.restore();d(b-46,92,12,a,40),d(b-12,24,12,a,52),p(b,a,[[-9,62],[-4,74],[4,74],[9,62]])}),x(.29,b=>{d(b-40,80,36,a),d(b-22,44,24,a,36),i.fillStyle=a,i.beginPath(),i.ellipse(b,o-60,19,24,0,Math.PI,0),i.fill(),d(b-2,4,20,a,80)}),x(.18,b=>{d(b-8,16,78,a),p(b,a,[[-9,78],[0,124],[9,78]]),d(b-30,60,26,a)});else if(e==="mons"||e==="val"){for(let b of[.13,.16,.39])x(b,w=>{i.fillStyle=r,i.beginPath(),i.moveTo(w-92,o),i.quadraticCurveTo(w-30,o-62,w,o-82),i.quadraticCurveTo(w+34,o-60,w+96,o),i.fill()});v(60,12,30,a),M(120,a),x(.25,b=>{d(b-12,24,86,a),p(b,a,[[-15,86],[-10,100],[-13,108],[0,136],[13,108],[10,100],[15,86]]);for(let w of[-14,14])p(b+w,a,[[-4,84],[0,104],[4,84]])}),e==="mons"?x(.29,b=>{d(b-40,80,38,a),p(b,a,[[-42,38],[-30,58],[30,58],[42,38]]);for(let w=-3;w<=3;w++)p(b+w*12,a,[[-3,40],[0,66],[3,40]])}):x(.31,b=>{p(b,a,[[-16,0],[-7,74],[7,74],[16,0]]),d(b-14,28,6,a,74),i.strokeStyle=a,i.lineWidth=3,i.beginPath(),i.arc(b,o-86,9,0,7),i.stroke()})}else if(e==="liege")f(6,60,a,7),v(90,16,44,a),v(10,70,96,a,!0),x(.25,b=>{for(let w=0;w<26;w++)d(b-30+w*2.4,3,20+w*3.2,a)}),x(.3,b=>{d(b-9,18,84,a),p(b,a,[[-11,84],[0,118],[11,84]]),d(b+14,40,34,a)}),x(.2,b=>{i.strokeStyle=a,i.lineWidth=4;for(let w=0;w<9;w++)i.beginPath(),i.ellipse(b,o-6,88-w*3,52-w*4,0,Math.PI,0),i.stroke()}),x(.41,b=>{d(b,14,100,a),d(b+22,12,84,a),p(b+60,a,[[-18,0],[-9,60],[9,60],[18,0]])});else if(e==="ard")M(420,a,!0),x(.27,b=>{p(b,a,[[-90,0],[-52,48],[52,48],[90,0]]),d(b-40,80,26,a,46);for(let w of[-40,-8,30])d(b+w-8,17,48,a,46),p(b+w,a,[[-11,94],[0,122],[11,94]]);h(b-38,76,52,78)});else{v(100,12,32,a),M(60,a),x(.24,b=>{d(b-9,18,96,a),p(b,a,[[-9,96],[-5,124],[0,158],[5,124],[9,96]]),d(b-9,80,40,a),p(b+30,a,[[-40,40],[-34,56],[34,56],[40,40]]),d(b+24,8,62,a),h(b-8,16,20,94)});for(let b of[.31,.335,.36,.39])x(b,w=>{i.strokeStyle=a,i.lineWidth=4;let g=(S,E,I,y)=>{i.beginPath(),i.moveTo(w+S,o-E),i.lineTo(w+I,o-y),i.stroke()};g(-12,0,-12,56),g(12,0,12,56),g(-50,56,34,56),g(12,56,6,82),g(6,82,-46,57),g(6,82,32,57)});x(.19,b=>{d(b-24,48,70,a),d(b-14,28,24,a,70),h(b-24,48,14,68)})}let m=i.createLinearGradient(0,o*.45,0,o);return m.addColorStop(0,Ji(s.haze,0)),m.addColorStop(1,Ji(s.haze,.85)),i.globalCompositeOperation="source-atop",i.fillStyle=m,i.fillRect(0,0,Ci,o),i.globalCompositeOperation="source-over",n}var JM='"Overpass", "Arial Narrow", Arial, sans-serif';function jo(n,e,t,i,s=800){do n.font=`${s} ${i}px ${JM}`,i-=2;while(n.measureText(e).width>t&&i>12);return i+2}function Ea(n,e,t,i,s,r){n.beginPath(),n.roundRect(e,t,i,s,r)}function ug(n){let e=Qu(1024,n.kind==="border"?448:288),t=e.getContext("2d"),i=e.width,s=e.height;if(t.textBaseline="middle",n.kind==="vms"){t.fillStyle="#0c0e13",Ea(t,0,0,i,s,18),t.fill(),t.strokeStyle="#4b515d",t.lineWidth=10,t.stroke(),t.textAlign="center",t.fillStyle="#ffb52e",t.shadowColor="#ff9a1f",t.shadowBlur=14,n.lines.forEach((a,o)=>{let l=s*(n.lines.length===1?.5:.3+o*.4);jo(t,a,i-110,92,800),t.fillText(a,i/2,l+6)}),t.shadowBlur=0,t.fillStyle="rgba(12,14,19,.34)";for(let a=0;a<i;a+=7)t.fillRect(a,0,2,s);for(let a=0;a<s;a+=7)t.fillRect(0,a,i,2)}else if(n.kind==="border"){t.fillStyle="#0a3fa0",Ea(t,0,0,i,s,26),t.fill(),t.strokeStyle="#fff",t.lineWidth=10,Ea(t,14,14,i-28,s-28,18),t.stroke(),t.fillStyle="#ffd42a";for(let a=0;a<12;a++){let o=a/12*Math.PI*2,l=i/2+Math.sin(o)*380,c=s/2-Math.cos(o)*158;t.beginPath();for(let f=0;f<10;f++){let p=f/10*Math.PI*2-Math.PI/2,d=f%2?11:26;t.lineTo(l+Math.cos(p)*d,c+Math.sin(p)*d)}t.fill()}t.fillStyle="#fff",t.textAlign="center",jo(t,n.lines[0],620,118,900),t.fillText(n.lines[0],i/2,s/2+8)}else{t.fillStyle=n.green?"#0d7a4a":"#0b53b0",Ea(t,0,0,i,s,22),t.fill(),t.strokeStyle="#fff",t.lineWidth=9,Ea(t,12,12,i-24,s-24,15),t.stroke(),n.route&&(t.fillStyle=n.ring?"#fff":"#0d8a4c",Ea(t,44,42,150,74,12),t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),t.fillStyle=n.ring?"#14161a":"#fff",t.textAlign="center",jo(t,n.route,130,56,900),t.fillText(n.route,119,82)),t.fillStyle="#fff",t.textAlign="left";let a=n.route?224:56,o=n.km?210:50;n.lines.forEach((l,c)=>{jo(t,l,i-a-o,n.lines.length>1?88:108,800),t.fillText(l,a,s*(n.lines.length===1?.52:.3+c*.42))}),n.km&&(t.textAlign="right",jo(t,String(n.km),170,96,800),t.fillText(String(n.km),i-48,s*.53))}let r=new ms(e);return r.colorSpace=rn,r.anisotropy=4,r}var Pi={};Pi.gantry=n=>{let e="#8f98a5";for(let t of[-8.6,8.4])n.rbox(.42,8.6,.42,t,0,0,e,Be,.06),n.box(1,.5,1,t,0,0,"#b9b5ac",A);for(let t of[7.5,8.5])for(let i of[-.32,.32])n.box(17.2,.12,.12,-.1,t,i,e,Be);for(let t=0;t<12;t++)n.box(1.72,.08,.08,-7.9+t*1.42,8,.32,e,Be,{rz:t%2?.6:-.6});for(let t of[-6.4,6.2])n.box(.5,.16,.5,t,7.3,.5,"#ffe9b8",Ee)};Pi.signback=n=>n.rbox(9.6,2.9,.16,0,0,0,"#7d8590",A,.05);Pi.bridge=n=>{let e="#b5b0a6",t="#9c968b";for(let i=0;i<15;i++)n.box(6,1.05,6.2,-51+i*6,6.5,0,i%2?e:"#b1aca2",A);for(let i of[-3.1,3.1]){for(let s=0;s<12;s++)n.box(6,.45,.22,-45+s*6,7.5,i,"#c9c4b9",A);for(let s=0;s<48;s++)n.box(.07,.85,.07,-47+s*1.5,7.9,i,"#7d8590",Be);for(let s=0;s<12;s++)n.box(6,.07,.09,-45+s*6,8.72,i,"#7d8590",Be)}for(let i of[-8.7,10.2,-23.2]){for(let s of[-2,2])n.cyl(.5,.5,6.6,i,0,s,t,A,{seg:12});n.box(1.3,.5,5.6,i,6.1,0,t,A)}for(let[i,s]of[[17,1],[-33,-1]]){let r=new Fn;r.moveTo(0,-1),r.lineTo(s*30,-1),r.lineTo(s*30,6.5),r.lineTo(s*9,6.5),r.closePath();let a=new qi(r,{depth:7.4,bevelEnabled:!1});a.translate(0,0,-3.7),n.geo(a,"#7fa05c",A,i,0,0)}};Pi.tag=n=>{n.box(3.2,.5,.02,2,6.75,3.13,"#ffd02e",A),n.box(3,.1,.03,2,6.95,3.14,"#d9352b",A)};Pi.tunnel=n=>{for(let e=0;e<4;e++){let t=-2.5-e*5;for(let i of[-7.9,7.9])n.box(.5,8.2,5,i,0,t,"#cfc8b6",A),n.box(.56,.9,5,i,0,t,"#3f6f9a",A),n.box(.56,.16,5,i,3.4,t,"#f2c23a",Ee),n.box(.6,8.2,.22,i,0,t+2.4,"#b3ac9b",A);n.box(16.4,.8,5,0,8.2,t,"#77736d",A);for(let i of[-3.6,3.6])n.box(.42,.12,3,i,8.05,t,"#fff1cf",Ee)}for(let e=0;e<2;e++)n.box(1.2,.5,.06,7.62,1.5,-5-e*10,"#1f9a55",Ee,{ry:Math.PI/2})};Pi.portal=n=>{for(let e of[-9.2,9.2])n.box(3.2,9.6,1.2,e,0,0,"#a59f92",A);n.box(21.6,2.4,1.2,0,8.2,0,"#b5b0a4",A);for(let e=0;e<18;e++)n.box(1.2,.3,.06,-10.2+e*1.2,8.3,.62,e%2?"#1d2027":"#ffd02e",A);for(let e of[-1,1])n.box(26,9,1.2,e*23.7,0,-.4,"#7f9f5e",A)};Pi.tollroof=n=>{n.rbox(22,.8,7,-.5,6.4,0,"#f4f4f0",A,.12),n.box(22.1,.36,7.1,-.5,6.5,0,"#2f74c4",Ee);for(let e of[-7.6,-3.5,0,3.5,7.4])n.box(.35,6.4,.5,e,0,0,"#c9ced6",Be),Math.abs(e)<7&&(n.rbox(.9,2.4,2.4,e,.2,.2,"#e8e2d2",A,.08),n.box(.94,.9,1.6,e,1.3,.2,"#23303d",Jt)),n.box(1,.22,7,e,0,.8,"#ffd02e",A)};Pi.arm=n=>{for(let e=0;e<6;e++)n.box(.5,.14,.08,-1.3+e*.5,1,0,e%2?"#ffffff":"#e03a26",e%2?A:Ee)};Pi.arrow=n=>{let e=new Fn;e.moveTo(0,-.6),e.lineTo(-.55,.05),e.lineTo(-.2,.05),e.lineTo(-.2,.6),e.lineTo(.2,.6),e.lineTo(.2,.05),e.lineTo(.55,.05),e.closePath(),n.box(1.5,1.5,.1,0,-.75,-.06,"#14161a",A),n.geo(new gs(e),"#3dff7a",Ee,0,0,.02)};Pi.cross=n=>{n.box(1.5,1.5,.1,0,-.75,-.06,"#14161a",A);for(let e of[-1,1])n.geo(new Yn(1.3,.22,.02),"#ff3b30",Ee,0,0,.02,{rz:e*Math.PI/4})};Object.assign(Dd,Pi);var ni={x:0,y:0,z:0,w:0},Qs={x:0,y:0,z:0,w:0},Ni={value:{x:0,y:0,z:0,w:0}},Ca={value:null},Ia={value:null},Pa={value:null},Xd={value:null},qd=70,Rr=.0061,vg=20,ol=.0137,zd=.0105;var KM=n=>qd*Rr*Math.cos(n*Rr)+vg*ol*Math.cos(n*ol+1.3);qe.common+=`
#ifndef NO_BEND
uniform vec4 uBA; uniform vec4 uBC;
vec3 bendW(vec3 p){ float d = -p.z - ${10}.0;
  p.x += ${qd}.0*(sin(uBA.x + d*${Rr}) - uBA.w*0. - sin(uBA.x) - d*${Rr}*uBC.x) + ${vg}.0*(sin(uBA.y + d*${ol}) - sin(uBA.y) - d*${ol}*uBC.y);
  p.y += uBA.w*(sin(uBA.z + d*${zd}) - sin(uBA.z) - d*${zd}*uBC.z) - d*d*.000045; return p; }
#endif
`;qe.project_vertex=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelMatrix * mvPosition;
#ifdef USE_FX
	vW = mvPosition.xyz;
#endif
#ifndef NO_BEND
	mvPosition.xyz = bendW( mvPosition.xyz );
#endif
mvPosition = viewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;qe.worldpos_vertex=qe.worldpos_vertex.replace("worldPosition = modelMatrix * worldPosition;",`worldPosition = modelMatrix * worldPosition;
#ifndef NO_BEND
 worldPosition.xyz = bendW( worldPosition.xyz );
#endif`);qe.color_pars_vertex+=`
#ifdef USE_FX
 varying vec3 vW; varying vec2 vMat;
#endif
`;qe.color_pars_fragment+=`
#ifdef USE_FX
 varying vec3 vW; varying vec2 vMat; uniform vec4 uFx; uniform vec3 uEnvS, uEnvG, uSunV, uSunC;
#endif
`;qe.color_vertex=`
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	vColor = vec4( color.rgb, 1. ); float mk = color.a;
	#ifdef USE_INSTANCING_COLOR
	 if( mk < .1 ) vColor.rgb *= instanceColor.rgb;
	#endif
	vMat = vec2( mk < .1 ? .55 : mk < .3 ? 1. : mk > .7 && mk < .8 ? .7 : 0., mk > .4 && mk < .6 ? 1. : 0. );
 #else
	vMat = vec2( 0. );
 #endif
#else
${qe.color_vertex}
#endif`;qe.color_fragment=`
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	diffuseColor.rgb *= vColor.rgb;
 #endif
#else
${qe.color_fragment}
#endif`;qe.opaque_fragment=`
#ifdef USE_FX
	vec3 fxV = normalize( vViewPosition );
	float dz = -vW.z - 13.4;
	float hd = smoothstep( -1., 7., dz )*( 1. - smoothstep( 16., 62., dz ) );
	float hx = ( vW.x - uFx.x )/( 1.7 + max( dz, 0. )*.11 ); hd *= exp( -hx*hx )*exp( -max( vW.y - .9, 0. )*.8 );
	float lm = mod( uFx.z - vW.z, 48. ) - 24., lx = ( vW.x + 8.7 )/10.5;
	float lp = exp( -lm*lm/110. - lx*lx )*step( vW.y, 9.2 );
	outgoingLight += diffuseColor.rgb*( vec3( 1., .9, .72 )*hd*1.5 + vec3( 1., .68, .36 )*lp*1.15 )*uFx.y;
	if( vMat.x > 0. ){
		float fr = pow( 1. - saturate( dot( normal, fxV ) ), 3. );
		vec3 R = reflect( -fxV, normal );
		vec3 env = mix( uEnvG, uEnvS, smoothstep( -.12, .3, R.y ) );
		outgoingLight = mix( outgoingLight, env, vMat.x*( .1 + .6*fr ) ) + uSunC*pow( saturate( dot( R, uSunV ) ), 48. )*vMat.x*.9;
	}
	outgoingLight += diffuseColor.rgb*vMat.y*( .35 + 1.15*uFx.y );
#endif
`+qe.opaque_fragment;for(let n of["basic","lambert","depth","points","phong","distance"])Object.assign(xi[n].uniforms,{uBA:{value:ni},uBC:{value:Qs}});var Ht,Ut,wn,sl,In,Rn=0,Cn=0,bg="auto",Gn=2,Bd=1,rh=new _t,La=new qn,_g=new ri(0,0,0,"YXZ"),yg=new L,Mg=new L,kt=new $e,hg={},ah=n=>hg[n]||(hg[n]=new $e(n)),Sg="#ffffff",ll,cl={},ul=[],wg=()=>({kind:"blue",lines:["?"]}),at={mode:"game",calm:!1,vehicle:"titine",paint:Dr[0],orbit:0,tun:0,lights:0};function $d(n){wg=n}var bs=class{constructor(e,t,i,s={}){this.cap=t,this.n=0;let r=this.mesh=new oa(e,i,t);r.instanceMatrix.setUsage(zu),r.instanceColor=new Ps(new Float32Array(t*3).fill(1),3),r.instanceColor.setUsage(zu),r.frustumCulled=!1,r.castShadow=!!s.cast,r.receiveShadow=!!s.receive,r.renderOrder=s.order||0,r.count=0,r.visible=!1,wn.add(r)}put(e,t,i,s=1,r=0,a,o=0,l=0,c,f){if(this.n>=this.cap)return;let p=this.n++;La.setFromEuler(_g.set(o,r,l)),rh.compose(yg.set(e,t,i),La,Mg.set(s,c===void 0?s:c,f===void 0?s:f)),rh.toArray(this.mesh.instanceMatrix.array,p*16);let d=a?a.isColor?a:ah(a):ah(Sg),h=this.mesh.instanceColor.array;h[p*3]=d.r,h[p*3+1]=d.g,h[p*3+2]=d.b}flush(){let e=this.mesh;e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,this.n*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,this.n*3),e.instanceColor.needsUpdate=!0),this.n=0}},QM={cub:90,car0:40,car1:40,car2:40,car3:40,tree:70,bush:60,poplar:80,fir:110,cone:90,barrier:16,post:90,lamp:10,fan:60,house:30,tower:26,hay:40,cow:30,item:60,signback:8,tunnel:22,arm:12},e2={ice:1,hole:1,post:1,km:1};function be(n,...e){let t=cl[n];t||(t=cl[n]=new bs(Ud(n),QM[n]||14,ll,{cast:!e2[n],receive:!0})),t.put(...e)}var th,bi,qs,$s,el,tl,Ta,Ar,jt,Na,Yd,jd,Zd,fg,Ys;function Jd(n){Ht=new Xu({canvas:n,antialias:!0,powerPreference:"high-performance"}),Ht.outputColorSpace=rn,Ht.toneMapping=Fo,Ht.toneMappingExposure=1.08,Ht.shadowMap.enabled=!0,Ht.shadowMap.type=vr,wn=new aa,wn.fog=new go("#cfe8f2",60,330),Ut=new Un(60,1,.3,2200),sl=new fa("#fff","#888",1.5),wn.add(sl),In=new da("#fff",3),In.castShadow=!0,wn.add(In,In.target);let e=In.shadow.camera;e.left=-24,e.right=24,e.top=56,e.bottom=-26,e.near=1,e.far=130,In.shadow.bias=-6e-4,In.shadow.normalBias=.05,Ca.value=new $e,Ia.value=new $e,Pa.value=new L(0,1,0),Xd.value=new $e,ll=new Ds({vertexColors:!0,side:pi}),Eg(ll),s2(),r2(),a2(),Kd(u.theme||"mons",u.sky||"jour"),Da()}function Eg(n){n.defines={...n.defines||{},USE_FX:""},n.onBeforeCompile=e=>{Object.assign(e.uniforms,{uFx:Ni,uEnvS:Ca,uEnvG:Ia,uSunV:Pa,uSunC:Xd},n.userData.u||{}),n.userData.patch&&n.userData.patch(e)},n.customProgramCacheKey=()=>n.userData.key||"fx"}function t2(){let e=new Uint8Array(262144),t=[];for(let r=0;r<4;r++){let a=8<<r,o=new Float32Array(a*a).map(Math.random);t.push([a,o])}let i=(r,a,o,l)=>{let c=o/256*r,f=l/256*r,p=c|0,d=f|0,h=c-p,v=f-d,M=h*h*(3-2*h),x=v*v*(3-2*v),m=(b,w)=>a[w%r*r+b%r];return(m(p,d)*(1-M)+m(p+1,d)*M)*(1-x)+(m(p,d+1)*(1-M)+m(p+1,d+1)*M)*x};for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=(r*256+a)*4,l=0,c=.5;for(let[f,p]of t)l+=i(f,p,a,r)*c,c*=.5;e[o]=l*272,e[o+1]=Math.random()*255,e[o+2]=Math.random()*255,e[o+3]=255}let s=new gr(e,256,256);return s.wrapS=s.wrapT=Is,s.minFilter=Yi,s.magFilter=un,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var n2="float terr(float x, float s){ float a = abs(x + 7.) - 21.; return smoothstep(0., 46., a)*uHill*(3.2 + 2.6*sin(s*.0196349 + x*.021) + 2.2*sin(s*.0327249 - x*.034 + 1.7)) - smoothstep(-3., 2., a)*.25; }";function i2(n,e){let t=Math.abs(n+7)-21;if(t<-3)return 0;let i=(s,r,a)=>{let o=cn((a-s)/(r-s),0,1);return o*o*(3-2*o)};return i(0,46,t)*bi.uHill.value*(3.2+2.6*Math.sin(e*.0196349+n*.021)+2.2*Math.sin(e*.0327249-n*.034+1.7))-i(-3,2,t)*.25}function s2(){fg=t2();let n=[-190,-130,-95,-70,-52,-40,-31,-25,-21.4,-10.2,-7.2,0,7.1,8.4,12,18,26,36,50,70,100,140,190],e=[];for(let c=18;c>-390;c-=c>-40?4:c>-140?7:13)e.push(c);let t=[],i=[],s=[];e.forEach(c=>n.forEach(f=>{t.push(f,0,c),i.push(0,1,0)}));let r=n.length;for(let c=0;c<e.length-1;c++)for(let f=0;f<r-1;f++){let p=c*r+f;s.push(p,p+1,p+r,p+1,p+r+1,p+r)}let a=new Xt;a.setAttribute("position",new tt(t,3)),a.setAttribute("normal",new tt(i,3)),a.setIndex(s),bi={uNoise:{value:fg},uHill:{value:.5},uGrass:{value:new $e},uF:{value:[0,1,2,3,4].map(()=>new $e)},uSmooth:{value:1e6},uTulip:{value:0},uHaze:{value:new $e},uIce:{value:0},uTime:{value:0}};let o=new Ds;o.userData={key:"road",u:bi,patch(c){c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uHill; uniform vec4 uFx;
${n2}`).replace("#include <beginnormal_vertex>","float sR = uFx.z - position.z; vec3 objectNormal = normalize( vec3( ( terr( position.x - 1.5, sR ) - terr( position.x + 1.5, sR ) )/3., 1., -( terr( position.x, sR - 1.5 ) - terr( position.x, sR + 1.5 ) )/3. ) );").replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += terr( position.x, sR );"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uNoise; uniform vec3 uGrass, uHaze; uniform vec3 uF[5]; uniform float uSmooth, uTulip, uTime;
      float ln( float x, float c, float w ){ float f = fwidth( x )*.8; return ( 1. - smoothstep( w*.5 - f, w*.5 + f, abs( x - c ) ) )*min( 1., w/( f*1.4 ) + .15 ); }
      float road01; float wetK;`).replace("#include <color_fragment>",`
      float x = vW.x, s = uFx.z - vW.z; float d0 = -vW.z;
      vec4 n1 = texture2D( uNoise, vec2( x, s )/7.5 ), n2 = texture2D( uNoise, vec2( x, s )/60. ), n3 = texture2D( uNoise, vec2( x*2., s*.25 )/15. );
      float inR = step( -7.15, x )*step( x, 7.05 ), inO = step( -21.25, x )*step( x, -10.25 ); road01 = max( inR, inO );
      vec3 c;
      if( road01 > .5 ){
        float nw = step( uSmooth, d0 );
        float lane = floor( ( x + 7. )/3.5 ), cell = floor( s/15. );
        vec4 h = textureLod( uNoise, ( vec2( lane + ( inO > .5 ? 17. : 0. ), cell ) + .5 )/256., 0. );
        float base = mix( .108 + .035*n2.r + .03*( n1.r - .5 ), .058 + .008*n1.r, nw );
        c = vec3( base*.97, base, base*1.07 );
        float patch1 = step( .74, h.g )*( 1. - nw )*step( .16, fract( s/15. ) )*step( fract( s/15. ), .16 + .3 + h.b*.45 ); c *= 1. - .38*patch1;
        c += vec3( .03 )*step( .9, h.b )*( 1. - nw );
        float wt = abs( fract( ( x + 7. )/3.5 ) - .5 ); c *= 1. - .13*smoothstep( .1, .0, abs( wt - .22 ) );       // traces de roues
        c *= 1. - .3*( 1. - smoothstep( .0, .012, abs( n3.r - .55 ) ) )*smoothstep( .55, .75, n2.r )*( 1. - nw )*smoothstep( 70., 15., d0 );  // fissures
        float jt = abs( fract( s/15. + .5 ) - .5 )*15.; c *= 1. - .25*( 1. - smoothstep( .05, .05 + fwidth( s )*1.5, jt ) )*( 1. - nw )*smoothstep( 80., 20., d0 );
        float wear = mix( .62 + .38*smoothstep( .3, .55, n1.r ), 1., nw );
        float dash = smoothstep( 0., .1, fract( s/12. ) - .03 )*smoothstep( .0, .1, .3 - fract( s/12. ) );
        dash = mix( dash, .25, smoothstep( 3., 9., fwidth( s ) ) );
        float L = ln( x, -6.85, .2 ) + ( ln( x, -3.5, .17 ) + ln( x, 0., .17 ) )*dash + ln( x, 3.48, .32 ) + ln( x, 6.85, .18 );
        L += ln( x, -10.55, .2 ) + ln( x, -21., .2 ) + ( ln( x, -13.95, .17 ) + ln( x, -17.45, .17 ) )*dash;
        c = mix( c, vec3( .8, .8, .76 ), clamp( L, 0., 1. )*wear*.92 );
        // rainures sonores au bord de la bande d'arr\xEAt d'urgence
        c *= 1. - .35*ln( x, 3.85, .22 )*step( .5, fract( s*1.6 ) )*smoothstep( 60., 15., d0 );
      } else if( x > -10.25 && x < -7.15 ){ c = mix( vec3( .13, .125, .115 ), uGrass*.62, smoothstep( .38, .55, n1.r ) );
      } else {
        float side = x > 0. ? x - 7. : -21.2 - x;
        vec3 gr = uGrass*( .62 + .55*n1.r + .35*( n2.r - .5 ) );
        float fw = 34. + 22.*step( 0., x ), fi = floor( s/60. ), fj = floor( side/fw );
        vec4 h = textureLod( uNoise, ( vec2( fi + ( x > 0. ? 40. : 80. ), fj + 7. ) + .5 )/256., 0. );
        int k = int( floor( h.g*4.99 ) ); vec3 fc = k == 0 ? uF[0] : k == 1 ? uF[1] : k == 2 ? uF[2] : k == 3 ? uF[3] : uF[4];
        float rows = h.b > .5 ? sin( side*3.4 ) : sin( s*2.6 ); rows *= smoothstep( 1.6, .3, max( fwidth( side*3.4 ), fwidth( s*2.6 ) ) );
        if( uTulip > .5 ) fc = mix( fc, uF[ int( mod( fj*2. + floor( side/3.2 ) + fi, 5. ) ) ], .85 );
        fc *= .8 + .22*rows + .25*( n2.r - .5 );
        float ed = smoothstep( .0, 1.6, min( mod( side, fw ), mod( s, 60. ) ) );
        c = mix( gr, fc, smoothstep( 13., 17., side )*mix( .55, 1., ed ) );
        c = mix( vec3( .2, .185, .16 )*( .8 + .4*n1.r ), c, smoothstep( .3, 1.5, side + ( n1.r - .5 )*1.2 ) );
      }
      wetK = uFx.w*road01; c *= 1. - .42*wetK;
      diffuseColor.rgb = c;`).replace("#include <opaque_fragment>",`
      if( wetK > 0. ){ vec3 vv = normalize( vViewPosition ); float f0 = pow( 1. - saturate( dot( normal, vv ) ), 4. ); float pd = smoothstep( .38, .62, texture2D( uNoise, vec2( vW.x, uFx.z - vW.z )/17. ).r );
        float rip = texture2D( uNoise, vec2( vW.x, uFx.z - vW.z )*.9 + uTime*.7 ).g; outgoingLight = mix( outgoingLight, uHaze*( .85 + .3*rip*pd ), wetK*clamp( ( .1 + .75*f0 )*( .35 + .65*pd ), 0., .8 ) ); }
      #include <opaque_fragment>`)}},Eg(o),th=new en(a,o),th.frustumCulled=!1,th.receiveShadow=!0,wn.add(th);let l=(c,f)=>{let p=[],d=[],h=[],v=[],M=[[0,.86,0],[.09,.78,1],[.02,.68,.3],[.09,.58,1],[0,.5,0]];e.forEach(w=>M.forEach(g=>{p.push(c+f*g[1]*0+f*g[0],g[1],w),d.push(f*.8,.45,0);let S=.5+.3*g[2];h.push(S,S*1.02,S*1.06,.75)}));let x=M.length;for(let w=0;w<e.length-1;w++)for(let g=0;g<x-1;g++){let S=w*x+g;v.push(S,S+1,S+x,S+1,S+x+1,S+x)}let m=new Xt;m.setAttribute("position",new tt(p,3)),m.setAttribute("normal",new tt(d,3)),m.setAttribute("color",new tt(h,4)),m.setIndex(v);let b=new en(m,ll);b.frustumCulled=!1,b.castShadow=!0,wn.add(b)};l(7.75,-1),l(-7.95,1),l(-9.6,-1)}var nl,Aa;function r2(){let n=(i,s,r)=>{let a=new gt(i,i,r-s,48,1,!0);return a.translate(0,(s+r)/2,0),a.scale(-1,1,1),a};el=document.createElement("canvas"),el.width=Ii,el.height=Zo,nl=new ms(el),nl.colorSpace=rn,nl.wrapS=Is,tl=document.createElement("canvas"),tl.width=Ci,tl.height=Jo,Aa=new ms(tl),Aa.colorSpace=rn,Aa.premultiplyAlpha=!0,Aa.wrapS=Is;let e=1500,t=-e*(1-eh)/eh*.9;qs=new en(n(1500,t,e*.95),new ai({map:nl,fog:!1,depthWrite:!1,depthTest:!1,toneMapped:!1})),qs.material.defines={NO_BEND:""},qs.renderOrder=-20,qs.frustumCulled=!1,wn.add(qs),$s=new en(n(1300,-14,300),new ai({map:Aa,blending:$c,blendSrc:Yc,blendDst:ko,fog:!1,depthWrite:!1,depthTest:!1,toneMapped:!1})),$s.material.defines={NO_BEND:""},$s.renderOrder=-19,$s.frustumCulled=!1,wn.add($s)}var Gt=is.jour,Tg=.5;function Kd(n,e){Gt=is[e];let t=Lr[n];if(Ht){lg(el,e),nl.needsUpdate=!0,cg(tl,t.sk||n,e),Aa.needsUpdate=!0,bi.uGrass.value.set(t.grass);for(let i=0;i<5;i++)bi.uF.value[i].set(t.fields[i%t.fields.length]);bi.uHill.value=Tg=t.hill*1.15,bi.uTulip.value=t.red?1:0,bi.uHaze.value.set(Gt.haze),wn.fog.color.set(Gt.haze),Ca.value.set(Gt.g[1]).lerp(ah(Gt.haze),.45),Ia.value.set(Gt.gnd).multiplyScalar(.45),Xd.value.set(Gt.key).multiplyScalar(Gt.keyI*.55)}}var er=[];function dg(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,0,32,32,32);n==="soft"?(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.5,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")):(i.addColorStop(0,"#fff"),i.addColorStop(.18,"rgba(255,255,255,.75)"),i.addColorStop(.45,"rgba(255,255,255,.2)"),i.addColorStop(1,"rgba(255,255,255,0)")),t.fillStyle=i,t.fillRect(0,0,64,64);let s=new ms(e);return s.colorSpace=rn,s}function a2(){let n=new di(1,1),e=dg("soft"),t=dg("hot");jt=new bs(n,160,new ai({map:t,blending:br,transparent:!0,depthWrite:!1,fog:!1}),{order:12});let i=new di(1,1);i.rotateX(-Math.PI/2),Na=new bs(i,120,new ai({map:e,color:"#000",transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{order:2}),lh=new bs(i,90,new ai({map:t,blending:br,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{order:3}),Yd=new bs(n,140,new Ds({map:e,transparent:!0,depthWrite:!1,opacity:.6}),{order:10}),jd=new bs(n,200,new ai({map:t,blending:br,transparent:!0,depthWrite:!1,fog:!1}),{order:13}),Zd=new bs(new Yn(1,1,1),260,new Ds({emissive:"#ffffff",emissiveIntensity:.05}),{order:1});let s=(r,a,o,l)=>{let c=[],f=[];for(let v=0;v<r;v++){let M=a(v);c.push(...M,...M),f.push(0,1)}let p=new Xt;p.setAttribute("position",new tt(c,3)),p.setAttribute("e",new tt(f,1));let d=new On({uniforms:{t:{value:0},a:{value:0},v:{value:20},c:{value:new $e(l)}},transparent:!0,depthWrite:!1,vertexShader:o,fragmentShader:"uniform float a; uniform vec3 c; varying float k; void main(){ gl_FragColor = vec4( c, a*k ); }"}),h=new _o(p,d);return h.frustumCulled=!1,h.renderOrder=15,h.visible=!1,wn.add(h),h};Ta=s(700,()=>[ze(-13,13),ze(0,16),ze(-34,0)],"uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = mod( p.y - t*21., 16. ) - 1.5; p.z = mod( p.z + t*v*.8, 34. ) - 32.; p.y += e*.75; p.z -= e*.024*v; k = .25 + .75*e; gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }","#cfdcf2"),Ar=s(90,r=>{let a=Math.random()*Math.PI*1.25-.4,o=ze(5.2,11);return[Math.cos(a)*o,4.2+Math.sin(a)*o*.8,ze(-90,0)]},"uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = max( p.y, .3 ); p.z = mod( p.z + t*v*1.6, 90. ) - 86. - e*v*.16; k = smoothstep( -86., -40., p.z )*( .2 + .8*e ); gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }","#ffffff"),Ys=new en(new di(2,2),new On({uniforms:{a:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"uniform float a; void main(){ gl_FragColor = vec4( 1., 1., 1., a ); }"})),Ys.frustumCulled=!1,Ys.renderOrder=50,Ys.visible=!1,wn.add(Ys)}var lh,o2={spark:{n:"s",c:["#ffd27a","#ff9a3c","#fff3c9"],sz:[.14,.34],v:8,up:5,g:16,life:.6},gold:{n:"s",c:["#ffe07a","#ffc12e","#ffffff"],sz:[.25,.5],v:4,up:4,g:4,life:.7},smoke:{n:"m",c:["#8d8f96","#6d7078","#a5a7ad"],sz:[.8,1.8],v:1.6,up:2,g:-1.2,life:1.3,grow:2.2},dust:{n:"m",c:["#b9ab92","#a59a86"],sz:[.6,1.2],v:3,up:1.4,g:0,life:.7,grow:2.4},spray:{n:"m",c:["#c6cede","#aeb8cc"],sz:[.4,.8],v:1.4,up:1.5,g:3,life:.4,grow:2.2},fries:{n:"b",c:["#ffd34d","#f2b92e","#ffe28a"],box:[.12,.7,.12],v:7,up:7,g:13,life:1.4},confetti:{n:"b",c:["#e8413a","#ffd02e","#2f74c4","#3fae5f","#1d2027","#ffffff"],box:[.22,.3,.03],v:8,up:9,g:6,life:2.6},feather:{n:"b",c:["#ffffff","#f3efe6"],box:[.12,.4,.03],v:4,up:4.5,g:3.5,life:2},glass:{n:"b",c:["#cfe6f7","#9fb9cc"],box:[.1,.1,.05],v:6,up:4,g:16,life:.8}};function pn(n,e,t,i,s){let r=o2[i];if(r){Gn===0&&(s=Math.ceil(s*.6));for(let a=0;a<s;a++){er.length>420&&er.shift();let o=Math.random()*Math.PI*2,l=r.v*(.3+Math.random()*.8);er.push({k:r,x:n+ze(-.5,.5),y:e,z:-t,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.6,vy:r.up*(.4+Math.random()*.8),t:0,life:r.life*(.6+Math.random()*.6),c:wt(r.c),s:r.sz?ze(...r.sz):1,r:Math.random()*6,vr:ze(-9,9)})}}}function l2(n,e){for(let t=er.length-1;t>=0;t--){let i=er[t],s=i.k;if(i.t+=n,i.t>i.life){er.splice(t,1);continue}i.vy-=s.g*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=(i.vz+e*(s.n==="m"?.55:.3))*n,i.y<.06&&(i.y=.06,i.vy*=-.3,i.vx*=.7),i.r+=i.vr*n;let r=i.t/i.life;if(s.n==="s")jd.put(i.x,i.y,i.z,i.s*(1.6-r),0,kt.set(i.c).multiplyScalar(1.6*(1-r)));else if(s.n==="m")Yd.put(i.x,i.y,i.z,i.s*(1+r*(s.grow||1))*(r>.7?(1-r)/.3:1),0,i.c,0,i.r*.2);else{let a=s.box,o=r>.8?(1-r)/.2:1;Zd.put(i.x,i.y,i.z,a[0]*o,i.r,i.c,i.r*1.3,i.r*.7,a[1]*o,a[2]*o)}}}var Xs=new Map;function c2(n){let e=JSON.stringify(n),t=Xs.get(e);if(!t&&(t=ug(n),Xs.set(e,t),Xs.size>24)){let i=Xs.keys().next().value;Xs.get(i).dispose(),Xs.delete(i)}return t}var rl=0;function pg(n,e,t,i,s,r,a=0){let o=ul[rl];o||(o=ul[rl]=new en(new di(1,1),new ai({toneMapped:!1})),o.frustumCulled=!1,wn.add(o)),rl++;let l=c2(n);if(o.material.map!==l){let f=!!o.material.map;o.material.map=l,f||(o.material.needsUpdate=!0)}let c=n.kind==="vms"?1:.96-.18*at.lights*(1-at.tun);o.material.color.setRGB(c,c,c),o.position.set(e,t,i),o.scale.set(s,r,1),o.rotation.y=a,o.visible=!0}function Qd(){for(let n of Xs.values())n.dispose();Xs.clear();for(let n of u.bridges||[])n.sign=null;for(let n of ul)n.material.map=null,n.material.needsUpdate=!0}function Da(){if(!Ht)return;let n=Ht.domElement;Rn=n.clientWidth||innerWidth,Cn=n.clientHeight||innerHeight,Bd=Math.min(devicePixelRatio||1,[1,1.5,2][Gn]),Ht.setPixelRatio(Bd),Ht.setSize(Rn,Cn,!1),Ut.aspect=Rn/Cn,Ut.updateProjectionMatrix()}function ch(n){bg=n,il=Vd=0,Ra=21.5,Li("normal"),js=-4e3,oh=0,Ag(n==="low"?0:n==="medium"?1:2)}function Ag(n){if(Gn=n,!Ht)return;let e=n>0;In.castShadow=e;let t=n===2?2048:1024;In.shadow.mapSize.x!==t&&(In.shadow.mapSize.set(t,t),In.shadow.map&&(In.shadow.map.dispose(),In.shadow.map=null)),Da()}var sh="normal",mg=0,js=-4e3,Gd=0,Hd=0,Ko=0,gg=2,oh=0,il=0,Vd=0,Ra=21.5;function Li(n,e){sh=n,Gd=Hd=0,js=0,e!==void 0&&(js=-600,oh=0,Ag(e))}function u2(){let n=performance.now(),e=n-mg;if(mg=n,bg!=="auto"||e>500||e<=0||(js+=e,js<0))return;Gd+=e,Hd++;let t=Gd/Hd;if(sh==="hausse"&&js>1e3&&t>Ko*1.35)return il++,Li("normal",Gn-1);js<3e3||(sh==="baisse"?t<Ko*.86?Li("normal"):Gn>0?Li("baisse",Gn-1):t<48?(Ra=Math.max(Ra,t*1.3),Li("normal",gg)):Li("normal"):sh==="hausse"?t>Ko*1.15+1?(il++,Li("normal",Gn-1)):(Ra=Math.max(Ra,t*1.3),Li("normal")):(oh+=js,t>Ra&&Gn>0?(Ko=t,gg=Gn,Li("baisse",Gn-1)):Gn<2&&il<2&&Vd<5&&t<48&&oh>12e3*(1+2*il)?(Ko=t,Vd++,Li("hausse",Gn+1)):Li("normal")))}var dn={x:0,y:6,z:3,px:0,py:1,pz:-26,fov:0,roll:0},ct=0,al=[],nh=0,tr=n=>-(n-u.pos);function Sn(n,e,t,i,s=1){Na.put(n,.03,e,t*1.5,0,null,0,0,1,i*1.35)}var hl=["car0","car1","car2","car3"];function Zs(n,e,t,i,s,r){let a=at.lights;if(a<.1&&!r)return;let o=s?1.25*a:.55*a+(r?.75:0),l=s?[1,.92,.74]:[1,.12,.08];for(let c of[-1,1])jt.put(n+c*t,i,e+.06,(s?1.9:1.15)*(.7+.5*o),0,kt.setRGB(l[0]*o,l[1]*o,l[2]*o)),Gt.wet&&Gn>0&&lh.put(n+c*t,.05,e+2.4,.8,0,kt.setRGB(l[0]*o*.5*Gt.wet,l[1]*o*.5*Gt.wet,l[2]*o*.5*Gt.wet),0,0,1,6.5)}function ep(n){if(!Ht)return;ct+=n,u2();let e=u.player,t=u.pos||0,i=bn(),s=u.mode==="play",r=at.mode==="garage",a=t+10;ni.x=a*Rr%(Math.PI*2),ni.y=(a*ol+1.3)%(Math.PI*2),ni.z=a*zd%(Math.PI*2),ni.w=Math.min(9,1.5+bi.uHill.value*5.5),Qs.x=Math.cos(ni.x),Qs.y=Math.cos(ni.y),Qs.z=Math.cos(ni.z);let o=Math.atan(KM(a));at.tun+=((u.tunnel?1:0)-at.tun)*Math.min(1,n*3.5);let l=at.tun,c=at.lights=Math.max(Gt.lights,l*.9),f=u.fog||0;sl.color.set(Gt.amb),sl.groundColor.set(Gt.gnd),sl.intensity=Gt.ambI*(1-.5*l),In.color.set(Gt.key).lerp(ah(Sg),.28),In.intensity=Gt.keyI*(1-l)*(1-.5*f);let p=Gt.sun?(Gt.sun.x-.5)*2:.3;In.position.set(cn(p,-.55,.55)*52,62,-12),In.target.position.set(0,0,-30),Pa.value.set(p*.7,.55,-.6).normalize();let d=70,h=325;wn.fog.near=d*(1-f)+8*f,wn.fog.far=h*(1-f)+62*f,Gt.rain&&(wn.fog.near*=.55,wn.fog.far*=.86),Ni.value.x=e.x,Ni.value.y=c,Ni.value.z=t%960,Ni.value.w=(Gt.wet||0)*(1-l),bi.uSmooth.value=u.smoothFrom===void 0?1e6:u.smoothFrom-t,bi.uTime.value=ct%10,qs.rotation.y=o+ct*6e-4,$s.rotation.y=-Math.PI/2+o,qs.position.set(Ut.position.x,0,Ut.position.z),$s.position.copy(qs.position),$s.visible=l<.8,rl=0,bi.uHill.value=at.mode==="aire"?0:Tg;let v=Math.floor((t-14)/8);for(let w=0;w<30;w++){let g=(v+w)*8,S=tr(g);if(S<-230)break;be("post",7.86,0,S),S>-120&&be("post",-8.05,0,S)}let M=Math.floor((t-60)/48);for(let w=0;w<8;w++){let g=(M+w)*48+24,S=tr(g);if(!(S>14)&&!(p2(g)||at.mode==="aire"&&S>-20)&&(be("lamp",-8.8,0,S),c>.3)){let E=c*1.1;for(let I of[-1,1])jt.put(-8.8+I*2.6,9.9,S+.3,3.2,0,kt.setRGB(1*E,.7*E,.38*E))}}let x=Math.floor((t-14)/100);for(let w=0;w<4;w++)be("km",8.9,0,tr((x+w)*100));m2(),at.mode==="aire"?d2(n):(x2(),v2(),b2(n),_2(),y2(n,r));for(let w=al.length-1;w>=0;w--){let g=al[w];g.t+=n;let S=g.t/1.15;if(S>1.5){al.splice(w,1);continue}let E=Math.min(1,S);be("hen",g.x+(Ut.position.x*.9+.2-g.x)*E,.8+Math.sin(E*1.9)*4.9-(S>1?(S-1)*9:0),g.z+(Ut.position.z-2.6-g.z)*E*E,.9+.1*E,Math.sin(g.t*9)*.5,null,-.25+Math.sin(g.t*13)*.3,Math.sin(g.t*11)*.35+g.t*(S>1?4:0)),Math.random()<n*26&&pn(g.x+(Ut.position.x-g.x)*E,2+E*2.5,-(g.z+(Ut.position.z-3-g.z)*E*E),"feather",1)}let m=s||u.mode==="title"||u.mode==="dying"?s?Fi():20:0;Gt.rain&&m&&Gn>0&&!l&&Math.random()<n*30&&pn(e.x+(Math.random()<.5?-.7:.7),.2,10-.4,"spray",1),u.lives===1&&s&&Math.random()<n*9&&pn(e.x,1.1,13,"smoke",1),l2(n,m),Ta.visible=!!Gt.rain&&l<.5,Ta.visible&&(Ta.material.uniforms.t.value=ct%1e3,Ta.material.uniforms.v.value=m,Ta.material.uniforms.a.value=.42*(1-l));let b=s&&(u.gear===2||u.fly>0)&&!u.stop;Ar.material.uniforms.a.value+=((b?u.fly>0?.7:.34:0)-Ar.material.uniforms.a.value)*Math.min(1,n*4),Ar.visible=Ar.material.uniforms.a.value>.02,Ar.material.uniforms.t.value=ct%1e3,Ar.material.uniforms.v.value=Math.max(20,m*1.4),Ys.material.uniforms.a.value=Math.min(.85,(u.flash||0)*2.4),Ys.visible=u.flash>0,at.calm&&(u.flash=0,u.shake=Math.min(u.shake||0,.1),Ys.visible=!1),h2(n,r,m);for(let w in cl)cl[w].flush();jt.flush(),Na.flush(),lh.flush(),Yd.flush(),jd.flush(),Zd.flush();for(let w=rl;w<ul.length;w++)ul[w].visible=!1;Ht.render(wn,Ut)}function h2(n,e,t){let i=u.player,s=Rn/Cn<.8,r=Math.min(1,n*7),a=u.shake||0,o=i.lift||0;if(e){at.orbit+=n*.35;let M=at.orbit,x=s?9.6:8.4,m=i.x,b=-10-1.8;Ut.position.set(m+Math.sin(M)*x,2.7,b+Math.cos(M)*x),Ut.fov=s?56:36,Ut.setViewOffset(Rn,Cn,s?0:Rn*.16,Cn*(s?.16:0),Rn,Cn),Ut.lookAt(m,1.15,b),Ut.updateProjectionMatrix(),dn.fov=0;return}if(at.mode==="aire"){Ut.position.set(Js+4.3,.03+1.9,Ks+2.7),Ut.fov=s?50:32,Ut.setViewOffset(Rn,Cn,s?0:Rn*.17,s?Cn*.2:0,Rn,Cn),Ut.lookAt(Js-.3,.03+1.12,Ks-.1),Ut.updateProjectionMatrix();return}let l=u.mode==="title",c=i.x*(s?.74:.5),f=(s?6.6:4.7)+o*2.6*(1-at.tun)-at.tun*.9-(l?1.2:0),p=s?-1.3:-.6;dn.x+=(c-dn.x)*r,dn.y+=(f-dn.y)*Math.min(1,n*4),dn.z+=(p-dn.z)*r,dn.roll+=(-(i.vx||0)*.0035-dn.roll)*Math.min(1,n*5);let d=u.mode==="play"?[0,2.5,9][u.gear]+(u.fly>0?9:0)-6*Math.min(1,u.drag||0):2.5;dn.fov+=(d-dn.fov)*Math.min(1,n*3);let h=(s?58:0)+(s?dn.fov:0),v=s?Bu.radToDeg(2*Math.atan(Math.tan(Bu.degToRad(h/2))/(Rn/Cn))):52+dn.fov*.8;v=Math.min(v,104),Ut.fov=v,Ut.position.set(dn.x+(a?ze(-1,1)*a*.45:0),dn.y+(a?ze(-1,1)*a*.4:0)+(t>30?Math.sin(ct*31)*.012:0),dn.z),La.setFromEuler(_g.set(s?-.262-o*.05:-.17-o*.06,0,dn.roll)),Ut.quaternion.copy(La),Ut.setViewOffset(Rn,Cn,(l||at.banner)&&!s?-Rn*(at.banner?.19:-.17):0,s?-Cn*.04:0,Rn,Cn),Ut.updateProjectionMatrix()}var Ws=0,Fd=new L,f2=new L(0,1,0),Js=15.4,Ks=-14,Wd={t:0,drink:0};function Od(n,e,t,i){let s=Math.cos(i),r=Math.sin(i);return[Js+n*s+t*r,e,Ks-n*r+t*s]}function ih(n,e){be("limb",n[0],n[1],n[2],1);let t=cl.limb,i=t.n-1;Fd.set(e[0]-n[0],e[1]-n[1],e[2]-n[2]);let s=Fd.length();La.setFromUnitVectors(f2,Fd.normalize()),rh.compose(yg.set(...n),La,Mg.set(1,s,1)),rh.toArray(t.mesh.instanceMatrix.array,i*16)}function d2(n){Ws+=n;let e=.03,t=1.05,i=Ws%4.6/4.6,s=i<.5?0:i<.6?(i-.5)*10:i<.82?1:i<.92?1-(i-.82)*10:0,r=s*s*(3-2*s);Wd.t=Ws,Wd.drink=r,be("guyset",Js,e,Ks,1,t),be("tree",Js-1.5,e-.1,Ks-6.5,1.35,2),be("tree",Js+6,e-.1,Ks-9,1.6,1),be("bush",Js-5,e-.1,Ks-3.4,1.1,1);let a=Od(0,e,-.62,t),o=Math.sin(Ws*1.6)*.006;be("guybody",a[0],a[1]+o,a[2],1,t);let l=Od(0,e+1.24+o,-.62,t);be("guyhead",l[0],l[1],l[2],1,t+(1-r)*Math.sin(Ws*.7)*.45,null,-.42*r+(1-r)*Math.sin(Ws*.9)*.05);let c=(m,b,w)=>Od(m,e+b,w-.62,t),f=c(.29,1.13,0),p=[.05,1.3,.3],d=[.36,.9,.52],h=d.map((m,b)=>m+(p[b]-m)*r),v=c((.29+h[0])/2+.16,(1.13+h[1])/2-.12-.06*r,h[2]/2+.02),M=c(...h);ih(f,v),ih(v,M),ih(c(-.29,1.13,0),c(-.42,.86,.2)),ih(c(-.42,.86,.2),c(-.24,.84,.56));let x=c(h[0],h[1]-.07,h[2]+.05);be("can",x[0],x[1],x[2],1,t,null,-1.35*r),Na.put(Js,e+.04,Ks,4,0,null,0,0,1,3);for(let m=0;m<7;m++){let b=21+m*7%5*2.4,w=26-(Ws*b+m*47)%260,g=m%3;be(m===4?"truck":hl[m%4],ut[g],0,w-30,1,0,["#d9423f","#3f7fc4","#f0f0ec","#e6b045","#3f9a5d","#2c3038","#dd6a34"][m]),Sn(ut[g],w-32,2,4),Zs(ut[g],w-30,.62,.74,!1);let S=-170+(Ws*(b+6)+m*39)%230;be(m===2?"van":hl[(m+1)%4],Nh[g],0,S,1,Math.PI,["#f2f2ee","#7d3f86","#d9423f","#9aa3b0","#2f74c4","#eeb43a","#1f8f95"][m])}}var p2=n=>(u.bridges||[]).some(e=>e.kind==="tunnel"&&n>e.s-2&&n<e.s+e.len+2);function m2(){for(let n of u.deco){let e=tr(n.s);if(e<-330||at.mode==="aire"&&n.x>0&&e>-34||Gn===0&&e<-200)continue;let t=i2(n.x,u.pos%960-e),i=n.seed||0,s=n.x<-8;switch(n.kind){case"house":be("house",n.x,t-.2,e,.95+n.sc*.12,(s?Math.PI:0)+(i%1-.5)*.3,["#b8583f","#a5523c","#e9ddc6","#c9795a","#f0e6d2"][Math.floor(i%5)]);break;case"tower":be("tower",n.x,t,e,9+i%5,0,null,0,0,n.h||20,9+i%4);break;case"frit":be("frit",n.x,t,e,1.05,s?Math.PI/2:-Math.PI/2+.9),at.lights>.3&&jt.put(n.x-.9,t+2.1,e+1.2,6,0,kt.setRGB(.8,.55,.25));break;case"turbine":be("turbine",n.x,t,e,1),be("blades",n.x,t+26.3,e+1.4,1,.25,null,0,ct*.9+i);break;case"windmill":be("windmill",n.x,t,e,1.1),be("sails",n.x,t+8.2,e+2.6,1.1,0,null,0,ct*.5+i);break;case"pylon":be("pylon",n.x,t,e,1.2);break;case"aire":be("aire",n.x+3,t+.05,e,1.1,-.35);break;case"cow":be("cow",n.x,t,e,1.05,i);break;case"hay":be("hay",n.x,t,e,1,i);break;default:be(n.kind,n.x,t-.1,e,n.sc*(n.kind==="tree"?1.15:1),i,null,0,Math.sin(ct*1.3+i)*.015,n.sc*(n.kind==="poplar"?1.25:1.1))}}}function g2(n,e,t,i=9){for(let s=0;s<i;s++){let r=-6+(t*97+s*37)%15-0;be("fan",r,e+Math.abs(Math.sin(ct*5+s*1.7))*.16,n+1.9,1,Math.PI*0+(s%3-1)*.3,["#d9423f","#ffd02e","#1d2027","#2f74c4","#f4f1e8"][(s+Math.floor(t*5))%5])}}function x2(){for(let n of u.bridges){let e=tr(n.s);if(!(e<-340&&n.kind!=="tunnel"))switch(n.kind){case"gantry":case"vms":{be("gantry",0,0,e);let t=n.sign||(n.sign=wg(n));if(t.kind==="border")be("signback",0,6.3,e+.42,1.06,0,null,0,0,1.55,1),pg(t,0,8.55,e+.56,9.6,4.2);else{let s=t.kind==="vms"?9.6:9.4,r=t.kind==="vms"?-1.4:.4;be("signback",r,6.75,e+.42,1.03),pg(t,r,8.2,e+.56,s,2.7)}break}case"bridge":if(be("bridge",0,0,e),n.tag&&be("tag",-3,0,e),n.folk){let t=Math.sin(ct*6),i=n.folk,s={gilles:4,moussis:4,stilts:2,giants:1,dragon:1,manneken:1,tchantches:2,brabo:1}[i];for(let r=0;r<s;r++)be(i,n.fx+(r-(s-1)/2)*3.1,7.6+Math.abs(Math.sin(ct*5+r*1.3))*.22,e+1.2,i==="dragon"?1.5:1.7,i==="dragon"?0:Math.sin(ct*2+r)*.25,null,0,t*.05*(r%2?1:-1));g2(e,7.55,n.s%7),Math.random()<.06&&pn(n.fx+ze(0,10),10,-e,"confetti",2)}break;case"tunnel":{let t=Math.ceil(n.len/20);for(let i=0;i<t;i++){let s=e-i*20;if(!(s<-330||s>34)&&(be("tunnel",0,0,s),s>-140))for(let r=0;r<4;r++)for(let a of[-3.6,3.6])jt.put(a,7.1,s-2.5-r*5,1.9,0,kt.setRGB(.5,.42,.28))}be("portal",0,0,e);break}case"toll":be("tollroof",0,0,e);for(let t=0;t<4;t++){let i=t===n.open;be(i?"arrow":"cross",ut[t],7,e+3.7,1.1),jt.put(ut[t],7,e+3.9,2.6,0,i?kt.setRGB(.1,.6,.25):kt.setRGB(.6,.1,.08)),i?be("arm",ut[t]-1.4,1.1,e+.2,1.05,0,null,0,1.35):be("arm",ut[t],0,e+.2,1.05)}break}}}function v2(){for(let e of u.opp){let t=tr(e.s),i=Nh[e.lane];t<-330||(be(e.van?"van":hl[(e.s*7|0)&0],i,0,t,1,Math.PI,e.color),t>-90&&Sn(i,t+2,2,4),Zs(i,t+.1,.62,.72,!0))}let n=u.amb;if(n&&n.warn<=0){let e=tr(n.s),t=Math.floor(ct*7)%2;be("ambulance",n.x,0,e,1),Sn(n.x,e-2.7,2.2,5.6);for(let i of[-1,1]){let s=i>0==!!t?1.6:.15;jt.put(n.x+i*.55,2.55,e,3.4*s,0,kt.setRGB(.15*s,.35*s,1*s)),lh.put(n.x+i*.9,.05,e+1,3.4*s,0,kt.setRGB(.06*s,.14*s,.5*s),0,0,1,7)}}}var xg=2.1;function b2(n){for(let e of u.objs){let t=tr(e.s);if(!(t<-330||t>17)){if(e.ko){let i=e.ko,s=e.type==="car"?hl[e.v]:{bcone:"bcone",baril:"baril",chou:"chou",pepe:"pepe",panne:"car0",speeder:"speeder",truck:"truck",caravan:"car2",tracteur:"tracteur",boar:"boar",velo:"velo",works:"barrier",acc:"car1"}[e.type];s&&be(s,e.x,i.y,t,1,i.r*.6,e.color,i.r*.25,i.r*.5);continue}if(e.bonus){let i=e.type==="item"?e.item:e.type,s=t<-170;if(e.type==="cub"&&s)continue;let r=.55+Math.sin(ct*3.4+e.seed*2)*.12,a=(og[i]||1)*(e.type==="cub"?1:1.2);be(i,e.x,r,t-.6,a,i==="finchantier"?0:kd[i]?Math.sin(ct*xg+e.seed*.5)*.8:ct*xg+e.seed*.5,null,kd[i]||0),t>-90&&(Na.put(e.x,.03,t-.6,1.3,0,null,0,0,1,1.1),e.type!=="cub"&&jt.put(e.x,r+.6,t-.9,4.4+Math.sin(ct*5)*.4,0,kt.setRGB(.5,.4,.14)));continue}switch(e.type){case"car":be(hl[e.v||0],e.x,0,t,1,0,e.color),Sn(e.x,t-1.8,2,4),Zs(e.x,t,.62,.74,!1,e.brake||e.jam);break;case"truck":be(e.choux!==void 0?"chouxtruck":"truck",e.x,0,t,1,0,e.color),Sn(e.x,t-5.3,2.6,11),Zs(e.x,t,.86,.8,!1,e.brake);break;case"pepe":be("pepe",e.x,0,t),Sn(e.x,t-1.7,1.8,3.6),Zs(e.x,t,.55,.7,!1,Math.sin(ct*2)>.3),Math.floor(ct*2.6)%2&&jt.put(e.x+.6,.7,t+.1,1.3,0,kt.setRGB(1,.55,.1));break;case"tracteur":be("tracteur",e.x,0,t,1,0,"#3f8f4a"),Sn(e.x,t-2,2.4,4.4),Math.floor(ct*3)%2&&jt.put(e.x,2.95,t-.7,2.4,0,kt.setRGB(1,.55,.1));break;case"speeder":if(e.warn>0||e.dead)break;be("speeder",e.x,0,t,1,0,e.color),Sn(e.x,t-2.2,2,4.6),Zs(e.x,t,.7,.76,!1,e.cutT>0),e.right!==void 0&&Math.floor(ct*10)%2&&jt.put(e.x,.7,t-4.6,2.4,0,kt.setRGB(.9,.9,1));break;case"caravan":be("caravan",e.x,0,t,1,Math.cos(u.t*1.4+e.ph)*.05,e.color),Sn(e.x,t-4.6,2.4,9.4),Zs(e.x,t,.9,.88,!1,!1);break;case"convoi":if(be("convoi",e.x,0,t),Sn(e.x,t-6.5,5.6,14),Math.floor(ct*4)%2)for(let i of[-1,1])jt.put(e.x+i*2.3,1.3,t-.3,2.6,0,kt.setRGB(1,.55,.1));break;case"hole":be("hole",e.x,0,t,1.05,e.seed||0);break;case"ice":be("ice",e.x,0,t);break;case"works":{be("worksign",e.x+(e.lane?-1.3:1.3),0,t+5,1.05),be("barrier",e.x,0,t-.2,1.1),be("barrier",e.x,0,t-e.l,1.1);for(let s=0;s<e.l;s+=4.2)for(let r of[-1,1])be("cone",e.x+r*1.45,0,t-s-1);e.l>32&&be("digger",e.x,0,t-e.l*.5,.82,.12);let i=2+(e.seed>.5?1:0);for(let s=0;s<i;s++)be("worker",e.x-.7+s*.7,0,t-6-s*1.1,1.05,.5-s*.5);if(Math.floor(ct*3+e.seed*2)%2)for(let s of[-1,1])jt.put(e.x+s*1.1,1.36,t,1.8,0,kt.setRGB(1,.5,.08));break}case"acc":be("car1",e.x-.4,0,t-.4,1,.5,e.c1,0,.03),be("car0",e.x+.5,.12,t-4.6,1,-2.2,e.c2,0,-.12),Sn(e.x,t-3.4,3.4,7),be("triangle",e.x,0,t+5),Math.floor(ct*2.4)%2&&jt.put(e.x-.9,.8,t+.2,1.6,0,kt.setRGB(1,.5,.08)),t>-120&&Math.random()<n*7&&pn(e.x,1.2,-t+3.6,"smoke",1);break;case"panne":if(be("car2",e.x+.2,0,t,1,.06,e.color),Sn(e.x,t-1.8,2,4),be("triangle",e.x,0,t+7),be("panneman",e.x+1.6,0,t-1,1,-.6),Math.floor(ct*2.2)%2)for(let i of[-1,1])jt.put(e.x+i*.75,.75,t+.1,1.5,0,kt.setRGB(1,.55,.1));break;case"boar":be("boar",e.x,Math.abs(Math.sin(ct*14))*.13*(e.moving?1:0),t-.7,1.15,e.dir>0?Math.PI:0),Sn(e.x,t-.7,2,1.2);break;case"chou":be("chou",e.x,0,t,1,0,null),Sn(e.x,t-.5,1,1);break;case"baril":be("baril",e.x,0,t,1.1),Sn(e.x,t-.5,1,1);break;case"bcone":be("bcone",e.x,0,t,1),Sn(e.x,t-.5,1.1,1.1);break;case"velo":be("velo",e.x,0,t,1.05,0,e.color,0,Math.sin(ct*5+e.seed)*.05),Sn(e.x,t-.9,.8,1.9);break;case"police":if(be("police",e.x,0,t,1,-.3,"#f4f6fa"),u.mode==="play"){let i=Math.floor(ct*6)%2;jt.put(e.x+(i?.3:-.3),1.6,t-1.5,2,0,kt.setRGB(.15,.35,1))}break;case"cam":be("cam",e.x,0,t,1.25,.25),!e.checked&&Math.floor(ct*4)%2&&jt.put(e.x-.1,1.5,t+.2,2,0,kt.setRGB(1,.1,.06));break;case"jamsign":be("jamsign",e.x,0,t,1.15,.12);break}}}}function _2(){let n=u.boss;if(!n)return;let e=-(n.off+10),t=ct,i=1-n.hp/n.max,s=n.hitT>0&&Math.floor(t*24)%2,r=Math.sin(t*9)*.05,a=n.st==="dead";be("boss",n.x,r,e,1.12,0,s?"#ffffff":"#fff",0,a?.12*Math.sin(t*20):0),Sn(n.x,e-4,8,9);let o=a?"#444":n.st==="warn"||n.st==="charge"?"#ff2a1a":i>.5?"#ff7a1f":"#ffe27a";for(let l of[-1,1]){let c=n.x+l*1.15*1.12,f=3.85*1.12+r,p=e-2.02*1.12;be("bosseye",c,f,p,1.05,0,null),a||jt.put(c,f,p+.3,3.6+(n.st==="warn"?Math.sin(t*22)*1.2:0),0,kt.set(o).multiplyScalar(1.1)),be("bossarm",n.x+l*3.3,3.6+r,e-1.6,1.05,l*(-.15+Math.sin(t*2.4+l)*.12),null,.1+Math.sin(t*3.1+l*1.4)*.28-(n.st==="warn"?.5:0),0),Math.floor(t*5+l)%2&&jt.put(n.x+l*2.46,3.95,e-1.4,3.2,0,kt.setRGB(1,.5,.08))}Math.random()<.35&&pn(n.x+(Math.random()<.5?-1.9:1.9),7.2,n.off+10+5.6,"smoke",1),i>.5&&Math.random()<.2&&pn(n.x+ze(-2,2),3.5,n.off+10+2,"spark",2)}function y2(n,e){let t=u.player,i="p_"+at.vehicle;u.mode==="dying"?nh=Math.min(1,nh+n*1.4):nh=0;let s=t.inv>0&&u.star<=0&&Math.floor(ct*14)%2===0&&u.mode==="play",r=t.lift*5.4+Math.sin(ct*4)*.16*t.lift,a=Math.sin(cn(t.hop,0,1)*Math.PI)*.75,o=u.mode==="play"||u.mode==="title"?Math.sin(ct*47)*.012+Math.sin(ct*13.3)*.012:0,l=-cn((t.vx||0)*.026,-.36,.36)+nh*1.9+(u.lock>0?Math.sin(ct*16)*.4*u.lock:0),c=cn((t.vx||0)*.012,-.17,.17),f=-t.lift*.1+a*.18+(u.drag>0?-.05*u.drag:0);s||be(i,t.x,r+a+o+(at.vehicle==="cuistax"?.04:0),-10,1.06,l,u.star>0?kt.setHSL(ct*1.6%1,.85,.6).clone():at.paint,f,c);let p=1-t.lift*.55;if(Na.put(t.x,.035,-10-1.8,3*p,l,null,0,0,1,5*p),!e){if(!s&&(Zs(t.x,-10+.1,at.vehicle==="titine"?.6:.7,.74+r+a,!1,u.drag>.2||(u.brakeT||0)>0),t.lift>.1))for(let d of[-1,1])jt.put(t.x+d*.42,.5+r,-10+.5,2.4+Math.random()*.9,0,kt.setRGB(1.3,.6,.2)),jt.put(t.x+d*.42,.3+r,-10+1.3,1.6+Math.random(),0,kt.setRGB(.9,.3,.1)),Math.random()<n*30&&pn(t.x+d*.42,.3+r,9,"spark",1);u.star>0&&jt.put(t.x,1.2+r,-10-1.4,9+Math.sin(ct*12),0,kt.setHSL(ct*1.6%1,.8,.3)),u.mayo>0&&jt.put(t.x,1+r,-10-1.4,8.5,0,kt.setRGB(.42,.38,.2)),u.gear===2&&u.mode==="play"&&!u.fly&&Math.random()<n*8&&pn(t.x+ze(-.6,.6),.15,10-.5,Gt.wet?"spray":"dust",1)}}Lt("theme",Kd);Lt("burst",pn);Lt("hen",(n,e)=>{al.push({x:n,z:-e,t:0}),pn(n,1,e,"feather",22)});Lt("reset",()=>{er.length=0,al.length=0,dn.x=0});Lt("dying",()=>{pn(u.player.x,1.2,12,"smoke",24),pn(u.player.x,1.2,12,"glass",24)});Lt("checkpoint",()=>{pn(-4,7,24,"confetti",24),pn(4,7,24,"confetti",24)});function M2(n,e=192,t={}){let i=new aa,s=Ud(n);s.computeBoundingBox();let r=s.boundingBox,a=r.getCenter(new L),o=r.getSize(new L),l=new oa(s,ll,1);l.setMatrixAt(0,new _t().makeRotationY(t.ry===void 0?.6:t.ry).multiply(new _t().makeTranslation(-a.x,-a.y,-a.z))),l.setColorAt(0,new $e(t.color||"#ffffff")),l.frustumCulled=!1,i.add(l),i.add(new fa("#ffffff","#9a8f86",2.4));let c=new da("#fff4de",3);c.position.set(-2,4,4),i.add(c);let f=(t.r||.5*Math.hypot(o.x,o.y,o.z))*1.02,p=new Os(-f,f,f,-f,.1,100),d=t.el===void 0?.32:t.el;p.position.set(0,Math.sin(d)*30,Math.cos(d)*30);let h=[ni.w,Ni.value.y,Ni.value.w,{...ni}];Object.assign(ni,{x:0,y:0,z:0,w:0});let v={...Qs};Object.assign(Qs,{x:1,y:1,z:1}),l.position.z=-10,p.position.z+=-10,p.lookAt(0,0,-10),Ni.value.y=0,Ni.value.w=0;let M=Pa.value.clone();Pa.value.set(-.4,.7,.5).normalize();let x=Ca.value.clone(),m=Ia.value.clone();Ca.value.set("#bcd9f2"),Ia.value.set("#6b6258");let b=Rn,w=Cn;Ht.setPixelRatio(1),Ht.setSize(e,e,!1),Ht.setClearColor(0,0);let g=document.createElement("canvas");g.width=g.height=e;let S=new kn(e,e,{samples:4});Ht.setRenderTarget(S),Ht.clear(),Ht.render(i,p);let E=new Uint8Array(e*e*4);Ht.readRenderTargetPixels(S,0,0,e,e,E),Ht.setRenderTarget(null),S.dispose();let I=new ImageData(e,e),y=R=>(R=R/255*1.02,255*(R<=.0031308?R*12.92:1.055*Math.pow(R,1/2.4)-.055));for(let R=0;R<e;R++)for(let P=0;P<e;P++){let N=(R*e+P)*4,O=((e-1-R)*e+P)*4,H=E[O+3];for(let U=0;U<3;U++)I.data[N+U]=y(H?Math.min(255,E[O+U]*255/H):0);I.data[N+3]=H}return g.getContext("2d").putImageData(I,0,0),Object.assign(ni,h[3]),Object.assign(Qs,v),Ni.value.y=h[1],Ni.value.w=h[2],Pa.value.copy(M),Ca.value.copy(x),Ia.value.copy(m),Rn=b,Cn=w,Da(),g}var S2={get cam(){return Ut},get R3(){return Ht},camS:dn,parts:er,get info(){return{lvlQ:Gn,dpr:Bd,calls:Ht.info.render.calls,tris:Ht.info.render.triangles}}},Qo=new L;function tp(n,e,t){if(!Ht)return[0,0];let i=t-u.pos-10;return Qo.set(n,e,-(t-u.pos)),Qo.x+=qd*(Math.sin(ni.x+i*Rr)-Math.sin(ni.x)-i*Rr*Qs.x),Qo.project(Ut),[(Qo.x*.5+.5)*Rn,(-Qo.y*.5+.5)*Cn]}var np=()=>Gt.g,ip=()=>Lr[u.theme].grass;var Up={};El(Up,{L:()=>B,MAIL:()=>qg,SITE:()=>$g,VERSION:()=>Xg,WHO:()=>dp,applyCar:()=>yl,brP:()=>H2,dev:()=>V2,hudShot:()=>G2,loop:()=>Np,opaque:()=>P2,pause:()=>or,preload:()=>nx,setLang:()=>Th,start:()=>Dp,step:()=>lx,toast:()=>es});var ph={};El(ph,{D:()=>mn,endlessOpen:()=>dh,load:()=>rp,nStars:()=>fh,open:()=>Qi,save:()=>Hn,starKey:()=>hh,starsOf:()=>Ki,totalStars:()=>fl,wipe:()=>ap});var Rg="br2",sp=()=>({v:2,lang:null,music:.7,sound:.9,vib:!0,quality:"auto",calm:!1,buttons:!1,tut:!1,cubs:0,best:0,bestEndless:0,stars:{},score:{},cars:["titine"],car:"titine",paint:{},folk:[],words:[],seenStorm:!1}),mn=sp();function rp(){try{let n=JSON.parse(localStorage.getItem(Rg)||"null");n&&n.v===2?mn={...sp(),...n}:(mn.best=+(localStorage.getItem("br_best")||0)||0,localStorage.getItem("br_vib")==="0"&&(mn.vib=!1))}catch{}ui.some(n=>n.id===mn.car)||(mn.car="titine")}function Hn(){try{localStorage.setItem(Rg,JSON.stringify(mn))}catch{}}function ap(){let n={lang:mn.lang,music:mn.music,sound:mn.sound,vib:mn.vib,quality:mn.quality,calm:mn.calm,buttons:mn.buttons};mn={...sp(),...n},Hn()}var hh=(n,e)=>e+"-"+n,Ki=(n,e)=>mn.stars[hh(n,e)]||[0,0,0],fh=n=>n[0]+n[1]+n[2],fl=()=>Object.values(mn.stars).reduce((n,e)=>n+fh(e),0),Qi=(n,e)=>e===0?n===0||Ki(n-1,0)[0]>0:Ki(Ln.length-1,0)[0]>0&&(n===0||Ki(n-1,1)[0]>0),dh=()=>Ki(2,0)[0]>0;var mh={route:60,boss:21.3333,kermesse:18.9474,accueil:30},xt,dl,gh,ka,Cr,Ua,xh={},nr=null,cp=null,vh,Fa={m:.7,f:.9},Pg=1,st={},Cg=0,op=0;function ir(){if(!xt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;xt=new n({latencyHint:"interactive"}),w2()}xt.state!=="running"&&xt.resume().catch(()=>{})}function hp(){xt&&xt.suspend().catch(()=>{})}function bh(){xt&&xt.resume().catch(()=>{})}function pl(n,e){if(Fa={m:n,f:e},!xt)return;let t=xt.currentTime;gh.gain.setTargetAtTime(n*n*.5*Pg,t,.08),ka.gain.setTargetAtTime(e*e*.9,t,.05),Cr.gain.setTargetAtTime(e*e*.9,t,.05)}function sr(n){Pg=n?.4:1,xt&&(pl(Fa.m,Fa.f),Ua.frequency.setTargetAtTime(n?700:19e3,xt.currentTime,.12))}function w2(){let n=xt,e=n.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=6,e.connect(n.destination),dl=n.createGain(),dl.connect(e),Ua=n.createBiquadFilter(),Ua.type="lowpass",Ua.frequency.value=19e3,Ua.connect(dl),gh=n.createGain(),gh.connect(Ua),ka=n.createGain(),ka.connect(dl),Cr=n.createGain(),Cr.connect(dl),pl(Fa.m,Fa.f),vh=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let t=vh.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;A2();for(let i of["accueil","route","gagne","perdu","kermesse","boss"])E2(i);document.addEventListener("visibilitychange",()=>document.hidden?hp():bh())}async function E2(n){try{let e=await fetch("audio/"+n+".mp3"),t=await e.arrayBuffer();xh[n]=await xt.decodeAudioData(t),cp===n&&gn(n,!0)}catch{}}function gn(n,e){if(cp===n&&!e||(cp=n,!xt))return;let t=xt.currentTime;if(nr&&(nr.n!==n||!n)){let r=nr;nr=null,r.g.gain.cancelScheduledValues(t),r.g.gain.setTargetAtTime(0,t,.16),r.s.stop(t+1.2)}if(!n||!xh[n]||nr)return;let i=xt.createBufferSource(),s=xt.createGain();i.buffer=xh[n],mh[n]&&(i.loop=!0,i.loopStart=.3,i.loopEnd=.3+mh[n]),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(1,t+(mh[n]?.5:.03)),i.connect(s).connect(gh),i.start(t,mh[n]?.3:0),nr={n,s:i,g:s}}function Ye(n,e,t={}){let i=xt.currentTime+(t.t||0),s=xt.createOscillator(),r=xt.createGain();s.type=t.type||"sine",s.frequency.setValueAtTime(n,i),t.to&&s.frequency.exponentialRampToValueAtTime(t.to,i+e*(t.k||1));let a=t.v===void 0?.3:t.v;r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(a,i+(t.a||.005)),t.hold&&r.gain.setValueAtTime(a,i+e*.7),r.gain.exponentialRampToValueAtTime(1e-4,i+e);let o=s;if(t.lp){let l=xt.createBiquadFilter();l.type="lowpass",l.frequency.value=t.lp,o.connect(l),o=l}if(o.connect(r),t.pan&&xt.createStereoPanner){let l=xt.createStereoPanner();l.pan.value=t.pan,r.connect(l).connect(ka)}else r.connect(ka);return s.start(i),s.stop(i+e+.05),s}function Ft(n,e={}){let t=xt.currentTime+(e.t||0),i=xt.createBufferSource(),s=xt.createGain(),r=xt.createBiquadFilter();i.buffer=vh,i.loop=!0,r.type=e.type||"bandpass",r.Q.value=e.q||.8,r.frequency.setValueAtTime(e.f||1e3,t),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,t+n);let a=e.v===void 0?.3:e.v;s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(a,t+(e.a||.004)),s.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(r).connect(s).connect(ka),i.start(t,Math.random()*1.5),i.stop(t+n+.05)}var T2=[0,2,4,7,9,12,14,16,19,21,24],up={coin(){let n=performance.now();op=n-Cg<520?Math.min(op+1,10):0,Cg=n;let e=587*Math.pow(2,T2[op]/12);Ye(e*.5,.07,{type:"triangle",v:.2,to:e}),Ye(e,.16,{v:.22,t:.03}),Ye(e*2,.1,{v:.07,t:.035})},power(){[0,4,7,12,16].forEach((n,e)=>Ye(523*Math.pow(2,n/12),.22,{type:"triangle",v:.2,t:e*.055})),Ft(.35,{f:5e3,to:9e3,v:.05})},lane(n){if(Ft(.13,{f:900,to:2200,v:.07,q:1.5}),n)for(let e=0;e<4;e++)Ft(.03,{f:180,v:.35,t:.05+e*.045,q:2})},gear(n){Ft(.05,{f:1400,v:.16}),Ye([150,200,260][n],.14,{type:"sawtooth",v:.1,to:[110,260,380][n],lp:900}),n===2&&Ft(.4,{f:700,to:3200,v:.09,a:.08})},crash(n=1){Ft(.5*n+.1,{f:900,to:220,v:.7*n,q:.5}),Ft(.22,{f:3800,to:1600,v:.35*n,q:.7}),Ye(110,.34,{type:"square",to:38,v:.35*n,lp:600});for(let e=0;e<6;e++)Ye(1200+Math.random()*3200,.12,{type:"triangle",v:.05*n,t:.05+Math.random()*.3})},thump(n=1){Ye(130,.2,{to:42,v:.6*n}),Ft(.09,{f:320,v:.4*n}),Ye(90,.16,{to:40,v:.35*n,t:.13}),n>=1&&up.hen()},hen(){[0,.11,.2].forEach((n,e)=>{Ye(620+e*90,.09,{type:"sawtooth",to:880+e*180,v:.16,t:n+.08,lp:2600})}),Ye(760,.42,{type:"sawtooth",to:1250,k:.35,v:.2,t:.36,lp:3e3}),Ye(1180,.2,{type:"sawtooth",to:620,v:.13,t:.62,lp:2600})},shield(){Ye(330,.3,{type:"triangle",to:990,v:.25}),Ft(.35,{f:2600,v:.2,q:3}),[0,5,9].forEach((n,e)=>Ye(660*Math.pow(2,n/12),.3,{v:.12,t:.05+e*.05}))},storm(){Ft(.9,{f:400,to:4200,v:.5,a:.15,q:.6});for(let n=0;n<12;n++)Ye(300+Math.random()*900,.1,{type:"square",v:.07,t:n*.05,lp:2e3});Ye(70,.7,{to:180,v:.4})},rocket(){Ft(1.5,{f:260,to:1900,v:.5,a:.12,q:.5}),Ye(80,1.2,{type:"sawtooth",to:420,v:.18,lp:900})},land(){Ye(120,.22,{to:45,v:.5}),Ft(.16,{f:700,v:.3}),Ft(.3,{f:2400,v:.12,t:.05})},near(){Ft(.22,{f:1500,to:4200,v:.16,q:1.2}),Ye(988,.1,{type:"triangle",v:.16,t:.03}),Ye(1480,.16,{type:"triangle",v:.16,t:.09})},mult(n){let e=440*Math.pow(2,n*2/12);[0,7,12].forEach((t,i)=>Ye(e*Math.pow(2,t/12),.2,{type:"square",v:.07,t:i*.06,lp:3200}))},checkpoint(){[0,4,7,12].forEach((n,e)=>{Ye(392*Math.pow(2,n/12),.3,{type:"sawtooth",v:.12,t:e*.08,lp:2400})}),Ft(.8,{f:6e3,v:.06,t:.2})},good(){Ye(659,.12,{type:"triangle",v:.22}),Ye(988,.22,{type:"triangle",v:.22,t:.09})},bad(){Ye(220,.18,{type:"square",v:.14,lp:1200}),Ye(165,.3,{type:"square",v:.14,t:.14,lp:1e3})},radar(){Ye(1760,.06,{type:"square",v:.09,lp:4e3})},shutter(){Ft(.03,{f:4500,v:.6}),Ft(.05,{f:2500,v:.4,t:.07}),Ye(3e3,.3,{v:.05,to:6e3})},horn(){for(let n of[349,440])Ye(n,.45,{type:"sawtooth",v:.13,hold:1,lp:1800})},horn2(){for(let n of[0,.2,.4])for(let e of[415,523])Ye(e,.13,{type:"sawtooth",v:.13,t:n,hold:1,lp:2400})},whoosh(){Ft(.8,{f:300,to:1800,v:.35,a:.3,q:.8}),Ye(180,.8,{type:"sawtooth",to:90,v:.12,lp:900})},boar(){for(let n=0;n<3;n++)Ye(120+n*12,.15,{type:"sawtooth",to:70,v:.35,t:n*.17,lp:620})},skid(){Ft(.6,{f:2600,to:1500,v:.24,q:6}),Ye(1500,.5,{type:"sawtooth",to:900,v:.05})},smash(){Ft(.25,{f:1400,to:400,v:.4}),Ye(200,.15,{type:"square",to:70,v:.2,lp:900}),Ye(1320,.15,{type:"triangle",v:.12})},sprint(){[0,0,7].forEach((n,e)=>Ye(523*Math.pow(2,n/12),e===2?.4:.12,{type:"sawtooth",v:.14,t:e*.14,lp:2600}))},beep(){Ye(1100,.11,{type:"square",v:.14,lp:3e3})},drop(){Ye(500,.16,{to:140,v:.18})},bosshit(){Ye(170,.4,{type:"square",to:60,v:.35,lp:900}),Ft(.35,{f:1800,to:500,v:.4});for(let n of[523,1174,1700])Ye(n,.4,{type:"triangle",v:.09})},bossroar(){Ye(70,1.5,{type:"sawtooth",to:48,v:.5,a:.1,lp:500}),Ye(93,1.5,{type:"square",to:60,v:.25,a:.15,lp:420}),Ft(1.4,{f:240,v:.4,a:.2});for(let n of[0,.5,1])Ye(1e3,.22,{type:"square",v:.07,t:n,lp:3e3})},boom(){Ft(1.6,{f:500,to:60,v:.9,q:.4,type:"lowpass"}),Ye(90,1.1,{to:28,v:.7});for(let n=0;n<10;n++)Ye(700+Math.random()*2600,.3,{type:"triangle",v:.05,t:.1+Math.random()*.9})},siren(){},star(){Ye(1047,.1,{type:"triangle",v:.2}),Ye(1568,.35,{type:"triangle",v:.24,t:.08}),Ft(.4,{f:7e3,v:.08,t:.05})},tap(){Ft(.03,{f:2200,v:.14}),Ye(740,.05,{type:"triangle",v:.1})},buy(){[0,4,7,11,12].forEach((n,e)=>Ye(523*Math.pow(2,n/12),.25,{type:"triangle",v:.18,t:e*.07})),Ft(.12,{f:6e3,v:.2}),Ft(.12,{f:7500,v:.2,t:.1})},no(){Ye(196,.2,{type:"square",v:.13,lp:900})},bell(){for(let n of[0,.16])Ye(2093,.4,{v:.14,t:n}),Ye(4186*1.01,.25,{v:.05,t:n})}};function En(n,e){!xt||xt.state!=="running"||Fa.f<=0||!up[n]||up[n](e)}function A2(){let n=xt,e=(r,a,o)=>{let l=n.createOscillator();return l.type=r,l.frequency.value=a,l.connect(o),l.start(),l},t=(r,a)=>{let o=n.createGain();return o.gain.value=r,o.connect(a),o},i=(r,a,o,l)=>{let c=n.createBiquadFilter();return c.type=r,c.frequency.value=a,c.Q.value=o,c.connect(l),c};st.g=t(0,Cr),st.lp=i("lowpass",420,1.2,st.g),st.am=t(.6,st.lp),st.o1=e("sawtooth",50,st.am),st.g2=t(.45,st.lp),st.o2=e("square",25,st.g2),st.lfoG=t(.35,st.am.gain),st.lfo=e("sine",25,st.lfoG),st.wg=t(0,Cr),st.wo=e("sine",600,st.wg);let s=(r,a,o)=>{let l=t(0,Cr),c=i(o,r,a,l),f=n.createBufferSource();return f.buffer=vh,f.loop=!0,f.connect(c),f.start(),{g:l,b:c}};st.road=s(500,.5,"lowpass"),st.rain=s(3200,.4,"bandpass"),st.jet=s(700,.5,"lowpass"),st.sg=t(0,Cr),st.slp=i("lowpass",1800,.7,st.sg),st.so=e("triangle",440,t(.8,st.slp)),st.so2=e("square",440,t(.14,st.slp))}var Ig={titine:[46,1,420],camion:[36,1.1,380],break:[42,.9,400],cuistax:[0,0,0],tracteur:[24,1.5,300],roadstar:[0,0,0]},lp=3;function Lg(n,e,t,i){if(!xt||xt.state!=="running")return;let s=xt.currentTime,r=n.mode==="play",a=r?Fi()/30:0,o=(v,M,x=.06)=>v.setTargetAtTime(M,s,x),[l,c,f]=Ig[t]||Ig.titine,p=n.fly>0,d=l*(1+a*.95+[0,.18,.45][n.gear||0])*(1+Math.min(.12,Math.abs(n.player.vx||0)*.01));o(st.g.gain,r&&c&&!p?.085*c:0,.1),l&&(o(st.o1.frequency,d),o(st.o2.frequency,d/2),o(st.lfo.frequency,d/2),o(st.lp.frequency,f+a*420+(n.gear===2?260:0))),o(st.wg.gain,r&&t==="roadstar"&&!p?.022:0,.1),o(st.wo.frequency,380+a*620),o(st.road.g.gain,r&&!p?.03+.045*a:0,.1),o(st.road.b.frequency,260+a*420+(n.player.lane===3?700:0)),o(st.rain.g.gain,i&&(r||n.mode==="title")&&!n.tunnel?.035:0,.3),o(st.jet.g.gain,p&&r?.3:0,.1),o(st.jet.b.frequency,p?900:300);let h=r&&n.amb;if(h){let v=h.warn>0?14+h.warn*22:Math.abs(h.s-n.pos-10);o(st.sg.gain,.16/(1+v*v*.0022),.08);let M=Math.floor(n.t/.55)%2,x=h.passed?.93:1.05;o(st.so.frequency,(M?587:440)*x,.012),o(st.so2.frequency,(M?587:440)*x,.012)}else o(st.sg.gain,0,.15);r&&t==="cuistax"&&(lp-=e,lp<=0&&(lp=5+Math.random()*7,En("bell")))}Lt("sfx",En);Lt("boss",n=>{En(n==="start"?"bossroar":"boom")});Lt("dying",()=>{En("crash",1)});var Ng=()=>xt?{ctx:xt.state,musiques:Object.keys(xh),en_cours:nr&&nr.n}:null;var _h={code:"fr",label:"Fran\xE7ais",ui:{tagline:"Survis aux autoroutes belges",play:"Jouer",cont:"Continuer",map:"\xC9tapes",garage:"Garage",album:"Album",settings:"R\xE9glages",back:"Retour",close:"Fermer",ok:"Compris",pause:"Pause sur l\u2019aire",resume:"Reprendre la route",restart:"Recommencer",quit:"Quitter vers les \xE9tapes",next:"\xC9tape suivante",again:"Rejouer",toMap:"Voir les \xE9tapes",bonusGo:"Vers le bonus",home:"Accueil",score:"Score",best:"Record",cub:"Cuberdons",stars:"\xC9toiles",distance:"Distance",newBest:"Nouveau record !",earned:"Gagn\xE9",total:"Total",near:"Ric-rac",crash:"Accrochages",over:"En panne !",overSub:"La d\xE9panneuse arrive. Dans deux heures.",contFree:"R\xE9parer et continuer",contOnce:"Une fois par \xE9tape",giveUp:"Rentrer en train",done:"\xC9tape boucl\xE9e !",border:"Fronti\xE8re franchie !",bonusDone:"Bonus termin\xE9 !",final:"Tu as travers\xE9 la Belgique !",finalSub:"Et la voiture roule encore. Le Tour 2 est ouvert : m\xEAmes routes, moins de piti\xE9.",locked:"Bloqu\xE9",needStage:"Termine l\u2019\xE9tape pr\xE9c\xE9dente",needEndless:"Termine l\u2019\xE9tape 3 pour l\u2019ouvrir",endless:"Ring sans fin",endlessSub:"Roule jusqu\u2019\xE0 la panne. Un tunnel m\xE8ne d\u2019une r\xE9gion \xE0 l\u2019autre.",tour1:"Tour 1",tour2:"Tour 2",tour2Lock:"Termine les six \xE9tapes du Tour 1",stage:"\xC9tape",region:"R\xE9gion",buy:"Acheter",use:"Conduire",used:"Au volant",color:"Couleur",missing:"Il te manque {n} cuberdons",notEnough:"Pas assez de cuberdons",albumFolk:"Folklore",albumWords:"Lexique belge",folkHint:"\xC0 croiser sur un pont",wordHint:"Mot \xE0 d\xE9couvrir",newWord:"Nouveau mot",newFolk:"Ajout\xE9 \xE0 l\u2019album",newCar:"Au garage !",language:"Langue",music:"Musique",sounds:"Bruitages",vibration:"Vibrations",quality:"Image",qAuto:"Auto",qLow:"L\xE9g\xE8re",qMedium:"Moyenne",qHigh:"Belle",calm:"Effets doux",calmSub:"Moins de secousses et pas de flash",buttons:"Boutons \xE0 l\u2019\xE9cran",buttonsSub:"En plus des gliss\xE9s",tutorial:"Revoir le tutoriel",reset:"Effacer ma progression",resetAsk:"Tout effacer ? \xC9toiles, garage et album repartent \xE0 z\xE9ro.",yes:"Oui, effacer",no:"Non",on:"Oui",off:"Non",about:"\xC0 propos",privacy:"Confidentialit\xE9",editor:"\xC9diteur et contact",country:"Belgique",creditsT:"Cr\xE9dits",privacyLink:"Lire la politique compl\xE8te",version:"Version",aboutText:"Belgian Roads est un jeu humoristique et ind\xE9pendant. Il n\u2019est li\xE9 \xE0 aucune administration, aucune marque et aucune ville. Les travaux, eux, sont malheureusement r\xE9els.",credits:"Id\xE9e, musique et direction : {who}. Programmation et mod\xE8les 3D : Claude (Anthropic). Police Overpass, sous licence SIL OFL. Moteur three.js, sous licence MIT. Banque de sons FluidR3, sous licence MIT.",privacyText:"Le jeu ne collecte aucune donn\xE9e. Pas de compte, pas de publicit\xE9, pas de suivi. Ta progression reste sur cet appareil.",howto:"Mode d\u2019emploi",objects:"\xC0 ramasser",dangers:"\xC0 \xE9viter",beer:"Au volant, c\u2019est z\xE9ro alcool. Lui, il ne conduit pas.",storm:"Temp\xEAte de frites",rocket:"Fus\xE9e",swipe:"Glisse sur l\u2019\xE9cran",loading:"On sort la voiture du garage\u2026",webgl:"Ton appareil ne peut pas afficher la 3D du jeu.",kmh:"km/h",gears:["P\xE9p\xE8re","Normal","\xC0 fond"],mirror:"R\xE9tro",stars3:"Trois \xE9toiles !",bonusEarn:"{n} {item} ramass\xE9s",leg:"R\xE9gion {n}",shake:"",resumeIn:"Pr\xEAt ?"},tut:{right:"Glisse vers la droite pour changer de bande",left:"Et vers la gauche",up:"Glisse vers le haut pour acc\xE9l\xE9rer",down:"Et vers le bas pour ralentir",cub:"Ramasse les cuberdons : c\u2019est ta monnaie",done:"C\u2019est tout ! Bonne route, et courage."},levels:{bxl:{name:"Le Ring de Bruxelles",from:"Bruxelles",to:"Ring Ouest",mid:["Zaventem","Uccle"],sub:"Aube sur la capitale"},mons:{name:"Plein soleil sur le Hainaut",from:"Ring",to:"Mons",mid:["Hal","Soignies"],sub:"Des travaux et des g\xE9ants"},val:{name:"Cap sur la France",from:"Mons",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Heure dor\xE9e, fronti\xE8re au bout"},liege:{name:"La drache de Li\xE8ge",from:"Li\xE8ge",to:"Aix-la-Chapelle",mid:["Herstal","Welkenraedt"],sub:"Essuie-glaces en vitesse max"},ard:{name:"Nuit d\u2019Ardenne",from:"Namur",to:"Arlon",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Sangliers, verglas, brouillard"},anv:{name:"Le Chantier \xC9ternel",from:"Anvers",to:"Breda",mid:["Brecht","Meer"],sub:"Il t\u2019attend avant la fronti\xE8re"},ring:{name:"Ring sans fin",to:"nulle part"}},bonus:{fr:{name:"P\xE9ages de France",sub:"Prends la barri\xE8re verte, ramasse les croissants",item:"croissants"},de:{name:"Autobahn sans limite",sub:"300 km/h, et un max de bretzels",item:"bretzels"},lux:{name:"Le plein au Luxembourg",sub:"Ramasse les jerrycans avant la pompe",item:"jerrycans"},nl:{name:"Piste cyclable hollandaise",sub:"\xC9vite les v\xE9los, ramasse les stroopwafels",item:"stroopwafels"}},obj:{finish:"Arriver au bout",cub:"Ramasser {n} cuberdons",crash:["Aucun accrochage","1 accrochage maximum","2 accrochages maximum"],amb:"Laisser passer {n} ambulances",holes:"\xC9viter tous les nids-de-poule",near:"R\xE9ussir {n} ric-rac",flash:"Ne pas se faire flasher",fast:"Rouler {n} m \xE0 fond",mult:"Atteindre le multiplicateur \xD7{n}"},veh:{titine:{n:"La Titine",d:"Trois couches de peinture, z\xE9ro airbag, un c\u0153ur \xE9norme.",p:"Fiable. Enfin, presque."},camion:{n:"La friterie ambulante",d:"Elle sent bon \xE0 deux kilom\xE8tres.",p:"Part avec un cornet et en trouve plus"},break:{n:"Le break des vacances",d:"La c\xF4te, le chien, et trop de valises.",p:"Une vie de plus"},cuistax:{n:"Le cuistax",d:"Emprunt\xE9 \xE0 la digue. On le rendra lundi.",p:"Attire les cuberdons"},tracteur:{n:"Le tracteur du tonton",d:"Il roule partout, surtout o\xF9 il ne faut pas.",p:"Insensible aux nids-de-poule"},roadstar:{n:"La Roadstar",d:"Un cabriolet avec des fus\xE9es. Pourquoi pas.",p:"Part avec une fus\xE9e, vole plus longtemps"}},items:{cub:["Cuberdon","La monnaie du jeu"],frite:["Cornet de frites","Un bouclier. \xC0 trois : temp\xEAte !"],roadstar:["Fus\xE9e","S\u2019envole au-dessus du trafic"],gaufre:["Gaufre","Des points, avec de la chantilly"],praline:["Praline","Invincible cinq secondes"],speculoos:["Speculoos","Ralentit le temps"],pistolet:["Pistolet fourr\xE9","Rend une vie"],mayo:["Mayonnaise","Attire tout"]},dangers:{hole:["Nid-de-poule","Attention \xE0 la poule"],amb:["Ambulance","\xC9carte-toi, elle arrive par derri\xE8re"],cam:["Radar","L\xE8ve le pied avant de le passer"],bau:["Bande d\u2019arr\xEAt d\u2019urgence","Trois secondes, pas plus"],speeder:["Chauffard","Il double \xE0 gauche et \xE0 droite"],works:["Travaux","Depuis 1997"]},folk:{manneken:{n:"Manneken-Pis",m:"Manneken-Pis sur le pont !",d:"Le plus petit et le plus c\xE9l\xE8bre des Bruxellois. Il poss\xE8de plus de mille costumes et n\u2019en porte aucun la plupart du temps."},gilles:{n:"Les Gilles de Binche",m:"Les Gilles de Binche !",d:"Au carnaval, ils lancent des oranges \xE0 la foule. Les relancer porte malheur, et \xE7a ne se fait pas."},giants:{n:"Les g\xE9ants d\u2019Ath",m:"Les g\xE9ants d\u2019Ath !",d:"Goliath se marie chaque ann\xE9e au mois d\u2019ao\xFBt. Il combat David le m\xEAme jour. Une journ\xE9e charg\xE9e."},dragon:{n:"Le Doudou de Mons",m:"Le Doudou est sorti !",d:"Saint Georges affronte le dragon sur la Grand-Place. Un crin de sa queue porte bonheur toute l\u2019ann\xE9e."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s te salue !",d:"La marionnette li\xE9geoise au nez rouge. Mauvaise t\xEAte, grand c\u0153ur, et toujours raison."},moussis:{n:"Les Blancs Moussis",m:"Les Blancs Moussis !",d:"\xC0 la Laetare de Stavelot, ils taquinent tout le monde avec leur long nez rouge et des vessies de porc."},stilts:{n:"Les \xE9chasseurs de Namur",m:"Les \xE9chasseurs de Namur !",d:"Ils se battent perch\xE9s sur des \xE9chasses depuis le quinzi\xE8me si\xE8cle. Pour l\u2019\xC9chasse d\u2019or."},brabo:{n:"Brabo",m:"Brabo lance la main !",d:"Il a tranch\xE9 la main du g\xE9ant et l\u2019a jet\xE9e dans l\u2019Escaut. C\u2019est la l\xE9gende d\u2019Anvers."}},words:[["Drache","Une pluie battante, soudaine et tr\xE8s mouill\xE9e.","\xAB Prends ton parapluie, il va dracher. \xBB"],["Brol","Du d\xE9sordre, ou un truc sans nom.","\xAB C\u2019est quoi ce brol dans ton coffre ? \xBB"],["Dikkenek","Un gros cou : quelqu\u2019un qui se vante.","\xAB Il double \xE0 droite, le dikkenek. \xBB"],["Ket","Un gamin de Bruxelles, un vrai.","\xAB Salut ket, \xE7a va ? \xBB"],["Couque","Une viennoiserie, ou un gros biscuit.","\xAB Une couque au beurre pour la route ? \xBB"],["Dringuelle","Un pourboire, un peu d\u2019argent de poche.","\xAB Mamy m\u2019a donn\xE9 une dringuelle. \xBB"],["Septante","Soixante-dix, mais en logique.","\xAB J\u2019habite au septante-sept. \xBB"],["Tant\xF4t","Un peu plus tard, ou un peu plus t\xF4t.","\xAB On se voit tant\xF4t ! \xBB"],["Loque","Un torchon ou une serpilli\xE8re.","\xAB Passe un coup de loque sur le pare-brise. \xBB"],["Amai","Un \xAB oh l\xE0 l\xE0 \xBB venu de Flandre.","\xAB Amai, quel bouchon ! \xBB"],["Zinneke","Un chien b\xE2tard, ou un Bruxellois fier de ses m\xE9langes.","\xAB Moi ? Un pur zinneke. \xBB"],["En stoemelings","En cachette, sans faire de bruit.","\xAB Il a pris la BAU en stoemelings. \xBB"],["Fritkot","La baraque \xE0 frites. Un monument national.","\xAB Rendez-vous au fritkot. \xBB"],["GSM","Un t\xE9l\xE9phone portable.","\xAB L\xE2che ton GSM quand tu conduis. \xBB"],["Savoir","Pouvoir, \xEAtre capable de.","\xAB Je ne sais pas ouvrir le coffre. \xBB"],["Il fait cru","Il fait froid et humide.","\xAB Mets ta veste, il fait cru. \xBB"],["End\xE9ans","Dans le d\xE9lai de.","\xAB Travaux finis end\xE9ans les vingt ans. \xBB"],["Carabistouille","Une b\xEAtise, une histoire invent\xE9e.","\xAB Fin du chantier demain ? Carabistouille ! \xBB"],["Tirer son plan","Se d\xE9brouiller tout seul.","\xAB Le GPS est mort, tire ton plan. \xBB"],["Un \u0153uf \xE0 peler","Avoir un compte \xE0 r\xE9gler avec quelqu\u2019un.","\xAB J\u2019ai un \u0153uf \xE0 peler avec ce chantier. \xBB"]],msg:{"crash.hole":["Nid-de-poule ! Jante voil\xE9e","Potverdekke, un trou !","La poule n\u2019est pas contente"],"crash.works":["En plein dans les travaux !","Le chantier \xE9tait pourtant ferm\xE9\u2026"],"crash.acc":["Carambolage !","Un accident de plus"],"crash.car":["Accrochage ! Constat ?","Non, peut-\xEAtre !","A\xEFe, la carrosserie"],"crash.truck":["Embouti le camion !","Il ne t\u2019a pas vu, fieu"],"crash.panne":["La voiture en panne !","Sur la BAU, vraiment ?"],"crash.amb":["Tu as bloqu\xE9 l\u2019ambulance !"],"crash.pepe":["Tu as embouti le p\xE9p\xE9 !","Le p\xE9p\xE9 ne bouge pas"],"crash.tracteur":["Dans le tracteur !"],"crash.speeder":["Le dikkenek t\u2019a percut\xE9 !"],"crash.caravan":["La caravane t\u2019a eu !"],"crash.convoi":["Contre le cornet g\xE9ant !"],"crash.boss":["\xC9cras\xE9 par le chantier !"],"crash.bcone":["Un c\xF4ne du chantier !"],"crash.baril":["Un baril de goudron !"],"crash.boar":["Le sanglier avait priorit\xE9 !"],"crash.chou":["Glissade sur un chou !"],"crash.velo":["Pardon, meneer !"],shield:["Le cornet t\u2019a prot\xE9g\xE9 !"],storm:["TEMP\xCATE DE FRITES !"],fly:["D\xE9collage !"],tunnel:["Tunnel : croise les doigts"],fog:["Brouillard ! On n\u2019y voit plus rien"],boar:["Sanglier !"],choux:["Des choux de Bruxelles !"],ice:["Verglas !"],bau:["Amende : la BAU n\u2019est pas une bande !"],mayoend:["Plus de mayonnaise"],"flash.bau":["Flash\xE9 sur la BAU !"],"flash.cam":["Flash\xE9 \xE0 {n} km/h !"],"flash.ok":["Radar pass\xE9, tout sage"],"toll.hint":["Prends la barri\xE8re verte"],"toll.ok":["\xC7a passe !"],"toll.no":["Barri\xE8re ferm\xE9e !"],"amb.ok":["Merci pour l\u2019ambulance !"],"got.frite":["Cornet ! Bouclier pr\xEAt"],"got.frite3":["3 cornets : temp\xEAte pr\xEAte !"],"got.gaufre":["Gaufre ! Avec chantilly"],"got.roadstar":["Fus\xE9e en stock !"],"got.praline":["Praline ! Invincible !"],"got.speculoos":["Speculoos ! Tout ralentit"],"got.pistolet":["Un pistolet ! +1 vie"],"got.mayo":["Mayo ! Tout colle"],"bonus.count":["{n} {item} !"],"cp.clean":["{city} sans une griffe !"],"cp.pass":["{city}, on continue"],"sprint.border":["Derni\xE8re ligne droite !"],"sprint.city":["{city} est en vue !"],"speeder.right":["Doubl\xE9 par la droite !"],"speeder.left":["Et sans clignotant !"],"boss.dead":["CHANTIER TERMIN\xC9 ! +{n}"],"boss.hit":["Fin de chantier ! Il recule"],"boss.storm":["Pleine frite !"],"boss.back":["Il fait marche arri\xE8re !"],"boss.star":["Praline contre pelleteuse !"],"say.near5":["Ric-rac ! Tu tires ton plan"],"say.mult5":["\xD75 ! Oufti !"],"say.clean":["Pas une griffe : bravo fieu"],"say.noholes":["Aucun nid-de-poule. En Belgique !"],"say.holes3":["La collection de poules avance"],"say.flash2":["Deux photos ! Tu veux l\u2019album ?"],"say.amb3":["Trois ambulances : bien \xE9lev\xE9"],"say.amb5":["Cinq ! L\u2019h\xF4pital te remercie"]},bossName:"Le Chantier \xC9ternel",bossHint:"Attrape les panneaux de fin de chantier",news:{1:"Le p\xE9p\xE9 \xE0 60 et les radars. Les pralines rendent invincible.",2:"Des chauffards doublent par la droite. Le speculoos ralentit le temps.",3:"Caravanes et camions de choux. La mayo attire tout.",4:"Brouillard, verglas et sangliers. Courage.",5:"Convois exceptionnels. Et quelque chose de tr\xE8s gros, au bout."},radioName:"Info trafic",radio:{all:["Ring de Bruxelles : bouchon signal\xE9 depuis 1997.","Un nid-de-poule a \xE9t\xE9 rebouch\xE9 ce matin. Les autorit\xE9s enqu\xEAtent.","Travaux sur toute la ligne. Fin pr\xE9vue en 2041, peut-\xEAtre.","Un automobiliste a trouv\xE9 une route sans travaux. Il est attendu en clinique.","Une poule sauvage aper\xE7ue dans un nid-de-poule. Prudence.","M\xE9t\xE9o : averses, puis drache, puis averses.","On recherche des panneaux \xAB fin de chantier \xBB. Aucun t\xE9moin.","Un camion de gaufres est en panne. Merci de ne pas vous arr\xEAter. Trop tard.","La bande d\u2019arr\xEAt d\u2019urgence n\u2019est pas une bande de d\xE9passement. M\xEAme pour toi.","P\xE9nurie de sauce andalouse sur les aires d\u2019autoroute. La cellule de crise est r\xE9unie.","Un dikkenek en voiture noire double tout le monde. Il est en retard pour rien.","Six ministres de la Mobilit\xE9 se sont r\xE9unis. Ils ont fix\xE9 la date de la prochaine r\xE9union."],bxl:["Tunnel de Bruxelles : la plaque du plafond tient encore. Bonne nouvelle.","Le Ring est fluide ! Pardon, erreur de lecture."],mons:["Le Doudou est sorti. Le dragon a \xE9t\xE9 vu pr\xE8s de l\u2019autoroute.","Binche : les Gilles r\xE9clament une bande r\xE9serv\xE9e."],val:["Dernier fritkot avant la France. Faites le plein de mayonnaise.","Les douaniers s\u2019ennuient. Souriez-leur."],liege:["Drache nationale sur l\u2019E40. Essuie-glaces au maximum.","Un Li\xE9geois a vu le soleil. Il est en \xE9tat de choc, oufti."],ard:["Un sanglier fait du stop vers Arlon.","Brouillard dense. Les sapins ont disparu, les sangliers non."],anv:["Port d\u2019Anvers : un conteneur de frites est tomb\xE9 sur l\u2019E19.","Les caravanes rentrent de vacances. Courage."]},vms:{all:[["TRAVAUX","JUSQU\u2019EN 2041"],["RING","BOUCHON DEPUIS 1997"],["NIDS-DE-POULE","SUR 12 KM"],["PLUIE","DEMAIN AUSSI"],["FRITERIE","\xC0 500 M"],["ATTENTION","POULES SUR LA ROUTE"],["ROUTE EN BON \xC9TAT","(MAIS NON)"],["PAS DE PANIQUE","C\u2019EST NORMAL"],["RALENTISSEZ","OU PAS"],["GARDEZ","VOS JANTES"],["CHAUFFARDS","DANS LE R\xC9TRO"],["D\xC9VIATION","DE LA D\xC9VIATION"]],bxl:[["TUNNEL","CROISEZ LES DOIGTS"]],mons:[["DOUDOU","DIMANCHE"]],val:[["FRANCE","BIENT\xD4T"]],liege:[["DRACHE","NATIONALE"]],ard:[["SANGLIERS","SUR 20 KM"]],anv:[["CHANTIER \xC9TERNEL","DROIT DEVANT"]],fr:[["P\xC9AGE","\xC0 DROITE, \xC0 GAUCHE\u2026"]],de:[["ENDE","DU TEMPOLIMIT"]],lux:[["ESSENCE","MOINS CH\xC8RE"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["\xC9tape boucl\xE9e. Les travaux, eux, sont toujours l\xE0.","Arriv\xE9 ! Le fritkot \xE9tait encore ouvert.","Bien jou\xE9. Le GPS applaudit."],fr:["Bienvenue en France ! Les nids-de-poule sont rest\xE9s \xE0 la douane.","Ici, l\u2019autoroute est payante. Mais lisse."],de:["Willkommen ! La route est si lisse qu\u2019on s\u2019ennuierait presque.","En Allemagne, pas de limite. Profites-en."],lux:["Bienvenue au Luxembourg. Fais le plein, tu reviendras.","Ici, m\xEAme les jerrycans sont rentables."],nl:["Welkom ! Ici, les v\xE9los ont toujours raison.","La route est plate. La caravane aussi."]},guy:["Pfff\u2026 le Ring.","Les travaux ? Depuis 1997.","Tu veux une frite ?","\xC7a roule ? Non.","Sant\xE9 !","Il va dracher, je te dis.","Moi, je bouge plus d\u2019ici.","T\u2019as vu ce dikkenek ?"],over:["La d\xE9panneuse arrive. Dans deux heures.","Le garagiste a dit \xAB amai \xBB et il a souri.","Constat \xE0 l\u2019amiable, en trois langues.","La Titine en a vu d\u2019autres. Mais pas beaucoup."]};var Dg={code:"nl",label:"Nederlands",ui:{tagline:"Overleef de Belgische snelwegen",play:"Spelen",cont:"Verder rijden",map:"Etappes",garage:"Garage",album:"Album",settings:"Instellingen",back:"Terug",close:"Sluiten",ok:"Begrepen",pause:"Pauze op de parking",resume:"Verder rijden",restart:"Opnieuw beginnen",quit:"Terug naar de etappes",next:"Volgende etappe",again:"Nog eens",toMap:"Naar de etappes",bonusGo:"Naar de bonus",home:"Start",score:"Score",best:"Record",cub:"Cuberdons",stars:"Sterren",distance:"Afstand",newBest:"Nieuw record!",earned:"Verdiend",total:"Totaal",near:"Nippertjes",crash:"Botsingen",over:"In panne!",overSub:"De takelwagen komt eraan. Binnen twee uur.",contFree:"Herstellen en verder rijden",contOnce:"E\xE9n keer per etappe",giveUp:"Met de trein naar huis",done:"Etappe voorbij!",border:"Grens over!",bonusDone:"Bonus voorbij!",final:"Je bent door heel Belgi\xEB gereden!",finalSub:"En de auto rijdt nog. Ronde 2 is open: zelfde wegen, minder genade.",locked:"Gesloten",needStage:"Rij eerst de vorige etappe uit",needEndless:"Rij etappe 3 uit om dit te openen",endless:"Eindeloze Ring",endlessSub:"Rij tot je stilvalt. Een tunnel brengt je van streek naar streek.",tour1:"Ronde 1",tour2:"Ronde 2",tour2Lock:"Rij eerst de zes etappes van ronde 1 uit",stage:"Etappe",region:"Streek",buy:"Kopen",use:"Rijden",used:"Aan het stuur",color:"Kleur",missing:"Je hebt nog {n} cuberdons nodig",notEnough:"Niet genoeg cuberdons",albumFolk:"Folklore",albumWords:"Woordenboek",folkHint:"Te zien op een brug",wordHint:"Nog te ontdekken",newWord:"Nieuw woord",newFolk:"In het album",newCar:"In de garage!",language:"Taal",music:"Muziek",sounds:"Geluiden",vibration:"Trillen",quality:"Beeld",qAuto:"Auto",qLow:"Licht",qMedium:"Gemiddeld",qHigh:"Mooi",calm:"Zachte effecten",calmSub:"Minder schokken en geen flitsen",buttons:"Knoppen op het scherm",buttonsSub:"Naast het vegen",tutorial:"Uitleg opnieuw tonen",reset:"Mijn voortgang wissen",resetAsk:"Alles wissen? Sterren, garage en album beginnen opnieuw.",yes:"Ja, wissen",no:"Nee",on:"Ja",off:"Nee",about:"Over dit spel",privacy:"Privacy",editor:"Uitgever en contact",country:"Belgi\xEB",creditsT:"Met dank aan",privacyLink:"Volledig privacybeleid lezen",version:"Versie",aboutText:"Belgian Roads is een humoristisch en onafhankelijk spel. Het heeft geen band met een overheid, een merk of een stad. De wegenwerken zijn helaas wel echt.",credits:"Idee, muziek en leiding: {who}. Programmering en 3D-modellen: Claude (Anthropic). Lettertype Overpass, SIL OFL-licentie. Engine three.js, MIT-licentie. Klankbank FluidR3, MIT-licentie.",privacyText:"Het spel verzamelt geen gegevens. Geen account, geen reclame, geen tracking. Je voortgang blijft op dit toestel.",howto:"Hoe speel je?",objects:"Oprapen",dangers:"Ontwijken",beer:"Achter het stuur is het nul alcohol. Hij rijdt niet.",storm:"Frietstorm",rocket:"Raket",swipe:"Veeg over het scherm",loading:"De auto komt uit de garage\u2026",webgl:"Je toestel kan de 3D van dit spel niet tonen.",kmh:"km/u",gears:["Rustig","Gewoon","Plankgas"],mirror:"Spiegel",stars3:"Drie sterren!",bonusEarn:"{n} {item} opgeraapt",leg:"Streek {n}",shake:"",resumeIn:"Klaar?"},tut:{right:"Veeg naar rechts om van rijstrook te wisselen",left:"En naar links",up:"Veeg omhoog om gas te geven",down:"En omlaag om te vertragen",cub:"Raap cuberdons op: dat is je geld",done:"Dat was het! Goeie reis, en veel moed."},levels:{bxl:{name:"De Brusselse Ring",from:"Brussel",to:"Ring West",mid:["Zaventem","Ukkel"],sub:"Dageraad boven de hoofdstad"},mons:{name:"Volle zon in Henegouwen",from:"Ring",to:"Bergen",mid:["Halle","Zinnik"],sub:"Werken en reuzen"},val:{name:"Op naar Frankrijk",from:"Bergen",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Gouden uur, grens in zicht"},liege:{name:"Stortregen in Luik",from:"Luik",to:"Aken",mid:["Herstal","Welkenraedt"],sub:"Ruitenwissers op volle kracht"},ard:{name:"Nacht in de Ardennen",from:"Namen",to:"Aarlen",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Everzwijnen, ijzel en mist"},anv:{name:"De Eeuwige Werf",from:"Antwerpen",to:"Breda",mid:["Brecht","Meer"],sub:"Hij wacht je op vlak voor de grens"},ring:{name:"Eindeloze Ring",to:"nergens"}},bonus:{fr:{name:"Tol in Frankrijk",sub:"Neem de groene slagboom, raap croissants op",item:"croissants"},de:{name:"Autobahn zonder limiet",sub:"300 km/u en zoveel mogelijk bretzels",item:"bretzels"},lux:{name:"Voltanken in Luxemburg",sub:"Raap de jerrycans op voor de pomp",item:"jerrycans"},nl:{name:"Hollands fietspad",sub:"Ontwijk de fietsers, raap stroopwafels op",item:"stroopwafels"}},obj:{finish:"De finish halen",cub:"{n} cuberdons oprapen",crash:["Geen enkele botsing","Hoogstens 1 botsing","Hoogstens 2 botsingen"],amb:"{n} ziekenwagens doorlaten",holes:"Alle putten ontwijken",near:"{n} keer op het nippertje",flash:"Niet geflitst worden",fast:"{n} m plankgas rijden",mult:"Vermenigvuldiger \xD7{n} halen"},veh:{titine:{n:"De Titine",d:"Drie lagen verf, nul airbags, een groot hart.",p:"Betrouwbaar. Nu ja, bijna."},camion:{n:"De rijdende frituur",d:"Je ruikt ze van twee kilometer ver.",p:"Start met een puntzak en vindt er meer"},break:{n:"De vakantiebreak",d:"De zee, de hond en te veel valiezen.",p:"E\xE9n leven extra"},cuistax:{n:"De gocart",d:"Geleend op de dijk. Maandag brengen we hem terug.",p:"Trekt cuberdons aan"},tracteur:{n:"De tractor van nonkel",d:"Rijdt overal, vooral waar het niet mag.",p:"Voelt geen putten"},roadstar:{n:"De Roadstar",d:"Een cabrio met raketten. Waarom niet.",p:"Start met een raket, vliegt langer"}},items:{cub:["Cuberdon","Het geld van het spel"],frite:["Puntzak friet","Een schild. Met drie: storm!"],roadstar:["Raket","Vliegt over het verkeer"],gaufre:["Wafel","Punten, met slagroom"],praline:["Praline","Vijf seconden onkwetsbaar"],speculoos:["Speculoos","Vertraagt de tijd"],pistolet:["Belegd broodje","Geeft een leven terug"],mayo:["Mayonaise","Trekt alles aan"]},dangers:{hole:["Put in de weg","Let op voor de kip"],amb:["Ziekenwagen","Ga opzij, hij komt van achter"],cam:["Flitspaal","Van het gas voor je voorbijrijdt"],bau:["Pechstrook","Drie seconden, niet langer"],speeder:["Wegpiraat","Haalt links en rechts in"],works:["Wegenwerken","Sinds 1997"]},folk:{manneken:{n:"Manneken Pis",m:"Manneken Pis op de brug!",d:"De kleinste en bekendste Brusselaar. Hij heeft meer dan duizend kostuums en draagt er meestal geen."},gilles:{n:"De Gilles van Binche",m:"De Gilles van Binche!",d:"Met carnaval gooien ze sinaasappels naar het volk. Teruggooien brengt ongeluk, en het is onbeleefd."},giants:{n:"De reuzen van Aat",m:"De reuzen van Aat!",d:"Goliath trouwt elk jaar in augustus. Dezelfde dag vecht hij tegen David. Een drukke agenda."},dragon:{n:"De Doudou van Bergen",m:"De Doudou is los!",d:"Sint-Joris vecht tegen de draak op de Grote Markt. Een haar uit de staart brengt een jaar geluk."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s groet je!",d:"De Luikse marionet met de rode neus. Koppig, een groot hart, en altijd gelijk."},moussis:{n:"De Blancs Moussis",m:"De Blancs Moussis!",d:"Op Laetare plagen ze iedereen in Stavelot met hun lange rode neus en varkensblazen."},stilts:{n:"De steltenlopers van Namen",m:"De steltenlopers van Namen!",d:"Ze vechten al op stelten sinds de vijftiende eeuw. Voor de Gouden Stelt."},brabo:{n:"Brabo",m:"Brabo gooit de hand!",d:"Hij hakte de hand van de reus af en gooide ze in de Schelde. Zo gaat de legende van Antwerpen."}},words:[["Drachen","Heel hard regenen.","\u201CPak uw paraplu, het gaat drachen.\u201D"],["Brol","Rommel, of iets zonder naam.","\u201CWat is dat voor brol in uw koffer?\u201D"],["Dikkenek","Iemand die graag opschept.","\u201CRechts inhalen, wat een dikkenek.\u201D"],["Ket","Een echte Brusselse jongen.","\u201CDag ket, alles goed?\u201D"],["Goesting","Zin in iets. Onvertaalbaar.","\u201CGoesting in een friet?\u201D"],["Drinkgeld","Een fooi, wat zakgeld.","\u201CVan bomma kreeg ik drinkgeld.\u201D"],["Seffens","Zo meteen. Of straks.","\u201CIk kom seffens!\u201D"],["Plezant","Leuk.","\u201CDat was een plezante rit.\u201D"],["Ambetant","Vervelend.","\u201CDie werken zijn ambetant.\u201D"],["Amai","Een oh-la-la voor elke situatie.","\u201CAmai, wat een file!\u201D"],["Zinneke","Een bastaardhond, of een trotse Brusselaar van alle kanten.","\u201CIk? Een echte zinneke.\u201D"],["In stoemelings","Stiekem.","\u201CHij nam in stoemelings de pechstrook.\u201D"],["Frietkot","De frituur. Nationaal erfgoed.","\u201CAfspraak aan \u2019t frietkot.\u201D"],["GSM","Een mobiele telefoon.","\u201CLeg uw gsm weg als ge rijdt.\u201D"],["Allez","Komaan. Of: vooruit. Of: echt?","\u201CAllez, rijden!\u201D"],["Nonkel","Een oom.","\u201CDe tractor is van nonkel Jos.\u201D"],["Content","Tevreden.","\u201CGeen enkele put, ik ben content.\u201D"],["Zever","Onzin.","\u201CWerken klaar tegen morgen? Zever!\u201D"],["Uw plan trekken","Het zelf oplossen.","\u201CDe gps is kapot, trek uw plan.\u201D"],["Een eitje te pellen","Nog iets uit te praten hebben.","\u201CIk heb een eitje te pellen met die werf.\u201D"]],msg:{"crash.hole":["Een put! Velg kapot","Miljaar, een gat!","De kip is niet content"],"crash.works":["Midden in de werken!","Die werf was nochtans dicht\u2026"],"crash.acc":["Kettingbotsing!","Nog een ongeval"],"crash.car":["Blikschade! Papieren?","Amai, mijn koets!","Dat gaat geld kosten"],"crash.truck":["Achterop de camion!","Hij heeft u niet gezien"],"crash.panne":["De auto in panne!","Op de pechstrook, echt?"],"crash.amb":["Je blokkeerde de ziekenwagen!"],"crash.pepe":["Tegen de bompa!","De bompa wijkt niet"],"crash.tracteur":["Tegen de tractor!"],"crash.speeder":["Geramd door de dikkenek!"],"crash.caravan":["De caravan had je te pakken!"],"crash.convoi":["Tegen de reuzenfriet!"],"crash.boss":["Geplet door de werf!"],"crash.bcone":["Een kegel van de werf!"],"crash.baril":["Een vat teer!"],"crash.boar":["Het everzwijn had voorrang!"],"crash.chou":["Uitgegleden over een spruit!"],"crash.velo":["Pardon, meneer!"],shield:["De puntzak heeft je gered!"],storm:["FRIETSTORM!"],fly:["Opstijgen!"],tunnel:["Tunnel: duimen maar"],fog:["Mist! Niets meer te zien"],boar:["Everzwijn!"],choux:["Brusselse spruiten!"],ice:["IJzel!"],bau:["Boete: dat is geen rijstrook!"],mayoend:["De mayonaise is op"],"flash.bau":["Geflitst op de pechstrook!"],"flash.cam":["Geflitst aan {n} km/u!"],"flash.ok":["Flitspaal voorbij, braaf"],"toll.hint":["Neem de groene slagboom"],"toll.ok":["Erdoor!"],"toll.no":["Slagboom dicht!"],"amb.ok":["Bedankt van de ziekenwagen!"],"got.frite":["Puntzak! Schild klaar"],"got.frite3":["3 puntzakken: storm klaar!"],"got.gaufre":["Een wafel! Met slagroom"],"got.roadstar":["Raket aan boord!"],"got.praline":["Praline! Onkwetsbaar!"],"got.speculoos":["Speculoos! Alles vertraagt"],"got.pistolet":["Een broodje! +1 leven"],"got.mayo":["Mayo! Alles plakt"],"bonus.count":["{n} {item}!"],"cp.clean":["{city} zonder een kras!"],"cp.pass":["{city}, we rijden door"],"sprint.border":["Laatste rechte lijn!"],"sprint.city":["{city} is in zicht!"],"speeder.right":["Rechts ingehaald!"],"speeder.left":["En zonder pinker!"],"boss.dead":["WERKEN GEDAAN! +{n}"],"boss.hit":["Einde werken! Hij wijkt"],"boss.storm":["Volle lading friet!"],"boss.back":["Hij rijdt achteruit!"],"boss.star":["Praline tegen graafmachine!"],"say.near5":["Op het nippertje! Goed gedaan"],"say.mult5":["\xD75! Amai!"],"say.clean":["Geen kras: proper gereden"],"say.noholes":["Geen enkele put. In Belgi\xEB!"],"say.holes3":["Je kippenren groeit"],"say.flash2":["Twee foto\u2019s! Wil je het album?"],"say.amb3":["Drie ziekenwagens: goed opgevoed"],"say.amb5":["Vijf! Het ziekenhuis bedankt je"]},bossName:"De Eeuwige Werf",bossHint:"Pak de borden \u201Ceinde werken\u201D",news:{1:"De bompa aan 60 en flitspalen. Pralines maken je onkwetsbaar.",2:"Wegpiraten halen rechts in. Speculoos vertraagt de tijd.",3:"Caravans en camions vol spruiten. Mayo trekt alles aan.",4:"Mist, ijzel en everzwijnen. Veel moed.",5:"Uitzonderlijk vervoer. En op het einde iets heel groots."},radioName:"Verkeersinfo",radio:{all:["Brusselse Ring: file gemeld sinds 1997.","Vanmorgen werd een put gevuld. De politie onderzoekt de zaak.","Werken over de hele lijn. Klaar in 2041, misschien.","Een bestuurder vond een weg zonder werken. Hij wordt verwacht in de kliniek.","Een wilde kip werd gezien in een put. Opgelet.","Weer: buien, dan stortregen, dan buien.","Gezocht: borden \u201Ceinde werken\u201D. Geen getuigen.","Een camion met wafels staat in panne. Gelieve niet te stoppen. Te laat.","De pechstrook is geen inhaalstrook. Ook niet voor jou.","Tekort aan andalousesaus op de parkings. De crisiscel vergadert.","Een dikkenek in een zwarte auto haalt iedereen in. Hij is te laat voor niets.","Zes ministers van Mobiliteit vergaderden. Ze prikten een datum voor de volgende vergadering."],bxl:["Brusselse tunnel: de plafondplaat hangt er nog. Goed nieuws.","De Ring is filevrij! Excuseer, verkeerd blad."],mons:["De Doudou is los. De draak werd gezien aan de snelweg.","Binche: de Gilles eisen een eigen rijstrook."],val:["Laatste frietkot voor Frankrijk. Sla mayonaise in.","De douaniers vervelen zich. Lach eens."],liege:["Stortregen op de E40. Ruitenwissers op maximum.","Een Luikenaar zag de zon. Hij is in shock."],ard:["Een everzwijn lift richting Aarlen.","Dichte mist. De dennen zijn weg, de everzwijnen niet."],anv:["Haven van Antwerpen: container met friet op de E19 gevallen.","De caravans komen terug van vakantie. Veel moed."]},vms:{all:[["WERKEN","TOT 2041"],["RING","FILE SINDS 1997"],["PUTTEN","OVER 12 KM"],["REGEN","MORGEN OOK"],["FRITUUR","OVER 500 M"],["OPGELET","KIPPEN OP DE WEG"],["WEG IN GOEDE STAAT","(GRAPJE)"],["GEEN PANIEK","DIT IS NORMAAL"],["VERTRAAG","OF NIET"],["HOU UW","VELGEN BIJ"],["WEGPIRATEN","IN DE SPIEGEL"],["OMLEIDING","VAN DE OMLEIDING"]],bxl:[["TUNNEL","DUIMEN MAAR"]],mons:[["DOUDOU","ZONDAG"]],val:[["FRANKRIJK","BIJNA"]],liege:[["STORTREGEN","VAN HET HUIS"]],ard:[["EVERZWIJNEN","OVER 20 KM"]],anv:[["EEUWIGE WERF","RECHTDOOR"]],fr:[["TOL","LINKS, RECHTS\u2026"]],de:[["ENDE","TEMPOLIMIT"]],lux:[["BENZINE","GOEDKOPER"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["Etappe voorbij. De werken staan er nog.","Aangekomen! Het frietkot was nog open.","Goed gereden. De gps applaudisseert."],fr:["Welkom in Frankrijk! De putten bleven aan de grens.","Hier betaal je tol. Maar het ligt er glad bij."],de:["Willkommen! De weg is zo glad dat het bijna saai wordt.","In Duitsland is er geen limiet. Profiteer ervan."],lux:["Welkom in Luxemburg. Tank vol, je komt terug.","Hier brengt zelfs een jerrycan op."],nl:["Welkom! Hier hebben fietsers altijd gelijk.","De weg is plat. De caravan ook."]},guy:["Pfff\u2026 de Ring.","De werken? Sinds 1997.","Wil je een frietje?","Rijdt het door? Nee.","Sant\xE9!","Het gaat regenen, ik zeg het u.","Ik blijf hier zitten.","Zag je die dikkenek?"],over:["De takelwagen komt eraan. Binnen twee uur.","De garagist zei \u201Camai\u201D en glimlachte.","Een aanrijdingsformulier, in drie talen.","De Titine heeft al erger gezien. Maar niet veel."]};var Ug={code:"en",label:"English",ui:{tagline:"Survive the Belgian motorways",play:"Play",cont:"Continue",map:"Stages",garage:"Garage",album:"Album",settings:"Settings",back:"Back",close:"Close",ok:"Got it",pause:"Rest area",resume:"Back on the road",restart:"Start again",quit:"Back to the stages",next:"Next stage",again:"Play again",toMap:"See the stages",bonusGo:"To the bonus",home:"Home",score:"Score",best:"Best",cub:"Cuberdons",stars:"Stars",distance:"Distance",newBest:"New best!",earned:"Earned",total:"Total",near:"Close calls",crash:"Crashes",over:"Broken down!",overSub:"The tow truck is coming. In two hours.",contFree:"Repair and continue",contOnce:"Once per stage",giveUp:"Take the train home",done:"Stage complete!",border:"Border crossed!",bonusDone:"Bonus complete!",final:"You crossed all of Belgium!",finalSub:"And the car still runs. Tour 2 is open: same roads, less mercy.",locked:"Locked",needStage:"Finish the previous stage",needEndless:"Finish stage 3 to unlock",endless:"Endless Ring",endlessSub:"Drive until you break down. A tunnel leads from one region to the next.",tour1:"Tour 1",tour2:"Tour 2",tour2Lock:"Finish the six stages of Tour 1",stage:"Stage",region:"Region",buy:"Buy",use:"Drive",used:"In use",color:"Colour",missing:"You need {n} more cuberdons",notEnough:"Not enough cuberdons",albumFolk:"Folklore",albumWords:"Belgian phrasebook",folkHint:"Spot it on a bridge",wordHint:"Word to discover",newWord:"New word",newFolk:"Added to the album",newCar:"In the garage!",language:"Language",music:"Music",sounds:"Sounds",vibration:"Vibration",quality:"Graphics",qAuto:"Auto",qLow:"Light",qMedium:"Medium",qHigh:"Best",calm:"Gentle effects",calmSub:"Less shaking and no flashes",buttons:"On-screen buttons",buttonsSub:"On top of swiping",tutorial:"Replay the tutorial",reset:"Erase my progress",resetAsk:"Erase everything? Stars, garage and album start from zero.",yes:"Yes, erase",no:"No",on:"On",off:"Off",about:"About",privacy:"Privacy",editor:"Publisher and contact",country:"Belgium",creditsT:"Credits",privacyLink:"Read the full policy",version:"Version",aboutText:"Belgian Roads is a humorous, independent game. It has no link with any authority, brand or city. The roadworks, sadly, are real.",credits:"Idea, music and direction: {who}. Programming and 3D models: Claude (Anthropic). Overpass typeface, SIL OFL licence. three.js engine, MIT licence. FluidR3 sound bank, MIT licence.",privacyText:"The game collects no data. No account, no ads, no tracking. Your progress stays on this device.",howto:"How to play",objects:"Pick up",dangers:"Avoid",beer:"Zero alcohol behind the wheel. He is not driving.",storm:"Fries storm",rocket:"Rocket",swipe:"Swipe the screen",loading:"Getting the car out of the garage\u2026",webgl:"Your device cannot display the game\u2019s 3D graphics.",kmh:"km/h",gears:["Easy","Normal","Flat out"],mirror:"Mirror",stars3:"Three stars!",bonusEarn:"{n} {item} collected",leg:"Region {n}",shake:"",resumeIn:"Ready?"},tut:{right:"Swipe right to change lane",left:"And left",up:"Swipe up to speed up",down:"And down to slow down",cub:"Pick up cuberdons: they are your money",done:"That\u2019s all! Safe travels, and good luck."},levels:{bxl:{name:"The Brussels Ring",from:"Brussels",to:"Ring West",mid:["Zaventem","Uccle"],sub:"Dawn over the capital"},mons:{name:"Sunny Hainaut",from:"Ring",to:"Mons",mid:["Halle","Soignies"],sub:"Roadworks and giants"},val:{name:"Off to France",from:"Mons",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Golden hour, border ahead"},liege:{name:"Downpour in Li\xE8ge",from:"Li\xE8ge",to:"Aachen",mid:["Herstal","Welkenraedt"],sub:"Wipers on full speed"},ard:{name:"Ardennes by night",from:"Namur",to:"Arlon",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Wild boar, ice and fog"},anv:{name:"The Eternal Roadworks",from:"Antwerp",to:"Breda",mid:["Brecht","Meer"],sub:"It is waiting before the border"},ring:{name:"Endless Ring",to:"nowhere"}},bonus:{fr:{name:"French tolls",sub:"Take the green gate, grab the croissants",item:"croissants"},de:{name:"No-limit Autobahn",sub:"300 km/h and as many pretzels as you can",item:"pretzels"},lux:{name:"Cheap fuel in Luxembourg",sub:"Grab the jerrycans before the pump",item:"jerrycans"},nl:{name:"Dutch cycle path",sub:"Dodge the bikes, grab the stroopwafels",item:"stroopwafels"}},obj:{finish:"Reach the end",cub:"Collect {n} cuberdons",crash:["No crashes","1 crash at most","2 crashes at most"],amb:"Let {n} ambulances through",holes:"Avoid every pothole",near:"Pull off {n} close calls",flash:"Never get caught by a speed camera",fast:"Drive {n} m flat out",mult:"Reach the \xD7{n} multiplier"},veh:{titine:{n:"Titine",d:"Three coats of paint, no airbags, a huge heart.",p:"Reliable. Well, almost."},camion:{n:"The fries van",d:"You can smell it two kilometres away.",p:"Starts with a cone and finds more"},break:{n:"The holiday estate",d:"The seaside, the dog, and too many bags.",p:"One extra life"},cuistax:{n:"The cuistax",d:"A pedal cart borrowed from the seafront. Back on Monday.",p:"Attracts cuberdons"},tracteur:{n:"Uncle\u2019s tractor",d:"Goes everywhere, mostly where it shouldn\u2019t.",p:"Immune to potholes"},roadstar:{n:"The Roadstar",d:"A convertible with rockets. Why not.",p:"Starts with a rocket, flies longer"}},items:{cub:["Cuberdon","A raspberry sweet, and your money"],frite:["Cone of fries","A shield. With three: storm!"],roadstar:["Rocket","Flies over the traffic"],gaufre:["Waffle","Points, with whipped cream"],praline:["Praline","Invincible for five seconds"],speculoos:["Speculoos","Slows down time"],pistolet:["Filled roll","Gives back a life"],mayo:["Mayonnaise","Attracts everything"]},dangers:{hole:["Pothole","Mind the hen"],amb:["Ambulance","Move over, it comes from behind"],cam:["Speed camera","Slow down before you pass it"],bau:["Hard shoulder","Three seconds, no more"],speeder:["Road hog","Overtakes left and right"],works:["Roadworks","Since 1997"]},folk:{manneken:{n:"Manneken Pis",m:"Manneken Pis on the bridge!",d:"The smallest and most famous citizen of Brussels. He owns over a thousand costumes and mostly wears none."},gilles:{n:"The Gilles of Binche",m:"The Gilles of Binche!",d:"At carnival they throw oranges to the crowd. Throwing them back brings bad luck, and it\u2019s rude."},giants:{n:"The giants of Ath",m:"The giants of Ath!",d:"Goliath gets married every August. He fights David on the same day. A busy schedule."},dragon:{n:"The Doudou of Mons",m:"The Doudou is out!",d:"Saint George fights the dragon on the main square. A hair from its tail brings a year of luck."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s says hello!",d:"The red-nosed puppet of Li\xE8ge. Stubborn, big-hearted, and always right."},moussis:{n:"The Blancs Moussis",m:"The Blancs Moussis!",d:"At the Stavelot carnival they tease everyone with their long red noses and pig bladders."},stilts:{n:"The stilt walkers of Namur",m:"The stilt walkers of Namur!",d:"They have fought each other on stilts since the fifteenth century. For the Golden Stilt."},brabo:{n:"Brabo",m:"Brabo throws the hand!",d:"He cut off the giant\u2019s hand and threw it in the Scheldt. So goes the legend of Antwerp."}},words:[["Drache","A sudden, very wet downpour.","\u201CTake your umbrella, it\u2019s going to drache.\u201D"],["Brol","A mess, or a thing with no name.","\u201CWhat\u2019s all this brol in your boot?\u201D"],["Dikkenek","Literally \u201Cfat neck\u201D: a show-off.","\u201COvertaking on the right? What a dikkenek.\u201D"],["Ket","A true Brussels kid.","\u201CHey ket, how\u2019s it going?\u201D"],["Couque","A pastry, or a very large biscuit.","\u201CA couque for the road?\u201D"],["Dringuelle","A tip, or some pocket money.","\u201CGranny gave me a dringuelle.\u201D"],["Septante","Seventy. The French need \u201Csixty-ten\u201D.","\u201CI live at number septante-sept.\u201D"],["Goesting","A craving. Impossible to translate.","\u201CI have goesting for fries.\u201D"],["Loque","A cloth to clean with.","\u201CGive the windscreen a wipe with a loque.\u201D"],["Amai","A \u201Cwow\u201D for every occasion.","\u201CAmai, what a traffic jam!\u201D"],["Zinneke","A mongrel dog, or a proudly mixed Brusseler.","\u201CMe? A pure zinneke.\u201D"],["En stoemelings","On the sly.","\u201CHe took the hard shoulder en stoemelings.\u201D"],["Fritkot","The fries stand. A national monument.","\u201CSee you at the fritkot.\u201D"],["GSM","A mobile phone. Nobody says \u201Cmobile\u201D.","\u201CPut down your GSM when you drive.\u201D"],["Non, peut-\xEAtre!","\u201CNo, maybe!\u201D It means: yes, of course.","\u201CWant some fries?\u201D \u201CNon, peut-\xEAtre!\u201D"],["Oui, sans doute!","\u201CYes, no doubt!\u201D It means: absolutely not.","\u201CAre the works finished?\u201D \u201COui, sans doute!\u201D"],["Allez","Come on. Or: go. Or: really?","\u201CAllez, drive!\u201D"],["Carabistouille","A tall tale, pure nonsense.","\u201CWorks finished tomorrow? Carabistouille!\u201D"],["Tirer son plan","\u201CPull your plan\u201D: sort it out yourself.","\u201CThe GPS is dead, tire ton plan.\u201D"],["An egg to peel","To have a bone to pick with someone.","\u201CI have an egg to peel with these roadworks.\u201D"]],msg:{"crash.hole":["Pothole! Bent rim","Potverdekke, a hole!","The hen is not amused"],"crash.works":["Right into the roadworks!","That lane was closed, you know\u2026"],"crash.acc":["Pile-up!","One more accident"],"crash.car":["Bumped! Insurance papers?","Ouch, the bodywork","That will be expensive"],"crash.truck":["Into the lorry!","He never saw you"],"crash.panne":["The broken-down car!","On the hard shoulder, really?"],"crash.amb":["You blocked the ambulance!"],"crash.pepe":["You hit grandpa!","Grandpa won\u2019t move over"],"crash.tracteur":["Into the tractor!"],"crash.speeder":["Rammed by the dikkenek!"],"crash.caravan":["The caravan got you!"],"crash.convoi":["Into the giant fries!"],"crash.boss":["Flattened by the roadworks!"],"crash.bcone":["A roadworks cone!"],"crash.baril":["A barrel of tar!"],"crash.boar":["The boar had right of way!"],"crash.chou":["Slipped on a sprout!"],"crash.velo":["Pardon, meneer!"],shield:["Saved by your fries!"],storm:["FRIES STORM!"],fly:["Lift-off!"],tunnel:["Tunnel: fingers crossed"],fog:["Fog! Can\u2019t see a thing"],boar:["Wild boar!"],choux:["Brussels sprouts!"],ice:["Ice!"],bau:["Fined: that\u2019s not a lane!"],mayoend:["Out of mayonnaise"],"flash.bau":["Caught on the hard shoulder!"],"flash.cam":["Caught at {n} km/h!"],"flash.ok":["Camera passed, good as gold"],"toll.hint":["Take the green gate"],"toll.ok":["Through!"],"toll.no":["Gate closed!"],"amb.ok":["The ambulance says thanks!"],"got.frite":["Cone! Shield ready"],"got.frite3":["3 cones: storm ready!"],"got.gaufre":["Waffle! With cream"],"got.roadstar":["Rocket on board!"],"got.praline":["Praline! Invincible!"],"got.speculoos":["Speculoos! Everything slows"],"got.pistolet":["A filled roll! +1 life"],"got.mayo":["Mayo! Everything sticks"],"bonus.count":["{n} {item}!"],"cp.clean":["{city} without a scratch!"],"cp.pass":["{city}, keep going"],"sprint.border":["Final stretch!"],"sprint.city":["{city} is in sight!"],"speeder.right":["Overtaken on the right!"],"speeder.left":["And no indicator!"],"boss.dead":["ROADWORKS FINISHED! +{n}"],"boss.hit":["End of works! It backs off"],"boss.storm":["Full load of fries!"],"boss.back":["It\u2019s reversing!"],"boss.star":["Praline beats digger!"],"say.near5":["Close calls are your thing"],"say.mult5":["\xD75! Oufti!"],"say.clean":["Not a scratch: well done"],"say.noholes":["No potholes. In Belgium!"],"say.holes3":["Your hen collection is growing"],"say.flash2":["Two photos! Want the album?"],"say.amb3":["Three ambulances: good manners"],"say.amb5":["Five! The hospital thanks you"]},bossName:"The Eternal Roadworks",bossHint:"Grab the \u201Cend of works\u201D signs",news:{1:"Grandpa at 60 and speed cameras. Pralines make you invincible.",2:"Road hogs overtake on the right. Speculoos slows down time.",3:"Caravans and sprout lorries. Mayo attracts everything.",4:"Fog, ice and wild boar. Good luck.",5:"Oversized loads. And something very big at the end."},radioName:"Traffic news",radio:{all:["Brussels Ring: traffic jam reported since 1997.","A pothole was filled this morning. Police are investigating.","Roadworks all along the line. Finished in 2041, maybe.","A driver found a road without roadworks. He is expected at the clinic.","A wild hen was spotted in a pothole. Take care.","Weather: showers, then a downpour, then showers.","Wanted: \u201Cend of works\u201D signs. No witnesses.","A waffle lorry has broken down. Please do not stop. Too late.","The hard shoulder is not an overtaking lane. Not even for you.","Andalouse sauce shortage at rest areas. The crisis team is meeting.","A dikkenek in a black car is overtaking everyone. He is late for nothing.","Six ministers of Mobility held a meeting. They set a date for the next meeting."],bxl:["Brussels tunnel: the ceiling panel is still up. Good news.","The Ring is clear! Sorry, wrong sheet."],mons:["The Doudou is out. The dragon was seen near the motorway.","Binche: the Gilles demand their own lane."],val:["Last fritkot before France. Stock up on mayonnaise.","The customs officers are bored. Give them a smile."],liege:["Downpour on the E40. Wipers at full speed.","Someone in Li\xE8ge saw the sun. He is in shock."],ard:["A wild boar is hitch-hiking to Arlon.","Dense fog. The fir trees are gone, the boar are not."],anv:["Port of Antwerp: a container of fries fell onto the E19.","The caravans are back from holiday. Good luck."]},vms:{all:[["ROADWORKS","UNTIL 2041"],["RING","JAM SINCE 1997"],["POTHOLES","FOR 12 KM"],["RAIN","TOMORROW TOO"],["FRIES","IN 500 M"],["CAUTION","HENS ON THE ROAD"],["ROAD IN GOOD STATE","(JUST KIDDING)"],["DON\u2019T PANIC","THIS IS NORMAL"],["SLOW DOWN","OR DON\u2019T"],["HOLD ON TO","YOUR WHEELS"],["ROAD HOGS","IN YOUR MIRROR"],["DIVERSION","OF THE DIVERSION"]],bxl:[["TUNNEL","FINGERS CROSSED"]],mons:[["DOUDOU","ON SUNDAY"]],val:[["FRANCE","ALMOST"]],liege:[["NATIONAL","DOWNPOUR"]],ard:[["WILD BOAR","FOR 20 KM"]],anv:[["ETERNAL ROADWORKS","STRAIGHT ON"]],fr:[["TOLL","LEFT, RIGHT\u2026"]],de:[["ENDE","TEMPOLIMIT"]],lux:[["FUEL","CHEAPER HERE"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["Stage complete. The roadworks are still there.","You made it! The fritkot was still open.","Well driven. The GPS applauds."],fr:["Welcome to France! The potholes stayed at the border.","You pay tolls here. But it\u2019s smooth."],de:["Willkommen! The road is so smooth it\u2019s almost boring.","No limit in Germany. Enjoy."],lux:["Welcome to Luxembourg. Fill up, you\u2019ll be back.","Even jerrycans make a profit here."],nl:["Welkom! Cyclists are always right here.","The road is flat. So is the caravan."]},guy:["Pfff\u2026 the Ring.","The roadworks? Since 1997.","Fancy some fries?","Is it moving? No.","Sant\xE9!","It\u2019s going to rain, mark my words.","I\u2019m not moving from here.","Did you see that dikkenek?"],over:["The tow truck is coming. In two hours.","The mechanic said \u201Camai\u201D and smiled.","An accident form, in three languages.","Titine has seen worse. But not much."]};var Xg="2.0.2",dp="MikabouX",qg="mb.technogeek@atomicmail.io",$g="mikaboux.github.io/belgian-roads/confidentialite.html",Ga={fr:_h,nl:Dg,en:Ug},B=_h,Le=n=>document.getElementById(n),ke=()=>mn;var _l=(n,e)=>e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]===void 0?"":e[i]):n,ts=n=>Math.round(n).toLocaleString(B.code==="en"?"en-GB":B.code==="nl"?"nl-BE":"fr-BE").replace(/\u202f/g,"\xA0"),Mh=window.BRNative,C2={pause:'<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',back:'<path d="M15.5 3.5 7 12l8.5 8.5 2-2L11 12l6.5-6.5z"/>',gear:'<path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>',car:'<path d="M5 11 6.7 6.6A2.5 2.5 0 0 1 9 5h6a2.5 2.5 0 0 1 2.3 1.6L19 11a2 2 0 0 1 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 0 1 2-2zm2.2 0h9.6l-1.3-3.4a.8.8 0 0 0-.7-.6H9.2a.8.8 0 0 0-.7.6zM6.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>',book:'<path d="M4 4h6a3 3 0 0 1 2 .8A3 3 0 0 1 14 4h6v15h-6a2 2 0 0 0-2 1.5A2 2 0 0 0 10 19H4zm2 2v11h4c.4 0 .7 0 1 .2V7a1 1 0 0 0-1-1zm12 0h-4a1 1 0 0 0-1 1v10.200c.3-.2.6-.2 1-.2h4z"/>',map:'<path d="M9 3 3 5.500v15.500l6-2.500 6 2.500 6-2.500V3l-6 2.500zm1 2.600 4 1.700v11.100l-4-1.700zM5 6.800l3-1.300v11.200l-3 1.300zm14 10.400-3 1.300V7.300l3-1.300z"/>',lock:'<path d="M7 10V8a5 5 0 0 1 10 0v2h1.500v11h-13V10zm2.200 0h5.600V8a2.800 2.800 0 0 0-5.600 0z"/>',star:'<path d="m12 2 3 6.600 7.100.8-5.300 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L1.900 9.400 9 8.600z"/>',wheel:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.200a5.800 5.800 0 1 1 0 11.600 5.800 5.800 0 0 1 0-11.600zm0 2.300a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/>',left:'<path d="M15.500 3.500 7 12l8.500 8.500 2-2L11 12l6.500-6.500z"/>',right:'<path d="m8.500 3.500 8.500 8.500-8.500 8.500-2-2L13 12 6.500 5.500z"/>',check:'<path d="m9.500 18.500-6-6 2.200-2.200 3.800 3.800L18.300 5.300l2.200 2.200z"/>',radio:'<path d="m17.500 2 .8 1.900L10 7h10v13H4V8.300L17.500 2zM8 11a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm6 1v2h4v-2zm0 4v2h4v-2z"/>',loop:'<path d="M12 5V2l5 4-5 4V7a5 5 0 1 0 5 5h2.200A7.200 7.200 0 1 1 12 5z"/>',up:'<path d="M3.500 15.500 12 7l8.500 8.500-2 2L12 11l-6.500 6.500z"/>'},vn=(n,e="")=>`<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true">${C2[n]}</svg>`,Di=(n,e="")=>`<img class="${e}" src="img/${n}.webp" alt="" draggable="false">`,I2=(n,e="")=>`<span class="stars ${e}" role="img" aria-label="${fh(n)}/3">${[0,1,2].map(t=>vn("star",n[t]?"on":"")).join("")}</span>`,Et=(n,e,t="",i="")=>`<button class="btn ${t}" data-a="${n}">${i?vn(i):""}<span>${e}</span></button>`,yp=n=>`<span class="plate ${n.ring?"ring":""}">${n.route}</span>`,Yg=n=>`<span class="cubs">${Di("cub")}<b>${ts(n)}</b></span>`,bl=n=>n.k==="crash"?B.obj.crash[n.n]:_l(B.obj[n.k],{n:n.n}),xn=null,Ah=null,Sh=0,on=0,rr=0,Ha=0,Qn=null,Mp=[],Sp=[],wp=!1,P2=()=>wp;function ei(n,e,t={}){let i=xn===n;xn=n,wp=!!t.opaque,Le("screen").className="scr-"+n+(t.opaque?" opaque":""),Le("screen").innerHTML=e,Le("screen").hidden=!n,Le("hud").hidden=!!n,i||(Le("screen").scrollTop=0),Rh();let s=Le("screen").querySelector("[data-focus]");s&&matchMedia("(hover:hover)").matches&&s.focus({preventScroll:!0})}function Ep(n){Ah=!0;let e=Le("sheet");e.innerHTML=`<div class="card">${n}</div>`,e.hidden=!1}function Rh(){Ah=null,Le("sheet").hidden=!0,Le("sheet").innerHTML=""}var Va=(n,e="",t="home")=>`<header class="bar"><button class="round" data-a="${t}" aria-label="${B.ui.back}">${vn("back")}</button><h2>${n}</h2>${e}</header>`;function za(){u.mode!=="title"&&Fr(wt(["mons","val","anv","bxl"])),at.mode="game",yl(),sr(!1),gn("accueil");let n=Tp(),e=fl()>0;ei("title",`<div class="logo"><div class="posts"></div><div class="sign"><span class="plate">E40</span><h1>Belgian<br>Roads</h1><p>${B.ui.tagline}</p></div></div><div class="grow"></div>
   <div class="menu"><div class="langs" role="group" aria-label="${B.ui.language}">${Object.keys(Ga).map(t=>`<button data-a="lang:${t}" class="${B.code===t?"on":""}" lang="${t}">${t.toUpperCase()}</button>`).join("")}</div>
   <button class="btn go" data-a="map" data-focus><span>${B.ui.play}</span><small>${e?B.ui[n.tour?"tour2":"tour1"]+" \xB7 "+B.levels[Ln[n.level].id].from+" \u2192 "+B.levels[Ln[n.level].id].to:B.levels.bxl.name}</small></button>
   <div class="row3">${Et("garage",B.ui.garage,"blue","car")}${Et("album",B.ui.album,"blue","book")}${Et("settings",B.ui.settings,"blue","gear")}</div>
   <div class="foot">${Yg(ke().cubs)}<span class="cubs">${vn("star","on")}<b>${fl()}</b></span><span>${B.ui.best} <b>${ts(ke().best)}</b></span></div></div>`)}function Tp(){for(let n of[0,1])for(let e=0;e<6;e++)if(Qi(e,n)&&!Ki(e,n)[0])return{level:e,tour:n};return{level:0,tour:Qi(0,1)?1:0}}function pp(){u.mode!=="title"&&Fr("mons"),at.mode="game",sr(!1),gn("accueil");let n=Qi(0,1),e=Tp(),t=dh(),i=s=>{let r=Ln[s],a=B.levels[r.id],o=Qi(s,on),l=Ki(s,on),c=e.level===s&&e.tour===on;return`<button class="stage ${o?"":"off"} ${c?"cur":""}" data-a="stage:${s}" style="--sky:url(img/sky_${r.id}${on?"2":""}.webp)"><i class="dot"></i><span class="pan"><span class="top">${yp(r)}<b>${a.from} \u2192 ${a.to}</b></span><small>${a.name}</small>${o?I2(l):`<span class="lk">${vn("lock")}</span>`}</span></button>`};ei("map",Va(B.ui.map,`<span class="cubs">${vn("star","on")}<b>${fl()}</b></span>`)+`<div class="tabs"><button data-a="tour:0" class="${on?"":"on"}">${B.ui.tour1}</button><button data-a="tour:1" class="${on?"on":""} ${n?"":"off"}">${n?"":vn("lock")}${B.ui.tour2}</button></div>
   <div class="route">${[0,1,2,3,4,5].map(i).join("")}</div>
   <button class="stage end ${t?"":"off"}" data-a="endless" style="--sky:url(img/sky_bxl.webp)"><span class="pan"><span class="top">${vn("loop")}<b>${B.ui.endless}</b></span><small>${t?B.ui.endlessSub:B.ui.needEndless}</small>${t?ke().bestEndless?`<span class="rec">${B.ui.best} ${ts(ke().bestEndless)}</span>`:"":`<span class="lk">${vn("lock")}</span>`}</span></button>`,{opaque:!0})}function L2(n){if(!Qi(n,on)){En("no"),es(B.ui.needStage);return}let e=Ln[n],t=B.levels[e.id],i=Ki(n,on),s=kr(n,on),r=on===0&&B.news[n];Ep(`<div class="hero" style="background-image:url(img/sky_${e.id}${on?"2":""}.webp)"><div class="mini">${yp(e)}<b>${t.to}</b><em>${e.km}</em></div></div><h3>${t.name}</h3><p>${t.sub}</p>
   <ul class="objs">${[B.obj.finish,bl(s[0]),bl(s[1])].map((a,o)=>`<li class="${i[o]?"on":""}">${vn("star")}${a}</li>`).join("")}</ul>${r?`<p class="news">${vn("radio")}<span>${r}</span></p>`:""}
   <div class="two">${Et("close",B.ui.back,"ghost")}${Et("go:"+n,B.ui.play,"yellow")}</div>`)}function ml(){u.mode!=="title"&&Fr("mons"),sr(!1),gn("accueil"),at.mode="garage",xn!=="garage"&&(rr=Math.max(0,ui.findIndex(r=>r.id===ke().car)));let n=ui[rr],e=B.veh[n.id],t=ke().cars.includes(n.id),i=jg(n);at.vehicle=n.id,at.paint=Dr[i];let s=n.price-ke().cubs;ei("garage",Va(B.ui.garage,Yg(ke().cubs))+`<div class="grow"></div><button class="round arrow l" data-a="gar:-1" aria-label="\u2190">${vn("left")}</button><button class="round arrow r" data-a="gar:1" aria-label="\u2192">${vn("right")}</button>
   <div class="panel"><div class="dots">${ui.map((r,a)=>`<i class="${a===rr?"on":""}"></i>`).join("")}</div><h3>${e.n}</h3><p>${e.d}</p><p class="perk">${vn("check")}${e.p}</p>
   ${t?`<div class="paints" role="group" aria-label="${B.ui.color}">${Dr.map((r,a)=>`<button data-a="paint:${a}" style="--c:${r}" class="${a===i?"on":""}" aria-label="${B.ui.color} ${a+1}"></button>`).join("")}</div>${ke().car===n.id?Et("home",B.ui.used,"green","check"):Et("drive",B.ui.use,"yellow")}`:`<button class="btn ${s>0?"dis":"yellow"}" data-a="buy"><span>${B.ui.buy}</span>${Di("cub")}<b>${ts(n.price)}</b></button>${s>0?`<p class="sub">${_l(B.ui.missing,{n:ts(s)})}</p>`:""}`}</div>`)}var jg=n=>ke().paint[n.id]===void 0?n.paint:ke().paint[n.id];function yl(){let n=ui.find(e=>e.id===ke().car);return at.vehicle=n.id,at.paint=Dr[jg(n)],n}function kg(){u.mode!=="title"&&Fr("mons"),sr(!1),gn("accueil");let n=B.words,e=ke().folk,t=ke().words;ei("album",Va(B.ui.album)+`<div class="tabs"><button data-a="tab:0" class="${Sh?"":"on"}">${B.ui.albumFolk} <small>${e.length}/${Uh.length}</small></button><button data-a="tab:1" class="${Sh?"on":""}">${B.ui.albumWords} <small>${t.length}/${kh}</small></button></div>`+(Sh?`<div class="words">${n.map((i,s)=>t.includes(s)?`<article><h4>${i[0]}</h4><p>${i[1]}</p><p class="ex">${i[2]}</p></article>`:`<article class="off"><h4>${"\u2022".repeat(Math.min(9,i[0].length))}</h4><p>${B.ui.wordHint}</p></article>`).join("")}</div>`:`<div class="folk">${Uh.map(i=>{let s=e.includes(i);return`<button class="${s?"":"off"}" data-a="folk:${i}">${Di("folk_"+i)}<b>${s?B.folk[i].n:"?"}</b></button>`}).join("")}</div>`),{opaque:!0})}function N2(n){if(!ke().folk.includes(n)){es(B.ui.folkHint);return}let e=B.folk[n];Ep(`<div class="fig">${Di("folk_"+n)}</div><h3>${e.n}</h3><p>${e.d}</p>${Et("close",B.ui.close,"yellow")}`)}var Ba="title";function mp(){let n=ke(),e=(r,a,o)=>`<div class="seg">${o.map(([l,c])=>`<button data-a="set:${r}:${l}" class="${String(a)===String(l)?"on":""}" aria-pressed="${String(a)===String(l)}">${c}</button>`).join("")}</div>`,t=[["1",B.ui.on],["0",B.ui.off]],i=(r,a,o="")=>`<div class="line"><span>${r}${o?`<small>${o}</small>`:""}</span>${a}</div>`,s=(r,a,o)=>`<label class="line"><span>${o}</span><input type="range" min="0" max="1" step=".05" value="${a}" data-k="${r}" style="--v:${a*100}%"></label>`;ei("settings",Va(B.ui.settings,"","setback")+`<div class="list">${i(B.ui.language,e("lang",B.code,Object.values(Ga).map(r=>[r.code,r.label])))}${s("music",n.music,B.ui.music)}${s("sound",n.sound,B.ui.sounds)}
   ${i(B.ui.vibration,e("vib",n.vib?1:0,t))}${i(B.ui.quality,e("quality",n.quality,[["auto",B.ui.qAuto],["low",B.ui.qLow],["medium",B.ui.qMedium],["high",B.ui.qHigh]]))}${i(B.ui.calm,e("calm",n.calm?1:0,t),B.ui.calmSub)}${i(B.ui.buttons,e("buttons",n.buttons?1:0,t),B.ui.buttonsSub)}
   <div class="col">${Et("how",B.ui.howto,"blue")}${Ba==="title"?Et("tuto",B.ui.tutorial,"blue"):""}${Et("about",B.ui.about,"blue")}${Ba==="title"?Et("reset",B.ui.reset,"ghost red"):""}</div></div>`,{opaque:!0})}function D2(){let n=(e,t)=>`<li>${e==="bau"?'<span class="bau"></span>':Di(e)}<span><b>${t[0]}</b>${t[1]}</span></li>`;ei("how",Va(B.ui.howto,"","settings")+`<div class="list"><div class="swipes"><div><i class="h"></i><span>\u2190 \u2192</span></div><div><i class="v"></i><span>\u2191 \u2193</span></div></div><h3>${B.ui.objects}</h3><ul class="items">${Object.entries(B.items).map(([e,t])=>n(e,t)).join("")}</ul><h3>${B.ui.dangers}</h3><ul class="items">${Object.entries(B.dangers).map(([e,t])=>n(e,t)).join("")}</ul></div>`,{opaque:!0})}function U2(){ei("about",Va(B.ui.about,"","settings")+`<div class="list text"><p>${B.ui.aboutText}</p><h3>${B.ui.privacy}</h3><p>${B.ui.privacyText}</p><p>${Mh?$g:`<a href="confidentialite.html" target="_blank" rel="noopener">${B.ui.privacyLink}</a>`}</p><h3>${B.ui.editor}</h3><p>${dp}, ${B.ui.country}<br>${qg}</p><h3>${B.ui.creditsT}</h3><p>${_l(B.ui.credits,{who:dp})}</p><p class="sub">${B.ui.version} ${Xg}</p></div>`,{opaque:!0})}var ar=null;function Ap(n){ir(),En("tap"),Ha=0,Mp=[],Sp=[],ar=null,at.mode="game";let e=yl();ei("",""),n(e),Le("screen").hidden=!0,Le("hud").hidden=!1,sr(!1),rx(),Le("msgs").innerHTML="",Ip()}function vl(n,e=on){Qn={level:n,tour:e},Ap(t=>Xh({level:n,tour:e,perk:t.perk,tutorial:!ke().tut&&n===0&&e===0})),gn("route"),u.sky==="pluie"&&Ml(0),u.tut?ax("right"):Rp()}function Rp(){let n=B.levels[u.lv.id],e=Le("intro");e.innerHTML=`<div class="mini">${yp(u.lv)}<b>${u.endless?B.ui.endless:n.to}</b>${u.endless?"":`<em>${u.lv.km}</em>`}</div>${u.endless?"":`<ul>${kr(u.level,u.tour).map(t=>`<li>${vn("star")}${bl(t)}</li>`).join("")}</ul>`}`,e.className="",e.offsetWidth,e.className="on"}function gp(){if(!dh()){En("no"),es(B.ui.needEndless);return}Qn={endless:!0},Ap(n=>qh({perk:n.perk})),gn("route"),Rp()}function xp(){let n=Ln[Qn.level].bonus;Ap(()=>$h(n)),gn("kermesse");let e=B.bonus[n],t=Le("intro");t.innerHTML=`<div class="mini green"><span class="plate">${ss[n].route}</span><b>${e.name}</b></div><p>${e.sub}</p>`,t.className="",t.offsetWidth,t.className="on"}function or(){u.mode==="play"&&(Oi("pause"),at.mode="aire",sr(!0),Ba="pause",Zg())}function Zg(){at.mode="aire",ei("pause",`<div class="bubble" id="bubble">${B.guy[0]}</div><div class="grow"></div><div class="panel"><h2>${B.ui.pause}</h2>${!u.bonus&&!u.endless?`<ul class="objs small">${kr(u.level,u.tour).map(n=>{let e=n.k==="crash"||n.k==="holes"||n.k==="flash",t=Ya(n);return`<li class="${t?"on":""}">${vn("star")}${bl(n)}<em>${e?t?"":u.st[n.k]:Math.min(n.n,Math.floor(u.st[n.k]))+"/"+n.n}</em></li>`}).join("")}</ul>`:""}${Et("resume",B.ui.resume,"yellow")}<div class="two">${Et("settings",B.ui.settings,"blue","gear")}${Et("restart",B.ui.restart,"blue","loop")}</div>${Et("map",B.ui.quit,"ghost")}<p class="sub">${B.ui.beer}</p></div>`)}function Jg(){at.mode="game",ei("",""),Le("screen").hidden=!0,Le("hud").hidden=!1,sr(!1),bh(),Oi("play"),u.player.inv=Math.max(u.player.inv,1.2),Ip()}function Ml(n){let e=ke().words;if(n===void 0){let t=[...Array(kh).keys()].filter(i=>!e.includes(i));if(!t.length)return;n=wt(t)}e.includes(n)||(e.push(n),Mp.push(n),Hn())}function wh(n,e,t=700){if(!n)return;let i=performance.now();(function s(){let r=cn((performance.now()-i)/t,0,1);n.textContent=ts(e*(1-(1-r)**3)),r<1&&n.isConnected&&requestAnimationFrame(s)})()}var Cp=()=>Sp.slice(-2).map(n=>`<div class="gift">${Di("folk_"+n)}<span><small>${B.ui.newFolk}</small><b>${B.folk[n].n}</b></span></div>`).join("")+Mp.slice(-1).map(n=>`<div class="gift word"><span><small>${B.ui.newWord}</small><b>${B.words[n][0]}</b>${B.words[n][1]}</span></div>`).join("");function Kg(){let{level:n,tour:e}=Qn,t=Ln[n],i=kr(n,e),s=[1,Ya(i[0])?1:0,Ya(i[1])?1:0],r=Ki(n,e),a=hh(n,e),o=0;s.forEach((v,M)=>{v&&!r[M]&&(o+=e?80:50)}),ke().stars[a]=s.map((v,M)=>v||r[M]?1:0),Ml();let l=Ha+o;ke().cubs+=l;let c=Math.round(u.score),f=c>(ke().score[a]||0)&&(ke().score[a]||0)>0;ke().score[a]=Math.max(c,ke().score[a]||0),ke().best=Math.max(ke().best,c),Hn(),gn(null),gn("gagne"),pn(0,6,24,"confetti",90),Pe("vib",[80,60,80]);let p=n===5&&e===0&&!r[0],d=t.country,h=n<5||Qi(0,1)&&e===0;ei("result",`<div class="grow"></div><div class="panel"><p class="kick">${B.levels[t.id].from} \u2192 ${B.levels[t.id].to}</p><h2>${p?B.ui.final:d?B.ui.border:B.ui.done}</h2><p>${p?B.ui.finalSub:wt(B.end[d||"none"])}</p><div class="big">${[0,1,2].map(v=>`<i class="${s[v]?"on":r[v]?"old":""}" style="--d:${.25+v*.32}s">${vn("star")}</i>`).join("")}</div>
   <ul class="objs small">${i.map((v,M)=>`<li class="${s[M+1]?"on":""}">${vn("star")}${bl(v)}</li>`).join("")}</ul><div class="sums"><div><small>${B.ui.score}${f?" \xB7 "+B.ui.newBest:""}</small><b id="cs">0</b></div><div><small>${B.ui.cub}</small><b><span id="cc">0</span>${Di("cub")}</b></div></div>${Cp()}
   ${t.bonus?Et("bonus",B.ui.bonusGo+(B.code==="fr"?"\xA0: ":": ")+B.bonus[t.bonus].name,"yellow"):h?Et("next",B.ui.next,"yellow"):Et("map",B.ui.toMap,"yellow")}<div class="two">${Et("restart",B.ui.again,"blue","loop")}${Et("map",B.ui.map,"blue","map")}</div></div>`),wh(Le("cs"),c),wh(Le("cc"),l),s.forEach((v,M)=>{v&&setTimeout(()=>xn==="result"&&En("star"),260+M*320)})}function Qg(){let n=u.bonus,e=B.bonus[n.kind],t=n.n*2;ke().cubs+=t,Ml(),Hn(),gn(null),gn("gagne");let i=Qn.level<5||Qn.tour===0&&Qi(0,1);ei("result",`<div class="grow"></div><div class="panel"><h2>${B.ui.bonusDone}</h2><p>${_l(B.ui.bonusEarn,{n:n.n,item:e.item})}</p><div class="haul">${Di(ss[n.kind].item)}<b>\xD7${n.n}</b><span>=</span>${Di("cub")}<b id="cc">0</b></div>${Cp()}${i?Et("next",B.ui.next,"yellow"):Et("map",B.ui.toMap,"yellow")}<div class="two">${Et("bonusagain",B.ui.again,"blue","loop")}${Et("map",B.ui.map,"blue","map")}</div></div>`),wh(Le("cc"),t)}var vp=!1;function ex(){let n=!u.continued,e=Math.round(u.score),t=!1;u.endless&&e>ke().bestEndless&&(t=ke().bestEndless>0,ke().bestEndless=e),ke().best=Math.max(ke().best,e),n||Ch(),Hn(),gn(null),gn("perdu"),Pe("vib",[60,60,200]),ei("over",`<div class="grow"></div><div class="panel"><h2>${B.ui.over}</h2><p>${wt(B.over)}</p><div class="sums"><div><small>${t?B.ui.newBest:B.ui.score}</small><b id="cs">0</b></div><div><small>${u.endless?B.ui.distance:B.ui.cub}</small><b>${u.endless?ts(u.dist)+" m":ts(Ha)+Di("cub")}</b></div></div>${n?"":Cp()}
   ${n?Et("continue",B.ui.contFree,"yellow")+`<p class="sub">${B.ui.contOnce}</p>`:Et("restart",B.ui.again,"yellow","loop")}<div class="two">${n?Et("restart",B.ui.restart,"blue","loop"):Et("garage",B.ui.garage,"blue","car")}${Et("map",B.ui.giveUp,"blue")}</div></div>`),wh(Le("cs"),e)}function Ch(){vp||(vp=!0,ke().cubs+=Ha,Ha=0,Hn())}var ns={},gl=(n,e)=>{ns[n]!==e&&(ns[n]=e,Le(n).textContent=e)},Oa=(n,e,t)=>{let i=n+e;ns[i]!==t&&(ns[i]=t,Le(n).classList.toggle(e,t))},xl=(n,e,t)=>{let i=n+e;ns[i]!==t&&(ns[i]=t,Le(n).style.setProperty(e,t))};function Ip(){for(let e in ns)delete ns[e];vp=!1,Pp(),tx();let n=u.bonus;Le("hud").classList.toggle("bonus",!!n),Le("dest").textContent=n||u.endless?"":B.levels[u.lv.id].to,Le("hudItem").src="img/"+(n?ss[n.kind].item:"cub")+".webp",Le("ticks").hidden=!!n||u.endless,Le("radio").className="",Le("boss").hidden=!0,Le("btns").hidden=!ke().buttons,Le("gear").setAttribute("aria-label",B.ui.kmh),Lp()}function Pp(){Le("lives").innerHTML=u.bonus?"":[...Array(Math.max(u.maxLives,u.lives))].map((n,e)=>vn("wheel",e<u.lives?"on":"")).join("")}function tx(){let n=u.cornets;Le("kC").dataset.n=Math.min(3,n),Le("nC").textContent=n,Le("kC").classList.toggle("ready",n>=3),Le("nR").textContent=u.roadstars,Le("kR").classList.toggle("ready",u.roadstars>0),Le("kC").classList.toggle("has",n>0),Le("skills").hidden=!!u.bonus}function Lp(){gl("score",ts(u.score)),gl("mult","\xD7"+u.mult),Oa("mult","hot",u.mult>1),xl("multB","--p",Math.round((u.mult>=5?6:u.multP)/6*100)+"%"),gl("nCub",u.bonus?u.bonus.n:u.st.cub),xl("prog","--p",(cn($a(),0,1)*100).toFixed(1)+"%"),gl("speed",Cl()),Oa("gear","g0",u.gear===0),Oa("gear","g1",u.gear===1),Oa("gear","g2",u.gear===2),gl("gname",B.ui.gears[u.gear]);let n=u.star>0?["praline",u.star/5]:u.slow>0?["speculoos",u.slow/4.5]:u.mayo>0?["mayo",u.mayo/8]:u.fly>0?["roadstar",u.fly/u.flyMax]:null,e=n?n[0]:"";ns.pw!==e&&(ns.pw=e,Le("power").hidden=!n,n&&(Le("powerI").src="img/"+e+".webp")),n&&xl("power","--p",Math.round(n[1]*360)+"deg");let t=u.boss;(!!t&&t.st!=="dead")===Le("boss").hidden&&(Le("boss").hidden=!(t&&t.st!=="dead")),t&&xl("boss","--p",Math.round(t.hp/t.max*100)+"%"),u.bau>.8?Oa("bau","on",!0):Oa("bau","on",!1),xl("bau","--p",Math.round(cn(u.bau/3.4,0,1)*100)+"%")}var nx=()=>Promise.all(["mir_ambulance","mir_speeder","cub","frite","roadstar","praline","speculoos","mayo"].map(n=>ix(n).decode().catch(()=>{}))),k2=()=>Le("mirror").getContext("2d"),yh=0,Fg={},ix=n=>Fg[n]||(Fg[n]=Object.assign(new Image,{src:"img/"+n+".webp"}));function sx(n){let e=u.amb&&(u.amb.warn>0||u.amb.s<bn()-1)?u.amb:null,t=!e&&u.objs.find(b=>b.type==="speeder"&&!b.dead&&(b.warn>0||b.s<bn()-1)),i=u.mode==="play"&&!!(e||t);yh+=((i?1:0)-yh)*Math.min(1,n*9);let s=Le("mirror");if(s.style.opacity=yh,s.style.transform=`translateX(-50%) translateY(${(1-yh)*-34}px)`,!i)return;let r=k2(),a=300,o=96,l=performance.now()/1e3;r.save(),r.clearRect(0,0,a,o);let c=r.createLinearGradient(0,0,0,o*.45),f=np();c.addColorStop(0,f[1]),c.addColorStop(1,f[3]),r.fillStyle=c,r.fillRect(0,0,a,o*.45),r.fillStyle=ip(),r.fillRect(0,o*.42,a,o),r.fillStyle="#4a4e57",r.beginPath(),r.moveTo(a*.44,o*.42),r.lineTo(a*.56,o*.42),r.lineTo(a*1.12,o),r.lineTo(-a*.12,o),r.fill(),r.strokeStyle="#e9e7de",r.lineWidth=3,r.setLineDash([9,12]),r.lineDashOffset=-l*150;for(let b of[.36,.64])r.beginPath(),r.moveTo(a*(.5+(b-.5)*.24),o*.44),r.lineTo(a*(.5+(b-.5)*1.6),o),r.stroke();let p=e?e.warn>0?e.warn/2:0:t.warn>0?t.warn/1.4:0,d=1-cn(p,0,1),h=22+d*d*78,v=e?e.x-u.player.x:0,M=a/2-v*(5+d*9),x=o*.46+d*o*.36,m=ix(e?"mir_ambulance":"mir_speeder");if(m.complete&&m.naturalWidth&&r.drawImage(m,M-h*.75,x-h*.95,h*1.5,h*1.5),e){let b=Math.floor(l*8)%2;for(let w of[-1,1]){let g=r.createRadialGradient(M+w*h*.3,x-h*.5,0,M+w*h*.3,x-h*.5,h*.6);g.addColorStop(0,w>0==!!b?"rgba(90,150,255,.95)":"rgba(90,150,255,.15)"),g.addColorStop(1,"rgba(90,150,255,0)"),r.fillStyle=g,r.fillRect(M-h*2,x-h*1.5,h*4,h*2)}}else if(Math.floor(l*9)%2)for(let b of[-1,1]){let w=r.createRadialGradient(M+b*h*.32,x-h*.1,0,M+b*h*.32,x-h*.1,h*.4);w.addColorStop(0,"rgba(255,255,230,1)"),w.addColorStop(1,"rgba(255,255,230,0)"),r.fillStyle=w,r.fillRect(M-h,x-h,h*2,h*2)}r.restore()}var Og=0,zg=0,F2={crash:3,storm:3,boss:3,got:2,cp:2,sprint:2,folk:1,say:1,flash:2,amb:2};Lt("msg",(n,e,t)=>{let i=n.split(".")[0],s=F2[i]||1,r;if(i==="folk")r=B.folk[n.slice(5)].m;else{let l=B.msg[n];if(!l)return;let c={...t};c.item&&(c.item=B.items[c.item]?B.items[c.item][0]:B.bonus[u.bonus.kind].item),c.city&&(c.city=O2(c.city)),c.n&&(c.n=ts(c.n)),r=_l(wt(l),c)}if(performance.now()<Og&&s<zg)return;Og=performance.now()+900,zg=s;let a=Le("msgs");for(;a.children.length>1;)a.firstChild.remove();a.firstChild&&a.firstChild.classList.add("out");let o=document.createElement("div");o.className="m "+e,o.textContent=r,a.append(o),setTimeout(()=>o.remove(),1900)});var O2=n=>{let e=B.levels[u.lv.id];return n==="to"?e.to:n==="mid0"?e.mid[0]:e.mid[1]},fp=0;Lt("pop",(n,e)=>{if(fp>5)return;fp++;let t=document.createElement("div");t.className="p "+(e||""),t.textContent=n;let[i,s]=tp(u.player.x,1.8+u.player.lift*5,bn()+1);t.style.left=cn(i,40,innerWidth-40)+"px",t.style.top=s+"px",Le("pops").append(t),setTimeout(()=>{t.remove(),fp--},850)});var Bg;Lt("radio",(n,e)=>{let t=Le("radio");t.querySelector("span").textContent=n==="news"?B.news[e]:wt([...B.radio.all,...B.radio[e]||[],...B.radio[e]||[]]),t.querySelector("b").textContent=B.radioName,t.className="on",clearTimeout(Bg),Bg=setTimeout(()=>t.className="",6200)});var Gg;function es(n){let e=Le("toast");e.textContent=n,e.className="on",clearTimeout(Gg),Gg=setTimeout(rx,2200)}function rx(){Le("toast").className=""}Lt("skills",tx);Lt("lives",()=>{Pp()});Lt("impact",()=>{Le("intro").className="",requestAnimationFrame(()=>{Pp();let n=Le("lives");n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit")})});Lt("cub",()=>{Ha++});Lt("mult",()=>{let n=Le("multB");n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")});Lt("folk",n=>{ke().folk.includes(n)||(ke().folk.push(n),Sp.push(n),Hn(),setTimeout(()=>es(B.folk[n].n),900))});Lt("word",n=>Ml(n));Lt("boss",n=>{n==="start"?(gn("boss"),Le("bossN").textContent=B.bossName,Le("bossH").textContent=B.bossHint,Le("bossH").className="on",setTimeout(()=>Le("bossH").className="",5200)):gn("route")});Lt("leg",()=>{let n=B.levels[u.lv.id];es(n.name),u.sky==="pluie"&&Ml(0)});Lt("vib",n=>{if(ke().vib)try{Mh&&Mh.vibrate?Mh.vibrate(JSON.stringify([].concat(n))):navigator.vibrate&&navigator.vibrate(n)}catch{}});Lt("mode",n=>{(n==="leveldone"||n==="bonusdone")&&(ar=[n,performance.now()+900])});Lt("dying",()=>{ar=["dying",performance.now()+1500],gn(null)});var Hg={right:"h r",left:"h l",up:"v u",down:"v d",cub:""};function ax(n){let e=Le("tut");if(n==="done"){ke().tut=!0,Hn(),e.innerHTML=`<p>${B.tut.done}</p>`,setTimeout(()=>{e.className="",u.mode==="play"&&Rp()},1900);return}e.innerHTML=`${Hg[n]?`<i class="hand ${Hg[n]}"></i>`:Di("cub")}<p>${B.tut[n]}</p>`,e.className="on"}Lt("tut",ax);var Eh={home:za,map:pp,close:Rh,resume:Jg,garage(){ml()},album:kg,how:D2,about:U2,next(){let n=Qn.level<5?Qn.level+1:0;Qn.level===5?on=1:on=Qn.tour,vl(n,on)},bonus:xp,bonusagain:xp,settings(){xn==="title"&&(Ba="title"),xn==="pause"&&(Ba="pause"),mp()},setback(){Ba==="pause"?Zg():za()},stage(n){L2(+n)},go(n){vl(+n)},endless:gp,tour(n){if(+n&&!Qi(0,1)){En("no"),es(B.ui.tour2Lock);return}on=+n,pp()},tab(n){Sh=+n,kg()},folk:N2,restart(){Ch(),Qn.endless?gp():vl(Qn.level,Qn.tour)},continue(){at.mode="game",ei("",""),Le("screen").hidden=!0,Le("hud").hidden=!1,ar=null,jh(),Ip(),gn(u.boss?"boss":"route")},gar(n){rr=(rr+ +n+ui.length)%ui.length,at.orbit=.5,ml()},paint(n){ke().paint[ui[rr].id]=+n,Hn(),ml()},drive(){ke().car=ui[rr].id,Hn(),En("good"),ml()},buy(){let n=ui[rr];if(ke().cubs<n.price){En("no"),es(B.ui.notEnough);return}ke().cubs-=n.price,ke().cars.push(n.id),ke().car=n.id,Hn(),En("buy"),pn(u.player.x,3,11,"confetti",70),ml(),es(B.ui.newCar)},lang(n){Th(n),ke().lang=n,Hn(),za()},tuto(){ke().tut=!1,on=0,vl(0,0)},reset(){Ep(`<p>${B.ui.resetAsk}</p><div class="two">${Et("close",B.ui.no,"blue")}${Et("wipe",B.ui.yes,"red")}</div>`)},wipe(){ap(),on=0,yl(),za()},set(n,e){n==="lang"?(Th(e),ke().lang=e):n==="quality"?(ke().quality=e,ch(e)):(ke()[n]=e==="1",n==="calm"&&(at.calm=ke().calm),n==="vib"&&ke().vib&&Pe("vib",60)),Hn(),mp()}},bp=n=>typeof n=="string"?n.replace(/ ([!?:;»])/g,"\xA0$1").replace(/« /g,"\xAB\xA0"):Array.isArray(n)?n.map(bp):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,bp(t)])):n;Ga.fr=B=bp(_h);function Th(n){B=Ga[n]||Ga.fr,document.documentElement.lang=B.code,Qd()}document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");if(!e){Ah&&n.target.id==="sheet"&&Rh();return}ir();let[t,...i]=e.dataset.a.split(":");t!=="go"&&t!=="buy"&&t!=="gar"&&En("tap"),["map","garage","home"].includes(t)&&["over","pause","result"].includes(xn)&&Ch(),Eh[t]&&Eh[t](...i)});document.addEventListener("input",n=>{let e=n.target.dataset&&n.target.dataset.k;e&&(ke()[e]=+n.target.value,n.target.style.setProperty("--v",ke()[e]*100+"%"),ir(),pl(ke().music,ke().sound))});document.addEventListener("change",n=>{n.target.dataset&&n.target.dataset.k&&(Hn(),n.target.dataset.k==="sound"&&En("coin"))});window.brBack=()=>Ah?(Rh(),!0):xn?xn==="title"?!1:xn==="pause"?(Jg(),!0):xn==="how"||xn==="about"?(mp(),!0):xn==="settings"?(Eh.setback(),!0):(Ch(),xn==="over"||xn==="result"?pp():za(),!0):(or(),!0);window.brInsets=(n,e,t,i)=>{let s=document.documentElement.style;s.setProperty("--st",n+"px"),s.setProperty("--sr",e+"px"),s.setProperty("--sb",t+"px"),s.setProperty("--sl",i+"px")};window.brPause=()=>{or(),hp()};window.brResume=()=>bh();var an=null,Ih=Le("pad");Ih.addEventListener("pointerdown",n=>{ir(),an={id:n.pointerId,x:n.clientX,y:n.clientY,done:!1}},{passive:!0});Ih.addEventListener("pointermove",n=>{if(!an||an.id!==n.pointerId)return;let e=n.clientX-an.x,t=n.clientY-an.y,i=26;Math.abs(e)>i&&Math.abs(e)>Math.abs(t)*1.1?(hi(Math.sign(e)),an.x=n.clientX,an.y=n.clientY,an.done=!0,an.h=1):Math.abs(t)>i*1.35&&Math.abs(t)>Math.abs(e)*1.2&&!an.v&&(zi(-Math.sign(t)),an.x=n.clientX,an.y=n.clientY,an.done=an.v=!0)},{passive:!0});var ox=n=>{an&&an.id===n.pointerId&&(!an.done&&n.type==="pointerup"&&!u.tut&&Math.abs(n.clientX-an.x)<12&&Math.abs(n.clientY-an.y)<12&&hi(n.clientX<innerWidth/2?-1:1),an=null)};Ih.addEventListener("pointerup",ox,{passive:!0});Ih.addEventListener("pointercancel",ox,{passive:!0});Le("bP").addEventListener("click",()=>{En("tap"),or()});var Wa=(n,e)=>Le(n).addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),ir(),e()});Wa("kC",()=>{Nl()||(En("no"),u.cornets<3&&es(B.items.frite[1]))});Wa("kR",()=>{Za()||En("no")});Wa("bL",()=>hi(-1));Wa("bR",()=>hi(1));Wa("bU",()=>zi(1));Wa("bD",()=>zi(-1));document.addEventListener("keydown",n=>{let e=n.key;if(xn)e==="Escape"&&(n.preventDefault(),window.brBack());else{let t={ArrowLeft:()=>hi(-1),ArrowRight:()=>hi(1),ArrowUp:()=>zi(1),ArrowDown:()=>zi(-1),q:()=>hi(-1),a:()=>hi(-1),d:()=>hi(1),z:()=>zi(1),w:()=>zi(1),s:()=>zi(-1)," ":Nl,Enter:Za,f:Za,Escape:or,p:or}[e];t&&!n.repeat&&(n.preventDefault(),ir(),t())}});document.addEventListener("visibilitychange",()=>{document.hidden&&or()});document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("gesturestart",n=>n.preventDefault());var Vg={bxl:{to:["RING OUEST","RING WEST"],mid0:["ZAVENTEM"],mid1:["UCCLE","UKKEL"]},mons:{to:["MONS","BERGEN"],mid0:["HALLE","HAL"],mid1:["SOIGNIES"]},val:{to:["VALENCIENNES"],mid0:["SAINT-GHISLAIN"],mid1:["QUI\xC9VRAIN"]},liege:{to:["AACHEN","AIX-LA-CHAPELLE"],mid0:["HERSTAL"],mid1:["WELKENRAEDT"]},ard:{to:["ARLON"],mid0:["MARCHE-EN-FAMENNE"],mid1:["NEUFCH\xC2TEAU"]},anv:{to:["BREDA"],mid0:["BRECHT"],mid1:["MEER"]}},z2={fr:"FRANCE",de:"DEUTSCHLAND",lux:"LUXEMBOURG",nl:"NEDERLAND"};function B2(n){let e=u.lv;if(n.kind==="vms"){let i=n.bonus?B.vms[n.bonus]:[...B.vms.all,...B.vms[e.id]||[],...B.vms[e.id]||[]];return{kind:"vms",lines:wt(i)}}if(n.bonusEnd)return{kind:"blue",green:1,route:ss[u.bonus.kind].route,lines:[{fr:"ARRIV\xC9E",de:"ZIEL",lux:"ARRIV\xC9E",nl:"FINISH"}[u.bonus.kind]]};if(n.final&&n.country)return{kind:"border",lines:[z2[n.country]]};let t=Vg[e.id]||Vg.bxl;return{kind:"blue",route:e.route,ring:e.ring?1:0,lines:t[n.city]||t.to,km:n.final?0:n.km}}var _p=0,Wg=0;function Np(n){requestAnimationFrame(Np);let e=Math.min(.05,Math.max(.001,(n-_p)/1e3));_p=n,lx(e)}function lx(n){let e=u.mode;if(e==="play"||e==="dying"||e==="title"||e==="pause")Kh(n);else if(u.t+=n,e==="leveldone"||e==="bonusdone"){u.pos+=u.speed*.8*n;for(let t of u.opp)t.s+=t.spd*n}if(ar&&performance.now()>ar[1]){let t=ar[0];ar=null,t==="leveldone"?Kg():t==="bonusdone"?Qg():ex()}if(xn||(Lp(),sx(n)),xn==="pause"&&(Wg+=n)>4.6){Wg=0;let t=Le("bubble");t&&(t.textContent=wt(B.guy),t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}Lg(u,n,ke().car,u.sky==="pluie"),wp||ep(n)}function Dp(){rp();let n=(navigator.language||"fr").slice(0,2).toLowerCase();Th(ke().lang||(Ga[n]?n:"fr")),$d(B2),at.calm=ke().calm,pl(ke().music,ke().sound),yl(),ch(ke().quality),on=Tp().tour,za(),addEventListener("resize",Da),document.addEventListener("pointerdown",ir,{once:!1,passive:!0}),_p=performance.now(),requestAnimationFrame(Np),document.body.classList.add("ready"),setTimeout(nx,600)}var G2=n=>{Lp(),sx(n)},H2=or,V2={A:Eh,goStage:vl,goEndless:gp,goBonus:xp,show:ei,levelDone:Kg,over:ex,bonusDone:Qg,get last(){return Qn},set last(n){Qn=n},get screen(){return xn},set tour(n){on=n}};Wh();var W2=document.fonts?Promise.race([document.fonts.load("800 40px Overpass"),new Promise(n=>setTimeout(n,2500))]).catch(()=>{}):Promise.resolve();W2.then(()=>{try{Jd(document.getElementById("c"))}catch(n){throw document.getElementById("boot").innerHTML='<p style="padding:30px;text-align:center">Belgian Roads<br><br>WebGL : '+({nl:"je toestel kan de 3D niet tonen.",en:"your device cannot display 3D."}[(navigator.language||"").slice(0,2)]||"ton appareil ne peut pas afficher la 3D.")+"</p>",n}location.hash.includes("dev")&&(window.__br={G:Qh,S:u,R:uh,UI:Up,store:ph,audioState:Ng}),location.hash.includes("stop")||Dp()});try{"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&!window.BRNative&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}})();
