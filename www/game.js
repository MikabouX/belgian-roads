/* Belgian Roads. Inclut three.js (licence MIT, https://threejs.org). */
(()=>{var Px=Object.defineProperty;var Pl=(n,e)=>{for(var t in e)Px(n,t,{get:e[t],enumerable:!0})};var ff={};Pl(ff,{PPOS:()=>Kt,S:()=>u,TUT:()=>zr,clamp:()=>nn,doContinue:()=>lf,emit:()=>ye,frame:()=>hf,greaseOpen:()=>Xl,initState:()=>nf,kmh:()=>Ol,move:()=>di,objMet:()=>Qa,objectives:()=>Br,on:()=>Tt,pick:()=>yt,progress:()=>Ka,rand:()=>me,setMode:()=>Wi,shift:()=>Xi,startBonus:()=>af,startEndless:()=>rf,startLevel:()=>sf,startTitle:()=>Gr,stepWorld:()=>cf,unlocked:()=>zl,update:()=>bm,useCornets:()=>Wl,useGrease:()=>ql,useRoadstar:()=>to,vel:()=>Vi});var ct=[-5.25,-1.75,1.75,5.2],qh=[-12.2,-15.7,-19.2],$h=[.75,1,1.3],am=[.7,1,1.7],om=[-3.5,0,3.45],cs={aube:{g:["#26346c","#8a5c99","#f08c7c","#ffd59c"],sun:{x:.74,y:.86,r:19,c:"#fff3d6",h:"#ffc48c"},key:"#ffc9a0",keyI:2.5,amb:"#8f86c8",gnd:"#8a6a62",ambI:1.55,haze:"#f3bfa0",cloud:["#ffdccd","#e3a0a4"],sil:["#b393ad","#7a648f"],lights:.45},jour:{g:["#2374cf","#5aa9ee","#a9daf6","#dff1f8"],sun:{x:.24,y:.32,r:15,c:"#fffbe8",h:"#fffadc"},key:"#fff1d2",keyI:3.1,amb:"#b8dcff",gnd:"#8fa56a",ambI:1.5,haze:"#cfe8f2",cloud:["#ffffff","#d3e5f2"],sil:["#a3c6d6","#7aa7bb"],lights:0},dore:{g:["#35579b","#d98f76","#ffc169","#ffe3a4"],sun:{x:.3,y:.78,r:23,c:"#fff6cf",h:"#ffd682"},key:"#ffcf8a",keyI:3.1,amb:"#b09acb",gnd:"#a07a4a",ambI:1.35,haze:"#ffd08c",cloud:["#ffe3b5","#f2a878"],sil:["#cf9565","#96615a"],lights:.2},pluie:{g:["#27304f","#4b5273","#7b7a90","#a9a0a8"],sun:null,key:"#b9c4e2",keyI:1.25,amb:"#8d9ac4",gnd:"#4b5060",ambI:1.75,haze:"#8f909f",cloud:["#5f6480","#3f4664"],sil:["#646884","#454a69"],lights:.8,rain:1,wet:1},nuit:{g:["#050919","#0e1838","#1b2c5a","#31457a"],sun:{x:.24,y:.3,r:13,c:"#f4f1dc",h:"#becdff",moon:1},key:"#9db4ff",keyI:.95,amb:"#4c60a8",gnd:"#232c4a",ambI:1.35,haze:"#2a3c69",cloud:["#22305c","#172148"],sil:["#17244d","#0d1736"],lights:1,stars:1,wet:.35},lever:{g:["#15385f","#3d7996","#f3a25c","#ffe1a6"],sun:{x:.62,y:.9,r:26,c:"#fff0c0",h:"#ffbe6e"},key:"#ffc387",keyI:2.6,amb:"#86a6c6",gnd:"#7d7a5a",ambI:1.5,haze:"#f0bd8c",cloud:["#ffca9a","#cb8b8b"],sil:["#6a8799","#415f77"],lights:.4}},Ur={bxl:{sky:"aube",hill:.35,grass:"#7fae66",fields:["#7fae66","#8ab56c","#6fa05e"],deco:{tree:5,house:6,tower:4,bush:3,poplar:1,frit:.6}},mons:{sky:"jour",hill:.7,grass:"#78bb52",fields:["#86c458","#e3d252","#6bb050","#c1a068","#9bd066"],deco:{tree:5,poplar:5,cow:3,house:2,turbine:1.4,bush:3,frit:.7}},val:{sky:"dore",hill:.6,grass:"#a9b554",fields:["#ecc956","#ddb547","#bdbd59","#cf9048"],deco:{poplar:4,hay:5,tree:3,house:1.5,pylon:1,bush:2,frit:.6}},liege:{sky:"pluie",hill:1.1,grass:"#6b9a56",fields:["#6b9a56","#5c8a4f","#78a25c"],deco:{tree:6,fir:3,pylon:1.5,house:2.5,bush:3,frit:.5}},ard:{sky:"nuit",hill:1.7,grass:"#55915a",fields:["#477f4e","#528c56"],deco:{fir:12,tree:2,bush:2,house:.7,frit:.2}},anv:{sky:"lever",hill:.2,grass:"#8cc165",fields:["#8cc165","#a5d06c","#7ab45a","#d0cb62"],deco:{poplar:5,cow:4,windmill:1.2,turbine:1.4,tree:2,house:1.5,bush:2,frit:.6}},bfr:{sky:"jour",sk:"val",hill:.8,grass:"#9ac658",fields:["#ecc956","#9ac658","#ddb547","#b9ca59"],deco:{poplar:4,hay:5,tree:3,house:1,bush:2}},bde:{sky:"jour",sk:"mons",hill:1,grass:"#68b04e",fields:["#68b04e","#86c658","#589c45"],deco:{fir:5,tree:4,turbine:2,bush:2,house:.6}},blux:{sky:"dore",sk:"liege",hill:1.3,grass:"#84aa53",fields:["#84aa53","#abb855","#6c9c55"],deco:{fir:6,tree:4,house:1,bush:2}},bnl:{sky:"jour",sk:"anv",hill:.05,grass:"#8cc165",fields:["#ea4b46","#f6da46","#8cc165","#f488b4","#a5d06c"],deco:{windmill:2,poplar:4,cow:4,turbine:1,bush:2,house:1},red:1}},Un=[{id:"bxl",route:"R0",ring:!0,km:14,len:2200,jam:4,works:6,folk:["manneken"],theme:"bxl",obj:[{k:"cub",n:60},{k:"crash",n:1}],sched:[]},{id:"mons",route:"E19",km:55,len:3e3,jam:8,works:12,folk:["gilles","giants"],theme:"mons",obj:[{k:"amb",n:2},{k:"holes",n:0}],sched:[[.24,"amb"],[.5,"amb"],[.74,"amb"]]},{id:"val",route:"E19",km:35,len:3600,country:"fr",jam:9,works:12,folk:["dragon","gilles"],theme:"val",bonus:"fr",obj:[{k:"near",n:5},{k:"flash",n:0}],sched:[[.3,"cam"],[.62,"cam"]]},{id:"liege",route:"E40",km:45,len:4200,country:"de",jam:11,works:14,folk:["tchantches","moussis"],theme:"liege",bonus:"de",obj:[{k:"cub",n:130},{k:"crash",n:1}],sched:[]},{id:"ard",route:"E411",km:130,len:4800,country:"lux",jam:7,works:16,folk:["stilts","moussis"],theme:"ard",bonus:"lux",obj:[{k:"fast",n:1200},{k:"holes",n:0}],sched:[]},{id:"anv",route:"E19",km:50,len:5400,country:"nl",jam:12,works:12,folk:["brabo","giants"],theme:"anv",bonus:"nl",boss:!0,obj:[{k:"near",n:8},{k:"crash",n:2}],sched:[]}],lm=[[{k:"cub",n:90},{k:"crash",n:0}],[{k:"near",n:6},{k:"crash",n:0}],[{k:"cub",n:120},{k:"holes",n:0}],[{k:"fast",n:1500},{k:"crash",n:0}],[{k:"cub",n:170},{k:"crash",n:1}],[{k:"near",n:12},{k:"crash",n:1}]],cm=["nuit","dore","pluie","nuit","lever","nuit"],us={fr:{item:"croissant",theme:"bfr",len:1450,speed:31,route:"A2"},de:{item:"bretzel",theme:"bde",len:2800,speed:68,route:"A44"},lux:{item:"jerrycan",theme:"blux",len:1350,speed:31,route:"A6"},nl:{item:"stroopwafel",theme:"bnl",len:1150,speed:27,route:"A16"}},um={cam:1,pepe:1,tracteur:1,praline:1,speeder:2,speculoos:2,pistolet:2,caravan:3,choux:3,mayo:3,boar:4,ice:4,fog:4,convoi:5},kr=["#d9423f","#f2f2ee","#2f74c4","#2c3038","#9aa3b0","#eeb43a","#3f9a5d","#7d3f86","#dd6a34","#1f8f95"],Fr=["#4fb0f0","#e8413a","#ffd02e","#3fae5f","#f07ab2","#f4f1e8","#2b3040","#8d5bd6"],Ll=5,Nl={fort:.5,t:4.5,doux:.8},Or={wait:9,len:5},hr={warn:2.1,back:14},fi=[{id:"titine",price:0,paint:0,perk:null},{id:"camion",price:300,paint:1,perk:"cornet"},{id:"break",price:700,paint:3,perk:"life"},{id:"cuistax",price:1200,paint:2,perk:"magnet"},{id:"tracteur",price:1900,paint:3,perk:"holes"},{id:"roadstar",price:2800,paint:1,perk:"rocket"}],Yh=["manneken","gilles","giants","dragon","tchantches","moussis","stilts","brabo"],jh=20;var Qh={};function Tt(n,e){(Qh[n]=Qh[n]||[]).push(e)}function ye(n,...e){let t=Qh[n];if(t)for(let i of t)i(...e)}var mt=(n,e)=>ye("sfx",n,e),gt=(n,e,t)=>ye("msg",n,e,t),fr=(n,e)=>ye("pop",n,e),me=(n,e)=>n+Math.random()*(e-n),yt=n=>n[Math.floor(Math.random()*n.length)],nn=(n,e,t)=>n<e?e:n>t?t:n,Hi=n=>{n=n.slice();for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n};function hm(n){let e=0;for(let i of n)e+=i[1];let t=Math.random()*e;for(let i of n)if((t-=i[1])<0)return i[0];return n[0][0]}var u={mode:"boot",player:{lane:2,x:ct[2],vx:0,inv:0,lift:0,hop:0}},Kt=()=>u.pos+10,fm=()=>({cub:0,crash:0,holes:0,amb:0,near:0,flash:0,fast:0,mult:1,cpCrash:0,passed:0,grease:0,said:{}}),Vi=()=>u.speed*$h[u.gear]*(u.fly>0?1.12:1)*(1-.55*u.drag),Ol=()=>u.bonus&&u.bonus.kind==="de"?Math.round([220,260,300][u.gear]*(1-.55*u.drag)):Math.round(120*$h[u.gear]*(1-.55*u.drag)),zl=n=>u.tour>0||u.endless||u.level>=um[n],Ka=()=>u.bonus?u.dist/u.bonus.len:u.endless?u.dist%u.leg/u.leg:u.dist/u.lv.len,Br=(n,e)=>e?lm[n]:Un[n].obj;function Qa(n,e=u.st){return n.k==="crash"||n.k==="holes"||n.k==="flash"?e[n.k]<=n.n:e[n.k]>=n.n}function nf(){Object.assign(u,{mode:"title",level:0,tour:0,d:0,lv:Un[0],endless:!1,leg:1500,score:0,lives:3,maxLives:3,dist:0,speed:24,base:24,pos:0,nextSpawn:0,objs:[],deco:[],bridges:[],opp:[],amb:null,bau:0,shake:0,flash:0,stop:0,drag:0,continued:!1,t:0,sirenT:0,gear:1,cornets:0,roadstars:0,fly:0,decoNext:0,oppNext:0,bridgeNext:200,vibT:2,camBeep:0,mult:1,multP:0,laneEnd:[0,0,0,0],smoothFrom:1e9,bonus:null,star:0,slow:0,slowOn:!1,ts:1,mayo:0,grease:0,lock:0,fog:0,fogT:0,fogNext:0,radioNext:0,newsT:0,sprint:!1,st:fm(),marks:[],sched:[],nearC:null,buf:null,tut:null,boss:null,bossDone:!1,bossDist:0,theme:"bxl",sky:"aube",tunnel:0,legN:0,perk:null}),u.player={lane:2,x:ct[2],vx:0,inv:0,lift:0,hop:0}}function eo(n,e){u.theme=n,u.sky=e||Ur[n].sky,ye("theme",n,u.sky)}function Bl(){for(u.deco=[],u.opp=[],u.decoNext=u.pos-16;u.decoNext<u.pos+330+20;)dm();for(let n=u.pos+10;n<u.pos+330;n+=me(25,70))pm(n);u.oppNext=u.pos}function Gl(){u.dist=0,u.objs=[],u.bridges=[],u.amb=null,u.bau=0,u.gear=1,u.fly=0,u.mult=1,u.multP=0,u.star=0,u.slow=0,u.slowOn=!1,u.ts=1,u.mayo=0,u.grease=0,u.lock=0,u.fog=0,u.fogT=0,u.sprint=!1,u.st=fm(),u.drag=0,u.stop=0,u.boss=null,u.bossDone=!1,u.laneEnd=[0,0,0,0],u.smoothFrom=1e9,u.marks=[],u.sched=[],u.nearC=null,u.buf=null,u.tut=null,u.tunnel=0,Object.assign(u.player,{lane:2,x:ct[2],vx:0,inv:0,lift:0,hop:0}),ye("reset")}function Hl(n){for(;n<520;)n+=gm(n);u.nextSpawn=u.pos+(n-520)}function sf(n){u.level=n.level,u.tour=n.tour||0,u.endless=!1,u.perk=n.perk||null;let e=u.lv=Un[u.level],t=u.d=u.level+u.tour*5;u.bonus=null,u.score=0,u.continued=!1,u.maxLives=u.lives=u.perk==="life"?4:3,u.cornets=u.perk==="cornet"?1:0,u.roadstars=u.perk==="rocket"?1:0,u.base=u.speed=t===0?24:Math.min(40,26.5+t*2.3),Gl(),eo(e.theme,u.tour?cm[u.level]:null),Bl(),u.marks=[{at:165,kind:"gantry",city:"to",km:e.km},{at:e.len/3,kind:"gantry",city:"mid0",km:Math.round(e.km*2/3),cp:1},{at:e.len*2/3,kind:"gantry",city:"mid1",km:Math.max(1,Math.round(e.km/3)),cp:2},{at:e.len,kind:"gantry",city:"to",final:!0,country:e.country}],e.id==="bxl"&&u.marks.push({at:e.len*.47,kind:"tunnel",len:170}),u.marks.sort((i,s)=>i.at-s.at),u.sched=e.sched.map(i=>({at:i[0]*e.len,kind:i[1]})),u.bridgeNext=u.pos+260,u.radioNext=13,u.fogNext=me(10,25),u.newsT=u.tour===0&&u.level>0?3.4:0,n.tutorial?(u.tut={step:0,t:0},u.nextSpawn=1e9):Hl(t===0?150:110),Wi("play"),ye("start","level")}function rf(n){u.level=0,u.tour=0,u.endless=!0,u.perk=n.perk||null,u.d=1,u.legN=0,u.lv={id:"ring",route:"R0",ring:!0,len:1e9,km:0,jam:8,works:10,folk:Un[0].folk,theme:"bxl"},u.bonus=null,u.score=0,u.continued=!1,u.maxLives=u.lives=u.perk==="life"?4:3,u.cornets=u.perk==="cornet"?1:0,u.roadstars=u.perk==="rocket"?1:0,u.base=u.speed=28.5,Gl(),eo("bxl"),Bl(),u.marks=[{at:u.leg-130,kind:"tunnel",len:180,leg:!0}],u.bridgeNext=u.pos+200,u.radioNext=10,u.fogNext=me(10,25),u.newsT=0,Hl(110),Wi("play"),ye("start","endless")}var Lx=["bxl","mons","val","liege","ard","anv"];function Nx(){u.legN++,u.d=Math.min(11,1+u.legN),u.base=Math.min(40,26.5+u.d*2);let n=u.legN%6,e=Un[n];u.lv={...u.lv,folk:e.folk,theme:e.theme,jam:e.jam,works:e.works,id:e.id},eo(Lx[n],u.legN>=6?yt(Object.keys(cs)):null),u.deco=u.deco.filter(t=>t.s<Kt()-5),u.decoNext=Kt()+20,u.marks.push({at:u.leg*(u.legN+1)-130,kind:"tunnel",len:180,leg:!0})}function af(n){let e=us[n];if(u.bonus={kind:n,n:0,len:e.len},u.base=u.speed=e.speed,Gl(),eo(e.theme),u.smoothFrom=-1e9,Bl(),u.marks=[{at:90,kind:"vms",bonus:n}],n==="fr")for(let t=330;t<e.len-120;t+=380)u.marks.push({at:t,kind:"toll",open:Math.floor(Math.random()*4)});u.marks.push({at:e.len,kind:"gantry",final:!0,bonusEnd:!0}),u.bridgeNext=u.pos+200,u.radioNext=1e9,u.newsT=0,Hl(110),Wi("play"),ye("start","bonus")}function Gr(n="mons",e){u.bonus=null,u.lv=Un[1],u.level=1,u.endless=!1,Gl(),eo(n,e),Bl(),u.nextSpawn=u.pos,u.bridgeNext=u.pos+90,Wi("title")}function Wi(n){u.mode=n,ye("mode",n)}function dm(){let n=Ur[u.theme],e=u.decoNext;if(u.decoNext+=me(3.4,7.4),Dx(e,6))return;let t=Math.random()<.4,i=!t&&Math.random()<.012?"aire":hm(Object.entries(n.deco)),s=t?-25-me(2,40):10.6+me(0,42);if(i==="aire"?s=14+me(0,4):(i==="house"||i==="tower"||i==="frit")&&(s=t?-32-me(0,26):17+me(0,26)),(i==="turbine"||i==="pylon"||i==="windmill")&&(s+=t?-16:16),i==="frit"&&t)return;let r={kind:i,x:s,s:e,sc:me(.8,1.25),seed:Math.random()*100,v:Math.random()};if(i==="tower"&&(r.h=me(15,32)),u.deco.push(r),i==="poplar"&&Math.random()<.6)for(let a=1;a<5;a++)u.deco.push({kind:i,x:s,s:e+a*5.5,sc:r.sc*me(.92,1.06),seed:r.seed+a,v:r.v})}function pm(n){u.opp.push({lane:Math.floor(Math.random()*3),s:n,spd:-u.speed*me(.75,1),color:yt(kr),van:Math.random()<.2})}function Dx(n,e=0){return u.bridges.some(t=>t.kind==="tunnel"&&n>t.s-e&&n<t.s+t.len+e)}function mm(){let n=u.pos+330+20;if(u.bridges.some(t=>Math.abs(t.s+(t.len||0)/2-n)<45+(t.len||0)/2))return;if(!u.bonus&&Math.random()<.27){u.bridges.push({kind:"vms",s:n,n:Math.random()});return}let e=!u.bonus&&Math.random()<.72?yt(u.lv.folk):null;u.bridges.push({kind:"bridge",s:n,folk:e,fx:me(-3,3)-(e==="dragon"?3.2:1.6)*330/(u.speed*1.05),tag:Math.random()<.3})}function gm(n){if(u.bonus)return Ux(n);if(u.boss&&u.boss.st!=="dead")return 12;let e=u.d,t=u.speed,i=u.lv,s=Kt(),r=s+n,a=u.endless?.3+.5*Ka():(u.dist+n)/i.len,o=a<.2?1.35:a>.86?.78:1-(a-.2)*.28,l=(me(27,38)-Math.min(11,e*1.25)+(e===0?9:0))*o;if(u.dist+n>i.len-45)return l;let c=g=>s+n*(1-g/t),f=g=>r>u.laneEnd[g]+20,p=(g,S=5)=>{u.laneEnd[g]=r+S},d=Hi([0,1,2].filter(f)),h=Math.max(0,[0,1,2].filter(f).length-1),v=zl,_=i.id==="ard"||u.tour>0,x=hm([["traffic",28],["hole",16],["works",i.works],["acc",6],["truck",9],["panne",5],["jam",e>0?i.jam:3],["frite",u.perk==="cornet"?17:12],["gaufre",5],["roadstar",3.5],["cam",v("cam")?5:0],["amb",u.amb||Zh()||u.mode!=="play"?0:e>0?6:3],["pepe",v("pepe")?5:0],["tracteur",v("tracteur")?4:0],["speeder",v("speeder")&&u.mode==="play"&&!u.amb&&!Zh()?13:0],["caravan",v("caravan")?5:0],["choux",v("choux")?4:0],["convoi",v("convoi")?4:0],["boar",v("boar")&&_?5:0],["ice",v("ice")&&_?6:0],["praline",v("praline")?3:0],["speculoos",v("speculoos")?3:0],["pistolet",v("pistolet")?u.lives<u.maxLives?2.4:.8:0],["mayo",v("mayo")&&!u.mayo?3:0]]);u.sched.length&&u.dist+n*.2>=u.sched[0].at&&!(u.sched[0].kind==="amb"&&(u.amb||Zh()||u.mode!=="play"))&&(x=u.sched.shift().kind);let m=g=>(u.objs.push(g),g),b=(g,S,E,C,M,R)=>{m({type:g,lane:S,x:ct[S],s:c(E),w:C,l:M,spd:E,v0:E,hit:!0,solid:!0,seed:Math.random(),...R}),p(S,M+2)},w=(g,S)=>m({type:g,lane:S,x:ct[S],s:r,w:1.9,l:1.9,spd:0,bonus:!0,seed:Math.random()});switch(x){case"pepe":{let g=d.find(S=>S<2);g!==void 0&&h>0&&b("pepe",g,t*.24,2,3.4);break}case"tracteur":f(3)&&b("tracteur",3,t*.16,2.3,4.2);break;case"speeder":{let g=u.player.lane,S=[...Hi([g-1,g+1]),...Hi([0,1,2,3])].find(E=>E>=0&&E<=3&&E!==g&&xm(E,45));if(S===void 0)break;m({type:"speeder",lane:S,x:ct[S],s:s-hr.back,w:2,l:3.6,spd:0,hit:!1,solid:!0,free:!0,warn:hr.warn,wait:1.5,color:yt(["#16181d","#262a33","#4a0f12"])}),mt("horn2"),u.grease<=0&&hs("hog","warn");break}case"caravan":{let g=d[0];g!==void 0&&h>0&&(b("caravan",g,t*.38,2.2,9,{free:!0,ph:Math.random()*6,color:yt(["#9aa3b0","#f2f2ee","#2f74c4"])}),l+=4);break}case"choux":{let g=d.find(S=>S>0);g!==void 0&&h>0&&(b("truck",g,t*.42,2.5,11,{choux:7,drop:0,color:"#3f9a5d"}),l+=8);break}case"convoi":{if(!f(0)||!f(1)||!f(2))break;let g=t*.3,S=c(g),E=m({type:"convoi",lane:1,x:0,s:S,w:5.4,l:14,spd:g,v0:g,hit:!0,solid:!0,free:!0});m({type:"ghost",lane:2,x:ct[2],s:S,w:0,l:14,spd:g,hit:!1,solid:!0,free:!0,parent:E}),p(1,18),p(2,18),l+=14;break}case"boar":m({type:"boar",lane:-1,x:11,s:r,w:1.7,l:1.4,spd:0,hit:!0,free:!0,dir:-1});break;case"ice":Hi([0,1,2,3].filter(f)).slice(0,Math.random()<.5?2:1).forEach(g=>{m({type:"ice",lane:g,x:ct[g],s:r,w:3,l:7,spd:0,hit:!0}),p(g,7)});break;case"frite":case"gaufre":case"roadstar":case"praline":case"speculoos":case"pistolet":case"mayo":{let g=yt([0,1,2,3]);f(g)&&(w(x,g),p(g,1)),l*=.72;break}case"traffic":{let g=Math.min(h,Math.random()<.3+e*.05?2:1);d.slice(0,g).forEach(S=>{let E=t*me(.42,.62);kl(S,c(E)+me(0,3),E),p(S)});break}case"hole":{let g=Math.random()<.35+e*.04?2:1,S=0;for(let E of Hi([0,1,2,3].filter(f)).slice(0,g)){if(E<3){if(S>=h)continue;S++}m({type:"hole",lane:E,x:ct[E]+me(-.5,.5),s:r,w:2.3,l:2.2,spd:0,hit:!0,seed:Math.random()*10}),p(E,3)}break}case"works":{let g=d[0],S=me(30,46);g!==void 0&&h>0&&(m({type:"works",lane:g,x:ct[g],s:r,w:3.3,l:S,spd:0,hit:!0,solid:!0,seed:Math.random()}),p(g,S),l+=S*.35);break}case"acc":{let g=d[0];g!==void 0&&h>0&&(m({type:"acc",lane:g,x:ct[g],s:r,w:3.4,l:8.5,spd:0,hit:!0,solid:!0,c1:yt(kr),c2:yt(kr)}),p(g,9));break}case"truck":{let g=d.find(S=>S>0);g!==void 0&&h>0&&(b("truck",g,t*me(.38,.5),2.5,11,{color:yt(["#d9423f","#2f74c4","#eeb43a","#3f9a5d"])}),l+=5);break}case"panne":f(3)&&(m({type:"panne",lane:3,x:ct[3],s:r,w:2,l:3.4,spd:0,hit:!0,color:yt(kr)}),p(3));break;case"jam":{if(!f(0)||!f(1)||!f(2))break;let g=3+Math.min(3,Math.floor(e/2)),S=t*.14;for(let E=0;E<g;E++)[0,1,2].forEach(C=>kl(C,c(S)+E*6.2+me(0,1),S,!0));[0,1,2].forEach(E=>p(E,g*6.2)),v("cam")&&Math.random()<.55&&m({type:"police",lane:-1,x:9.6,s:r+g*3.5,w:2,l:3.4,spd:0}),m({type:"jamsign",lane:-1,x:8.8,s:r-45,w:1,l:.2,spd:0}),u.laneEnd[3]<r&&ef(3,r,6),l+=g*6.2+14;break}case"cam":u.objs.some(g=>g.type==="cam")||m({type:"cam",lane:-1,x:8.6,s:r,w:1,l:.5,spd:0}),l*=.8;break;case"amb":{let g=u.player.lane===3?2:u.player.lane;u.amb={lane:g,x:ct[g],s:0,w:2.2,l:6,warn:2,passed:!1},l*=.8;break}}if(x!=="jam"&&Math.random()<.5){let g=Hi([0,1,2,2,1,0,3].filter(S=>u.laneEnd[S]<r));g.length&&ef(g[0],r+2,Math.min(7,Math.floor((l-4)/4.2)),g)}return l}var Zh=()=>u.objs.some(n=>n.type==="speeder"&&!n.ko&&!n.dead);function xm(n,e,t){let i=Kt();return!u.objs.some(s=>s!==t&&s.solid&&s.lane===n&&s.s<i+e&&s.s+s.l>i-16)}function ef(n,e,t,i){let s=i&&Math.random()<.3?nn(n+yt([-1,1]),0,2):n;u.laneEnd[s]>=e&&(s=n);for(let r=0;r<t;r++){let a=r<t/2?n:s;u.objs.push({type:"cub",lane:a,x:ct[a],s:e+r*4.2,w:2,l:1.4,spd:0,bonus:!0,seed:r})}}function Ux(n){let e=u.bonus,t=us[e.kind],i=u.speed,s=Kt(),r=s+n,a=u.dist+n,o=me(30,44);if(a>e.len-40)return o;if(u.marks.concat(u.bridges).some(f=>f.kind==="toll"&&(f.at!==void 0?Math.abs(a-f.at):Math.abs(r-f.s))<44))return 20;let l=f=>s+n*(1-f/i),c=(f,p,d)=>u.objs.push({type:"item",item:t.item,lane:f,x:ct[f],s:p,w:2,l:1.8,spd:0,bonus:!0,seed:d});if(Math.random()<.55){let f=Math.random()<.45,p=Math.floor(Math.random()*4);for(let d=0;d<6;d++)f&&d%2===0&&d&&(p=nn(p+yt([-1,1]),0,3)),c(p,r+d*6,d);o+=30}else e.kind==="nl"?Hi([0,1,2,3]).slice(0,Math.random()<.4?2:1).forEach(f=>{let p=me(4,7);u.objs.push({type:"velo",lane:f,x:ct[f]+me(-.6,.6),s:l(p),w:1,l:1.8,spd:p,hit:!0,free:!0,seed:Math.random()*9,color:yt(["#ff7a1a","#2f74c4","#e8413a","#3f9a5d"])})}):(Hi([0,1,2]).slice(0,Math.random()<.35?2:1).forEach(f=>{if(e.kind==="de"&&f>0&&Math.random()<.5){let p=i*.3;u.objs.push({type:"truck",lane:f,x:ct[f],s:l(p),w:2.5,l:11,spd:p,v0:p,hit:!0,solid:!0,color:yt(["#d9423f","#2f74c4","#eeb43a"])})}else{let p=i*me(.35,.5);kl(f,l(p),p)}}),c(Math.floor(Math.random()*4),r+18,0));return o}function kl(n,e,t,i){u.objs.push({type:"car",lane:n,x:ct[n],s:e,w:2,l:3.4,spd:t,v0:t,color:yt(kr),v:Math.floor(Math.random()*4),hit:!0,solid:!0,jam:i})}function Jh(n){let e=u.player,t=Kt();return Math.abs(e.x-n.x)<(2+n.w)/2-.4&&n.s<t+3.2-.5&&n.s+n.l>t+.5}function Ul(n){u.bonus||(u.multP+=n,u.multP>=6&&u.mult<5&&(u.multP-=6,u.mult++,u.st.mult=Math.max(u.st.mult,u.mult),mt("mult",u.mult),ye("mult",u.mult),u.mult===5&&hs("mult5","good")),u.multP=Math.min(u.multP,6))}var Mi=(n,e)=>{let t=Math.round(n*u.mult);u.score+=t,fr("+"+t,e)},Dl=n=>{u.score=Math.max(0,u.score-n)};function hs(n,e){u.st.said[n]||(u.st.said[n]=1,gt("say."+n,e))}function Vl(n,e){let t=n.x>u.player.x+.3?1:n.x<u.player.x-.3?-1:yt([-1,1]);n.ko={vx:t*me(5,10),vy:e?3:me(5,9),y:0,r:0,vr:t*me(3,8),t:0},n.hit=!1,n.solid=!1}var of={car:1,pepe:1,panne:1,chou:1,bcone:1,baril:1,velo:0,speeder:1};function tf(n,e){let t=u.player;if(!(t.inv>0||u.fly>0||u.star>0)){if(u.nearC=null,ye("impact",n),e&&of[n]&&Vl(e),u.bonus){let i=Math.min(3,u.bonus.n);u.bonus.n-=i,t.inv=1.2,u.shake=.4,u.drag=.6,gt("crash."+n,"bad"),i&&fr("\u2212"+i,"bad"),mt("crash",.6),ye("vib",[120,50,120]);return}if(u.mult=1,u.multP=0,ye("mult",1),(u.slowOn||u.mayo)&&(u.slow=0,u.slowOn=!1,u.mayo=0,ye("lost")),u.cornets>0){u.cornets--,t.inv=1.4,u.shake=.3,ye("skills"),gt("shield","gold"),mt("shield"),ye("burst",t.x,1,12,"fries",26),ye("vib",80);return}u.st.crash++,u.st.cpCrash++,u.lives--,t.inv=2,u.shake=.55,u.stop=.09,u.drag=1,gt("crash."+n,"bad"),mt(n==="hole"?"thump":"crash",1),ye("burst",t.x,1,10+3.4,"spark",26),ye("vib",[220,70,260]),u.lives<=0&&kx()}}function kx(){u.mode="dying",ye("dying")}function lf(){u.continued=!0,u.lives=1,u.player.inv=3,u.drag=0,u.shake=0,u.objs=u.objs.filter(n=>n.s-u.pos>110||!n.hit),u.amb=null,u.boss&&(u.boss.off=Math.max(u.boss.off,Za)),Wi("play")}function di(n){if(u.mode!=="play")return;if(u.lock>0){u.buf=n;return}let e=u.player,t=nn(e.lane+n,0,3),i=e.lane;if(t===i)return;e.lane=t,mt("lane",t===3);let s=Kt()+3.2,r=Vi(),a=u.objs.find(o=>o.hit&&!o.bonus&&o.type!=="ice"&&Math.abs(o.x-ct[i])<1.8&&o.s>s-.5&&o.s-s<(r-(o.spd||0))*.36+1);a&&!u.fly&&u.star<=0&&(u.nearC={o:a,t:.5}),u.tut&&Ja(n>0?"right":"left")}function Xi(n){if(u.mode!=="play")return;let e=nn(u.gear+n,0,2);e!==u.gear&&(u.gear=e,mt("gear",e)),u.tut&&n>0&&Ja("up"),u.tut&&n<0&&Ja("down")}function Wl(){if(u.mode!=="play"||u.cornets<3)return!1;u.cornets-=3;let n=0;for(let e of u.objs){let t=e.s-u.pos;t+e.l>2&&t<150&&e.hit&&(ye("burst",e.x,1.2,t+e.l/2,"fries",14),Vl(e),e.ko.vy+=4,of[e.type]||(e.gone=!0),n++)}return u.objs=u.objs.filter(e=>!e.gone),u.amb&&u.amb.warn<=0&&(u.amb=null),u.shake=.35,u.flash=.2,Mi(n*40,"gold"),u.boss&&u.boss.st!=="dead"&&uf(3),ye("burst",u.player.x,2,14,"fries",60),ye("skills"),gt("storm","gold"),mt("storm"),ye("vib",[60,40,60,40,120]),!0}function to(){return u.mode!=="play"||u.roadstars<1||u.fly>0?!1:(u.roadstars--,u.flyMax=u.fly=u.perk==="rocket"?5.4:3.8,gt("fly","gold"),mt("rocket"),ye("skills"),ye("vib",150),!0)}var Xl=()=>!u.bonus&&!u.tut&&zl("speeder");function ql(){if(u.mode!=="play"||!Xl()||u.grease>0||u.fly>0)return!1;let n=u.player,e=Kt();u.grease=Or.wait;for(let t=Math.max(0,n.lane-1);t<=Math.min(3,n.lane+1);t++)u.objs.push({type:"grease",lane:t,x:ct[t],s:e-Or.len-.4,w:3,l:Or.len,spd:0,seed:Math.random()});return mt("grease"),ye("burst",n.x,.7,10-.6,"fat",34),ye("vib",45),u.amb&&u.amb.s<e&&gt("grease.amb","warn"),!0}function Fx(n){let e=u.player;n.skid={t:0,r:0,dir:n.lane<e.lane?-1:n.lane>e.lane?1:yt([-1,1])},n.hit=!1,n.solid=!1,n.warn=0,u.st.grease++,Mi(250,"gold"),Ul(2),gt("grease.hit","gold"),mt("skid"),ye("grease"),ye("vib",[40,40,110])}function Ox(n,e,t){let i=n.skid;i.t+=e,i.r+=i.dir*(5+i.t*9)*e,n.s+=(t+17)*e,i.t>.3&&(n.x+=i.dir*(i.t-.3)*13*e);let s=u.objs.find(a=>a!==n&&a.hit&&a.solid&&Math.abs(a.x-n.x)<(2+a.w)/2&&a.s<n.s+n.l&&a.s+a.l>n.s&&n.s>Kt());if(!s&&i.t<1.15&&Math.abs(n.x)<7.2){Math.random()<e*40&&ye("burst",n.x,.3,n.s-u.pos,"dust",1);return}s&&of[s.type]&&Vl(s),n.ko={vx:i.dir*8,vy:9.5,y:0,r:i.r,vr:i.dir*9,t:0};let r=n.s-u.pos;mt("crash",.6),ye("burst",n.x,1,r,"spark",22),ye("burst",n.x,1,r,"smoke",6),ye("burst",n.x,1.2,r,"fat",12)}var zr=["right","left","up","down","cub"];function Ja(n){if(zr[u.tut.step]===n){if(u.tut.step++,u.tut.t=0,mt("good"),zr[u.tut.step]==="cub"){let e=Kt();[0,1,2].forEach(t=>ef(t,e+45+t*24,5)),u.tut.need=u.st.cub+5}u.tut.step>=zr.length?(u.tut=null,ye("tut","done"),zx()):ye("tut",zr[u.tut.step])}}function zx(){u.objs=u.objs.filter(n=>n.s<u.pos+100),Hl(130)}function cf(n,e){for(u.t+=n,u.pos+=e*n;u.pos+330+20>=u.decoNext;)dm();u.pos>=u.oppNext&&(pm(u.pos+330+10),u.oppNext=u.pos+me(8,30));for(let s of u.opp)s.s+=s.spd*n;let t=u.pos-16;u.opp=u.opp.filter(s=>s.s>t),u.deco=u.deco.filter(s=>s.s>t-6),u.bridges=u.bridges.filter(s=>s.s+(s.len||0)>t-8);for(let s of u.bridges)s.folk&&(s.fx+=(s.folk==="dragon"?3.2:1.6)*n);let i=u.objs.filter(s=>s.solid);for(let s of u.objs){if(s.ko){let r=s.ko;r.t+=n,r.vy-=22*n,r.y+=r.vy*n,r.y<0&&(r.y=0,r.vy*=-.35,r.vx*=.6,r.vr*=.5),s.x+=r.vx*n,r.r+=r.vr*n,s.s+=e*.55*Math.max(0,1-r.t)*n,r.t>2.2&&(s.dead=!0);continue}if(!s.free&&(s.spd>0||s.v0)){if(!s.jam){let r=null;for(let o of i){if(o===s||o.lane!==s.lane||o.s<=s.s)continue;o.s-(s.s+s.l)<13&&o.spd<s.v0&&(!r||o.s<r.s)&&(r=o)}let a=u.amb&&u.amb.warn<=0&&u.amb.lane===s.lane&&s.s>u.amb.s&&s.s-u.amb.s<50;if(r||a){let o=!1;if(s.type==="car"&&(a||s.s-u.pos>70)){for(let l of Hi([s.lane-1,s.lane+1]))if(!(l<0||l>2)&&!i.some(c=>c!==s&&c.lane===l&&c.s<s.s+s.l+15&&c.s+c.l>s.s-11)){s.lane=l,s.blink=l>s.lane?1:-1,o=!0;break}}!o&&r&&(s.spd=Math.max(r.spd,s.spd-26*n),s.brake=!0)}else s.spd=Math.min(s.v0,s.spd+8*n),s.brake=!1;s.x+=(ct[s.lane]-s.x)*Math.min(1,n*2.6)}s.s+=s.spd*n}}}var Za=18;function Bx(){let n=9+u.tour*4;u.boss={off:330,x:0,tx:0,hp:n,max:n,st:"arrive",t:0,atk:2.2,weak:3,chargeNext:6,moveT:3,hitT:0,beep:0},u.bossDist=u.dist,u.objs=u.objs.filter(e=>e.s-u.pos<70),u.amb=null,ye("boss","start"),ye("vib",[200,100,200,100,400])}var vm=(n,e)=>Math.abs(ct[n]-e)<3;function Gx(){let n=u.boss,e=Kt(),t=[0,1,2,3].filter(i=>vm(i,n.tx));Hi(t).slice(0,Math.random()<.45+(1-n.hp/n.max)*.4?2:1).forEach(i=>{let s=yt(["bcone","bcone","hole","baril"]),r=e+n.off-1.5,a=Vi()*.66;u.objs.push({type:s,lane:i,x:ct[i]+me(-.4,.4),s:r,w:s==="hole"?2.3:1.5,l:s==="hole"?2.2:1,spd:a,drop:!0,free:!0,hit:!0,seed:Math.random()*10})}),mt("drop")}function uf(n){let e=u.boss;if(!(!e||e.st==="dead"))if(e.hp=Math.max(0,e.hp-n),e.hitT=.45,u.shake=.3,ye("burst",e.x,3,e.off+10,"spark",24),mt("bosshit"),ye("vib",90),e.hp<=0){e.st="dead",u.flash=.45,u.shake=.8,u.stop=.16;let t=5e3*(1+u.tour);u.score+=t,ye("burst",e.x,4,e.off+10,"confetti",120),ye("burst",e.x,3,e.off+10,"smoke",30),gt("boss.dead","gold",{n:t}),ye("boss","dead"),ye("vib",[100,50,100,50,500])}else gt(n>1?"boss.storm":"boss.hit","gold")}function Hx(n,e){let t=u.boss,i=u.player,s=Kt(),r=1-t.hp/t.max;switch(t.t+=n,t.hitT=Math.max(0,t.hitT-n),t.st){case"arrive":t.off+=(Za-t.off)*Math.min(1,n*1.1),t.off<Za+3&&(t.st="fight");break;case"fight":if(t.moveT-=n,t.moveT<=0&&(t.moveT=me(2,3.4)-r*.8,t.tx=yt(om.filter(a=>a!==t.tx))),t.atk-=n,t.atk<=0&&(t.atk=me(1.1,1.8)-r*.5,Gx()),t.weak-=n,t.weak<=0){t.weak=me(3,4.4);let a=yt([0,1,2,3].filter(o=>!vm(o,t.tx)));u.objs.push({type:"finchantier",lane:a,x:ct[a],s:s+t.off+me(-2,4),w:2,l:1.8,spd:Vi()*.66,drop:!0,free:!0,bonus:!0,seed:0})}t.hp<=t.max*.6&&(t.chargeNext-=n,t.chargeNext<=0&&(t.st="warn",t.warn=1.5,t.tx=t.x,gt("boss.back","bad")));break;case"warn":t.warn-=n,t.beep-=n,t.beep<=0&&(t.beep=.24,mt("beep")),t.warn<=0&&(t.st="charge",t.rammed=!1);break;case"charge":t.off-=40*n,t.off<=1.5&&(t.st="back");break;case"back":t.off+=22*n,t.off>=Za&&(t.off=Za,t.st="fight",t.chargeNext=me(5.5,8.5)-r*2.5);break;case"dead":t.off+=14*n,t.x+=(t.x>=0?1:-1)*8*n,t.off>90&&(u.boss=null);return}t.x+=(t.tx-t.x)*Math.min(1,n*1.6),t.off<3&&!t.rammed&&Math.abs(i.x-t.x)<3.9&&u.fly<=0&&(t.rammed=!0,u.star>0?(gt("boss.star","gold"),uf(2)):tf("boss"))}function Vx(n){let e=u.st.cpCrash===0;u.st.cpCrash=0,e&&Mi(250,"good"),gt(e?"cp.clean":"cp.pass",e?"good":"info",{city:n.city}),mt("checkpoint"),ye("checkpoint"),n.cp===2&&(u.st.holes===0?hs("noholes","good"):u.st.crash===0&&hs("clean","good"))}function Wx(n){let e=Kt()+(n.at-u.dist),t={...n,s:e};n.kind==="tunnel"?(u.bridges=u.bridges.filter(i=>i.s+10<e-20||i.s>e+n.len+25),u.deco=u.deco.filter(i=>i.s<e-6||i.s>e+n.len+6)):u.bridges=u.bridges.filter(i=>i.kind==="tunnel"||Math.abs(i.s-e)>30),n.final&&(n.country||n.bonusEnd)&&(u.smoothFrom=Math.min(u.smoothFrom,e-40)),u.bridges.push(t)}function bm(n){let e=u.player,t=u.lv,i=u.bonus,s=i?i.len:t.len,r=Ka();if(u.stop>0){u.stop-=n;return}i||(u.speed=u.base*(1+.1*r+(!u.endless&&r>.86?.06:0))),!i&&t.boss&&!u.boss&&!u.bossDone&&r>=.8&&(u.bossDone=!0,Bx());let a=u.boss&&u.boss.st!=="dead";u.drag=Math.max(0,u.drag-n*.85);let o=Vi();cf(n,o);let l=Kt(),c=e.x;if(u.lock>0&&(u.lock=Math.max(0,u.lock-n),u.lock===0&&u.buf)){let h=u.buf;u.buf=null,di(h)}if(e.x+=(ct[e.lane]-e.x)*Math.min(1,n*(u.lock>0?6:13)),e.vx+=((e.x-c)/Math.max(n,.001)-e.vx)*Math.min(1,n*18),e.inv=Math.max(0,e.inv-n),e.hop=Math.max(0,e.hop-n*2.4),u.fly>0&&(u.fly-=n,u.fly<=0&&(u.fly=0,e.inv=Math.max(e.inv,.9),mt("land"),ye("burst",e.x,.2,10+1.5,"dust",16))),e.lift+=((u.fly>.25?1:0)-e.lift)*Math.min(1,n*6),u.shake=Math.max(0,u.shake-n),u.flash=Math.max(0,u.flash-n),u.tut||(u.dist+=o*n),a&&(u.dist=Math.min(u.dist,u.bossDist)),u.tut||(u.score+=o*n*(1+u.d*.2)*am[u.gear]*(i?.5:u.mult)),u.gear===2&&!i&&(u.st.fast+=o*n),u.nearC&&(u.nearC.t-=n,u.nearC.t<=0&&(u.nearC=null,u.st.near++,Mi(60,"near"),Ul(2),mt("near"),ye("near"),u.st.near===5&&hs("near5","good"))),u.boss&&Hx(n,o),u.mode!=="play")return;for(;u.marks.length&&u.marks[0].at-u.dist<=345;)Wx(u.marks.shift());u.pos>=u.nextSpawn&&(u.nextSpawn=u.pos+gm(520)),u.pos>=u.bridgeNext&&u.dist<s-330-60&&!a&&(mm(),u.bridgeNext=u.pos+me(170,300)),u.tunnel=0;for(let h of u.bridges)if(h.folk&&!h.announced&&h.s-u.pos<80&&(h.announced=!0,gt("folk."+h.folk,"folk"),ye("folk",h.folk)),h.cp&&!h.done&&h.s<=l&&(h.done=!0,Vx(h)),h.kind==="tunnel"&&(l>h.s-6&&l<h.s+h.len&&(u.tunnel=1),h.leg&&!h.done&&l>h.s+45&&(h.done=!0,Nx(),ye("leg",u.legN)),!h.warned&&h.s-l<90&&(h.warned=!0,gt("tunnel","info"))),h.kind==="toll"&&!h.done&&(!h.hint&&h.s-l<170&&(h.hint=!0,gt("toll.hint","good")),h.s<=l+1.5))if(h.done=!0,e.lane===h.open)u.score+=500,fr("+500","good"),gt("toll.ok","good"),mt("good"),ye("vib",30);else{let v=Math.min(3,i.n);i.n-=v,Dl(150),u.shake=.45,u.drag=.5,gt("toll.no","bad"),v&&fr("\u2212"+v,"bad"),mt("crash",.6),ye("burst",e.x,1,10+3.4,"spark",16),ye("vib",[160,60,160])}u.newsT>0&&(u.newsT-=n,u.newsT<=0&&ye("radio","news",u.level)),u.radioNext-=n,!i&&!a&&!u.tut&&u.radioNext<=0&&(ye("radio","traffic",t.id),u.radioNext=me(24,36)),!i&&!u.endless&&!u.sprint&&r>.86&&!a&&(u.sprint=!0,gt(t.country?"sprint.border":"sprint.city","gold",{city:"to"}),mt("sprint"),ye("sprint"));let f=!i&&zl("fog")&&(t.id==="ard"||u.tour>0&&cs[u.sky].lights>.5);u.fogNext-=n,u.fogT-=n,f&&u.fogNext<=0&&(u.fogT=me(6,10),u.fogNext=me(18,32),gt("fog","info")),u.fog+=((u.fogT>0?1:0)-u.fog)*Math.min(1,n*1.1);let p=u.mayo>0?9:u.perk==="magnet"?5.2:0;for(let h of u.objs){if(h.ko)continue;h.drop&&(h.s+=h.spd*n);let v=h.s-u.pos;switch(h.type){case"speeder":if(h.skid){Ox(h,n,o);break}if(h.warn>0){if(h.warn-=n,h.s=l-hr.back,h.warn<=0)if(xm(h.lane,30,h))h.hit=!0,h.right=h.lane>e.lane,mt("whoosh");else if((h.wait-=.3)>0)h.warn=.3;else{h.dead=!0;break}}else{if(h.spd=o+13,h.s+=h.spd*n,!h.cut&&h.s>l+4.5){h.cut=!0;let _=e.lane;_!==h.lane&&_<3&&!u.objs.some(x=>x!==h&&x.solid&&x.lane===_&&x.s>l&&x.s<l+32)&&(h.lane=_,h.cutT=.9),gt(h.right?"speeder.right":"speeder.left","warn"),ye("word",2)}h.cutT=Math.max(0,(h.cutT||0)-n),h.x+=(ct[h.lane]-h.x)*Math.min(1,n*(h.cut?5:3))}h.s<l&&u.objs.some(_=>_.type==="grease"&&_.lane===h.lane&&h.s+h.l>_.s&&h.s<_.s+_.l)&&Fx(h);break;case"caravan":h.s+=h.spd*n,h.x=ct[h.lane]+Math.sin(u.t*1.4+h.ph)*1.9;break;case"convoi":h.s+=h.spd*n;break;case"ghost":h.s=h.parent.s;break;case"velo":h.s+=h.spd*n,h.x+=Math.sin(u.t*3+h.seed)*.25*n;break;case"boar":v<95&&(h.moving||(h.moving=!0,gt("boar","warn"),mt("boar")),h.x+=h.dir*7*n);break;case"truck":if(h.choux>0&&v>16&&v<150&&(h.drop2=(h.drop2||0)-n,h.drop2<=0)){h.drop2=.55,h.choux--;let _=nn(h.lane+yt([-1,0,1]),0,3);u.objs.push({type:"chou",lane:_,x:ct[_]+me(-.8,.8),s:h.s-1.5,w:1.1,l:1,spd:0,hit:!0,seed:Math.random()*6}),h.announced||(h.announced=!0,gt("choux","warn"))}break;case"police":!h.checked&&h.s<=l+2&&(h.checked=!0,e.lane===3&&!u.fly&&(u.flash=.3,Dl(300),u.st.flash++,fr("\u2212300","bad"),gt("flash.bau","warn"),mt("shutter"),ye("vib",120)));break;case"cam":if(!h.checked){let _=h.s-l;_<230&&(u.camBeep-=n,h.warned||(h.warned=!0,u.camBeep=0),u.camBeep<=0&&(u.camBeep=Math.max(.18,_/110),mt("radar"))),_<=2&&(h.checked=!0,u.gear===2&&!u.fly?(u.flash=.4,Dl(400),u.st.flash++,fr("\u2212400","bad"),gt("flash.cam","warn",{n:Ol()}),mt("shutter"),ye("vib",150)):(Mi(50,"good"),gt("flash.ok","good")))}break}if(u.st.flash>=2&&hs("flash2","warn"),p&&h.bonus&&!h.taken&&v>0&&v<45&&(u.mayo>0||h.type==="cub"||h.type==="item")&&Math.abs(h.x-e.x)<p&&(h.x+=(e.x-h.x)*Math.min(1,n*3.5)),h.hit&&Jh(h)){if(u.fly>0)continue;if(h.type==="ice"){h.hit=!1,u.star<=0&&(e.lane=nn(e.lane+(e.lane===0?1:e.lane===3?-1:yt([-1,1])),0,3),u.lock=.7,gt("ice","ice"),mt("skid"),ye("vib",60));continue}if(u.star>0){ye("burst",h.x,1,v,"spark",14),ye("strike",h.x,v+1),Vl(h),Mi(50,"gold"),mt("smash");continue}if(h.type==="hole"&&u.perk==="holes"){h.hit=!1,e.hop=1,mt("thump",.5),Mi(20,"good");continue}if(e.inv>0){h.type!=="works"&&h.type!=="convoi"&&(h.hit=h.type==="hole"?!1:h.hit);continue}if(h.hit=!1,h.type==="hole"&&(e.hop=1,u.st.holes++,ye("hen",h.x,v+1),u.st.holes===3&&hs("holes3","warn")),tf(h.type,h),u.mode!=="play")return}h.solid&&h.spd>0&&!h.passed&&h.s+h.l<l&&h.type!=="ghost"&&h.type!=="speeder"&&(h.passed=!0,h.hit&&(u.st.passed++,Ul(1))),h.bonus&&!h.taken&&Jh(h)&&(h.taken=!0,Xx(h))}u.objs=u.objs.filter(h=>h.s+h.l>u.pos-16&&!h.taken&&!h.dead&&h.s<u.pos+330+260);let d=u.amb;if(d)if(d.warn>0)d.warn-=n,u.sirenT-=n,d.s=u.pos-14,u.sirenT<=0&&(u.sirenT=.9,mt("siren"));else{if(d.s+=(o+Math.max(9,.32*o))*n,Jh(d)&&!d.blocked&&!u.fly&&u.star<=0&&e.inv<=0&&(d.blocked=!0,tf("amb"),u.mode!=="play"))return;!d.passed&&!d.blocked&&d.s>l+3.2&&(d.passed=!0,u.st.amb++,Mi(150,"good"),Ul(2),gt("amb.ok","good"),mt("good"),u.st.amb===3&&hs("amb3","good"),u.st.amb===5&&hs("amb5","good")),d.s-u.pos>220&&(u.amb=null)}e.lane===3&&!u.fly&&!u.tut&&!i?(u.bau+=n,u.bau>3.4&&(u.bau=0,Dl(150),fr("\u2212150","bad"),gt("bau","warn"),mt("bad"),ye("vib",100))):u.bau=0,!i&&t.country&&!u.endless&&u.dist>t.len*.72&&(u.vibT-=n,u.vibT<=0&&(u.vibT=me(1.2,2.8),ye("vib",35))),u.dist>=s&&Wi(i?"bonusdone":"leveldone")}function Xx(n){let e=[n.x,1.4,n.s-u.pos];switch(n.type){case"cub":u.st.cub++,u.score+=10*u.mult,mt("coin"),ye("cub"),u.tut&&zr[u.tut.step]==="cub"&&u.st.cub>=u.tut.need&&Ja("cub");return;case"item":{let t=u.bonus;t.n++,u.score+=40,mt("coin"),t.n%10===0&&gt("bonus.count","gold",{n:t.n,item:us[t.kind].item});return}case"frite":u.cornets++,gt(u.cornets===3?"got.frite3":"got.frite","gold",{n:u.cornets});break;case"gaufre":Mi(300,"gold"),gt("got.gaufre","gold");break;case"roadstar":u.roadstars++,gt("got.roadstar","gold");break;case"praline":u.star=Ll,gt("got.praline","odin"),ye("odin"),mt("thunder");break;case"speculoos":u.slow=Nl.t,u.slowOn=!0,gt("got.speculoos","gold");break;case"pistolet":u.lives<u.maxLives+1?(u.lives++,gt("got.pistolet","good"),ye("lives")):Mi(400,"good");break;case"mayo":u.mayo&&Mi(300,"gold"),u.mayo=1,gt("got.mayo","gold");break;case"finchantier":ye("burst",...e,"gold",16),uf(1),ye("vib",25);return}ye("burst",...e,"gold",18),mt("power",n.type),ye("skills"),ye("vib",25)}function hf(n){if(u.mode==="play"){let e=u.star>0;u.star=Math.max(0,u.star-n),u.slow=Math.max(0,u.slow-n),u.grease=Math.max(0,u.grease-n),e&&u.star<=0&&(u.player.inv=Math.max(u.player.inv,.8)),u.tut&&(u.tut.t+=n,u.tut.step===4&&u.tut.t>9&&Ja("cub")),u.ts+=((u.slow>0?Nl.fort:u.slowOn?Nl.doux:1)-u.ts)*Math.min(1,n*7),bm(n*u.ts)}else if(u.mode==="dying"){u.t+=n,u.shake=Math.max(0,u.shake-n),u.flash=Math.max(0,u.flash-n),u.drag=1;let e=Vi()*Math.max(0,u.dieV=(u.dieV===void 0?1:u.dieV)-n*1.1);u.pos+=e*n}else if(u.mode==="title"){if(cf(n,20),u.player.lane=2,u.player.x=ct[2],u.player.vx=0,u.player.inv=0,u.pos>=u.nextSpawn){let e=Math.random()<.5?0:1,t=20*me(.45,.62);u.objs.some(i=>i.lane===e&&i.s>u.pos+150)||kl(e,u.pos+240,t),u.nextSpawn=u.pos+me(14,40)}u.pos>=u.bridgeNext&&(mm(),u.bridgeNext=u.pos+me(260,420)),u.objs=u.objs.filter(e=>e.s+e.l>u.pos-16&&!e.dead)}else u.t+=n*.3;u.mode!=="dying"&&(u.dieV=void 0)}var Sh={};Pl(Sh,{burst:()=>an,clearSigns:()=>fp,dbg:()=>V2,draw:()=>dp,grass:()=>gp,guy:()=>np,init:()=>up,resize:()=>Ba,screenPos:()=>pp,setQuality:()=>Mh,setSignText:()=>rp,skyColors:()=>mp,theme:()=>hp,thumb:()=>H2,view:()=>it});var e0=0,jf=1,t0=2;var yr=1,n0=2,va=3,Gs=0,Zn=1,ui=2,es=0,ba=1,Hs=2,Zf=3,Jf=4,au=5;var Mr=100,i0=101,s0=102,r0=103,a0=104,o0=200,ou=201,l0=202,c0=203,Kf=204,Ho=205,u0=206,h0=207,f0=208,d0=209,p0=210,m0=211,g0=212,x0=213,v0=214,bc=0,_c=1,yc=2,sa=3,Mc=4,Sc=5,wc=6,Ec=7,lu=0,b0=1,_0=2,Ci=0,Qf=1,ed=2,td=3,Vo=4,nd=5,id=6,sd=7;var rd=300,Vs=301,Sr=302,cu=303,uu=304,Wo=306,Ls=1e3,$i=1001,Tc=1002,Sn=1003,y0=1004;var Xo=1005;var dn=1006,hu=1007;var ts=1008;var ii=1009,ad=1010,od=1011,_a=1012,fu=1013,Ii=1014,mi=1015,Pi=1016,du=1017,pu=1018,ya=1020,ld=35902,cd=35899,ud=1021,hd=1022,gi=1023,ji=1026,Ws=1027,mu=1028,gu=1029,Xs=1030,xu=1031;var vu=1033,qo=33776,$o=33777,Yo=33778,jo=33779,bu=35840,_u=35841,yu=35842,Mu=35843,Su=36196,wu=37492,Eu=37496,Tu=37488,Au=37489,Zo=37490,Ru=37491,Cu=37808,Iu=37809,Pu=37810,Lu=37811,Nu=37812,Du=37813,Uu=37814,ku=37815,Fu=37816,Ou=37817,zu=37818,Bu=37819,Gu=37820,Hu=37821,Vu=36492,Wu=36494,Xu=36495,qu=36283,$u=36284,Jo=36285,Yu=36286;var mo=2300,Ac=2301,xc=2302,Of=2303,zf=2400,Bf=2401,Gf=2402;var M0=3200;var ju=0,S0=1,_s="",Qt="srgb",go="srgb-linear",xo="linear",Lt="srgb";var vc=7680;var w0=519,E0=512,T0=513,A0=514,Zu=515,R0=516,C0=517,Ju=518,I0=519,P0=35044,Ku=35048;var fd="300 es",Ai=2e3,ra=2001;function qx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L0(){let n=vo("canvas");return n.style.display="block",n}var _m={},aa=null;function dd(...n){let e="THREE."+n.shift();aa?aa("log",e,...n):console.log(e,...n)}function N0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=N0(n);let e="THREE."+n.shift();if(aa)aa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=N0(n);let e="THREE."+n.shift();if(aa)aa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vr(...n){let e=n.join(" ");e in _m||(_m[e]=!0,qe(...n))}function D0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var U0={[bc]:_c,[yc]:wc,[Mc]:Ec,[sa]:Sc,[_c]:bc,[wc]:yc,[Ec]:Mc,[Sc]:sa},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ym=1234567,uo=Math.PI/180,oa=180/Math.PI;function wr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function pd(n,e){return(n%e+e)%e}function Yx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function jx(n,e,t){return n!==e?(t-n)/(e-n):0}function ho(n,e,t){return(1-t)*n+t*e}function Zx(n,e,t,i){return ho(n,e,1-Math.exp(-t*i))}function Jx(n,e=1){return e-Math.abs(pd(n,e*2)-e)}function Kx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function e1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function t1(n,e){return n+Math.random()*(e-n)}function n1(n){return n*(.5-Math.random())}function i1(n){n!==void 0&&(ym=n);let e=ym+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s1(n){return n*uo}function r1(n){return n*oa}function a1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function o1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function l1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function c1(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),p=r((e-i)/2),d=a((e-i)/2),h=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*p,l*d,o*c);break;case"YZY":n.set(l*d,o*f,l*p,o*c);break;case"ZXZ":n.set(l*p,l*d,o*f,o*c);break;case"XZX":n.set(o*f,l*v,l*h,o*c);break;case"YXY":n.set(l*h,o*f,l*v,o*c);break;case"ZYZ":n.set(l*v,l*h,o*f,o*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function na(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Qu={DEG2RAD:uo,RAD2DEG:oa,generateUUID:wr,clamp:ht,euclideanModulo:pd,mapLinear:Yx,inverseLerp:jx,lerp:ho,damp:Zx,pingpong:Jx,smoothstep:Kx,smootherstep:Qx,randInt:e1,randFloat:t1,randFloatSpread:n1,seededRandom:i1,degToRad:s1,radToDeg:r1,isPowerOfTwo:a1,ceilPowerOfTwo:o1,floorPowerOfTwo:l1,setQuaternionFromProperEuler:c1,normalize:Wn,denormalize:na},_d=class _d{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_d.prototype.isVector2=!0;var ce=_d,qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],d=r[a+0],h=r[a+1],v=r[a+2],_=r[a+3];if(p!==_||l!==d||c!==h||f!==v){let x=l*d+c*h+f*v+p*_;x<0&&(d=-d,h=-h,v=-v,_=-_,x=-x);let m=1-o;if(x<.9995){let b=Math.acos(x),w=Math.sin(b);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w,l=l*m+d*o,c=c*m+h*o,f=f*m+v*o,p=p*m+_*o}else{l=l*m+d*o,c=c*m+h*o,f=f*m+v*o,p=p*m+_*o;let b=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=b,c*=b,f*=b,p*=b}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=r[a],d=r[a+1],h=r[a+2],v=r[a+3];return e[t]=o*v+f*p+l*h-c*d,e[t+1]=l*v+f*d+c*p-o*h,e[t+2]=c*v+f*h+o*d-l*p,e[t+3]=f*v-o*p-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(r/2),d=l(i/2),h=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*f*p+c*h*v,this._y=c*h*p-d*f*v,this._z=c*f*v+d*h*p,this._w=c*f*p-d*h*v;break;case"YXZ":this._x=d*f*p+c*h*v,this._y=c*h*p-d*f*v,this._z=c*f*v-d*h*p,this._w=c*f*p+d*h*v;break;case"ZXY":this._x=d*f*p-c*h*v,this._y=c*h*p+d*f*v,this._z=c*f*v+d*h*p,this._w=c*f*p-d*h*v;break;case"ZYX":this._x=d*f*p-c*h*v,this._y=c*h*p+d*f*v,this._z=c*f*v-d*h*p,this._w=c*f*p+d*h*v;break;case"YZX":this._x=d*f*p+c*h*v,this._y=c*h*p+d*f*v,this._z=c*f*v-d*h*p,this._w=c*f*p-d*h*v;break;case"XZY":this._x=d*f*p-c*h*v,this._y=c*h*p-d*f*v,this._z=c*f*v+d*h*p,this._w=c*f*p+d*h*v;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],p=t[10],d=i+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yd=class yd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*f,this.y=i+l*f+o*c-r*p,this.z=s+l*p+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return df.copy(this).projectOnVector(e),this.sub(df)}reflect(e){return this.sub(df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yd.prototype.isVector3=!0;var L=yd,df=new L,Mm=new qn,Md=class Md{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],d=i[2],h=i[5],v=i[8],_=s[0],x=s[3],m=s[6],b=s[1],w=s[4],g=s[7],S=s[2],E=s[5],C=s[8];return r[0]=a*_+o*b+l*S,r[3]=a*x+o*w+l*E,r[6]=a*m+o*g+l*C,r[1]=c*_+f*b+p*S,r[4]=c*x+f*w+p*E,r[7]=c*m+f*g+p*C,r[2]=d*_+h*b+v*S,r[5]=d*x+h*w+v*E,r[8]=d*m+h*g+v*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=f*a-o*c,d=o*l-f*r,h=c*r-a*l,v=t*p+i*d+s*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=p*_,e[1]=(s*c-f*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=h*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pf.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Md.prototype.isMatrix3=!0;var nt=Md,pf=new nt,Sm=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wm=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u1(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:e,whitePoint:i,transfer:xo,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var vt=u1();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hr,Rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=vo("canvas")),Hr.width=e.width,Hr.height=e.height;let s=Hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Hr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h1=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mf(s[a].image)):r.push(mf(s[a]))}else r=mf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var f1=0,gf=new L,$n=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$i,s=$i,r=dn,a=ts,o=gi,l=ii,c=n.DEFAULT_ANISOTROPY,f=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=wr(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gf).x}get height(){return this.source.getSize(gf).y}get depth(){return this.source.getSize(gf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=rd;$n.DEFAULT_ANISOTROPY=1;var Sd=class Sd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],p=l[8],d=l[1],h=l[5],v=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-_)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+_)<.1&&Math.abs(v+x)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,g=(h+1)/2,S=(m+1)/2,E=(f+d)/4,C=(p+_)/4,M=(v+x)/4;return w>g&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=C/i):g>S?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=E/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((x-v)*(x-v)+(p-_)*(p-_)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(x-v)/b,this.y=(p-_)/b,this.z=(d-f)/b,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sd.prototype.isVector4=!0;var jt=Sd,Cc=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new $n(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Cc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bo=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ru=class ru{constructor(e,t,i,s,r,a,o,l,c,f,p,d,h,v,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,p,d,h,v,_,x)}set(e,t,i,s,r,a,o,l,c,f,p,d,h,v,_,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=p,m[14]=d,m[3]=h,m[7]=v,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ru().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),a=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*f,h=a*p,v=o*f,_=o*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=h+v*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=v+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,h=l*p,v=c*f,_=c*p;t[0]=d+_*o,t[4]=v*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=h*o-v,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,h=l*p,v=c*f,_=c*p;t[0]=d-_*o,t[4]=-a*p,t[8]=v+h*o,t[1]=h+v*o,t[5]=a*f,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,h=a*p,v=o*f,_=o*p;t[0]=l*f,t[4]=v*c-h,t[8]=d*c+_,t[1]=l*p,t[5]=_*c+d,t[9]=h*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,v=o*l,_=o*c;t[0]=l*f,t[4]=_-d*p,t[8]=v*p+h,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*p+v,t[10]=d-_*p}else if(e.order==="XZY"){let d=a*l,h=a*c,v=o*l,_=o*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=d*p+_,t[5]=a*f,t[9]=h*p-v,t[2]=v*p-h,t[6]=o*f,t[10]=_*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d1,e,p1)}lookAt(e,t,i){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ts.crossVectors(i,ri),Ts.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ts.crossVectors(i,ri)),Ts.normalize(),$l.crossVectors(ri,Ts),s[0]=Ts.x,s[4]=$l.x,s[8]=ri.x,s[1]=Ts.y,s[5]=$l.y,s[9]=ri.y,s[2]=Ts.z,s[6]=$l.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],d=i[9],h=i[13],v=i[2],_=i[6],x=i[10],m=i[14],b=i[3],w=i[7],g=i[11],S=i[15],E=s[0],C=s[4],M=s[8],R=s[12],P=s[1],N=s[5],O=s[9],H=s[13],D=s[2],k=s[6],q=s[10],V=s[14],Q=s[3],j=s[7],ee=s[11],te=s[15];return r[0]=a*E+o*P+l*D+c*Q,r[4]=a*C+o*N+l*k+c*j,r[8]=a*M+o*O+l*q+c*ee,r[12]=a*R+o*H+l*V+c*te,r[1]=f*E+p*P+d*D+h*Q,r[5]=f*C+p*N+d*k+h*j,r[9]=f*M+p*O+d*q+h*ee,r[13]=f*R+p*H+d*V+h*te,r[2]=v*E+_*P+x*D+m*Q,r[6]=v*C+_*N+x*k+m*j,r[10]=v*M+_*O+x*q+m*ee,r[14]=v*R+_*H+x*V+m*te,r[3]=b*E+w*P+g*D+S*Q,r[7]=b*C+w*N+g*k+S*j,r[11]=b*M+w*O+g*q+S*ee,r[15]=b*R+w*H+g*V+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],p=e[6],d=e[10],h=e[14],v=e[3],_=e[7],x=e[11],m=e[15],b=l*h-c*d,w=o*h-c*p,g=o*d-l*p,S=a*h-c*f,E=a*d-l*f,C=a*p-o*f;return t*(_*b-x*w+m*g)-i*(v*b-x*S+m*E)+s*(v*w-_*S+m*C)-r*(v*g-_*E+x*C)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=e[9],d=e[10],h=e[11],v=e[12],_=e[13],x=e[14],m=e[15],b=t*o-i*a,w=t*l-s*a,g=t*c-r*a,S=i*l-s*o,E=i*c-r*o,C=s*c-r*l,M=f*_-p*v,R=f*x-d*v,P=f*m-h*v,N=p*x-d*_,O=p*m-h*_,H=d*m-h*x,D=b*H-w*O+g*N+S*P-E*R+C*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(o*H-l*O+c*N)*k,e[1]=(s*O-i*H-r*N)*k,e[2]=(_*C-x*E+m*S)*k,e[3]=(d*E-p*C-h*S)*k,e[4]=(l*P-a*H-c*R)*k,e[5]=(t*H-s*P+r*R)*k,e[6]=(x*g-v*C-m*w)*k,e[7]=(f*C-d*g+h*w)*k,e[8]=(a*O-o*P+c*M)*k,e[9]=(i*P-t*O-r*M)*k,e[10]=(v*E-_*g+m*b)*k,e[11]=(p*g-f*E-h*b)*k,e[12]=(o*R-a*N-l*M)*k,e[13]=(t*N-i*R+s*M)*k,e[14]=(_*w-v*S-x*b)*k,e[15]=(f*S-p*w+d*b)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,p=o+o,d=r*c,h=r*f,v=r*p,_=a*f,x=a*p,m=o*p,b=l*c,w=l*f,g=l*p,S=i.x,E=i.y,C=i.z;return s[0]=(1-(_+m))*S,s[1]=(h+g)*S,s[2]=(v-w)*S,s[3]=0,s[4]=(h-g)*E,s[5]=(1-(d+m))*E,s[6]=(x+b)*E,s[7]=0,s[8]=(v+w)*C,s[9]=(x-b)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,f=1/o,p=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=f,Si.elements[5]*=f,Si.elements[6]*=f,Si.elements[8]*=p,Si.elements[9]*=p,Si.elements[10]*=p,t.setFromRotationMatrix(Si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ai,l=!1){let c=this.elements,f=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),v,_;if(l)v=r/(a-r),_=a*r/(a-r);else if(o===Ai)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ra)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ai,l=!1){let c=this.elements,f=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),v,_;if(l)v=1/(a-r),_=a/(a-r);else if(o===Ai)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===ra)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ru.prototype.isMatrix4=!0;var Mt=ru,Vr=new L,Si=new Mt,d1=new L(0,0,0),p1=new L(1,1,1),Ts=new L,$l=new L,ri=new L,Em=new Mt,Tm=new qn,oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m1=0,Am=new L,Wr=new qn,fs=new Mt,Yl=new L,no=new L,g1=new L,x1=new qn,Rm=new L(1,0,0),Cm=new L(0,1,0),Im=new L(0,0,1),Pm={type:"added"},v1={type:"removed"},Xr={type:"childadded",child:null},xf={type:"childremoved",child:null},An=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new oi,i=new qn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new nt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Rm,e)}rotateY(e){return this.rotateOnAxis(Cm,e)}rotateZ(e){return this.rotateOnAxis(Im,e)}translateOnAxis(e,t){return Am.copy(e).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rm,e)}translateY(e){return this.translateOnAxis(Cm,e)}translateZ(e){return this.translateOnAxis(Im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yl.copy(e):Yl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(no,Yl,this.up):fs.lookAt(Yl,no,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(fs),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pm),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v1),xf.child=e,this.dispatchEvent(xf),xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pm),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,g1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,x1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new L(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xr=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},b1={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,v=.005;c.inputState.pinching&&d>h+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},k0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},jl={h:0,s:0,l:0};function vf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=pd(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=vf(a,r,e+1/3),this.g=vf(a,r,e),this.b=vf(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=k0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return vt.workingToColorSpace(Fn.copy(this),e),Math.round(ht(Fn.r*255,0,255))*65536+Math.round(ht(Fn.g*255,0,255))*256+Math.round(ht(Fn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Fn.copy(this),t);let i=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Qt){vt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,i=Fn.g,s=Fn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(jl);let i=ho(As.h,jl.h,t),s=ho(As.s,jl.s,t),r=ho(As.l,jl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ye;Ye.NAMES=k0;var yo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ua=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new L,ds=new L,bf=new L,ps=new L,qr=new L,$r=new L,Lm=new L,_f=new L,yf=new L,Mf=new L,Sf=new jt,wf=new jt,Ef=new jt,Ps=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wi.subVectors(s,t),ds.subVectors(i,t),bf.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(ds),l=wi.dot(bf),c=ds.dot(ds),f=ds.dot(bf),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(c*l-o*f)*d,v=(a*f-o*l)*d;return r.set(1-h-v,v,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Sf.setScalar(0),wf.setScalar(0),Ef.setScalar(0),Sf.fromBufferAttribute(e,t),wf.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sf,r.x),a.addScaledVector(wf,r.y),a.addScaledVector(Ef,r.z),a}static isFrontFacing(e,t,i,s){return wi.subVectors(i,t),ds.subVectors(e,t),wi.cross(ds).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),wi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;qr.subVectors(s,i),$r.subVectors(r,i),_f.subVectors(e,i);let l=qr.dot(_f),c=$r.dot(_f);if(l<=0&&c<=0)return t.copy(i);yf.subVectors(e,s);let f=qr.dot(yf),p=$r.dot(yf);if(f>=0&&p<=f)return t.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(qr,a);Mf.subVectors(e,r);let h=qr.dot(Mf),v=$r.dot(Mf);if(v>=0&&h<=v)return t.copy(r);let _=h*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector($r,o);let x=f*v-h*p;if(x<=0&&p-f>=0&&h-v>=0)return Lm.subVectors(r,s),o=(p-f)/(p-f+(h-v)),t.copy(s).addScaledVector(Lm,o);let m=1/(x+_+d);return a=_*m,o=d*m,t.copy(i).addScaledVector(qr,a).addScaledVector($r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ji=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zl.copy(i.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),Jl.subVectors(this.max,io),Yr.subVectors(e.a,io),jr.subVectors(e.b,io),Zr.subVectors(e.c,io),Rs.subVectors(jr,Yr),Cs.subVectors(Zr,jr),dr.subVectors(Yr,Zr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-dr.z,dr.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,dr.z,0,-dr.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-dr.y,dr.x,0];return!Tf(t,Yr,jr,Zr,Jl)||(t=[1,0,0,0,1,0,0,0,1],!Tf(t,Yr,jr,Zr,Jl))?!1:(Kl.crossVectors(Rs,Cs),t=[Kl.x,Kl.y,Kl.z],Tf(t,Yr,jr,Zr,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new L,new L,new L,new L,new L,new L,new L,new L],Ei=new L,Zl=new Ji,Yr=new L,jr=new L,Zr=new L,Rs=new L,Cs=new L,dr=new L,io=new L,Jl=new L,Kl=new L,pr=new L;function Tf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){pr.fromArray(n,r);let o=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=e.dot(pr),c=t.dot(pr),f=i.dot(pr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var cn=new L,Ql=new ce,_1=0,Xn=class extends Zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=P0,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=na(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=na(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=na(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=na(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=na(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),s=Wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),s=Wn(s,this.array),r=Wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Mo=class extends Xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var So=class extends Xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends Xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},y1=new Ji,so=new L,Af=new L,vs=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):y1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(Af)),this.expandByPoint(so.copy(e.center).sub(Af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},M1=0,pi=new Mt,Rf=new An,Jr=new L,ai=new Ji,ro=new Ji,Mn=new L,Bt=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qx(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Rf.lookAt(e),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ro.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(ai.min,ro.min),ai.expandByPoint(Mn),Mn.addVectors(ai.max,ro.max),ai.expandByPoint(Mn)):(ai.expandByPoint(ro.min),ai.expandByPoint(ro.max))}ai.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Mn.fromBufferAttribute(o,c),l&&(Jr.fromBufferAttribute(e,c),Mn.add(Jr)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let M=0;M<i.count;M++)o[M]=new L,l[M]=new L;let c=new L,f=new L,p=new L,d=new ce,h=new ce,v=new ce,_=new L,x=new L;function m(M,R,P){c.fromBufferAttribute(i,M),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,P),d.fromBufferAttribute(r,M),h.fromBufferAttribute(r,R),v.fromBufferAttribute(r,P),f.sub(c),p.sub(c),h.sub(d),v.sub(d);let N=1/(h.x*v.y-v.x*h.y);isFinite(N)&&(_.copy(f).multiplyScalar(v.y).addScaledVector(p,-h.y).multiplyScalar(N),x.copy(p).multiplyScalar(h.x).addScaledVector(f,-v.x).multiplyScalar(N),o[M].add(_),o[R].add(_),o[P].add(_),l[M].add(x),l[R].add(x),l[P].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let M=0,R=b.length;M<R;++M){let P=b[M],N=P.start,O=P.count;for(let H=N,D=N+O;H<D;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new L,g=new L,S=new L,E=new L;function C(M){S.fromBufferAttribute(s,M),E.copy(S);let R=o[M];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),g.crossVectors(E,R);let N=g.dot(l[M])<0?-1:1;a.setXYZW(M,w.x,w.y,w.z,N)}for(let M=0,R=b.length;M<R;++M){let P=b[M],N=P.start,O=P.count;for(let H=N,D=N+O;H<D;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,f=new L,p=new L;if(e)for(let d=0,h=e.count;d<h;d+=3){let v=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f),h=0,v=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*f;for(let m=0;m<f;m++)d[v++]=c[h++]}return new Xn(d,f,p)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,p=c.length;f<p;f++){let d=c[f],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],p=r[c];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cf=new L,S1=new L,w1=new nt,Ti=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Cf.subVectors(i,t).cross(S1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Cf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||w1.getNormalMatrix(e),s=this.coplanarPoint(Cf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},E1=0,bs=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=ba,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kf,this.blendDst=Ho,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vc,this.stencilZFail=vc,this.stencilZPass=vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ti().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new L,If=new L,ec=new L,tc=new L,wo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){If.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(If);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ec),o=tc.dot(this.direction),l=-tc.dot(ec),c=tc.lengthSq(),f=Math.abs(1-a*a),p,d,h,v;if(f>0)if(p=a*l-o,d=a*o-l,v=r*f,p>=0)if(d>=-v)if(d<=v){let _=1/f;p*=_,d*=_,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-v?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=v?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(If).addScaledVector(ec,d),h}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let i=gs.dot(this.direction),s=gs.dot(gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,v=t.x-a.x,_=t.y-a.y,x=t.z-a.z,m=i.x-a.x,b=i.y-a.y,w=i.z-a.z,g=Math.abs(l),S=Math.abs(c),E=Math.abs(f),C,M,R,P,N,O,H,D,k,q,V,Q;if(g>=S&&g>=E?(R=l,O=p,k=v,Q=m,l>=0?(C=c,M=f,P=d,N=h,H=_,D=x,q=b,V=w):(C=f,M=c,P=h,N=d,H=x,D=_,q=w,V=b)):S>=E?(R=c,O=d,k=_,Q=b,c>=0?(C=f,M=l,P=h,N=p,H=x,D=v,q=w,V=m):(C=l,M=f,P=p,N=h,H=v,D=x,q=m,V=w)):(R=f,O=h,k=x,Q=w,f>=0?(C=l,M=c,P=p,N=d,H=v,D=_,q=m,V=b):(C=c,M=l,P=d,N=p,H=_,D=v,q=b,V=m)),R===0)return null;let j=C/R,ee=M/R,te=1/R,De=P-j*O,Ce=N-ee*O,_t=H-j*k,ft=D-ee*k,wt=q-j*Q,K=V-ee*Q,se=wt*ft-K*_t,Ee=De*K-Ce*wt,Ke=_t*Ce-ft*De;if(s){if(se<0||Ee<0||Ke<0)return null}else if((se<0||Ee<0||Ke<0)&&(se>0||Ee>0||Ke>0))return null;let Ie=se+Ee+Ke;if(Ie===0)return null;let et=te*(se*O+Ee*k+Ke*Q);return(Ie>0?et<0:et>0)?null:this.at(et/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nm=new Mt,mr=new wo,nc=new vs,Dm=new L,ic=new L,sc=new L,rc=new L,Pf=new L,ac=new L,Um=new L,oc=new L,sn=class extends An{constructor(e=new Bt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ac.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],p=r[l];f!==0&&(Pf.fromBufferAttribute(p,e),a?ac.addScaledVector(Pf,f):ac.addScaledVector(Pf.sub(t),f))}t.add(ac)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(nc.containsPoint(mr.origin)===!1&&(mr.intersectSphere(nc,Dm)===null||mr.origin.distanceToSquared(Dm)>(e.far-e.near)**2))&&(Nm.copy(r).invert(),mr.copy(e.ray).applyMatrix4(Nm),!(i.boundingBox!==null&&mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){let x=d[v],m=a[x.materialIndex],b=Math.max(x.start,h.start),w=Math.min(o.count,Math.min(x.start+x.count,h.start+h.count));for(let g=b,S=w;g<S;g+=3){let E=o.getX(g),C=o.getX(g+1),M=o.getX(g+2);s=lc(this,m,e,i,c,f,p,E,C,M),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let x=v,m=_;x<m;x+=3){let b=o.getX(x),w=o.getX(x+1),g=o.getX(x+2);s=lc(this,a,e,i,c,f,p,b,w,g),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){let x=d[v],m=a[x.materialIndex],b=Math.max(x.start,h.start),w=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let g=b,S=w;g<S;g+=3){let E=g,C=g+1,M=g+2;s=lc(this,m,e,i,c,f,p,E,C,M),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let x=v,m=_;x<m;x+=3){let b=x,w=x+1,g=x+2;s=lc(this,a,e,i,c,f,p,b,w,g),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function T1(n,e,t,i,s,r,a,o){let l;if(e.side===Zn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Gs,o),l===null)return null;oc.copy(o),oc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(oc);return c<t.near||c>t.far?null:{distance:c,point:oc.clone(),object:n}}function lc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ic),n.getVertexPosition(l,sc),n.getVertexPosition(c,rc);let f=T1(n,e,t,i,ic,sc,rc,Um);if(f){let p=new L;Ps.getBarycoord(Um,ic,sc,rc,p),s&&(f.uv=Ps.getInterpolatedAttribute(s,o,l,c,p,new ce)),r&&(f.uv1=Ps.getInterpolatedAttribute(r,o,l,c,p,new ce)),a&&(f.normal=Ps.getInterpolatedAttribute(a,o,l,c,p,new L),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Ps.getNormal(ic,sc,rc,d.normal),f.face=d,f.barycoord=p}return f}var br=class extends $n{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Sn,f=Sn,p,d){super(null,a,o,l,c,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class extends Xn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new Mt,km=new Mt,cc=[],Fm=new Ji,A1=new Mt,ao=new sn,oo=new vs,ha=class extends sn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,A1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),Fm.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Fm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),oo.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),km.multiplyMatrices(i,Kr),ao.matrixWorld=km,ao.raycast(e,cc);for(let a=0,o=cc.length;a<o;a++){let l=cc[a];l.instanceId=r,l.object=this,t.push(l)}cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(s*this.count),s,this.count,mu,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gr=new vs,R1=new ce(.5,.5),uc=new L,fa=class{constructor(e=new Ti,t=new Ti,i=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],p=r[5],d=r[6],h=r[7],v=r[8],_=r[9],x=r[10],m=r[11],b=r[12],w=r[13],g=r[14],S=r[15];if(s[0].setComponents(c-a,h-f,m-v,S-b).normalize(),s[1].setComponents(c+a,h+f,m+v,S+b).normalize(),s[2].setComponents(c+o,h+p,m+_,S+w).normalize(),s[3].setComponents(c-o,h-p,m-_,S-w).normalize(),i)s[4].setComponents(l,d,x,g).normalize(),s[5].setComponents(c-l,h-d,m-x,S-g).normalize();else if(s[4].setComponents(c-l,h-d,m-x,S-g).normalize(),t===Ai)s[5].setComponents(c+l,h+d,m+x,S+g).normalize();else if(t===ra)s[5].setComponents(l,d,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=R1.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(uc.x=s.normal.x>0?e.max.x:e.min.x,uc.y=s.normal.y>0?e.max.y:e.min.y,uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pc=class extends bs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lc=new L,Nc=new L,Om=new Mt,lo=new wo,hc=new vs,Lf=new L,zm=new L,Dc=class extends An{constructor(e=new Bt,t=new Pc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Lc.fromBufferAttribute(t,s-1),Nc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Lc.distanceTo(Nc);e.setAttribute("lineDistance",new Je(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;Om.copy(s).invert(),lo.copy(e.ray).applyMatrix4(Om);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let h=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=h,x=v-1;_<x;_+=c){let m=f.getX(_),b=f.getX(_+1),w=fc(this,e,lo,l,m,b,_);w&&t.push(w)}if(this.isLineLoop){let _=f.getX(v-1),x=f.getX(h),m=fc(this,e,lo,l,_,x,v-1);m&&t.push(m)}}else{let h=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let _=h,x=v-1;_<x;_+=c){let m=fc(this,e,lo,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=fc(this,e,lo,l,v-1,h,v-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Lc.fromBufferAttribute(o,s),Nc.fromBufferAttribute(o,r),t.distanceSqToSegment(Lc,Nc,Lf,zm)>i)return;Lf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lf);if(!(c<e.near||c>e.far))return{distance:c,point:zm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Bm=new L,Gm=new L,Eo=class extends Dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Bm.fromBufferAttribute(t,s),Gm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Bm.distanceTo(Gm);e.setAttribute("lineDistance",new Je(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var To=class extends $n{constructor(e=[],t=Vs,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ri=class extends $n{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ds=class extends $n{constructor(e,t,i=Ii,s,r,a,o=Sn,l=Sn,c,f=ji,p=1){if(f!==ji&&f!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Uc=class extends Ds{constructor(e,t=Ii,i=Vs,s,r,a=Sn,o=Sn,l,c=ji){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jn=class n extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],p=[],d=0,h=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2));function v(_,x,m,b,w,g,S,E,C,M,R){let P=g/C,N=S/M,O=g/2,H=S/2,D=E/2,k=C+1,q=M+1,V=0,Q=0,j=new L;for(let ee=0;ee<q;ee++){let te=ee*N-H;for(let De=0;De<k;De++){let Ce=De*P-O;j[_]=Ce*b,j[x]=te*w,j[m]=D,c.push(j.x,j.y,j.z),j[_]=0,j[x]=0,j[m]=E>0?1:-1,f.push(j.x,j.y,j.z),p.push(De/C),p.push(1-ee/M),V+=1}}for(let ee=0;ee<M;ee++)for(let te=0;te<C;te++){let De=d+te+k*ee,Ce=d+te+k*(ee+1),_t=d+(te+1)+k*(ee+1),ft=d+(te+1)+k*ee;l.push(De,Ce,ft),l.push(Ce,_t,ft),Q+=6}o.addGroup(h,Q,R),h+=Q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ro=class n extends Bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,f=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let h=i+p/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/e+1)/2,f.y=(a[d+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xt=class n extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],d=[],h=[],v=0,_=[],x=i/2,m=0;b(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(h,2));function b(){let g=new L,S=new L,E=0,C=(t-e)/i;for(let M=0;M<=r;M++){let R=[],P=M/r,N=P*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,D=H*l+o,k=Math.sin(D),q=Math.cos(D);S.x=N*k,S.y=-P*i+x,S.z=N*q,p.push(S.x,S.y,S.z),g.set(k,C,q).normalize(),d.push(g.x,g.y,g.z),h.push(H,1-P),R.push(v++)}_.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let P=_[R][M],N=_[R+1][M],O=_[R+1][M+1],H=_[R][M+1];(e>0||R!==0)&&(f.push(P,N,H),E+=3),(t>0||R!==r-1)&&(f.push(N,O,H),E+=3)}c.addGroup(m,E,0),m+=E}function w(g){let S=v,E=new ce,C=new L,M=0,R=g===!0?e:t,P=g===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,x*P,0),d.push(0,P,0),h.push(.5,.5),v++;let N=v;for(let O=0;O<=s;O++){let D=O/s*l+o,k=Math.cos(D),q=Math.sin(D);C.x=R*q,C.y=x*P,C.z=R*k,p.push(C.x,C.y,C.z),d.push(0,P,0),E.x=k*.5+.5,E.y=q*.5*P+.5,h.push(E.x,E.y),v++}for(let O=0;O<s;O++){let H=S+O,D=N+O;g===!0?f.push(D,D+1,H):f.push(D+1,D,H),M+=3}c.addGroup(m,M,g===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rn=class n extends xt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kc=class n extends Bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let w=new L,g=new L,S=new L;for(let E=0;E<t.length;E+=3)h(t[E+0],w),h(t[E+1],g),h(t[E+2],S),l(w,g,S,b)}function l(b,w,g,S){let E=S+1,C=[];for(let M=0;M<=E;M++){C[M]=[];let R=b.clone().lerp(g,M/E),P=w.clone().lerp(g,M/E),N=E-M;for(let O=0;O<=N;O++)O===0&&M===E?C[M][O]=R:C[M][O]=R.clone().lerp(P,O/N)}for(let M=0;M<E;M++)for(let R=0;R<2*(E-M)-1;R++){let P=Math.floor(R/2);R%2===0?(d(C[M][P+1]),d(C[M+1][P]),d(C[M][P])):(d(C[M][P+1]),d(C[M+1][P+1]),d(C[M+1][P]))}}function c(b){let w=new L;for(let g=0;g<r.length;g+=3)w.x=r[g+0],w.y=r[g+1],w.z=r[g+2],w.normalize().multiplyScalar(b),r[g+0]=w.x,r[g+1]=w.y,r[g+2]=w.z}function f(){let b=new L;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];let g=x(b)/2/Math.PI+.5,S=m(b)/Math.PI+.5;a.push(g,1-S)}v(),p()}function p(){for(let b=0;b<a.length;b+=6){let w=a[b+0],g=a[b+2],S=a[b+4],E=Math.max(w,g,S),C=Math.min(w,g,S);E>.9&&C<.1&&(w<.2&&(a[b+0]+=1),g<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function h(b,w){let g=b*3;w.x=e[g+0],w.y=e[g+1],w.z=e[g+2]}function v(){let b=new L,w=new L,g=new L,S=new L,E=new ce,C=new ce,M=new ce;for(let R=0,P=0;R<r.length;R+=9,P+=6){b.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),g.set(r[R+6],r[R+7],r[R+8]),E.set(a[P+0],a[P+1]),C.set(a[P+2],a[P+3]),M.set(a[P+4],a[P+5]),S.copy(b).add(w).add(g).divideScalar(3);let N=x(S);_(E,P+0,b,N),_(C,P+2,w,N),_(M,P+4,g,N)}}function _(b,w,g,S){S<0&&b.x===1&&(a[w]=b.x-1),g.x===0&&g.z===0&&(a[w]=S/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,h=(a-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new Mt;for(let h=0;h<=e;h++){let v=h/e;s[h]=this.getTangentAt(v,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ht(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,v))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(ht(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],h*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},da=class extends li{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*p+this.aX,c=d*p+h*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fc=class extends da{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,p){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+p)+(l-o)/p;d*=f,h*=f,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Hm=new L,Vm=new L,Nf=new md,Df=new md,Uf=new md,Oc=class extends li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Vm.subVectors(s[0],s[1]).add(s[0]),c=Vm);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Hm.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Hm),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(p),h),_=Math.pow(p.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h);_<1e-4&&(_=1),v<1e-4&&(v=_),x<1e-4&&(x=_),Nf.initNonuniformCatmullRom(c.x,p.x,d.x,f.x,v,_,x),Df.initNonuniformCatmullRom(c.y,p.y,d.y,f.y,v,_,x),Uf.initNonuniformCatmullRom(c.z,p.z,d.z,f.z,v,_,x)}else this.curveType==="catmullrom"&&(Nf.initCatmullRom(c.x,p.x,d.x,f.x,this.tension),Df.initCatmullRom(c.y,p.y,d.y,f.y,this.tension),Uf.initCatmullRom(c.z,p.z,d.z,f.z,this.tension));return i.set(Nf.calc(l),Df.calc(l),Uf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function C1(n,e){let t=1-n;return t*t*e}function I1(n,e){return 2*(1-n)*n*e}function P1(n,e){return n*n*e}function fo(n,e,t,i){return C1(n,e)+I1(n,t)+P1(n,i)}function L1(n,e){let t=1-n;return t*t*t*e}function N1(n,e){let t=1-n;return 3*t*t*n*e}function D1(n,e){return 3*(1-n)*n*n*e}function U1(n,e){return n*n*n*e}function po(n,e,t,i,s){return L1(n,e)+N1(n,t)+D1(n,i)+U1(n,s)}var Co=class extends li{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(po(e,s.x,r.x,a.x,o.x),po(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zc=class extends li{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(po(e,s.x,r.x,a.x,o.x),po(e,s.y,r.y,a.y,o.y),po(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends li{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends li{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends li{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(fo(e,s.x,r.x,a.x),fo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends li{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(fo(e,s.x,r.x,a.x),fo(e,s.y,r.y,a.y),fo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Wm(o,l.x,c.x,f.x,p.x),Wm(o,l.y,c.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Hf=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Oc,CubicBezierCurve:Co,CubicBezierCurve3:zc,EllipseCurve:da,LineCurve:Io,LineCurve3:Bc,QuadraticBezierCurve:Po,QuadraticBezierCurve3:Gc,SplineCurve:Lo}),Hc=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Hf[s.type]().fromJSON(s))}return this}},No=class extends Hc{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Io(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Po(this.currentPoint.clone(),new ce(e,t),new ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Co(this.currentPoint.clone(),new ce(e,t),new ce(i,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Lo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new da(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rn=class extends No{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new No().fromJSON(s))}return this}};function k1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=F0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=G1(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,p=l;for(let d=t;d<s;d+=t){let h=n[d],v=n[d+1];h<o&&(o=h),v<l&&(l=v),h>f&&(f=h),v>p&&(p=v)}c=Math.max(f-o,p-l),c=c!==0?32767/c:0}return Do(r,a,t,o,l,c,0),a}function F0(n,e,t,i,s){let r;if(s===K1(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Xm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Xm(a/i|0,n[a],n[a+1],r);return r&&pa(r,r.next)&&(ko(r),r=r.next),r}function _r(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(pa(t,t.next)||Jt(t.prev,t,t.next)===0)){if(ko(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Do(n,e,t,i,s,r,a){if(!n)return;!a&&r&&q1(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?O1(n,i,s,r):F1(n)){e.push(l.i,n.i,c.i),ko(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=z1(_r(n),e),Do(n,e,t,i,s,r,2)):a===2&&B1(n,e,t,i,s,r):Do(_r(n),e,t,i,s,r,1);break}}}function F1(n){let e=n.prev,t=n,i=n.next;if(Jt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c),v=i.next;for(;v!==e;){if(v.x>=f&&v.x<=d&&v.y>=p&&v.y<=h&&co(s,o,r,l,a,c,v.x,v.y)&&Jt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function O1(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,p=r.y,d=a.y,h=Math.min(o,l,c),v=Math.min(f,p,d),_=Math.max(o,l,c),x=Math.max(f,p,d),m=Vf(h,v,e,t,i),b=Vf(_,x,e,t,i),w=n.prevZ,g=n.nextZ;for(;w&&w.z>=m&&g&&g.z<=b;){if(w.x>=h&&w.x<=_&&w.y>=v&&w.y<=x&&w!==s&&w!==a&&co(o,f,l,p,c,d,w.x,w.y)&&Jt(w.prev,w,w.next)>=0||(w=w.prevZ,g.x>=h&&g.x<=_&&g.y>=v&&g.y<=x&&g!==s&&g!==a&&co(o,f,l,p,c,d,g.x,g.y)&&Jt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;w&&w.z>=m;){if(w.x>=h&&w.x<=_&&w.y>=v&&w.y<=x&&w!==s&&w!==a&&co(o,f,l,p,c,d,w.x,w.y)&&Jt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;g&&g.z<=b;){if(g.x>=h&&g.x<=_&&g.y>=v&&g.y<=x&&g!==s&&g!==a&&co(o,f,l,p,c,d,g.x,g.y)&&Jt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function z1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!pa(i,s)&&z0(i,t,t.next,s)&&Uo(i,s)&&Uo(s,i)&&(e.push(i.i,t.i,s.i),ko(t),ko(t.next),t=n=s),t=t.next}while(t!==n);return _r(t)}function B1(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&j1(a,o)){let l=B0(a,o);a=_r(a,a.next),l=_r(l,l.next),Do(a,e,t,i,s,r,0),Do(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function G1(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=F0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Y1(c))}s.sort(H1);for(let r=0;r<s.length;r++)t=V1(s[r],t);return t}function H1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function V1(n,e){let t=W1(n,e);if(!t)return e;let i=B0(t,n);return _r(i,i.next),_r(t,t.next)}function W1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(pa(n,t))return t;do{if(pa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&O0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Uo(t,n)&&(p<f||p===f&&(t.x>a.x||t.x===a.x&&X1(a,t)))&&(a=t,f=p)}t=t.next}while(t!==o);return a}function X1(n,e){return Jt(n.prev,n,e.prev)<0&&Jt(e.next,n,n.next)<0}function q1(n,e,t,i){let s=n;do s.z===0&&(s.z=Vf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$1(s)}function $1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Vf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Y1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function O0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function co(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&O0(n,e,t,i,s,r,a,o)}function j1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Z1(n,e)&&(Uo(n,e)&&Uo(e,n)&&J1(n,e)&&(Jt(n.prev,n,e.prev)||Jt(n,e.prev,e))||pa(n,e)&&Jt(n.prev,n,n.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function pa(n,e){return n.x===e.x&&n.y===e.y}function z0(n,e,t,i){let s=pc(Jt(n,e,t)),r=pc(Jt(n,e,i)),a=pc(Jt(t,i,n)),o=pc(Jt(t,i,e));return!!(s!==r&&a!==o||s===0&&dc(n,t,e)||r===0&&dc(n,i,e)||a===0&&dc(t,n,i)||o===0&&dc(t,e,i))}function dc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pc(n){return n>0?1:n<0?-1:0}function Z1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&z0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Uo(n,e){return Jt(n.prev,n,n.next)<0?Jt(n,e,n.next)>=0&&Jt(n,n.prev,e)>=0:Jt(n,e,n.prev)<0||Jt(n,n.next,e)<0}function J1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function B0(n,e){let t=Wf(n.i,n.x,n.y),i=Wf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Xm(n,e,t,i){let s=Wf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ko(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K1(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Xf=class{static triangulate(e,t,i=2){return k1(e,t,i)}},Yi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];qm(e),$m(i,e);let a=e.length;t.forEach(qm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$m(i,t[l]);let o=Xf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $m(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ki=class n extends Bt{constructor(e=new Rn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Q1,w,g=!1,S,E,C,M;if(m){w=m.getSpacedPoints(f),g=!0,d=!1;let re=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(f,re),E=new L,C=new L,M=new L}d||(x=0,h=0,v=0,_=0);let R=o.extractPoints(c),P=R.shape,N=R.holes;if(!Yi.isClockWise(P)){P=P.reverse();for(let re=0,oe=N.length;re<oe;re++){let le=N[re];Yi.isClockWise(le)&&(N[re]=le.reverse())}}function H(re){let le=10000000000000001e-36,ue=re[0];for(let pe=1;pe<=re.length;pe++){let je=pe%re.length,Xe=re[je],tt=Xe.x-ue.x,st=Xe.y-ue.y,U=tt*tt+st*st,Ct=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(ue.x),Math.abs(ue.y)),dt=le*Ct*Ct;if(U<=dt){re.splice(je,1),pe--;continue}ue=Xe}}H(P),N.forEach(H);let D=N.length,k=P;for(let re=0;re<D;re++){let oe=N[re];P=P.concat(oe)}function q(re,oe,le){return oe||Qe("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(oe,le)}let V=P.length;function Q(re,oe,le){let ue,pe,je,Xe=re.x-oe.x,tt=re.y-oe.y,st=le.x-re.x,U=le.y-re.y,Ct=Xe*Xe+tt*tt,dt=Xe*U-tt*st;if(Math.abs(dt)>Number.EPSILON){let I=Math.sqrt(Ct),y=Math.sqrt(st*st+U*U),B=oe.x-tt/I,$=oe.y+Xe/I,Z=le.x-U/y,he=le.y+st/y,de=((Z-B)*U-(he-$)*st)/(Xe*U-tt*st);ue=B+Xe*de-re.x,pe=$+tt*de-re.y;let J=ue*ue+pe*pe;if(J<=2)return new ce(ue,pe);je=Math.sqrt(J/2)}else{let I=!1;Xe>Number.EPSILON?st>Number.EPSILON&&(I=!0):Xe<-Number.EPSILON?st<-Number.EPSILON&&(I=!0):Math.sign(tt)===Math.sign(U)&&(I=!0),I?(ue=-tt,pe=Xe,je=Math.sqrt(Ct)):(ue=Xe,pe=tt,je=Math.sqrt(Ct/2))}return new ce(ue/je,pe/je)}let j=[];for(let re=0,oe=k.length,le=oe-1,ue=re+1;re<oe;re++,le++,ue++)le===oe&&(le=0),ue===oe&&(ue=0),j[re]=Q(k[re],k[le],k[ue]);let ee=[],te,De=j.concat();for(let re=0,oe=D;re<oe;re++){let le=N[re];te=[];for(let ue=0,pe=le.length,je=pe-1,Xe=ue+1;ue<pe;ue++,je++,Xe++)je===pe&&(je=0),Xe===pe&&(Xe=0),te[ue]=Q(le[ue],le[je],le[Xe]);ee.push(te),De=De.concat(te)}let Ce;if(x===0)Ce=Yi.triangulateShape(k,N);else{let re=[],oe=[];for(let le=0;le<x;le++){let ue=le/x,pe=h*Math.cos(ue*Math.PI/2),je=v*Math.sin(ue*Math.PI/2)+_;for(let Xe=0,tt=k.length;Xe<tt;Xe++){let st=q(k[Xe],j[Xe],je);Ee(st.x,st.y,-pe),ue===0&&re.push(st)}for(let Xe=0,tt=D;Xe<tt;Xe++){let st=N[Xe];te=ee[Xe];let U=[];for(let Ct=0,dt=st.length;Ct<dt;Ct++){let I=q(st[Ct],te[Ct],je);Ee(I.x,I.y,-pe),ue===0&&U.push(I)}ue===0&&oe.push(U)}}Ce=Yi.triangulateShape(re,oe)}let _t=Ce.length,ft=v+_;for(let re=0;re<V;re++){let oe=d?q(P[re],De[re],ft):P[re];g?(C.copy(S.normals[0]).multiplyScalar(oe.x),E.copy(S.binormals[0]).multiplyScalar(oe.y),M.copy(w[0]).add(C).add(E),Ee(M.x,M.y,M.z)):Ee(oe.x,oe.y,0)}for(let re=1;re<=f;re++)for(let oe=0;oe<V;oe++){let le=d?q(P[oe],De[oe],ft):P[oe];g?(C.copy(S.normals[re]).multiplyScalar(le.x),E.copy(S.binormals[re]).multiplyScalar(le.y),M.copy(w[re]).add(C).add(E),Ee(M.x,M.y,M.z)):Ee(le.x,le.y,p/f*re)}for(let re=x-1;re>=0;re--){let oe=re/x,le=h*Math.cos(oe*Math.PI/2),ue=v*Math.sin(oe*Math.PI/2)+_;for(let pe=0,je=k.length;pe<je;pe++){let Xe=q(k[pe],j[pe],ue);Ee(Xe.x,Xe.y,p+le)}for(let pe=0,je=N.length;pe<je;pe++){let Xe=N[pe];te=ee[pe];for(let tt=0,st=Xe.length;tt<st;tt++){let U=q(Xe[tt],te[tt],ue);g?Ee(U.x,U.y+w[f-1].y,w[f-1].x+le):Ee(U.x,U.y,p+le)}}}wt(),K();function wt(){let re=s.length/3;if(d){let oe=0,le=V*oe;for(let ue=0;ue<_t;ue++){let pe=Ce[ue];Ke(pe[2]+le,pe[1]+le,pe[0]+le)}oe=f+x*2,le=V*oe;for(let ue=0;ue<_t;ue++){let pe=Ce[ue];Ke(pe[0]+le,pe[1]+le,pe[2]+le)}}else{for(let oe=0;oe<_t;oe++){let le=Ce[oe];Ke(le[2],le[1],le[0])}for(let oe=0;oe<_t;oe++){let le=Ce[oe];Ke(le[0]+V*f,le[1]+V*f,le[2]+V*f)}}i.addGroup(re,s.length/3-re,0)}function K(){let re=s.length/3,oe=0;se(k,oe),oe+=k.length;for(let le=0,ue=N.length;le<ue;le++){let pe=N[le];se(pe,oe),oe+=pe.length}i.addGroup(re,s.length/3-re,1)}function se(re,oe){let le=re.length;for(;--le>=0;){let ue=le,pe=le-1;pe<0&&(pe=re.length-1);for(let je=0,Xe=f+x*2;je<Xe;je++){let tt=V*je,st=V*(je+1),U=oe+ue+tt,Ct=oe+pe+tt,dt=oe+pe+st,I=oe+ue+st;Ie(U,Ct,dt,I)}}}function Ee(re,oe,le){l.push(re),l.push(oe),l.push(le)}function Ke(re,oe,le){et(re),et(oe),et(le);let ue=s.length/3,pe=b.generateTopUV(i,s,ue-3,ue-2,ue-1);Dt(pe[0]),Dt(pe[1]),Dt(pe[2])}function Ie(re,oe,le,ue){et(re),et(oe),et(ue),et(oe),et(le),et(ue);let pe=s.length/3,je=b.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);Dt(je[0]),Dt(je[1]),Dt(je[3]),Dt(je[1]),Dt(je[2]),Dt(je[3])}function et(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function Dt(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ev(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hf[s.type]().fromJSON(s)),new n(i,e.options)}},Q1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],p=e[i*3+2],d=e[s*3],h=e[s*3+1],v=e[s*3+2],_=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-p),new ce(d,1-v),new ce(_,1-m)]:[new ce(o,1-l),new ce(f,1-p),new ce(h,1-v),new ce(x,1-m)]}};function ev(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fo=class n extends kc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ma=class n extends Bt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,p=new L,d=new ce,h=new L,v=new L,_=new L,x=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,h.x=m*1,h.y=-x,h.z=m*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:x=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,h.x=m*1,h.y=-x,h.z=m*0,v.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(v)}for(let b=0;b<=t;b++){let w=i+b*f*s,g=Math.sin(w),S=Math.cos(w);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*g,p.y=e[E].y,p.z=e[E].x*S,a.push(p.x,p.y,p.z),d.x=b/t,d.y=E/(e.length-1),o.push(d.x,d.y);let C=l[3*E+0]*g,M=l[3*E+1],R=l[3*E+0]*S;c.push(C,M,R)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let g=w+b*e.length,S=g,E=g+e.length,C=g+e.length+1,M=g+1;r.push(S,E,M),r.push(C,M,E)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ni=class n extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=e/o,d=t/l,h=[],v=[],_=[],x=[];for(let m=0;m<f;m++){let b=m*d-a;for(let w=0;w<c;w++){let g=w*p-r;v.push(g,-b,0),_.push(0,0,1),x.push(w/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let w=b+c*m,g=b+c*(m+1),S=b+1+c*(m+1),E=b+1+c*m;h.push(w,g,E),h.push(g,S,E)}this.setIndex(h),this.setAttribute("position",new Je(v,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qi=class n extends Bt{constructor(e=new Rn([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(a,2));function c(f){let p=s.length/3,d=f.extractPoints(t),h=d.shape,v=d.holes;Yi.isClockWise(h)===!1&&(h=h.reverse());for(let x=0,m=v.length;x<m;x++){let b=v[x];Yi.isClockWise(b)===!0&&(v[x]=b.reverse())}let _=Yi.triangulateShape(h,v);for(let x=0,m=v.length;x<m;x++){let b=v[x];h=h.concat(b)}for(let x=0,m=h.length;x<m;x++){let b=h[x];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let x=0,m=_.length;x<m;x++){let b=_[x],w=b[0]+p,g=b[1]+p,S=b[2]+p;i.push(w,g,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return tv(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function tv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Us=class n extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],p=new L,d=new L,h=[],v=[],_=[],x=[];for(let m=0;m<=i;m++){let b=[],w=m/i,g=a+w*o,S=e*Math.cos(g),E=Math.sqrt(e*e-S*S),C=0;m===0&&a===0?C=.5/t:m===i&&l===Math.PI&&(C=-.5/t);for(let M=0;M<=t;M++){let R=M/t,P=s+R*r;p.x=-E*Math.cos(P),p.y=S,p.z=E*Math.sin(P),v.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),x.push(R+C,1-w),b.push(c++)}f.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let w=f[m][b+1],g=f[m][b],S=f[m+1][b],E=f[m+1][b+1];(m!==0||a>0)&&h.push(w,g,E),(m!==i-1||l<Math.PI)&&h.push(g,S,E)}this.setIndex(h),this.setAttribute("position",new Je(v,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oo=class n extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],d=new L,h=new L,v=new L;for(let _=0;_<=i;_++){let x=a+_/i*o;for(let m=0;m<=s;m++){let b=m/s*r;h.x=(e+t*Math.cos(x))*Math.cos(b),h.y=(e+t*Math.cos(x))*Math.sin(b),h.z=t*Math.sin(x),c.push(h.x,h.y,h.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),v.subVectors(h,d).normalize(),f.push(v.x,v.y,v.z),p.push(m/s),p.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){let m=(s+1)*_+x-1,b=(s+1)*(_-1)+x-1,w=(s+1)*(_-1)+x,g=(s+1)*_+x;l.push(m,b,g),l.push(b,w,g)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ym(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ym(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=Er(n[t]);for(let s in i)e[s]=i[s]}return e}function Ym(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function nv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var G0={clone:Er,merge:Gn},iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vc=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ks=class extends bs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ju,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=lu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wc=class extends bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xc=class extends bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bf:r=e,o=2*t-i;break;case Gf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bf:a=e,l=2*i-t;break;case Gf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,v=(i-t)/(s-t),_=v*v,x=_*v,m=-d*x+2*d*_-d*v,b=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*v+1,w=(-1-h)*x+(1.5+h)*_+.5*v,g=h*x-h*_;for(let S=0;S!==o;++S)r[S]=m*a[f+S]+b*a[c+S]+w*a[l+S]+g*a[p+S];return r}},$c=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),p=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*f;return r}},Yc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jc=class extends Fs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let v=(i-t)/(s-t),_=1-v;for(let x=0;x!==o;++x)r[x]=a[c+x]*_+a[l+x]*v;return r}let d=o*2,h=e-1;for(let v=0;v!==o;++v){let _=a[c+v],x=a[l+v],m=h*d+v*2,b=p[m],w=p[m+1],g=e*d+v*2,S=f[g],E=f[g+1],C=av(i,t,b,S,s);r[v]=H0(C,_,w,E,x)}return r}};function H0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function rv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function av(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=H0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=rv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),kf(e.settings)&&(i.settings={inTangents:Qr(e.settings.inTangents,Array),outTangents:Qr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case xc:t=this.InterpolantFactoryMethodSmooth;break;case Of:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return xc;case this.InterpolantFactoryMethodBezier:return Of}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;kf(this.settings)&&(jm(this.settings.inTangents,e),jm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$x(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,h=p+i;for(let v=0;v!==i;++v){let _=t[p+v];if(_!==t[d+v]||_!==t[h+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,kf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Ac;var Os=class extends ci{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=mo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};Zc.prototype.ValueTypeName="color";var Jc=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};Jc.prototype.ValueTypeName="number";var Kc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zo=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends ci{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=mo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};Qc.prototype.ValueTypeName="vector";var eu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],v=c[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},V0=new eu,tu=class{constructor(e){this.manager=e!==void 0?e:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends An{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ga=class extends Bo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ff=new Mt,Zm=new L,Jm=new L,nu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zm),Jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ff,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ra||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mc=new L,gc=new qn,qi=new L,Go=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mc,gc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(mc,gc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new L,Km=new ce,Qm=new ce,On=class extends Go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Km,Qm),t.subVectors(Qm,Km)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bs=class extends Go{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qf=class extends nu{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends Bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new qf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ea=-90,ta=1,iu=class extends An{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(ea,ta,e,t);s.layers=this.layers,this.add(s);let r=new On(ea,ta,e,t);r.layers=this.layers,this.add(r);let a=new On(ea,ta,e,t);a.layers=this.layers,this.add(a);let o=new On(ea,ta,e,t);o.layers=this.layers,this.add(o);let l=new On(ea,ta,e,t);l.layers=this.layers,this.add(l);let c=new On(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,h),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},su=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xd="\\[\\]\\.:\\/",ov=new RegExp("["+xd+"]","g"),vd="[^"+xd+"]",lv="[^"+xd.replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",vd),uv=/(WCOD+)?/.source.replace("WCOD",lv),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vd),fv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vd),dv=new RegExp("^"+cv+uv+hv+fv+"$"),pv=["material","materials","bones","map"],$f=class{constructor(e,t,i){let s=i||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(e){let t=dv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=$f;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);var wd=class wd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};wd.prototype.isMatrix2=!0;var Yf=wd;function bd(n,e,t,i){let s=mv(i);switch(t){case ud:return n*e;case mu:return n*e/s.components*s.byteLength;case gu:return n*e/s.components*s.byteLength;case Xs:return n*e*2/s.components*s.byteLength;case xu:return n*e*2/s.components*s.byteLength;case hd:return n*e*3/s.components*s.byteLength;case gi:return n*e*4/s.components*s.byteLength;case vu:return n*e*4/s.components*s.byteLength;case qo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:case Mu:return Math.max(n,16)*Math.max(e,8)/4;case bu:case yu:return Math.max(n,8)*Math.max(e,8)/2;case Su:case wu:case Tu:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Zo:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ku:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vu:case Wu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qu:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jo:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mv(n){switch(n){case ii:case ad:return{byteLength:1,components:1};case _a:case od:case Pi:return{byteLength:2,components:1};case du:case pu:return{byteLength:2,components:4};case Ii:case fu:case mi:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function hg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mv(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,f);else{p.sort((h,v)=>h.start-v.start);let d=0;for(let h=1;h<p.length;h++){let v=p[d],_=p[h];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,p[d]=_)}p.length=d+1;for(let h=0,v=p.length;h<v;h++){let _=p[h];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qv=`#define PI 3.141592653589793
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
} // validated`,$v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",eb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tb=`#ifdef USE_ENVMAP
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
#endif`,nb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ib=`#ifdef USE_ENVMAP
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
#endif`,sb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rb=`#ifdef USE_ENVMAP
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
#endif`,ab=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ob=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ub=`#ifdef USE_GRADIENTMAP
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
}`,hb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mb=`#ifdef USE_ENVMAP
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
#endif`,gb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_b=`PhysicalMaterial material;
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
#endif`,yb=`uniform sampler2D dfgLUT;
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
}`,Mb=`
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
#endif`,Sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,wb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eb=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nb=`#if defined( USE_POINTS_UV )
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
#endif`,Db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ub=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`#ifdef USE_MORPHTARGETS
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
#endif`,Bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qb=`#ifdef USE_NORMALMAP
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
#endif`,$b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,I_=`#if DEPTH_PACKING == 3200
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
}`,P_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,k_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,z_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,G_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,$_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,ey=`uniform vec3 color;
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
}`,ty=`uniform float rotation;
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
}`,ny=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Sv,alphahash_pars_fragment:wv,alphamap_fragment:Ev,alphamap_pars_fragment:Tv,alphatest_fragment:Av,alphatest_pars_fragment:Rv,aomap_fragment:Cv,aomap_pars_fragment:Iv,batching_pars_vertex:Pv,batching_vertex:Lv,begin_vertex:Nv,beginnormal_vertex:Dv,bsdfs:Uv,iridescence_fragment:kv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:Bv,clipping_planes_vertex:Gv,color_fragment:Hv,color_pars_fragment:Vv,color_pars_vertex:Wv,color_vertex:Xv,common:qv,cube_uv_reflection_fragment:$v,defaultnormal_vertex:Yv,displacementmap_pars_vertex:jv,displacementmap_vertex:Zv,emissivemap_fragment:Jv,emissivemap_pars_fragment:Kv,colorspace_fragment:Qv,colorspace_pars_fragment:eb,envmap_fragment:tb,envmap_common_pars_fragment:nb,envmap_pars_fragment:ib,envmap_pars_vertex:sb,envmap_physical_pars_fragment:mb,envmap_vertex:rb,fog_vertex:ab,fog_pars_vertex:ob,fog_fragment:lb,fog_pars_fragment:cb,gradientmap_pars_fragment:ub,lightmap_pars_fragment:hb,lights_lambert_fragment:fb,lights_lambert_pars_fragment:db,lights_pars_begin:pb,lights_toon_fragment:gb,lights_toon_pars_fragment:xb,lights_phong_fragment:vb,lights_phong_pars_fragment:bb,lights_physical_fragment:_b,lights_physical_pars_fragment:yb,lights_fragment_begin:Mb,lights_fragment_maps:Sb,lights_fragment_end:wb,lightprobes_pars_fragment:Eb,logdepthbuf_fragment:Tb,logdepthbuf_pars_fragment:Ab,logdepthbuf_pars_vertex:Rb,logdepthbuf_vertex:Cb,map_fragment:Ib,map_pars_fragment:Pb,map_particle_fragment:Lb,map_particle_pars_fragment:Nb,metalnessmap_fragment:Db,metalnessmap_pars_fragment:Ub,morphinstance_vertex:kb,morphcolor_vertex:Fb,morphnormal_vertex:Ob,morphtarget_pars_vertex:zb,morphtarget_vertex:Bb,normal_fragment_begin:Gb,normal_fragment_maps:Hb,normal_pars_fragment:Vb,normal_pars_vertex:Wb,normal_vertex:Xb,normalmap_pars_fragment:qb,clearcoat_normal_fragment_begin:$b,clearcoat_normal_fragment_maps:Yb,clearcoat_pars_fragment:jb,iridescence_pars_fragment:Zb,opaque_fragment:Jb,packing:Kb,premultiplied_alpha_fragment:Qb,project_vertex:e_,dithering_fragment:t_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:a_,shadowmap_vertex:o_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:u_,skinning_vertex:h_,skinnormal_vertex:f_,specularmap_fragment:d_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:x_,transmission_pars_fragment:v_,uv_pars_fragment:b_,uv_pars_vertex:__,uv_vertex:y_,worldpos_vertex:M_,background_vert:S_,background_frag:w_,backgroundCube_vert:E_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:I_,distance_vert:P_,distance_frag:L_,equirect_vert:N_,equirect_frag:D_,linedashed_vert:U_,linedashed_frag:k_,meshbasic_vert:F_,meshbasic_frag:O_,meshlambert_vert:z_,meshlambert_frag:B_,meshmatcap_vert:G_,meshmatcap_frag:H_,meshnormal_vert:V_,meshnormal_frag:W_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:$_,meshphysical_frag:Y_,meshtoon_vert:j_,meshtoon_frag:Z_,points_vert:J_,points_frag:K_,shadow_vert:Q_,shadow_frag:ey,sprite_vert:ty,sprite_frag:ny},we={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},xi={basic:{uniforms:Gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Gn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Gn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ye(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Gn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Gn([we.points,we.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Gn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Gn([we.common,we.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Gn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Gn([we.sprite,we.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Gn([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Gn([we.lights,we.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};xi.physical={uniforms:Gn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var eh={r:0,b:0,g:0},iy=new Mt,fg=new nt;fg.set(-1,0,0,0,1,0,0,0,1);function sy(n,e,t,i,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,f=null,p=0,d=null;function h(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let g=b.backgroundBlurriness>0;w=e.get(w,g)}return w}function v(b){let w=!1,g=h(b);g===null?x(a,o):g&&g.isColor&&(x(g,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,w){let g=h(w);g&&(g.isCubeTexture||g.mapping===Wo)?(c===void 0&&(c=new sn(new jn(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Er(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fg),c.material.toneMapped=vt.getTransfer(g.colorSpace)!==Lt,(f!==g||p!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=g,p=g.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new sn(new ni(2,2),new Bn({name:"BackgroundMaterial",uniforms:Er(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=vt.getTransfer(g.colorSpace)!==Lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||p!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=g,p=g.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,w){b.getRGB(eh,gd(n)),t.buffers.color.setClear(eh.r,eh.g,eh.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,x(a,o)},render:v,addToRenderList:_,dispose:m}}function ry(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,O,H,D,k){let q=!1,V=p(N,D,H,O);r!==V&&(r=V,c(r.object)),q=h(N,D,H,k),q&&v(N,D,H,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,g(N,O,H,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function f(N){return n.deleteVertexArray(N)}function p(N,O,H,D){let k=D.wireframe===!0,q=i[O.id];q===void 0&&(q={},i[O.id]=q);let V=N.isInstancedMesh===!0?N.id:0,Q=q[V];Q===void 0&&(Q={},q[V]=Q);let j=Q[H.id];j===void 0&&(j={},Q[H.id]=j);let ee=j[k];return ee===void 0&&(ee=d(l()),j[k]=ee),ee}function d(N){let O=[],H=[],D=[];for(let k=0;k<t;k++)O[k]=0,H[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:D,object:N,attributes:{},index:null}}function h(N,O,H,D){let k=r.attributes,q=O.attributes,V=0,Q=H.getAttributes();for(let j in Q)if(Q[j].location>=0){let te=k[j],De=q[j];if(De===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(De=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(De=N.instanceColor)),te===void 0||te.attribute!==De||De&&te.data!==De.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function v(N,O,H,D){let k={},q=O.attributes,V=0,Q=H.getAttributes();for(let j in Q)if(Q[j].location>=0){let te=q[j];te===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(te=N.instanceColor));let De={};De.attribute=te,te&&te.data&&(De.data=te.data),k[j]=De,V++}r.attributes=k,r.attributesNum=V,r.index=D}function _(){let N=r.newAttributes;for(let O=0,H=N.length;O<H;O++)N[O]=0}function x(N){m(N,0)}function m(N,O){let H=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;H[N]=1,D[N]===0&&(n.enableVertexAttribArray(N),D[N]=1),k[N]!==O&&(n.vertexAttribDivisor(N,O),k[N]=O)}function b(){let N=r.newAttributes,O=r.enabledAttributes;for(let H=0,D=O.length;H<D;H++)O[H]!==N[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function w(N,O,H,D,k,q,V){V===!0?n.vertexAttribIPointer(N,O,H,k,q):n.vertexAttribPointer(N,O,H,D,k,q)}function g(N,O,H,D){_();let k=D.attributes,q=H.getAttributes(),V=O.defaultAttributeValues;for(let Q in q){let j=q[Q];if(j.location>=0){let ee=k[Q];if(ee===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){let te=ee.normalized,De=ee.itemSize,Ce=e.get(ee);if(Ce===void 0)continue;let _t=Ce.buffer,ft=Ce.type,wt=Ce.bytesPerElement,K=ft===n.INT||ft===n.UNSIGNED_INT||ee.gpuType===fu;if(ee.isInterleavedBufferAttribute){let se=ee.data,Ee=se.stride,Ke=ee.offset;if(se.isInstancedInterleavedBuffer){for(let Ie=0;Ie<j.locationSize;Ie++)m(j.location+Ie,se.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ie=0;Ie<j.locationSize;Ie++)x(j.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Ie=0;Ie<j.locationSize;Ie++)w(j.location+Ie,De/j.locationSize,ft,te,Ee*wt,(Ke+De/j.locationSize*Ie)*wt,K)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<j.locationSize;se++)m(j.location+se,ee.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let se=0;se<j.locationSize;se++)x(j.location+se);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let se=0;se<j.locationSize;se++)w(j.location+se,De/j.locationSize,ft,te,De*wt,De/j.locationSize*se*wt,K)}}else if(V!==void 0){let te=V[Q];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(j.location,te);break;case 3:n.vertexAttrib3fv(j.location,te);break;case 4:n.vertexAttrib4fv(j.location,te);break;default:n.vertexAttrib1fv(j.location,te)}}}}b()}function S(){R();for(let N in i){let O=i[N];for(let H in O){let D=O[H];for(let k in D){let q=D[k];for(let V in q)f(q[V].object),delete q[V];delete D[k]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let H in O){let D=O[H];for(let k in D){let q=D[k];for(let V in q)f(q[V].object),delete q[V];delete D[k]}}delete i[N.id]}function C(N){for(let O in i){let H=i[O];for(let D in H){let k=H[D];if(k[N.id]===void 0)continue;let q=k[N.id];for(let V in q)f(q[V].object),delete q[V];delete k[N.id]}}}function M(N){for(let O in i){let H=i[O],D=N.isInstancedMesh===!0?N.id:0,k=H[D];if(k!==void 0){for(let q in k){let V=k[q];for(let Q in V)f(V[Q].object),delete V[Q];delete k[q]}delete H[D],Object.keys(H).length===0&&delete i[O]}}}function R(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:x,disableUnusedAttributes:b}}function ay(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function oy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==gi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let M=C===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ii&&C!==mi&&!M&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(qe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:g,maxSamples:S,samples:E}}function ly(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ti,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||i!==0||s;return s=d,i=p.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,h){let v=p.clippingPlanes,_=p.clipIntersection,x=p.clipShadows,m=n.get(p);if(!s||v===null||v.length===0||r&&!x)r?f(null):c();else{let b=r?0:i,w=b*4,g=m.clippingState||null;l.value=g,g=f(v,d,w,h);for(let S=0;S!==w;++S)g[S]=t[S];m.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,d,h,v){let _=p!==null?p.length:0,x=null;if(_!==0){if(x=l.value,v!==!0||x===null){let m=h+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,g=h;w!==_;++w,g+=4)a.copy(p[w]).applyMatrix4(b,o),a.normal.toArray(x,g),x[g+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var Sa=4,cy=6,uy=20,hy=256,Ko=new Bs,W0=new Ye,Ed=null,Td=0,Ad=0,Rd=!1,fy=new L,Tr=new L,nh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=fy}=r;Ed=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ed,Td,Ad),this._renderer.xr.enabled=Rd,e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ed=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Pi,format:gi,colorSpace:go,depthBuffer:!1},s=X0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=X0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=dy(r)),this._blurMaterial=my(r,e,t),this._ggxMaterial=py(r,e,t)}return s}_compileMaterial(e){let t=new sn(new Bt,e);this._renderer.compile(t,Ko)}_sceneToCubeUV(e,t,i,s,r){let l=new On(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,h=p.toneMapping;p.getClearColor(W0),p.toneMapping=Ci,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new sn(new jn,new Yn({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,x=_.material,m=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,m=!0):(x.color.copy(W0),m=!0);for(let w=0;w<6;w++){let g=w%3;g===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[w],r.y,r.z)):g===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[w]));let S=this._cubeSize;Ma(s,g*S,w>2?S:0,S,S),p.setRenderTarget(s),m&&p.render(_,l),p.render(e,l)}p.toneMapping=h,p.autoClear=d,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Vs||e.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ma(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ko)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),p=Math.sqrt(c*c-f*f),d=c*1.25,h=p*d,{_lodMax:v}=this,_=this._sizeLods[i],x=3*_*(i>v-Sa?i-v+Sa:0),m=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=v-t,Ma(r,x,m,3*_,2*_),s.setRenderTarget(r),s.render(o,Ko),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=v-i,Ma(e,x,m,3*_,2*_),s.setRenderTarget(e),s.render(o,Ko)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],p=3*f*(s>this._lodMax-Sa?s-this._lodMax+Sa:0),d=4*(this._cubeSize-f);Ma(t,p,d,3*f,2*f),a.setRenderTarget(t),a.render(l,Ko)}};function dy(n){let e=[],t=[],i=n,s=n-Sa+1+cy;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,f=[l,l,c,l,c,c,l,l,c,c,l,c],p=6,d=6,h=3,v=new Float32Array(h*d*p),_=new Float32Array(h*d*p);for(let m=0;m<p;m++){let b=m%3*2/3-1,w=m>2?0:-1,g=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];v.set(g,h*d*m);for(let S=0;S<d;S++){let E=f[S*2]*2-1,C=f[S*2+1]*2-1;m===0?Tr.set(1,C,E):m===1?Tr.set(-E,1,-C):m===2?Tr.set(-E,C,1):m===3?Tr.set(-1,C,-E):m===4?Tr.set(-E,-1,C):Tr.set(E,C,-1),Tr.toArray(_,(m*d+S)*h)}}let x=new Bt;x.setAttribute("position",new Xn(v,h)),x.setAttribute("outputDirection",new Xn(_,h)),t.push(new sn(x,null)),i>Sa&&i--}return{lodMeshes:t,sizeLods:e}}function X0(n,e,t){let i=new zn(n,e,t);return i.texture.mapping=Wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ma(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function py(n,e,t){return new Bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:hy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rh(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function my(n,e,t){return new Bn({name:"SphericalGaussianBlur",defines:{SAMPLES:uy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:rh(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function q0(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function $0(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function rh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ih=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:es});r.uniforms.tEquirect.value=t;let a=new sn(s,r),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=dn),new iu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function gy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===cu||h===uu)if(e.has(d)){let v=e.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let _=new ih(v.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,v=h===cu||h===uu,_=h===Vs||h===Sr;if(v||_){let x=t.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new nh(n)),x=v?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let b=d.image;return v&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new nh(n)),x=v?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function o(d,h){return h===cu?d.mapping=Vs:h===uu&&(d.mapping=Sr),d}function l(d){let h=0,v=6;for(let _=0;_<v;_++)d[_]!==void 0&&h++;return h===v}function c(d){let h=d.target;h.removeEventListener("dispose",c);let v=e.get(h);v!==void 0&&(e.delete(h),v.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let v=t.get(h);v!==void 0&&(t.delete(h),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function xy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vr("WebGLRenderer: "+i+" extension not supported."),s}}}function vy(n,e,t,i){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete s[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function c(p){let d=[],h=p.index,v=p.attributes.position,_=0;if(v===void 0)return;if(h!==null){let b=h.array;_=h.version;for(let w=0,g=b.length;w<g;w+=3){let S=b[w+0],E=b[w+1],C=b[w+2];d.push(S,E,E,C,C,S)}}else{let b=v.array;_=v.version;for(let w=0,g=b.length/3-1;w<g;w+=3){let S=w+0,E=w+1,C=w+2;d.push(S,E,E,C,C,S)}}let x=new(v.count>=65535?So:Mo)(d,1);x.version=_;let m=r.get(p);m&&e.remove(m),r.set(p,x)}function f(p){let d=r.get(p);if(d){let h=p.index;h!==null&&d.version<h.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function by(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function c(p,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,p*a,h),t.update(d,i,h))}function f(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,h);let _=0;for(let x=0;x<h;x++)_+=d[x];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function _y(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yy(n,e,t){let i=new WeakMap,s=new jt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==p){let R=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;h===!0&&(w=1),v===!0&&(w=2),_===!0&&(w=3);let g=o.attributes.position.count*w,S=1;g>e.maxTextureSize&&(S=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*S*4*p),C=new bo(E,g,S,p);C.type=mi,C.needsUpdate=!0;let M=w*4;for(let P=0;P<p;P++){let N=x[P],O=m[P],H=b[P],D=g*S*4*P;for(let k=0;k<N.count;k++){let q=k*M;h===!0&&(s.fromBufferAttribute(N,k),E[D+q+0]=s.x,E[D+q+1]=s.y,E[D+q+2]=s.z,E[D+q+3]=0),v===!0&&(s.fromBufferAttribute(O,k),E[D+q+4]=s.x,E[D+q+5]=s.y,E[D+q+6]=s.z,E[D+q+7]=0),_===!0&&(s.fromBufferAttribute(H,k),E[D+q+8]=s.x,E[D+q+9]=s.y,E[D+q+10]=s.z,E[D+q+11]=H.itemSize===4?s.w:1)}}d={count:p,texture:C,size:new ce(g,S)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let v=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function My(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Sy={[Qf]:"LINEAR_TONE_MAPPING",[ed]:"REINHARD_TONE_MAPPING",[td]:"CINEON_TONE_MAPPING",[Vo]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[sd]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function wy(n,e,t,i,s,r){let a=new zn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Bt;c.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Je([0,2,0,0,2,0],2));let f=new Vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new sn(c,f),d=new Bs(-1,1,1,-1,0,1),h=null,v=null,_=!1,x,m=null,b=[],w=!1;this.setSize=function(g,S){a.setSize(g,S),o!==null&&o.setSize(g,S),l!==null&&l.setSize(g,S);for(let E=0;E<b.length;E++){let C=b[E];C.setSize&&C.setSize(g,S)}},this.setEffects=function(g){b=g,w=b.length>0&&b[0].isRenderPass===!0;let S=a.width,E=a.height;b.length>0&&o===null&&(o=new zn(S,E,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new zn(S,E,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<b.length;C++){let M=b[C];M.setSize&&M.setSize(S,E)}},this.begin=function(g,S){if(_||g.toneMapping===Ci&&b.length===0)return!1;if(m=S,S!==null){let E=S.width,C=S.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return w===!1&&g.setRenderTarget(a),x=g.toneMapping,g.toneMapping=Ci,!0},this.hasRenderPass=function(){return w},this.end=function(g,S){g.toneMapping=x,_=!0;let E=a,C=o;for(let M=0;M<b.length;M++){let R=b[M];R.enabled!==!1&&(R.render(g,C,E,S),R.needsSwap!==!1&&(E=C,C=C===o?l:o))}if(h!==g.outputColorSpace||v!==g.toneMapping){h=g.outputColorSpace,v=g.toneMapping,f.defines={},vt.getTransfer(h)===Lt&&(f.defines.SRGB_TRANSFER="");let M=Sy[v];M&&(f.defines[M]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,g.setRenderTarget(m),g.render(p,d),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var dg=new $n,Pd=new Ds(1,1),pg=new bo,mg=new Ic,gg=new To,Y0=[],j0=[],Z0=new Float32Array(16),J0=new Float32Array(9),K0=new Float32Array(4);function Ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Y0[s];if(r===void 0&&(r=new Float32Array(s),Y0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ah(n,e){let t=j0[e];t===void 0&&(t=new Int32Array(e),j0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function Cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;K0.set(i),n.uniformMatrix2fv(this.addr,!1,K0),mn(t,i)}}function Iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;J0.set(i),n.uniformMatrix3fv(this.addr,!1,J0),mn(t,i)}}function Py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Z0.set(i),n.uniformMatrix4fv(this.addr,!1,Z0),mn(t,i)}}function Ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function By(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pd.compareFunction=t.isReversedDepthBuffer()?Ju:Zu,r=Pd):r=dg,t.setTexture2D(e||r,s)}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mg,s)}function Hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||gg,s)}function Vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pg,s)}function Wy(n){switch(n){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Ny;case 35668:case 35672:return Dy;case 35669:case 35673:return Uy;case 5125:return ky;case 36294:return Fy;case 36295:return Oy;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Vy}}function Xy(n,e){n.uniform1fv(this.addr,e)}function qy(n,e){let t=Ea(e,this.size,2);n.uniform2fv(this.addr,t)}function $y(n,e){let t=Ea(e,this.size,3);n.uniform3fv(this.addr,t)}function Yy(n,e){let t=Ea(e,this.size,4);n.uniform4fv(this.addr,t)}function jy(n,e){let t=Ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zy(n,e){let t=Ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jy(n,e){let t=Ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ky(n,e){n.uniform1iv(this.addr,e)}function Qy(n,e){n.uniform2iv(this.addr,e)}function eM(n,e){n.uniform3iv(this.addr,e)}function tM(n,e){n.uniform4iv(this.addr,e)}function nM(n,e){n.uniform1uiv(this.addr,e)}function iM(n,e){n.uniform2uiv(this.addr,e)}function sM(n,e){n.uniform3uiv(this.addr,e)}function rM(n,e){n.uniform4uiv(this.addr,e)}function aM(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Pd:a=dg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function oM(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mg,r[a])}function lM(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||gg,r[a])}function cM(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pg,r[a])}function uM(n){switch(n){case 5126:return Xy;case 35664:return qy;case 35665:return $y;case 35666:return Yy;case 35674:return jy;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return Ky;case 35667:case 35671:return Qy;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}var Ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},Nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uM(t.type)}},Dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Cd=/(\w+)(\])?(\[|\.)?/g;function Q0(n,e){n.seq.push(e),n.map[e.id]=e}function hM(n,e,t){let i=n.name,s=i.length;for(Cd.lastIndex=0;;){let r=Cd.exec(i),a=Cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Q0(t,c===void 0?new Ld(o,n,e):new Nd(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Dd(o),Q0(t,p)),t=p}}}var wa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function eg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fM=37297,dM=0;function pM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var tg=new nt;function mM(n){vt._getMatrix(tg,vt.workingColorSpace,n);let e=`mat3( ${tg.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case xo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ng(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pM(n.getShaderSource(e),o)}else return r}function gM(n,e){let t=mM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var xM={[Qf]:"Linear",[ed]:"Reinhard",[td]:"Cineon",[Vo]:"ACESFilmic",[id]:"AgX",[sd]:"Neutral",[nd]:"Custom"};function vM(n,e){let t=xM[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var th=new L;function bM(){vt.getLuminanceCoefficients(th);let n=th.x.toFixed(4),e=th.y.toFixed(4),t=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function yM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function MM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function el(n){return n!==""}function ig(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(n){return n.replace(SM,EM)}var wM=new Map;function EM(n,e){let t=$e[e];if(t===void 0){let i=wM.get(e);if(i!==void 0)t=$e[i],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ud(t)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(n){return n.replace(TM,AM)}function AM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ag(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var RM={[yr]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function CM(n){return RM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IM={[Vs]:"ENVMAP_TYPE_CUBE",[Sr]:"ENVMAP_TYPE_CUBE",[Wo]:"ENVMAP_TYPE_CUBE_UV"};function PM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":IM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var LM={[Sr]:"ENVMAP_MODE_REFRACTION"};function NM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":LM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DM={[lu]:"ENVMAP_BLENDING_MULTIPLY",[b0]:"ENVMAP_BLENDING_MIX",[_0]:"ENVMAP_BLENDING_ADD"};function UM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":DM[n.combine]||"ENVMAP_BLENDING_NONE"}function kM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function FM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=CM(t),c=PM(t),f=NM(t),p=UM(t),d=kM(t),h=_M(t),v=yM(r),_=s.createProgram(),x,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(el).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(el).join(`
`),m.length>0&&(m+=`
`)):(x=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),m=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ci?vM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,gM("linearToOutputTexel",t.outputColorSpace),bM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),a=Ud(a),a=ig(a,t),a=sg(a,t),o=Ud(o),o=ig(o,t),o=sg(o,t),a=rg(a),o=rg(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=b+x+a,g=b+m+o,S=eg(s,s.VERTEX_SHADER,w),E=eg(s,s.FRAGMENT_SHADER,g);s.attachShader(_,S),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(N){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(E)||"",k=O.trim(),q=H.trim(),V=D.trim(),Q=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,S,E);else{let ee=ng(s,S,"vertex"),te=ng(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+ee+`
`+te)}else k!==""?qe("WebGLProgram: Program Info Log:",k):(q===""||V==="")&&(j=!1);j&&(N.diagnostics={runnable:Q,programLog:k,vertexShader:{log:q,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(E),M=new wa(s,_),R=MM(s,_)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,fM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}var OM=0,kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fd(e),t.set(e,i)),i}},Fd=class{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}};function zM(n){return n===Xs||n===Zo||n===Jo}function BM(n,e,t,i,s,r){let a=new _o,o=new kd,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,d=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,R,P,N,O,H){let D=N.fog,k=O.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Q=e.get(M.envMap||q,V),j=Q&&Q.mapping===Wo?Q.image.height:null,ee=h[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&qe("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,De=te!==void 0?te.length:0,Ce=0;k.morphAttributes.position!==void 0&&(Ce=1),k.morphAttributes.normal!==void 0&&(Ce=2),k.morphAttributes.color!==void 0&&(Ce=3);let _t,ft,wt,K;if(ee){let Ot=xi[ee];_t=Ot.vertexShader,ft=Ot.fragmentShader}else{_t=M.vertexShader,ft=M.fragmentShader;let Ot=o.getVertexShaderStage(M),It=o.getFragmentShaderStage(M);o.update(M,Ot,It),wt=Ot.id,K=It.id}let se=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Ke=O.isInstancedMesh===!0,Ie=O.isBatchedMesh===!0,et=!!M.map,Dt=!!M.matcap,re=!!Q,oe=!!M.aoMap,le=!!M.lightMap,ue=!!M.bumpMap&&M.wireframe===!1,pe=!!M.normalMap,je=!!M.displacementMap,Xe=!!M.emissiveMap,tt=!!M.metalnessMap,st=!!M.roughnessMap,U=M.anisotropy>0,Ct=M.clearcoat>0,dt=M.dispersion>0,I=M.retroreflectivity>0,y=M.iridescence>0,B=M.sheen>0,$=M.transmission>0,Z=U&&!!M.anisotropyMap,he=Ct&&!!M.clearcoatMap,de=Ct&&!!M.clearcoatNormalMap,J=Ct&&!!M.clearcoatRoughnessMap,ie=y&&!!M.iridescenceMap,xe=y&&!!M.iridescenceThicknessMap,Ge=B&&!!M.sheenColorMap,Se=B&&!!M.sheenRoughnessMap,ve=!!M.specularMap,He=!!M.specularColorMap,Ze=!!M.specularIntensityMap,at=$&&!!M.transmissionMap,z=$&&!!M.thicknessMap,be=!!M.gradientMap,ne=!!M.alphaMap,_e=M.alphaTest>0,Re=!!M.alphaHash,ae=!!M.extensions,Ve=Ci;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let Oe={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:_t,fragmentShader:ft,defines:M.defines,customVertexShaderID:wt,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&O._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&O.instanceColor!==null,instancingMorph:Ke&&O.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:Dt,envMap:re,envMapMode:re&&Q.mapping,envMapCubeUVHeight:j,aoMap:oe,lightMap:le,bumpMap:ue,normalMap:pe,displacementMap:je,emissiveMap:Xe,normalMapObjectSpace:pe&&M.normalMapType===S0,normalMapTangentSpace:pe&&M.normalMapType===ju,packedNormalMap:pe&&M.normalMapType===ju&&zM(M.normalMap.format),metalnessMap:tt,roughnessMap:st,anisotropy:U,anisotropyMap:Z,clearcoat:Ct,clearcoatMap:he,clearcoatNormalMap:de,clearcoatRoughnessMap:J,dispersion:dt,retroreflection:I,iridescence:y,iridescenceMap:ie,iridescenceThicknessMap:xe,sheen:B,sheenColorMap:Ge,sheenRoughnessMap:Se,specularMap:ve,specularColorMap:He,specularIntensityMap:Ze,transmission:$,transmissionMap:at,thicknessMap:z,gradientMap:be,opaque:M.transparent===!1&&M.blending===ba&&M.alphaToCoverage===!1,alphaMap:ne,alphaTest:_e,alphaHash:Re,combine:M.combine,mapUv:et&&v(M.map.channel),aoMapUv:oe&&v(M.aoMap.channel),lightMapUv:le&&v(M.lightMap.channel),bumpMapUv:ue&&v(M.bumpMap.channel),normalMapUv:pe&&v(M.normalMap.channel),displacementMapUv:je&&v(M.displacementMap.channel),emissiveMapUv:Xe&&v(M.emissiveMap.channel),metalnessMapUv:tt&&v(M.metalnessMap.channel),roughnessMapUv:st&&v(M.roughnessMap.channel),anisotropyMapUv:Z&&v(M.anisotropyMap.channel),clearcoatMapUv:he&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Se&&v(M.sheenRoughnessMap.channel),specularMapUv:ve&&v(M.specularMap.channel),specularColorMapUv:He&&v(M.specularColorMap.channel),specularIntensityMapUv:Ze&&v(M.specularIntensityMap.channel),transmissionMapUv:at&&v(M.transmissionMap.channel),thicknessMapUv:z&&v(M.thicknessMap.channel),alphaMapUv:ne&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(pe||U),vertexNormals:!!k.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(et||ne),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||k.attributes.normal===void 0&&pe===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ee,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ce,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&vt.getTransfer(M.map.colorSpace)===Lt,decodeVideoTextureEmissive:Xe&&M.emissiveMap.isVideoTexture===!0&&vt.getTransfer(M.emissiveMap.colorSpace)===Lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ui,flipSided:M.side===Zn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ae&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&M.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(M){let R=[];if(M.shaderID?R.push(M.shaderID):(R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)R.push(P),R.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(m(R,M),b(R,M),R.push(n.outputColorSpace)),R.push(M.customProgramCacheKey),R.join()}function m(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapCubeUVHeight),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.morphAttributeCount),M.push(R.numSunLights),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numSunLightShadows),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbes),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function b(M,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function w(M){let R=h[M.type],P;if(R){let N=xi[R];P=G0.clone(N.uniforms)}else P=M.uniforms;return P}function g(M,R){let P=f.get(R);return P!==void 0?++P.usedTimes:(P=new FM(n,R,M,s),c.push(P),f.set(R,P)),P}function S(M){if(--M.usedTimes===0){let R=c.indexOf(M);c[R]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function E(M){o.remove(M)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:w,acquireProgram:g,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:C}}function GM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function HM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,v,_,x,m){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:h,material:v,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},n[e]=b):(b.id=d.id,b.object=d,b.geometry=h,b.material=v,b.materialVariant=a(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=x,b.group=m),e++,b}function l(d,h,v,_,x,m,b){b.reversedDepth===!0&&(x=-x);let w=o(d,h,v,_,x,m);v.transmission>0?i.push(w):v.transparent===!0?s.push(w):t.push(w)}function c(d,h,v,_,x,m){let b=o(d,h,v,_,x,m);v.transmission>0?i.unshift(b):v.transparent===!0?s.unshift(b):t.unshift(b)}function f(d,h){t.length>1&&t.sort(d||HM),i.length>1&&i.sort(h||og),s.length>1&&s.sort(h||og)}function p(){for(let d=e,h=n.length;d<h;d++){let v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function VM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new lg,n.set(i,[a])):s>=r.length?(a=new lg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function WM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function XM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qM=0;function $M(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function YM(n){let e=new WM,t=XM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new Mt,a=new Mt;function o(c){let f=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let h=0,v=0,_=0,x=0,m=0,b=0,w=0,g=0,S=0,E=0,C=0,M=0,R=0,P=0;c.sort($M);for(let O=0,H=c.length;O<H;O++){let D=c[O],k=D.color,q=D.intensity,V=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=k.r*q,p+=k.g*q,d+=k.b*q;else if(D.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(D.sh.coefficients[j],q);P++}else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[v]=te,i.sunShadowMap[v]=Q;let De=ee.getViewportCount();for(let Ce=0;Ce<De;Ce++)i.sunShadowMatrix[_+Ce]=ee.getMatrix(Ce),i.sunShadowCascade[_+Ce]=ee._cascadeData[Ce];_+=De,v++}i.sun[h]=j,h++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,i.directionalShadow[x]=te,i.directionalShadowMap[x]=Q,i.directionalShadowMatrix[x]=D.shadow.matrix,S++}i.directional[x]=j,x++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(k).multiplyScalar(q),j.distance=V,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[b]=j;let ee=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,ee.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[b]=ee.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,i.spotShadow[b]=te,i.spotShadowMap[b]=Q,C++}b++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(k).multiplyScalar(q),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=j,w++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let ee=D.shadow,te=t.get(D);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,te.shadowCameraNear=ee.camera.near,te.shadowCameraFar=ee.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=D.shadow.matrix,E++}i.point[m]=j,m++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(q),j.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[g]=j,g++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;let N=i.hash;(N.sunLength!==h||N.directionalLength!==x||N.pointLength!==m||N.spotLength!==b||N.rectAreaLength!==w||N.hemiLength!==g||N.numSunShadows!==v||N.numDirectionalShadows!==S||N.numPointShadows!==E||N.numSpotShadows!==C||N.numSpotMaps!==M||N.numLightProbes!==P)&&(i.sun.length=h,i.directional.length=x,i.spot.length=b,i.rectArea.length=w,i.point.length=m,i.hemi.length=g,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,N.sunLength=h,N.directionalLength=x,N.pointLength=m,N.spotLength=b,N.rectAreaLength=w,N.hemiLength=g,N.numSunShadows=v,N.numDirectionalShadows=S,N.numPointShadows=E,N.numSpotShadows=C,N.numSpotMaps=M,N.numLightProbes=P,i.version=qM++)}function l(c,f){let p=0,d=0,h=0,v=0,_=0,x=0,m=f.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let g=c[b];if(g.isSunLight){let S=i.sun[p];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(m),p++}else if(g.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(g.isSpotLight){let S=i.spot[v];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(g.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(g.width*.5,0,0),S.halfHeight.set(0,g.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(g.isPointLight){let S=i.point[h];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function cg(n){let e=new YM(n),t=[],i=[],s=[];function r(d){p.camera=d,t.length=0,i.length=0,s.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function f(d){e.setupView(t,d)}let p={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function jM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cg(n),e.set(s,[o])):r>=a.length?(o=new cg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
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
}`,KM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],QM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ug=new Mt,Qo=new L,Id=new L;function e2(n,e,t){let i=new fa,s=new ce,r=new ce,a=new jt,o=new Wc,l=new Xc,c={},f=t.maxTextureSize,p={[Gs]:Zn,[Zn]:Gs,[ui]:ui},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:ZM,fragmentShader:JM}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let v=new Bt;v.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new sn(v,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let m=this.type;this.render=function(E,C,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===n0&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let R=n.getRenderTarget(),P=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending(es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=m!==this.type;H&&C.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=E.length;D<k;D++){let q=E[D],V=q.shadow;if(V===void 0){qe("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||H===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===va){if(q.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new zn(s.x,s.y,{format:Xs,type:Pi,minFilter:dn,magFilter:dn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Ds(s.x,s.y,mi),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=ji,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Sn,V.map.depthTexture.magFilter=Sn}else q.isPointLight?(V.map=new ih(s.x),V.map.depthTexture=new Uc(s.x,Ii)):(V.map=new zn(s.x,s.y),V.map.depthTexture=new Ds(s.x,s.y,Ii)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=ji,this.type===yr?(V.map.depthTexture.compareFunction=j?Ju:Zu,V.map.depthTexture.minFilter=dn,V.map.depthTexture.magFilter=dn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Sn,V.map.depthTexture.magFilter=Sn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,M);for(let te=0;te<ee;te++){let De=V.getCamera(te);if(q.isPointLight){let Ce=V.camera,_t=V.matrix,ft=q.distance||Ce.far;ft!==Ce.far&&(Ce.far=ft,Ce.updateProjectionMatrix()),Qo.setFromMatrixPosition(q.matrixWorld),Ce.position.copy(Qo),Id.copy(Ce.position),Id.add(KM[te]),Ce.up.copy(QM[te]),Ce.lookAt(Id),Ce.updateMatrixWorld(),_t.makeTranslation(-Qo.x,-Qo.y,-Qo.z),ug.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ug,Ce.coordinateSystem,Ce.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,te),n.clear();else{te===0&&(n.setRenderTarget(V.map),n.clear());let Ce=V.getViewport(te);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),O.viewport(a)}i=V.getFrustum(te),g(C,M,De,q,this.type)}V.isPointLightShadow!==!0&&this.type===va&&b(V,M),V.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(R,P,N)};function b(E,C){let M=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new zn(s.x,s.y,{format:Xs,type:Pi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,M,d,_,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,M,h,_,null)}function w(E,C,M,R){let P=null,N=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)P=N;else if(P=M.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=P.uuid,H=C.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let k=D[H];k===void 0&&(k=P.clone(),D[H]=k,C.addEventListener("dispose",S)),P=k}if(P.visible=C.visible,P.wireframe=C.wireframe,R===va?P.side=C.shadowSide!==null?C.shadowSide:C.side:P.side=C.shadowSide!==null?C.shadowSide:p[C.side],P.alphaMap=C.alphaMap,P.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,P.map=C.map,P.clipShadows=C.clipShadows,P.clippingPlanes=C.clippingPlanes,P.clipIntersection=C.clipIntersection,P.displacementMap=C.displacementMap,P.displacementScale=C.displacementScale,P.displacementBias=C.displacementBias,P.wireframeLinewidth=C.wireframeLinewidth,P.linewidth=C.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=M}return P}function g(E,C,M,R,P){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===va)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let H=e.update(E),D=E.material;if(Array.isArray(D)){let k=H.groups;for(let q=0,V=k.length;q<V;q++){let Q=k[q],j=D[Q.materialIndex];if(j&&j.visible){let ee=w(E,j,R,P);E.onBeforeShadow(n,E,C,M,H,ee,Q),n.renderBufferDirect(M,null,H,ee,E,Q),E.onAfterShadow(n,E,C,M,H,ee,Q)}}}else if(D.visible){let k=w(E,D,R,P);E.onBeforeShadow(n,E,C,M,H,k,null),n.renderBufferDirect(M,null,H,k,E,null),E.onAfterShadow(n,E,C,M,H,k,null)}}let O=E.children;for(let H=0,D=O.length;H<D;H++)g(O[H],C,M,R,P)}function S(E){E.target.removeEventListener("dispose",S);for(let M in c){let R=c[M],P=E.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function t2(n,e){function t(){let z=!1,be=new jt,ne=null,_e=new jt(0,0,0,0);return{setMask:function(Re){ne!==Re&&!z&&(n.colorMask(Re,Re,Re,Re),ne=Re)},setLocked:function(Re){z=Re},setClear:function(Re,ae,Ve,Oe,Ot){Ot===!0&&(Re*=Oe,ae*=Oe,Ve*=Oe),be.set(Re,ae,Ve,Oe),_e.equals(be)===!1&&(n.clearColor(Re,ae,Ve,Oe),_e.copy(be))},reset:function(){z=!1,ne=null,_e.set(-1,0,0,0)}}}function i(){let z=!1,be=!1,ne=null,_e=null,Re=null;return{setReversed:function(ae){if(be!==ae){let Ve=e.get("EXT_clip_control");ae?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),be=ae;let Oe=Re;Re=null,this.setClear(Oe)}},getReversed:function(){return be},setTest:function(ae){ae?se(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(ae){ne!==ae&&!z&&(n.depthMask(ae),ne=ae)},setFunc:function(ae){if(be&&(ae=U0[ae]),_e!==ae){switch(ae){case bc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case sa:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=ae}},setLocked:function(ae){z=ae},setClear:function(ae){Re!==ae&&(Re=ae,be&&(ae=1-ae),n.clearDepth(ae))},reset:function(){z=!1,ne=null,_e=null,Re=null,be=!1}}}function s(){let z=!1,be=null,ne=null,_e=null,Re=null,ae=null,Ve=null,Oe=null,Ot=null;return{setTest:function(It){z||(It?se(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(It){be!==It&&!z&&(n.stencilMask(It),be=It)},setFunc:function(It,yi,Bi){(ne!==It||_e!==yi||Re!==Bi)&&(n.stencilFunc(It,yi,Bi),ne=It,_e=yi,Re=Bi)},setOp:function(It,yi,Bi){(ae!==It||Ve!==yi||Oe!==Bi)&&(n.stencilOp(It,yi,Bi),ae=It,Ve=yi,Oe=Bi)},setLocked:function(It){z=It},setClear:function(It){Ot!==It&&(n.clearStencil(It),Ot=It)},reset:function(){z=!1,be=null,ne=null,_e=null,Re=null,ae=null,Ve=null,Oe=null,Ot=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},p={},d={},h=new WeakMap,v=[],_=null,x=!1,m=null,b=null,w=null,g=null,S=null,E=null,C=null,M=new Ye(0,0,0),R=0,P=!1,N=null,O=null,H=null,D=null,k=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=Q>=2);let ee=null,te={},De=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),_t=new jt().fromArray(De),ft=new jt().fromArray(Ce);function wt(z,be,ne,_e){let Re=new Uint8Array(4),ae=n.createTexture();n.bindTexture(z,ae),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<ne;Ve++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(be+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return ae}let K={};K[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(sa),ue(!1),pe(jf),se(n.CULL_FACE),oe(es);function se(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function Ee(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function Ke(z,be){return d[z]!==be?(n.bindFramebuffer(z,be),d[z]=be,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=be),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=be),!0):!1}function Ie(z,be){let ne=v,_e=!1;if(z){ne=h.get(be),ne===void 0&&(ne=[],h.set(be,ne));let Re=z.textures;if(ne.length!==Re.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Ve=Re.length;ae<Ve;ae++)ne[ae]=n.COLOR_ATTACHMENT0+ae;ne.length=Re.length,_e=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,_e=!0);_e&&n.drawBuffers(ne)}function et(z){return _!==z?(n.useProgram(z),_=z,!0):!1}let Dt={[Mr]:n.FUNC_ADD,[i0]:n.FUNC_SUBTRACT,[s0]:n.FUNC_REVERSE_SUBTRACT};Dt[r0]=n.MIN,Dt[a0]=n.MAX;let re={[o0]:n.ZERO,[ou]:n.ONE,[l0]:n.SRC_COLOR,[Kf]:n.SRC_ALPHA,[p0]:n.SRC_ALPHA_SATURATE,[f0]:n.DST_COLOR,[u0]:n.DST_ALPHA,[c0]:n.ONE_MINUS_SRC_COLOR,[Ho]:n.ONE_MINUS_SRC_ALPHA,[d0]:n.ONE_MINUS_DST_COLOR,[h0]:n.ONE_MINUS_DST_ALPHA,[m0]:n.CONSTANT_COLOR,[g0]:n.ONE_MINUS_CONSTANT_COLOR,[x0]:n.CONSTANT_ALPHA,[v0]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(z,be,ne,_e,Re,ae,Ve,Oe,Ot,It){if(z===es){x===!0&&(Ee(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),z!==au){if(z!==m||It!==P){if((b!==Mr||S!==Mr)&&(n.blendEquation(n.FUNC_ADD),b=Mr,S=Mr),It)switch(z){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hs:n.blendFunc(n.ONE,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",z);break}else switch(z){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zf:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",z);break}w=null,g=null,E=null,C=null,M.set(0,0,0),R=0,m=z,P=It}return}Re=Re||be,ae=ae||ne,Ve=Ve||_e,(be!==b||Re!==S)&&(n.blendEquationSeparate(Dt[be],Dt[Re]),b=be,S=Re),(ne!==w||_e!==g||ae!==E||Ve!==C)&&(n.blendFuncSeparate(re[ne],re[_e],re[ae],re[Ve]),w=ne,g=_e,E=ae,C=Ve),(Oe.equals(M)===!1||Ot!==R)&&(n.blendColor(Oe.r,Oe.g,Oe.b,Ot),M.copy(Oe),R=Ot),m=z,P=!1}function le(z,be){z.side===ui?Ee(n.CULL_FACE):se(n.CULL_FACE);let ne=z.side===Zn;be&&(ne=!ne),ue(ne),z.blending===ba&&z.transparent===!1?oe(es):oe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let _e=z.stencilWrite;o.setTest(_e),_e&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Xe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(z){N!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),N=z)}function pe(z){z!==e0?(se(n.CULL_FACE),z!==O&&(z===jf?n.cullFace(n.BACK):z===t0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),O=z}function je(z){z!==H&&(V&&n.lineWidth(z),H=z)}function Xe(z,be,ne){z?(se(n.POLYGON_OFFSET_FILL),(D!==be||k!==ne)&&(D=be,k=ne,a.getReversed()&&(be=-be),n.polygonOffset(be,ne))):Ee(n.POLYGON_OFFSET_FILL)}function tt(z){z?se(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function st(z){z===void 0&&(z=n.TEXTURE0+q-1),ee!==z&&(n.activeTexture(z),ee=z)}function U(z,be,ne){ne===void 0&&(ee===null?ne=n.TEXTURE0+q-1:ne=ee);let _e=te[ne];_e===void 0&&(_e={type:void 0,texture:void 0},te[ne]=_e),(_e.type!==z||_e.texture!==be)&&(ee!==ne&&(n.activeTexture(ne),ee=ne),n.bindTexture(z,be||K[z]),_e.type=z,_e.texture=be)}function Ct(){let z=te[ee];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function y(){try{n.texSubImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function B(){try{n.texSubImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function he(){try{n.texStorage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function de(){try{n.texStorage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function J(){try{n.texImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function ie(){try{n.texImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function xe(z){return p[z]!==void 0?p[z]:n.getParameter(z)}function Ge(z,be){p[z]!==be&&(n.pixelStorei(z,be),p[z]=be)}function Se(z){_t.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),_t.copy(z))}function ve(z){ft.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ft.copy(z))}function He(z,be){let ne=c.get(be);ne===void 0&&(ne=new WeakMap,c.set(be,ne));let _e=ne.get(z);_e===void 0&&(_e=n.getUniformBlockIndex(be,z.name),ne.set(z,_e))}function Ze(z,be){let _e=c.get(be).get(z);l.get(be)!==_e&&(n.uniformBlockBinding(be,_e,z.__bindingPointIndex),l.set(be,_e))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},p={},ee=null,te={},d={},h=new WeakMap,v=[],_=null,x=!1,m=null,b=null,w=null,g=null,S=null,E=null,C=null,M=new Ye(0,0,0),R=0,P=!1,N=null,O=null,H=null,D=null,k=null,_t.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Ee,bindFramebuffer:Ke,drawBuffers:Ie,useProgram:et,setBlending:oe,setMaterial:le,setFlipSided:ue,setCullFace:pe,setLineWidth:je,setPolygonOffset:Xe,setScissorTest:tt,activeTexture:st,bindTexture:U,unbindTexture:Ct,compressedTexImage2D:dt,compressedTexImage3D:I,texImage2D:J,texImage3D:ie,pixelStorei:Ge,getParameter:xe,updateUBOMapping:He,uniformBlockBinding:Ze,texStorage2D:he,texStorage3D:de,texSubImage2D:y,texSubImage3D:B,compressedTexSubImage2D:$,compressedTexSubImage3D:Z,scissor:Se,viewport:ve,reset:at}}function n2(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,f=new WeakMap,p=new Set,d,h=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,y){return v?new OffscreenCanvas(I,y):vo("canvas")}function x(I,y,B){let $=1,Z=dt(I);if((Z.width>B||Z.height>B)&&($=B/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let he=Math.floor($*Z.width),de=Math.floor($*Z.height);d===void 0&&(d=_(he,de));let J=y?_(he,de):d;return J.width=he,J.height=de,J.getContext("2d").drawImage(I,0,0,he,de),qe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+he+"x"+de+")."),J}else return"data"in I&&qe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),I;return I}function m(I){return I.generateMipmaps}function b(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(I,y,B,$,Z,he=!1){if(I!==null){if(n[I]!==void 0)return n[I];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;$&&(de=e.get("EXT_texture_norm16"),de||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(B===n.FLOAT&&(J=n.R32F),B===n.HALF_FLOAT&&(J=n.R16F),B===n.UNSIGNED_BYTE&&(J=n.R8),B===n.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),B===n.SHORT&&de&&(J=de.R16_SNORM_EXT)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.R8UI),B===n.UNSIGNED_SHORT&&(J=n.R16UI),B===n.UNSIGNED_INT&&(J=n.R32UI),B===n.BYTE&&(J=n.R8I),B===n.SHORT&&(J=n.R16I),B===n.INT&&(J=n.R32I)),y===n.RG&&(B===n.FLOAT&&(J=n.RG32F),B===n.HALF_FLOAT&&(J=n.RG16F),B===n.UNSIGNED_BYTE&&(J=n.RG8),B===n.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),B===n.SHORT&&de&&(J=de.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RG8UI),B===n.UNSIGNED_SHORT&&(J=n.RG16UI),B===n.UNSIGNED_INT&&(J=n.RG32UI),B===n.BYTE&&(J=n.RG8I),B===n.SHORT&&(J=n.RG16I),B===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGB8UI),B===n.UNSIGNED_SHORT&&(J=n.RGB16UI),B===n.UNSIGNED_INT&&(J=n.RGB32UI),B===n.BYTE&&(J=n.RGB8I),B===n.SHORT&&(J=n.RGB16I),B===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),B===n.UNSIGNED_INT&&(J=n.RGBA32UI),B===n.BYTE&&(J=n.RGBA8I),B===n.SHORT&&(J=n.RGBA16I),B===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),B===n.SHORT&&de&&(J=de.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let ie=he?xo:vt.getTransfer(Z);B===n.FLOAT&&(J=n.RGBA32F),B===n.HALF_FLOAT&&(J=n.RGBA16F),B===n.UNSIGNED_BYTE&&(J=ie===Lt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),B===n.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function S(I,y){let B;return I?y===null||y===Ii||y===ya?B=n.DEPTH24_STENCIL8:y===mi?B=n.DEPTH32F_STENCIL8:y===_a&&(B=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ii||y===ya?B=n.DEPTH_COMPONENT24:y===mi?B=n.DEPTH_COMPONENT32F:y===_a&&(B=n.DEPTH_COMPONENT16),B}function E(I,y){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==dn?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function C(I){let y=I.target;y.removeEventListener("dispose",C),R(y),y.isVideoTexture&&f.delete(y),y.isHTMLTexture&&p.delete(y)}function M(I){let y=I.target;y.removeEventListener("dispose",M),N(y)}function R(I){let y=i.get(I);if(y.__webglInit===void 0)return;let B=I.source,$=h.get(B);if($){let Z=$[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&P(I),Object.keys($).length===0&&h.delete(B)}i.remove(I)}function P(I){let y=i.get(I);n.deleteTexture(y.__webglTexture);let B=I.source,$=h.get(B);delete $[y.__cacheKey],a.memory.textures--}function N(I){let y=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let Z=0;Z<y.__webglFramebuffer[$].length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[$][Z]);else n.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)n.deleteFramebuffer(y.__webglFramebuffer[$]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=I.textures;for(let $=0,Z=B.length;$<Z;$++){let he=i.get(B[$]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(B[$])}i.remove(I)}let O=0;function H(){O=0}function D(){return O}function k(I){O=I}function q(){let I=O;return I>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function V(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function Q(I,y){let B=i.get(I);if(I.isVideoTexture&&U(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&B.__version!==I.version){let $=I.image;if($===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(B,I,y);return}}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function j(I,y){let B=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){Ee(B,I,y);return}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function ee(I,y){let B=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){Ee(B,I,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function te(I,y){let B=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&B.__version!==I.version){Ke(B,I,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let De={[Ls]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Tc]:n.MIRRORED_REPEAT},Ce={[Sn]:n.NEAREST,[y0]:n.NEAREST_MIPMAP_NEAREST,[Xo]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[hu]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},_t={[E0]:n.NEVER,[I0]:n.ALWAYS,[T0]:n.LESS,[Zu]:n.LEQUAL,[A0]:n.EQUAL,[Ju]:n.GEQUAL,[R0]:n.GREATER,[C0]:n.NOTEQUAL};function ft(I,y){if(y.type===mi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===dn||y.magFilter===hu||y.magFilter===Xo||y.magFilter===ts||y.minFilter===dn||y.minFilter===hu||y.minFilter===Xo||y.minFilter===ts)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,De[y.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,De[y.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,De[y.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ce[y.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ce[y.minFilter]),y.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Sn||y.minFilter!==Xo&&y.minFilter!==ts||y.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function wt(I,y){let B=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",C));let $=y.source,Z=h.get($);Z===void 0&&(Z={},h.set($,Z));let he=V(y);if(he!==I.__cacheKey){Z[he]===void 0&&(Z[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[he].usedTimes++;let de=Z[I.__cacheKey];de!==void 0&&(Z[I.__cacheKey].usedTimes--,de.usedTimes===0&&P(y)),I.__cacheKey=he,I.__webglTexture=Z[he].texture}return B}function K(I,y,B){return Math.floor(Math.floor(I/B)/y)}function se(I,y,B,$){let he=I.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,$,y.data);else{he.sort((Ge,Se)=>Ge.start-Se.start);let de=0;for(let Ge=1;Ge<he.length;Ge++){let Se=he[de],ve=he[Ge],He=Se.start+Se.count,Ze=K(ve.start,y.width,4),at=K(Se.start,y.width,4);ve.start<=He+1&&Ze===at&&K(ve.start+ve.count-1,y.width,4)===Ze?Se.count=Math.max(Se.count,ve.start+ve.count-Se.start):(++de,he[de]=ve)}he.length=de+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Ge=0,Se=he.length;Ge<Se;Ge++){let ve=he[Ge],He=Math.floor(ve.start/4),Ze=Math.ceil(ve.count/4),at=He%y.width,z=Math.floor(He/y.width),be=Ze,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,at),t.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,at,z,be,ne,B,$,y.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Ee(I,y,B){let $=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=n.TEXTURE_3D);let Z=wt(I,y),he=y.source;t.bindTexture($,I.__webglTexture,n.TEXTURE0+B);let de=i.get(he);if(he.version!==de.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=vt.getPrimaries(vt.workingColorSpace),_e=y.colorSpace===_s?null:vt.getPrimaries(y.colorSpace),Re=y.colorSpace===_s||ne===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ie=x(y.image,!1,s.maxTextureSize);ie=Ct(y,ie);let xe=r.convert(y.format,y.colorSpace),Ge=r.convert(y.type),Se=g(y.internalFormat,xe,Ge,y.normalized,y.colorSpace,y.isVideoTexture);ft($,y);let ve,He=y.mipmaps,Ze=y.isVideoTexture!==!0,at=de.__version===void 0||Z===!0,z=he.dataReady,be=E(y,ie);if(y.isDepthTexture)Se=S(y.format===Ws,y.type),at&&(Ze?t.texStorage2D(n.TEXTURE_2D,1,Se,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Se,ie.width,ie.height,0,xe,Ge,null));else if(y.isDataTexture)if(He.length>0){Ze&&at&&t.texStorage2D(n.TEXTURE_2D,be,Se,He[0].width,He[0].height);for(let ne=0,_e=He.length;ne<_e;ne++)ve=He[ne],Ze?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ve.width,ve.height,xe,Ge,ve.data):t.texImage2D(n.TEXTURE_2D,ne,Se,ve.width,ve.height,0,xe,Ge,ve.data);y.generateMipmaps=!1}else Ze?(at&&t.texStorage2D(n.TEXTURE_2D,be,Se,ie.width,ie.height),z&&se(y,ie,xe,Ge)):t.texImage2D(n.TEXTURE_2D,0,Se,ie.width,ie.height,0,xe,Ge,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ze&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Se,He[0].width,He[0].height,ie.depth);for(let ne=0,_e=He.length;ne<_e;ne++)if(ve=He[ne],y.format!==gi)if(xe!==null)if(Ze){if(z)if(y.layerUpdates.size>0){let Re=bd(ve.width,ve.height,y.format,y.type);for(let ae of y.layerUpdates){let Ve=ve.data.subarray(ae*Re/ve.data.BYTES_PER_ELEMENT,(ae+1)*Re/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ae,ve.width,ve.height,1,xe,Ve)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,ve.width,ve.height,ie.depth,xe,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,Se,ve.width,ve.height,ie.depth,0,ve.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,ve.width,ve.height,ie.depth,xe,Ge,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,Se,ve.width,ve.height,ie.depth,0,xe,Ge,ve.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ze&&at&&t.texStorage2D(n.TEXTURE_2D,be,Se,He[0].width,He[0].height);for(let ne=0,_e=He.length;ne<_e;ne++)ve=He[ne],y.format!==gi?xe!==null?Ze?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,ve.width,ve.height,xe,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,Se,ve.width,ve.height,0,ve.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ve.width,ve.height,xe,Ge,ve.data):t.texImage2D(n.TEXTURE_2D,ne,Se,ve.width,ve.height,0,xe,Ge,ve.data)}else if(y.isDataArrayTexture)if(Ze){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Se,ie.width,ie.height,ie.depth),z)if(y.layerUpdates.size>0){let ne=bd(ie.width,ie.height,y.format,y.type);for(let _e of y.layerUpdates){let Re=ie.data.subarray(_e*ne/ie.data.BYTES_PER_ELEMENT,(_e+1)*ne/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,ie.width,ie.height,1,xe,Ge,Re)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,Ge,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,ie.width,ie.height,ie.depth,0,xe,Ge,ie.data);else if(y.isData3DTexture)Ze?(at&&t.texStorage3D(n.TEXTURE_3D,be,Se,ie.width,ie.height,ie.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,Ge,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Se,ie.width,ie.height,ie.depth,0,xe,Ge,ie.data);else if(y.isFramebufferTexture){if(at)if(Ze)t.texStorage2D(n.TEXTURE_2D,be,Se,ie.width,ie.height);else{let ne=ie.width,_e=ie.height;for(let Re=0;Re<be;Re++)t.texImage2D(n.TEXTURE_2D,Re,Se,ne,_e,0,xe,Ge,null),ne>>=1,_e>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let ne=n.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),ie.parentNode!==ne){ne.appendChild(ie),p.add(y),ne.onpaint=_e=>{let Re=_e.changedElements;for(let ae of p)Re.includes(ae.image)&&(ae.needsUpdate=!0)},ne.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let Re=n.RGBA,ae=n.RGBA,Ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Re,ae,Ve,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ze&&at){let ne=dt(He[0]);t.texStorage2D(n.TEXTURE_2D,be,Se,ne.width,ne.height)}for(let ne=0,_e=He.length;ne<_e;ne++)ve=He[ne],Ze?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,xe,Ge,ve):t.texImage2D(n.TEXTURE_2D,ne,Se,xe,Ge,ve);y.generateMipmaps=!1}else if(Ze){if(at){let ne=dt(ie);t.texStorage2D(n.TEXTURE_2D,be,Se,ne.width,ne.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Ge,ie)}else t.texImage2D(n.TEXTURE_2D,0,Se,xe,Ge,ie);m(y)&&b($),de.__version=he.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Ke(I,y,B){if(y.image.length!==6)return;let $=wt(I,y),Z=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+B);let he=i.get(Z);if(Z.version!==he.__version||$===!0){t.activeTexture(n.TEXTURE0+B);let de=vt.getPrimaries(vt.workingColorSpace),J=y.colorSpace===_s?null:vt.getPrimaries(y.colorSpace),ie=y.colorSpace===_s||de===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let xe=y.isCompressedTexture||y.image[0].isCompressedTexture,Ge=y.image[0]&&y.image[0].isDataTexture,Se=[];for(let ae=0;ae<6;ae++)!xe&&!Ge?Se[ae]=x(y.image[ae],!0,s.maxCubemapSize):Se[ae]=Ge?y.image[ae].image:y.image[ae],Se[ae]=Ct(y,Se[ae]);let ve=Se[0],He=r.convert(y.format,y.colorSpace),Ze=r.convert(y.type),at=g(y.internalFormat,He,Ze,y.normalized,y.colorSpace),z=y.isVideoTexture!==!0,be=he.__version===void 0||$===!0,ne=Z.dataReady,_e=E(y,ve);ft(n.TEXTURE_CUBE_MAP,y);let Re;if(xe){z&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,at,ve.width,ve.height);for(let ae=0;ae<6;ae++){Re=Se[ae].mipmaps;for(let Ve=0;Ve<Re.length;Ve++){let Oe=Re[Ve];y.format!==gi?He!==null?z?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,0,0,Oe.width,Oe.height,He,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,at,Oe.width,Oe.height,0,Oe.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,0,0,Oe.width,Oe.height,He,Ze,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve,at,Oe.width,Oe.height,0,He,Ze,Oe.data)}}}else{if(Re=y.mipmaps,z&&be){Re.length>0&&_e++;let ae=dt(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,at,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ge){z?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Se[ae].width,Se[ae].height,He,Ze,Se[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,at,Se[ae].width,Se[ae].height,0,He,Ze,Se[ae].data);for(let Ve=0;Ve<Re.length;Ve++){let Ot=Re[Ve].image[ae].image;z?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,0,0,Ot.width,Ot.height,He,Ze,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,at,Ot.width,Ot.height,0,He,Ze,Ot.data)}}else{z?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,He,Ze,Se[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,at,He,Ze,Se[ae]);for(let Ve=0;Ve<Re.length;Ve++){let Oe=Re[Ve];z?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,0,0,He,Ze,Oe.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ve+1,at,He,Ze,Oe.image[ae])}}}m(y)&&b(n.TEXTURE_CUBE_MAP),he.__version=Z.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Ie(I,y,B,$,Z,he){let de=r.convert(B.format,B.colorSpace),J=r.convert(B.type),ie=g(B.internalFormat,de,J,B.normalized,B.colorSpace),xe=i.get(y),Ge=i.get(B);if(Ge.__renderTarget=y,!xe.__hasExternalTextures){let Se=Math.max(1,y.width>>he),ve=Math.max(1,y.height>>he);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,he,ie,Se,ve,y.depth,0,de,J,null):t.texImage2D(Z,he,ie,Se,ve,0,de,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),st(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Z,Ge.__webglTexture,0,tt(y)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Z,Ge.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(I,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,I),y.depthBuffer){let $=y.depthTexture,Z=$&&$.isDepthTexture?$.type:null,he=S(y.stencilBuffer,Z),de=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;st(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(y),he,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(y),he,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,he,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,I)}else{let $=y.textures;for(let Z=0;Z<$.length;Z++){let he=$[Z],de=r.convert(he.format,he.colorSpace),J=r.convert(he.type),ie=g(he.internalFormat,de,J,he.normalized,he.colorSpace);st(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(y),ie,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(y),ie,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ie,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(I,y,B){let $=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(y.depthTexture);if(Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,y.depthTexture.addEventListener("dispose",C)),Z.__webglTexture===void 0){Z.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ft(n.TEXTURE_CUBE_MAP,y.depthTexture);let xe=r.convert(y.depthTexture.format),Ge=r.convert(y.depthTexture.type),Se;y.depthTexture.format===ji?Se=n.DEPTH_COMPONENT24:y.depthTexture.format===Ws&&(Se=n.DEPTH24_STENCIL8);for(let ve=0;ve<6;ve++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Se,y.width,y.height,0,xe,Ge,null)}}else Q(y.depthTexture,0);let he=Z.__webglTexture,de=tt(y),J=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,ie=y.depthTexture.format===Ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===ji)st(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,J,he,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,ie,J,he,0);else if(y.depthTexture.format===Ws)st(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,J,he,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,ie,J,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(I){let y=i.get(I),B=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=$}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let $=0;$<6;$++)Dt(y.__webglFramebuffer[$],I,$);else{let $=I.texture.mipmaps;$&&$.length>0?Dt(y.__webglFramebuffer[0],I,0):Dt(y.__webglFramebuffer,I,0)}else if(B){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=n.createRenderbuffer(),et(y.__webglDepthbuffer[$],I,!1);else{let Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,he)}}else{let $=I.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),et(y.__webglDepthbuffer,I,!1);else{let Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(I,y,B){let $=i.get(I);y!==void 0&&Ie($.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&re(I)}function le(I){let y=I.texture,B=i.get(I),$=i.get(y);I.addEventListener("dispose",M);let Z=I.textures,he=I.isWebGLCubeRenderTarget===!0,de=Z.length>1;if(de||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=y.version,a.memory.textures++),he){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let ie=0;ie<y.mipmaps.length;ie++)B.__webglFramebuffer[J][ie]=n.createFramebuffer()}else B.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)B.__webglFramebuffer[J]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(de)for(let J=0,ie=Z.length;J<ie;J++){let xe=i.get(Z[J]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&st(I)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){let ie=Z[J];B.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let xe=r.convert(ie.format,ie.colorSpace),Ge=r.convert(ie.type),Se=g(ie.internalFormat,xe,Ge,ie.normalized,ie.colorSpace,I.isXRRenderTarget===!0),ve=tt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,Se,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,B.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),et(B.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ft(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps&&y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)Ie(B.__webglFramebuffer[J][ie],I,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ie);else Ie(B.__webglFramebuffer[J],I,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(y)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let J=0,ie=Z.length;J<ie;J++){let xe=Z[J],Ge=i.get(xe),Se=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,Ge.__webglTexture),ft(Se,xe),Ie(B.__webglFramebuffer,I,xe,n.COLOR_ATTACHMENT0+J,Se,0),m(xe)&&b(Se)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,$.__webglTexture),ft(J,y),y.mipmaps&&y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)Ie(B.__webglFramebuffer[ie],I,y,n.COLOR_ATTACHMENT0,J,ie);else Ie(B.__webglFramebuffer,I,y,n.COLOR_ATTACHMENT0,J,0);m(y)&&b(J),t.unbindTexture()}I.depthBuffer&&re(I)}function ue(I){let y=I.textures;for(let B=0,$=y.length;B<$;B++){let Z=y[B];if(m(Z)){let he=w(I),de=i.get(Z).__webglTexture;t.bindTexture(he,de),b(he),t.unbindTexture()}}}let pe=[],je=[];function Xe(I){if(I.samples>0){if(st(I)===!1){let y=I.textures,B=I.width,$=I.height,Z=n.COLOR_BUFFER_BIT,he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(I),J=y.length>1;if(J)for(let xe=0;xe<y.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let ie=I.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let xe=0;xe<y.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[xe]);let Ge=i.get(y[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,B,$,0,0,B,$,Z,n.NEAREST),l===!0&&(pe.length=0,je.length=0,pe.push(n.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(pe.push(he),je.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,je)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let xe=0;xe<y.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,de.__webglColorRenderbuffer[xe]);let Ge=i.get(y[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function tt(I){return Math.min(s.maxSamples,I.samples)}function st(I){let y=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function U(I){let y=a.render.frame;f.get(I)!==y&&(f.set(I,y),I.update())}function Ct(I,y){let B=I.colorSpace,$=I.format,Z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||B!==go&&B!==_s&&(vt.getTransfer(B)===Lt?($!==gi||Z!==ii)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",B)),y}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=H,this.getTextureUnits=D,this.setTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=j,this.setTexture3D=ee,this.setTextureCube=te,this.rebindTextures=oe,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=st,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function i2(n,e){function t(i,s=_s){let r,a=vt.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ad)return n.BYTE;if(i===od)return n.SHORT;if(i===_a)return n.UNSIGNED_SHORT;if(i===fu)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===ud)return n.ALPHA;if(i===hd)return n.RGB;if(i===gi)return n.RGBA;if(i===ji)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===mu)return n.RED;if(i===gu)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===xu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===qo||i===$o||i===Yo||i===jo)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bu||i===_u||i===yu||i===Mu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Su||i===wu||i===Eu||i===Tu||i===Au||i===Zo||i===Ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Su||i===wu)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tu)return r.COMPRESSED_R11_EAC;if(i===Au)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zo)return r.COMPRESSED_RG11_EAC;if(i===Ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cu||i===Iu||i===Pu||i===Lu||i===Nu||i===Du||i===Uu||i===ku||i===Fu||i===Ou||i===zu||i===Bu||i===Gu||i===Hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Iu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Du)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ku)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ou)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vu||i===Wu||i===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vu)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qu||i===$u||i===Jo||i===Yu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ya?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var s2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r2=`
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

}`,Od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bn({vertexShader:s2,fragmentShader:r2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zd=class extends Zi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,h=null,v=null,_=typeof XRWebGLBinding<"u",x=new Od,m={},b=t.getContextAttributes(),w=null,g=null,S=[],E=[],C=new ce,M=null,R=null,P=new On;P.viewport=new jt;let N=new On;N.viewport=new jt;let O=[P,N],H=new su,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=S[K];return se===void 0&&(se=new ca,S[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=S[K];return se===void 0&&(se=new ca,S[K]=se),se.getGripSpace()},this.getHand=function(K){let se=S[K];return se===void 0&&(se=new ca,S[K]=se),se.getHandSpace()};function q(K){let se=E.indexOf(K.inputSource);if(se===-1)return;let Ee=S[se];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,c||a),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<S.length;K++){let se=E[K];se!==null&&(E[K]=null,S[K].disconnect(se))}D=null,k=null,x.reset();for(let K in m)delete m[K];if(e.setRenderTarget(w),h=null,d=null,p=null,s=null,g=null,wt.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(C.width,C.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ke=null,Ie=null;b.depth&&(Ie=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=b.stencil?Ws:ji,Ke=b.stencil?ya:Ii);let et={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new zn(d.textureWidth,d.textureHeight,{format:gi,type:ii,depthTexture:new Ds(d.textureWidth,d.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),g=new zn(h.framebufferWidth,h.framebufferHeight,{format:gi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(K){for(let se=0;se<K.removed.length;se++){let Ee=K.removed[se],Ke=E.indexOf(Ee);Ke>=0&&(E[Ke]=null,S[Ke].disconnect(Ee))}for(let se=0;se<K.added.length;se++){let Ee=K.added[se],Ke=E.indexOf(Ee);if(Ke===-1){for(let et=0;et<S.length;et++)if(et>=E.length){E.push(Ee),Ke=et;break}else if(E[et]===null){E[et]=Ee,Ke=et;break}if(Ke===-1)break}let Ie=S[Ke];Ie&&Ie.connect(Ee)}}let j=new L,ee=new L;function te(K,se,Ee){j.setFromMatrixPosition(se.matrixWorld),ee.setFromMatrixPosition(Ee.matrixWorld);let Ke=j.distanceTo(ee),Ie=se.projectionMatrix.elements,et=Ee.projectionMatrix.elements,Dt=Ie[14]/(Ie[10]-1),re=Ie[14]/(Ie[10]+1),oe=(Ie[9]+1)/Ie[5],le=(Ie[9]-1)/Ie[5],ue=(Ie[8]-1)/Ie[0],pe=(et[8]+1)/et[0],je=Dt*ue,Xe=Dt*pe,tt=Ke/(-ue+pe),st=tt*-ue;if(se.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(st),K.translateZ(tt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ie[10]===-1)K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let U=Dt+tt,Ct=re+tt,dt=je-st,I=Xe+(Ke-st),y=oe*re/Ct*U,B=le*re/Ct*U;K.projectionMatrix.makePerspective(dt,I,y,B,U,Ct),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function De(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let se=K.near,Ee=K.far;x.texture!==null&&(x.depthNear>0&&(se=x.depthNear),x.depthFar>0&&(Ee=x.depthFar)),H.near=N.near=P.near=se,H.far=N.far=P.far=Ee,(D!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,k=H.far),H.layers.mask=K.layers.mask|6,P.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Ke=K.parent,Ie=H.cameras;De(H,Ke);for(let et=0;et<Ie.length;et++)De(Ie[et],Ke);Ie.length===2?te(H,P,N):H.projectionMatrix.copy(P.projectionMatrix),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),Ce(K,H,Ke)};function Ce(K,se,Ee){Ee===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=oa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(K){return m[K]};let _t=null;function ft(K,se){if(f=se.getViewerPose(c||a),v=se,f!==null){let Ee=f.views;h!==null&&(e.setRenderTargetFramebuffer(g,h.framebuffer),e.setRenderTarget(g));let Ke=!1;Ee.length!==H.cameras.length&&(H.cameras.length=0,Ke=!0);for(let re=0;re<Ee.length;re++){let oe=Ee[re],le=null;if(h!==null)le=h.getViewport(oe);else{let pe=p.getViewSubImage(d,oe);le=pe.viewport,re===0&&(e.setRenderTargetTextures(g,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(g))}let ue=O[re];ue===void 0&&(ue=new On,ue.layers.enable(re),ue.viewport=new jt,O[re]=ue),ue.matrix.fromArray(oe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(oe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(le.x,le.y,le.width,le.height),re===0&&(H.matrix.copy(ue.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ke===!0&&H.cameras.push(ue)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let re=p.getDepthInformation(Ee[0]);re&&re.isValid&&re.texture&&x.init(re,s.renderState)}if(Ie&&Ie.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let re=0;re<Ee.length;re++){let oe=Ee[re].camera;if(oe){let le=m[oe];le||(le=new Ao,m[oe]=le);let ue=p.getCameraImage(oe);le.sourceTexture=ue}}}}for(let Ee=0;Ee<S.length;Ee++){let Ke=E[Ee],Ie=S[Ee];Ke!==null&&Ie!==void 0&&Ie.update(Ke,se,c||a)}_t&&_t(K,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),v=null}let wt=new hg;wt.setAnimationLoop(ft),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}},a2=new Mt,xg=new nt;xg.set(-1,0,0,0,1,0,0,0,1);function o2(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,gd(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,w,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),p(x,m)):m.isMeshPhongMaterial?(r(x,m),f(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&h(x,m,g)):m.isMeshMatcapMaterial?(r(x,m),v(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,b,w):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Zn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Zn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=e.get(m),w=b.envMap,g=b.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(g)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(xg),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,b,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=w*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function p(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function h(x,m,b){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let b=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function l2(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,S){let E=S.program;i.uniformBlockBinding(g,E)}function c(g,S){let E=s[g.id];E===void 0&&(x(g),E=f(g),s[g.id]=E,g.addEventListener("dispose",b));let C=S.program;i.updateUBOMapping(g,C);let M=e.render.frame;r[g.id]!==M&&(d(g),r[g.id]=M)}function f(g){let S=p();g.__bindingPointIndex=S;let E=n.createBuffer(),C=g.__size,M=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,C,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,E),E}function p(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let S=s[g.id],E=g.uniforms,C=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,R=E.length;M<R;M++){let P=E[M];if(Array.isArray(P))for(let N=0,O=P.length;N<O;N++)h(P[N],M,N,C);else h(P,M,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(g,S,E,C){if(_(g,S,E,C)===!0){let M=g.__offset,R=g.value;if(Array.isArray(R)){let P=0;for(let N=0;N<R.length;N++){let O=R[N],H=m(O);v(O,g.__data,P),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(R,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,g.__data)}}function v(g,S,E){typeof g=="number"||typeof g=="boolean"?S[0]=g:g.isMatrix3?(S[0]=g.elements[0],S[1]=g.elements[1],S[2]=g.elements[2],S[3]=0,S[4]=g.elements[3],S[5]=g.elements[4],S[6]=g.elements[5],S[7]=0,S[8]=g.elements[6],S[9]=g.elements[7],S[10]=g.elements[8],S[11]=0):ArrayBuffer.isView(g)?S.set(new g.constructor(g.buffer,g.byteOffset,S.length)):g.toArray(S,E)}function _(g,S,E,C){let M=g.value,R=S+"_"+E;if(C[R]===void 0)return typeof M=="number"||typeof M=="boolean"?C[R]=M:ArrayBuffer.isView(M)?C[R]=M.slice():C[R]=M.clone(),!0;{let P=C[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return C[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function x(g){let S=g.uniforms,E=0,C=16;for(let R=0,P=S.length;R<P;R++){let N=Array.isArray(S[R])?S[R]:[S[R]];for(let O=0,H=N.length;O<H;O++){let D=N[O],k=Array.isArray(D.value)?D.value:[D.value];for(let q=0,V=k.length;q<V;q++){let Q=k[q],j=m(Q),ee=E%C,te=ee%j.boundary,De=ee+te;E+=te,De!==0&&C-De<j.storage&&(E+=C-De),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=j.storage}}}let M=E%C;return M>0&&(E+=C-M),g.__size=E,g.__cache={},this}function m(g){let S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=48,S.storage=48):g.isMatrix4?(S.boundary=64,S.storage=64):g.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",g),S}function b(g){let S=g.target;S.removeEventListener("dispose",b);let E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function w(){for(let g in s)n.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:l,update:c,dispose:w}}var c2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function u2(){return ns===null&&(ns=new br(c2,16,16,Xs,Pi),ns.name="DFG_LUT",ns.minFilter=dn,ns.magFilter=dn,ns.wrapS=$i,ns.wrapT=$i,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var sh=class{constructor(e={}){let{canvas:t=L0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ii}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let _=h,x=new Set([vu,xu,gu]),m=new Set([ii,Ii,_a,ya,du,pu]),b=new Uint32Array(4),w=new Int32Array(4),g=new L,S=null,E=null,C=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,O=null,H=null,D=null,k=null;this._outputColorSpace=Qt;let q=0,V=0,Q=null,j=-1,ee=null,te=new jt,De=new jt,Ce=null,_t=new Ye(0),ft=0,wt=t.width,K=t.height,se=1,Ee=null,Ke=null,Ie=new jt(0,0,wt,K),et=new jt(0,0,wt,K),Dt=!1,re=new fa,oe=!1,le=!1,ue=new Mt,pe=new L,je=new jt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function st(){return Q===null?se:1}let U=i;function Ct(T,F){return t.getContext(T,F)}let dt,I,y,B,$,Z,he,de,J,ie,xe,Ge,Se,ve,He,Ze,at,z,be,ne,_e,Re,ae;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ot,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",yi,!1),U===null){let F="webgl2";if(U=Ct(F,T),U===null)throw Ct(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(T){throw t.removeEventListener("webglcontextlost",Ot,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",yi,!1),Qe("WebGLRenderer: "+T.message),T}function Ve(){dt=new xy(U),dt.init(),_e=new i2(U,dt),I=new oy(U,dt,e,_e),y=new t2(U,dt),I.reversedDepthBuffer&&d&&y.buffers.depth.setReversed(!0),H=U.createFramebuffer(),D=U.createFramebuffer(),k=U.createFramebuffer(),B=new _y(U),$=new GM,Z=new n2(U,dt,y,$,I,_e,B),he=new gy(P),de=new Mv(U),Re=new ry(U,de),J=new vy(U,de,B,Re),ie=new My(U,J,de,Re,B),z=new yy(U,I,Z),He=new ly($),xe=new BM(P,he,dt,I,Re,He),Ge=new o2(P,$),Se=new VM,ve=new jM(dt),at=new sy(P,he,y,ie,v,l),Ze=new e2(P,ie,I),ae=new l2(U,B,I,y),be=new ay(U,dt,B),ne=new by(U,dt,B),B.programs=xe.programs,P.capabilities=I,P.extensions=dt,P.properties=$,P.renderLists=Se,P.shadowMap=Ze,P.state=y,P.info=B}_!==ii&&(R=new wy(_,t.width,t.height,o,s,r));let Oe=new zd(P,U);this.xr=Oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(T){T!==void 0&&(se=T,this.setSize(wt,K,!1))},this.getSize=function(T){return T.set(wt,K)},this.setSize=function(T,F,Y=!0){if(Oe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,K=F,t.width=Math.floor(T*se),t.height=Math.floor(F*se),Y===!0&&(t.style.width=T+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(wt*se,K*se).floor()},this.setDrawingBufferSize=function(T,F,Y){wt=T,K=F,se=Y,t.width=Math.floor(T*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===ii){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,F,Y,W){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,F,Y,W),y.viewport(te.copy(Ie).multiplyScalar(se).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,F,Y,W){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,F,Y,W),y.scissor(De.copy(et).multiplyScalar(se).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(T){y.setScissorTest(Dt=T)},this.setOpaqueSort=function(T){Ee=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Y=!0){let W=0;if(T){let X=!1;if(Q!==null){let Ae=Q.texture.format;X=x.has(Ae)}if(X){let Ae=Q.texture.type,Ne=m.has(Ae),Te=at.getClearColor(),Ue=at.getClearAlpha(),Be=Te.r,lt=Te.g,pt=Te.b;Ne?(b[0]=Be,b[1]=lt,b[2]=pt,b[3]=Ue,U.clearBufferuiv(U.COLOR,0,b)):(w[0]=Be,w[1]=lt,w[2]=pt,w[3]=Ue,U.clearBufferiv(U.COLOR,0,w))}else W|=U.COLOR_BUFFER_BIT}F&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ot,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",yi,!1),at.dispose(),Se.dispose(),ve.dispose(),$.dispose(),he.dispose(),ie.dispose(),Re.dispose(),ae.dispose(),xe.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Jp),Oe.removeEventListener("sessionend",Kp),ur.stop()};function Ot(T){T.preventDefault(),dd("WebGLRenderer: Context Lost."),N=!0}function It(){dd("WebGLRenderer: Context Restored."),N=!1;let T=B.autoReset,F=Ze.enabled,Y=Ze.autoUpdate,W=Ze.needsUpdate,X=Ze.type;Ve(),B.autoReset=T,Ze.enabled=F,Ze.autoUpdate=Y,Ze.needsUpdate=W,Ze.type=X}function yi(T){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bi(T){let F=T.target;F.removeEventListener("dispose",Bi),wx(F)}function wx(T){Ex(T),$.remove(T)}function Ex(T){let F=$.get(T).programs;F!==void 0&&(F.forEach(function(Y){xe.releaseProgram(Y)}),T.isShaderMaterial&&xe.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,W,X,Ae){F===null&&(F=Xe);let Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,Te=Rx(T,F,Y,W,X);y.setMaterial(W,Ne);let Ue=Y.index,Be=1;if(W.wireframe===!0){if(Ue=J.getWireframeAttribute(Y),Ue===void 0)return;Be=2}let lt=Y.drawRange,pt=Y.attributes.position,ke=lt.start*Be,Pt=(lt.start+lt.count)*Be;Ae!==null&&(ke=Math.max(ke,Ae.start*Be),Pt=Math.min(Pt,(Ae.start+Ae.count)*Be)),Ue!==null?(ke=Math.max(ke,0),Pt=Math.min(Pt,Ue.count)):pt!=null&&(ke=Math.max(ke,0),Pt=Math.min(Pt,pt.count));let ln=Pt-ke;if(ln<0||ln===1/0)return;Re.setup(X,W,Te,Y,Ue);let Xt,kt=be;if(Ue!==null&&(Xt=de.get(Ue),kt=ne,kt.setIndex(Xt)),X.isMesh)W.wireframe===!0?(y.setLineWidth(W.wireframeLinewidth*st()),kt.setMode(U.LINES)):kt.setMode(U.TRIANGLES);else if(X.isLine){let Dn=W.linewidth;Dn===void 0&&(Dn=1),y.setLineWidth(Dn*st()),X.isLineSegments?kt.setMode(U.LINES):X.isLineLoop?kt.setMode(U.LINE_LOOP):kt.setMode(U.LINE_STRIP)}else X.isPoints?kt.setMode(U.POINTS):X.isSprite&&kt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))kt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Dn=X._multiDrawStarts,Le=X._multiDrawCounts,Vn=X._multiDrawCount,Et=Ue?de.get(Ue).bytesPerElement:1,hi=$.get(W).currentProgram.getUniforms();for(let Gi=0;Gi<Vn;Gi++)hi.setValue(U,"_gl_DrawID",Gi),kt.render(Dn[Gi]/Et,Le[Gi])}else if(X.isInstancedMesh)kt.renderInstances(ke,ln,X.count);else if(Y.isInstancedBufferGeometry){let Dn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Le=Math.min(Y.instanceCount,Dn);kt.renderInstances(ke,ln,Le)}else kt.render(ke,ln)};function Zp(T,F,Y,W){O!==null&&T.isNodeMaterial&&O.setObject(W,T),oe===!0&&He.setState(T,Y,!1),T.transparent===!0&&T.side===ui&&T.forceSinglePass===!1?(T.side=Zn,T.needsUpdate=!0,Il(T,F,W),T.side=Gs,T.needsUpdate=!0,Il(T,F,W),T.side=ui):Il(T,F,W)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),O!==null&&O.renderStart(T,F,Y),E=ve.get(Y),E.init(F),M.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),le=this.localClippingEnabled,oe=He.init(this.clippingPlanes,le),oe===!0&&He.setGlobalState(this.clippingPlanes,F),O!==null&&Ze.render(E.state.shadowsArray,Y,F);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){let Te=Ae[Ne];Zp(Te,Y,F,X),W.add(Te)}else Zp(Ae,Y,F,X),W.add(Ae)}),E=M.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(T,F,Y=null){let W=this.compile(T,F,Y);return new Promise(X=>{function Ae(){if(W.forEach(function(Ne){let Ue=$.get(Ne).currentProgram;(Ue===void 0||Ue.isReady())&&W.delete(Ne)}),W.size===0){X(T);return}setTimeout(Ae,10)}dt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Wh=null;function Tx(T){Wh&&Wh(T)}function Jp(){ur.stop()}function Kp(){ur.start()}let ur=new hg;ur.setAnimationLoop(Tx),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(T){Wh=T,Oe.setAnimationLoop(T),T===null?ur.stop():ur.start()},Oe.addEventListener("sessionstart",Jp),Oe.addEventListener("sessionend",Kp),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(T,F);let Y=Oe.enabled===!0&&Oe.isPresenting===!0,W=R!==null&&(Q===null||Y)&&R.begin(P,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(F),F=Oe.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,F,Q),E=ve.get(T,M.length),E.init(F),E.state.textureUnits=Z.getTextureUnits(),M.push(E),ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),re.setFromProjectionMatrix(ue,Ai,F.reversedDepth),le=this.localClippingEnabled,oe=He.init(this.clippingPlanes,le),S=Se.get(T,C.length),S.init(),C.push(S),Oe.enabled===!0&&Oe.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&Xh(Ne,F,-1/0,P.sortObjects)}Xh(T,F,0,P.sortObjects),S.finish(),O!==null&&O.updateLights(E.state.lightsArray),P.sortObjects===!0&&S.sort(Ee,Ke),tt=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,tt&&at.addToRenderList(S,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&He.beginShadows();let X=E.state.shadowsArray;if(Ze.render(X,T,F),oe===!0&&He.endShadows(),(W&&R.hasRenderPass())===!1){let Ne=S.opaque,Te=S.transmissive;if(E.setupLights(),F.isArrayCamera){let Ue=F.cameras;if(Te.length>0)for(let Be=0,lt=Ue.length;Be<lt;Be++){let pt=Ue[Be];em(Ne,Te,T,pt)}tt&&at.render(T);for(let Be=0,lt=Ue.length;Be<lt;Be++){let pt=Ue[Be];Qp(S,T,pt,pt.viewport)}}else Te.length>0&&em(Ne,Te,T,F),tt&&at.render(T),Qp(S,T,F)}Q!==null&&V===0&&(Z.updateMultisampleRenderTarget(Q),Z.updateRenderTargetMipmap(Q)),W&&R.end(P),T.isScene===!0&&T.onAfterRender(P,T,F),Re.resetDefaultState(),j=-1,ee=null,M.pop(),M.length>0?(E=M[M.length-1],Z.setTextureUnits(E.state.textureUnits),oe===!0&&He.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?S=C[C.length-1]:S=null,O!==null&&O.renderEnd()};function Xh(T,F,Y,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLightProbeGrid)E.pushLightProbeGrid(T);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(re)){W&&je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);let Ne=ie.update(T),Te=T.material;Te.visible&&S.push(T,Ne,Te,Y,je.z,null,F)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(re))){let Ne=ie.update(T),Te=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),je.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),je.copy(Ne.boundingSphere.center)),je.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(Te)){let Ue=Ne.groups;for(let Be=0,lt=Ue.length;Be<lt;Be++){let pt=Ue[Be],ke=Te[pt.materialIndex];ke&&ke.visible&&S.push(T,Ne,ke,Y,je.z,pt,F)}}else Te.visible&&S.push(T,Ne,Te,Y,je.z,null,F)}}let Ae=T.children;for(let Ne=0,Te=Ae.length;Ne<Te;Ne++)Xh(Ae[Ne],F,Y,W)}function Qp(T,F,Y,W){let{opaque:X,transmissive:Ae,transparent:Ne}=T;E.setupLightsView(Y),oe===!0&&He.setGlobalState(P.clippingPlanes,Y),W&&y.viewport(te.copy(W)),X.length>0&&Cl(X,F,Y),Ae.length>0&&Cl(Ae,F,Y),Ne.length>0&&Cl(Ne,F,Y),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function em(T,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let ke=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new zn(1,1,{generateMipmaps:!0,type:ke?Pi:ii,minFilter:ts,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let Ae=E.state.transmissionRenderTarget[W.id],Ne=W.viewport||te;Ae.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let Te=P.getRenderTarget(),Ue=P.getActiveCubeFace(),Be=P.getActiveMipmapLevel();P.setRenderTarget(Ae),P.getClearColor(_t),ft=P.getClearAlpha(),ft<1&&P.setClearColor(16777215,.5),P.clear(),tt&&at.render(Y);let lt=P.toneMapping;P.toneMapping=Ci;let pt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),oe===!0&&He.setGlobalState(P.clippingPlanes,W),Cl(T,Y,W),Z.updateMultisampleRenderTarget(Ae),Z.updateRenderTargetMipmap(Ae),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Pt=0,ln=F.length;Pt<ln;Pt++){let Xt=F[Pt],{object:kt,geometry:Dn,material:Le,group:Vn}=Xt;if(Le.side===ui&&kt.layers.test(W.layers)){let Et=Le.side;Le.side=Zn,Le.needsUpdate=!0,tm(kt,Y,W,Dn,Le,Vn),Le.side=Et,Le.needsUpdate=!0,ke=!0}}ke===!0&&(Z.updateMultisampleRenderTarget(Ae),Z.updateRenderTargetMipmap(Ae))}P.setRenderTarget(Te,Ue,Be),P.setClearColor(_t,ft),pt!==void 0&&(W.viewport=pt),P.toneMapping=lt}function Cl(T,F,Y){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Ae=T.length;X<Ae;X++){let Ne=T[X],{object:Te,geometry:Ue,group:Be}=Ne,lt=Ne.material;lt.allowOverride===!0&&W!==null&&(lt=W),Te.layers.test(Y.layers)&&tm(Te,F,Y,Ue,lt,Be)}}function tm(T,F,Y,W,X,Ae){O!==null&&X.isNodeMaterial&&O.setObject(T,X),T.onBeforeRender(P,F,Y,W,X,Ae),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(P,F,Y,W,T,Ae),X.transparent===!0&&X.side===ui&&X.forceSinglePass===!1?(X.side=Zn,X.needsUpdate=!0,P.renderBufferDirect(Y,F,W,X,T,Ae),X.side=Gs,X.needsUpdate=!0,P.renderBufferDirect(Y,F,W,X,T,Ae),X.side=ui):P.renderBufferDirect(Y,F,W,X,T,Ae),T.onAfterRender(P,F,Y,W,X,Ae)}function Il(T,F,Y){F.isScene!==!0&&(F=Xe);let W=$.get(T),X=E.state.lights,Ae=E.state.shadowsArray,Ne=X.state.version,Te=xe.getParameters(T,X.state,Ae,F,Y,E.state.lightProbeGridArray),Ue=xe.getProgramCacheKey(Te),Be=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let lt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=he.get(T.envMap||W.environment,lt),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",Bi),Be=new Map,W.programs=Be);let pt=Be.get(Ue);if(pt!==void 0){if(W.currentProgram===pt&&W.lightsStateVersion===Ne)return im(T,Te),pt}else Te.uniforms=xe.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Y,Te),T.onBeforeCompile(Te,P),pt=xe.acquireProgram(Te,Ue),Be.set(Ue,pt),W.uniforms=Te.uniforms;let ke=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=He.uniform),im(T,Te),W.needsLights=Ix(T),W.lightsStateVersion=Ne,W.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=pt,W.uniformsList=null,pt}function nm(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=wa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function im(T,F){let Y=$.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Ax(T,F){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;g.setFromMatrixPosition(F.matrixWorld);for(let Y=0,W=T.length;Y<W;Y++){let X=T[Y];if(X.texture!==null&&X.boundingBox.containsPoint(g))return X}return null}function Rx(T,F,Y,W,X){F.isScene!==!0&&(F=Xe),Z.resetTextureUnits();let Ae=F.fog,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Te=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:vt.workingColorSpace,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Be=he.get(W.envMap||Ne,Ue),lt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!Y.morphAttributes.position,Pt=!!Y.morphAttributes.normal,ln=!!Y.morphAttributes.color,Xt=Ci;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=P.toneMapping);let kt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Dn=kt!==void 0?kt.length:0,Le=$.get(W),Vn=E.state.lights;if(oe===!0&&(le===!0||T!==ee)){let zt=T===ee&&W.id===j;He.setState(W,T,zt)}let Et=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Vn.state.version||Le.outputColorSpace!==Te||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==Be||W.fog===!0&&Le.fog!==Ae||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==He.numPlanes||Le.numIntersection!==He.numIntersection)||Le.vertexAlphas!==lt||Le.vertexTangents!==pt||Le.morphTargets!==ke||Le.morphNormals!==Pt||Le.morphColors!==ln||Le.toneMapping!==Xt||Le.morphTargetsCount!==Dn||!!Le.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Et=!0):(Et=!0,Le.__version=W.version);let hi=Le.currentProgram;Et===!0&&(hi=Il(W,F,X),O&&W.isNodeMaterial&&O.onUpdateProgram(W,hi,Le));let Gi=!1,Ss=!1,Nr=!1,Ut=hi.getUniforms(),tn=Le.uniforms;if(y.useProgram(hi.program)&&(Gi=!0,Ss=!0,Nr=!0),W.id!==j&&(j=W.id,Ss=!0),Le.needsLights){let zt=Ax(E.state.lightProbeGridArray,X);Le.lightProbeGrid!==zt&&(Le.lightProbeGrid=zt,Ss=!0)}if(Gi||ee!==T){y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ut.setValue(U,"projectionMatrix",T.projectionMatrix),Ut.setValue(U,"viewMatrix",T.matrixWorldInverse);let Es=Ut.map.cameraPosition;Es!==void 0&&Es.setValue(U,pe.setFromMatrixPosition(T.matrixWorld)),I.logarithmicDepthBuffer&&Ut.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ut.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),ee!==T&&(ee=T,Ss=!0,Nr=!0)}if(Le.needsLights&&(Vn.state.sunShadowMap.length>0&&Ut.setValue(U,"sunShadowMap",Vn.state.sunShadowMap,Z),Vn.state.directionalShadowMap.length>0&&Ut.setValue(U,"directionalShadowMap",Vn.state.directionalShadowMap,Z),Vn.state.spotShadowMap.length>0&&Ut.setValue(U,"spotShadowMap",Vn.state.spotShadowMap,Z),Vn.state.pointShadowMap.length>0&&Ut.setValue(U,"pointShadowMap",Vn.state.pointShadowMap,Z)),X.isSkinnedMesh){Ut.setOptional(U,X,"bindMatrix"),Ut.setOptional(U,X,"bindMatrixInverse");let zt=X.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Ut.setValue(U,"boneTexture",zt.boneTexture,Z))}X.isBatchedMesh&&(Ut.setOptional(U,X,"batchingTexture"),Ut.setValue(U,"batchingTexture",X._matricesTexture,Z),Ut.setOptional(U,X,"batchingIdTexture"),Ut.setValue(U,"batchingIdTexture",X._indirectTexture,Z),Ut.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Ut.setValue(U,"batchingColorTexture",X._colorsTexture,Z));let ws=Y.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&z.update(X,Y,hi),(Ss||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,Ut.setValue(U,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(tn.envMapIntensity.value=F.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=u2()),Ss){if(Ut.setValue(U,"toneMappingExposure",P.toneMappingExposure),Le.needsLights&&Cx(tn,Nr),Ae&&W.fog===!0&&Ge.refreshFogUniforms(tn,Ae),Ge.refreshMaterialUniforms(tn,W,se,K,E.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.lightProbeGrid){let zt=Le.lightProbeGrid;tn.probesSH.value=zt.texture,tn.probesMin.value.copy(zt.boundingBox.min),tn.probesMax.value.copy(zt.boundingBox.max),tn.probesResolution.value.copy(zt.resolution)}wa.upload(U,nm(Le),tn,Z)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(wa.upload(U,nm(Le),tn,Z),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ut.setValue(U,"center",X.center),Ut.setValue(U,"modelViewMatrix",X.modelViewMatrix),Ut.setValue(U,"normalMatrix",X.normalMatrix),Ut.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let zt=W.uniformsGroups;for(let Es=0,Dr=zt.length;Es<Dr;Es++){let rm=zt[Es];ae.update(rm,hi),ae.bind(rm,hi)}}return hi}function Cx(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ix(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,F,Y){let W=$.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$.get(T.texture).__webglTexture=F,$.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Y=$.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Y=0){Q=T,q=F,V=Y;let W=null,X=!1,Ae=!1;if(T){let Te=$.get(T);if(Te.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(U.FRAMEBUFFER,Te.__webglFramebuffer),te.copy(T.viewport),De.copy(T.scissor),Ce=T.scissorTest,y.viewport(te),y.scissor(De),y.setScissorTest(Ce),j=-1;return}else if(Te.__webglFramebuffer===void 0)Z.setupRenderTarget(T);else if(Te.__hasExternalTextures)Z.rebindTextures(T,$.get(T.texture).__webglTexture,$.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let lt=T.depthTexture;if(Te.__boundDepthTexture!==lt){if(lt!==null&&$.has(lt)&&(T.width!==lt.image.width||T.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(T)}}let Ue=T.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let Be=$.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?W=Be[F][Y]:W=Be[F],X=!0):T.samples>0&&Z.useMultisampledRTT(T)===!1?W=$.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?W=Be[Y]:W=Be,te.copy(T.viewport),De.copy(T.scissor),Ce=T.scissorTest}else te.copy(Ie).multiplyScalar(se).floor(),De.copy(et).multiplyScalar(se).floor(),Ce=Dt;if(Y!==0&&(W=H),y.bindFramebuffer(U.FRAMEBUFFER,W)&&y.drawBuffers(T,W),y.viewport(te),y.scissor(De),y.setScissorTest(Ce),X){let Te=$.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,Y)}else if(Ae){let Te=F;for(let Ue=0;Ue<T.textures.length;Ue++){let Be=$.get(T.textures[Ue]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ue,Be.__webglTexture,Y,Te)}}else if(T!==null&&Y!==0){let Te=$.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,Y)}j=-1};function sm(T){let F=$.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=I.textureFormatReadable(T.format),F.__typeReadable=I.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Y,W,X,Ae,Ne,Te=0){if(!(T&&T.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ue=Ue[Ne]),Ue){y.bindFramebuffer(U.FRAMEBUFFER,Ue);try{let Be=T.textures[Te],lt=Be.format,pt=Be.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Te);let ke=sm(Be);if(ke.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&Y>=0&&Y<=T.height-X&&U.readPixels(F,Y,W,X,_e.convert(lt),_e.convert(pt),Ae)}finally{let Be=Q!==null?$.get(Q).__webglFramebuffer:null;y.bindFramebuffer(U.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,W,X,Ae,Ne,Te=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ue=Ue[Ne]),Ue)if(F>=0&&F<=T.width-W&&Y>=0&&Y<=T.height-X){y.bindFramebuffer(U.FRAMEBUFFER,Ue);let Be=T.textures[Te],lt=Be.format,pt=Be.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Te);let ke=sm(Be);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.bufferData(U.PIXEL_PACK_BUFFER,Ae.byteLength,U.STREAM_READ),U.readPixels(F,Y,W,X,_e.convert(lt),_e.convert(pt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let ln=Q!==null?$.get(Q).__webglFramebuffer:null;y.bindFramebuffer(U.FRAMEBUFFER,ln);let Xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await D0(U,Xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ae),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Pt),U.deleteSync(Xt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(T.image.width*W),Ae=Math.floor(T.image.height*W),Ne=F!==null?F.x:0,Te=F!==null?F.y:0;Z.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Ne,Te,X,Ae),y.unbindTexture()},this.copyTextureToTexture=function(T,F,Y=null,W=null,X=0,Ae=0){let Ne,Te,Ue,Be,lt,pt,ke,Pt,ln,Xt=T.isCompressedTexture?T.mipmaps[Ae]:T.image;if(Y!==null)Ne=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,Ue=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,lt=Y.min.y,pt=Y.isBox3?Y.min.z:0;else{let tn=Math.pow(2,-X);Ne=Math.floor(Xt.width*tn),Te=Math.floor(Xt.height*tn),T.isDataArrayTexture?Ue=Xt.depth:T.isData3DTexture?Ue=Math.floor(Xt.depth*tn):Ue=1,Be=0,lt=0,pt=0}W!==null?(ke=W.x,Pt=W.y,ln=W.z):(ke=0,Pt=0,ln=0);let kt=_e.convert(F.format),Dn=_e.convert(F.type),Le;F.isData3DTexture?(Z.setTexture3D(F,0),Le=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Z.setTexture2DArray(F,0),Le=U.TEXTURE_2D_ARRAY):(Z.setTexture2D(F,0),Le=U.TEXTURE_2D),y.activeTexture(U.TEXTURE0),y.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),y.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),y.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Vn=y.getParameter(U.UNPACK_ROW_LENGTH),Et=y.getParameter(U.UNPACK_IMAGE_HEIGHT),hi=y.getParameter(U.UNPACK_SKIP_PIXELS),Gi=y.getParameter(U.UNPACK_SKIP_ROWS),Ss=y.getParameter(U.UNPACK_SKIP_IMAGES);y.pixelStorei(U.UNPACK_ROW_LENGTH,Xt.width),y.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xt.height),y.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),y.pixelStorei(U.UNPACK_SKIP_ROWS,lt),y.pixelStorei(U.UNPACK_SKIP_IMAGES,pt);let Nr=T.isDataArrayTexture||T.isData3DTexture,Ut=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let tn=$.get(T),ws=$.get(F),zt=$.get(tn.__renderTarget),Es=$.get(ws.__renderTarget);y.bindFramebuffer(U.READ_FRAMEBUFFER,zt.__webglFramebuffer),y.bindFramebuffer(U.DRAW_FRAMEBUFFER,Es.__webglFramebuffer);for(let Dr=0;Dr<Ue;Dr++)Nr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$.get(T).__webglTexture,X,pt+Dr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$.get(F).__webglTexture,Ae,ln+Dr)),U.blitFramebuffer(Be,lt,Ne,Te,ke,Pt,Ne,Te,U.DEPTH_BUFFER_BIT,U.NEAREST);y.bindFramebuffer(U.READ_FRAMEBUFFER,null),y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||$.has(T)){let tn=$.get(T),ws=$.get(F);y.bindFramebuffer(U.READ_FRAMEBUFFER,D),y.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let zt=0;zt<Ue;zt++)Nr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,X,pt+zt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,X),Ut?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ws.__webglTexture,Ae,ln+zt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ws.__webglTexture,Ae),X!==0?U.blitFramebuffer(Be,lt,Ne,Te,ke,Pt,Ne,Te,U.COLOR_BUFFER_BIT,U.NEAREST):Ut?U.copyTexSubImage3D(Le,Ae,ke,Pt,ln+zt,Be,lt,Ne,Te):U.copyTexSubImage2D(Le,Ae,ke,Pt,Be,lt,Ne,Te);y.bindFramebuffer(U.READ_FRAMEBUFFER,null),y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ut?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Le,Ae,ke,Pt,ln,Ne,Te,Ue,kt,Dn,Xt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Le,Ae,ke,Pt,ln,Ne,Te,Ue,kt,Xt.data):U.texSubImage3D(Le,Ae,ke,Pt,ln,Ne,Te,Ue,kt,Dn,Xt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ae,ke,Pt,Ne,Te,kt,Dn,Xt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ae,ke,Pt,Xt.width,Xt.height,kt,Xt.data):U.texSubImage2D(U.TEXTURE_2D,Ae,ke,Pt,Ne,Te,kt,Dn,Xt);y.pixelStorei(U.UNPACK_ROW_LENGTH,Vn),y.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et),y.pixelStorei(U.UNPACK_SKIP_PIXELS,hi),y.pixelStorei(U.UNPACK_SKIP_ROWS,Gi),y.pixelStorei(U.UNPACK_SKIP_IMAGES,Ss),Ae===0&&F.generateMipmaps&&U.generateMipmap(Le),y.unbindTexture()},this.initRenderTarget=function(T){$.get(T).__webglFramebuffer===void 0&&Z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Z.setTextureCube(T,0):T.isData3DTexture?Z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Z.setTexture2DArray(T,0):Z.setTexture2D(T,0),y.unbindTexture()},this.resetState=function(){q=0,V=0,Q=null,y.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};function oh(n,e=Math.PI/3){let t=n.index?n.toNonIndexed():n,i=t.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let g=0;g<s;g++)r[3*g+0]=i.getX(g),r[3*g+1]=i.getY(g),r[3*g+2]=i.getZ(g)}let a=Math.cos(e),o=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let g=0;g<l;g++){let S=9*g,E=r[S+0],C=r[S+1],M=r[S+2],R=r[S+3],P=r[S+4],N=r[S+5],O=r[S+6],H=r[S+7],D=r[S+8],k=O-R,q=H-P,V=D-N,Q=E-R,j=C-P,ee=M-N,te=q*ee-V*j,De=V*Q-k*ee,Ce=k*j-q*Q,_t=1/(Math.sqrt(te*te+De*De+Ce*Ce)||1);c[3*g+0]=te*_t,c[3*g+1]=De*_t,c[3*g+2]=Ce*_t}let f=new Int32Array(s),p=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let h=d-1,v=new Int32Array(d),_=0;for(let g=0;g<s;g++){let S=3*g,E=Math.trunc(r[S+0]*o),C=Math.trunc(r[S+1]*o),M=Math.trunc(r[S+2]*o),R=(Math.imul(E,73856093)^Math.imul(C,19349663)^Math.imul(M,83492791))&h;for(;;){let P=v[R];if(P===0){let O=3*_;p[O+0]=E,p[O+1]=C,p[O+2]=M,v[R]=_+1,f[g]=_++;break}let N=3*(P-1);if(p[N+0]===E&&p[N+1]===C&&p[N+2]===M){f[g]=P-1;break}R=R+1&h}}let x=new Int32Array(_+1);for(let g=0;g<s;g++)x[f[g]+1]++;for(let g=0;g<_;g++)x[g+1]+=x[g];let m=new Int32Array(s),b=x.slice(0,_);for(let g=0;g<l;g++){let S=3*g;m[b[f[S+0]]++]=g,m[b[f[S+1]]++]=g,m[b[f[S+2]]++]=g}let w=new Float32Array(s*3);for(let g=0;g<l;g++){let S=3*g,E=c[S+0],C=c[S+1],M=c[S+2];for(let R=0;R<3;R++){let P=S+R,N=f[P],O=0,H=0,D=0;for(let q=x[N],V=x[N+1];q<V;q++){let Q=3*m[q],j=c[Q+0],ee=c[Q+1],te=c[Q+2];E*j+C*ee+M*te>a&&(O+=j,H+=ee,D+=te)}let k=1/(Math.sqrt(O*O+H*H+D*D)||1);w[3*P+0]=O*k,w[3*P+1]=H*k,w[3*P+2]=D*k}}return t.setAttribute("normal",new Xn(w,3,!1)),t}var fe=0,Gt=.25,Me=.5,ze=.75,A=1,lh=new Ye,ch=new Mt,uh=new qn,Hd=new oi,vg=new L,Vd=new L,is=class{constructor(){this.pos=[],this.nor=[],this.col=[]}geo(e,t,i=A,s=0,r=0,a=0,o={}){if(e.index&&(e=e.toNonIndexed()),Hd.set(o.rx||0,o.ry||0,o.rz||0),uh.setFromEuler(Hd),Vd.set(o.sx||1,o.sy||1,o.sz||1),ch.compose(vg.set(s,r,a),uh,Vd),e=e.clone().applyMatrix4(ch),o.warp){let f=e.attributes.position;for(let p=0;p<f.count;p++){let d=o.warp(f.getX(p),f.getY(p),f.getZ(p));f.setXYZ(p,d[0],d[1],d[2])}e=oh(e,o.crease||.7)}lh.set(t);let l=e.attributes.position.array,c=e.attributes.normal.array;for(let f=0;f<l.length;f+=3)this.pos.push(l[f],l[f+1],l[f+2]),this.nor.push(c[f],c[f+1],c[f+2]),this.col.push(lh.r,lh.g,lh.b,i);return this}box(e,t,i,s,r,a,o,l,c){return this.geo(new jn(e,t,i),o,l,s,r+t/2,a,c)}rbox(e,t,i,s,r,a,o,l,c=.08,f){let p=new Rn,d=e/2-c,h=t/2-c;p.moveTo(-d,-h),p.lineTo(d,-h),p.lineTo(d,h),p.lineTo(-d,h),p.closePath();let v=new Ki(p,{depth:i-2*c,bevelEnabled:!0,bevelThickness:c,bevelSize:c,bevelSegments:2,curveSegments:1});return v.translate(0,0,-(i-2*c)/2),this.geo(oh(v,.9),o,l,s,r+t/2,a,f)}cyl(e,t,i,s,r,a,o,l,c={}){return this.geo(new xt(t,e,i,c.seg||10,1,!!c.open),o,l,s,r+(c.mid?0:i/2),a,c)}ball(e,t,i,s,r,a,o={}){return this.geo(new Us(e,o.seg||10,o.seg2||7),r,a,t,i,s,o)}blob(e,t,i,s,r,a,o={}){return this.geo(new Fo(e,o.d===void 0?1:o.d),r,a,t,i,s,o)}torus(e,t,i,s,r,a,o,l={}){return this.geo(new Oo(e,t,l.seg||6,l.seg2||14,l.arc||Math.PI*2),a,o,i,s,r,l)}side(e,t,i,s,{r=.08,taper:a=0,y0:o=0,x:l=0,crease:c=.6,warp:f}={}){let p=new Rn;e.forEach((v,_)=>_?p.lineTo(v[0],v[1]):p.moveTo(v[0],v[1])),p.closePath();let d=new Ki(p,{depth:t-2*r,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:2,curveSegments:4});d.translate(0,0,-(t-2*r)/2),d.rotateY(Math.PI/2);let h=d.attributes.position;for(let v=0;v<h.count;v++){let _=h.getY(v),x=h.getX(v)*(1-a*Math.max(0,_-o)),m=_,b=h.getZ(v);f&&([x,m,b]=f(x,m,b)),h.setXYZ(v,x+l,m,b)}return this.geo(oh(d,c),i,s)}wheel(e,t,i=.34,s=.24,r="#c9ced6"){this.geo(new xt(i,i,s,14),"#1b1d22",A,e,i,t,{rz:Math.PI/2});let a=Math.sign(e)||1;return this.geo(new xt(i*.6,i*.52,.05,10),r,ze,e+a*(s/2+.005),i,t,{rz:-a*Math.PI/2}),this}quad(e,t,i,s,r,a,o,l){return this.geo(new ni(e,t),a,o,i,s,r,l)}build(){let e=new Bt;return e.setAttribute("position",new Je(this.pos,3)),e.setAttribute("normal",new Je(this.nor,3)),e.setAttribute("color",new Je(this.col,4)),e}},Nt="#ffffff",$t="#1d2027",Kn="#1c2733",Jn="#ff2a20",qs="#fff2cc",vi="#dfe4ea",ys="#ff9a1f";function Aa(n,{w:e=1.86,l:t=3.9,belt:i=.92,top:s=1.46,sill:r=.3,body:a,cabin:o,roof:l,r:c=.1,wr:f=.34,wz:p,hub:d,tail:h="bar",color:v=Nt,mat:_=fe,plate:x=!0}){a=a||[[.02,r],[0,.55],[.06,i-.06],[.2,i],[t-1,i],[t-.25,i-.16],[t-.02,i-.34],[t,r+.1],[t-.06,r]],n.side(a,e,v,_,{r:c,taper:.05,y0:.6}),o=o||[[.22,i-.05],[.5,s-.07],[2.05,s-.07],[2.85,i-.05]],n.side(o,e-.16,Kn,Gt,{r:.06,taper:.2,y0:i}),l=l||[[.44,s-.1],[.56,s],[1.98,s],[2.14,s-.1]],n.side(l,(e-.16)*(1-.2*(s-i))+.05,v,_,{r:.05});let m=o,b=(e-.16)/2,w=b*(1-.2*(s-i));for(let g of[-1,1])Zt(n,g*(b+.005),i-.02,-m[0][0]-.03,g*(w+.005),s-.08,-m[1][0]-.04,.1,v,_),Zt(n,g*(b+.005),i-.02,-m[3][0]+.06,g*(w+.005),s-.08,-m[2][0]+.04,.07,v,_),Zt(n,g*(b+.008),i-.02,-(m[1][0]+m[2][0])/2-.1,g*(w+.008),s-.08,-(m[1][0]+m[2][0])/2,.08,$t,A),n.rbox(.16,.13,.1,g*(e/2+.09),i+.02,-m[3][0]+.42,v,_,.03),n.box(.02,.035,.2,g*(e/2-0),.74,-1.75,vi,ze);if(n.rbox(e+.03,.2,.16,0,r+.02,-.03,$t,A,.05),n.rbox(e+.03,.2,.16,0,r+.02,-t+.04,$t,A,.05),x&&(n.box(.5,.13,.02,0,.56,.012,"#f4f4f0",A),n.box(.44,.02,.022,0,.59,.014,"#a5342f",A),n.box(.44,.02,.022,0,.64,.014,"#a5342f",A)),h==="bar")for(let g of[-1,1])n.rbox(.42,.13,.06,g*(e/2-.27),.7,-.03,Jn,Me,.025);else if(h==="tall")for(let g of[-1,1])n.rbox(.15,.42,.06,g*(e/2-.13),.6,-.04,Jn,Me,.03);else if(h==="line")n.rbox(e-.24,.07,.05,0,.76,-.02,Jn,Me,.02);else if(h==="round")for(let g of[-1,1])for(let S of[0,1])n.geo(new xt(.09,.09,.05,12),S?Jn:ys,Me,g*(e/2-.2-S*.22),.68,-.01,{rx:Math.PI/2});for(let g of[-1,1])n.rbox(.38,.14,.08,g*(e/2-.28),i-.32,-t+.06,qs,Me,.03);p=p||[.72,t-.78];for(let g of p)for(let S of[-1,1])n.geo(new xt(f+.07,f+.07,.1,14),"#14161a",A,S*(e/2-.05),f,-g,{rz:Math.PI/2}),n.wheel(S*(e/2-.09),-g,f,.22,d)}function Zt(n,e,t,i,s,r,a,o,l,c){let f=new L(s-e,r-t,a-i),p=f.length(),d=new jn(.045,p,o);d.applyQuaternion(new qn().setFromUnitVectors(new L(0,1,0),f.normalize())),d.translate((e+s)/2,(t+r)/2,(i+a)/2),n.geo(d,l,c)}var Ht={};Ht.car0=n=>Aa(n,{l:3.6,w:1.78,belt:.95,top:1.5,tail:"tall",cabin:[[.08,.9],[.3,1.43],[1.95,1.43],[2.7,.9]],roof:[[.24,1.4],[.34,1.5],[1.88,1.5],[2.04,1.4]],body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[2.65,.95],[3.3,.82],[3.58,.6],[3.6,.4],[3.54,.3]]});Ht.car1=n=>Aa(n,{l:4.35,belt:.92,top:1.42,tail:"bar",body:[[.02,.3],[0,.58],[.05,.88],[.2,.94],[1,.94],[3.2,.92],[4,.78],[4.33,.58],[4.35,.4],[4.28,.3]],cabin:[[.75,.88],[1.3,1.36],[2.5,1.36],[3.3,.86]],roof:[[1.2,1.33],[1.34,1.42],[2.44,1.42],[2.62,1.32]],wz:[.82,3.5]});Ht.car2=n=>{Aa(n,{l:4.3,belt:.95,top:1.48,tail:"tall",cabin:[[.05,.9],[.26,1.41],[2.45,1.41],[3.2,.9]],roof:[[.2,1.38],[.3,1.48],[2.38,1.48],[2.55,1.38]],body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[3.2,.95],[3.95,.8],[4.28,.6],[4.3,.4],[4.22,.3]],wz:[.8,3.45]});for(let e of[-1,1])n.box(.05,.05,1.9,e*.62,1.5,-1.35,vi,ze)};Ht.car3=n=>Aa(n,{l:4.1,w:1.94,belt:1.12,top:1.72,sill:.42,wr:.4,tail:"line",cabin:[[.12,1.06],[.42,1.65],[2.3,1.65],[3,1.06]],roof:[[.36,1.62],[.48,1.72],[2.22,1.72],[2.4,1.62]],body:[[.02,.42],[0,.7],[.04,1.08],[.18,1.12],[3,1.12],[3.8,.98],[4.08,.76],[4.1,.5],[4.02,.42]],wz:[.8,3.28]});Ht.speeder=n=>{Aa(n,{l:4.5,w:1.94,belt:.82,top:1.24,sill:.24,tail:"line",wr:.36,hub:"#7d8590",cabin:[[.6,.78],[1.35,1.18],[2.3,1.18],[3.3,.76]],roof:[[1.24,1.15],[1.4,1.24],[2.24,1.24],[2.46,1.15]],body:[[.02,.24],[0,.5],[.05,.8],[.2,.84],[1,.84],[3.2,.8],[4.1,.66],[4.48,.48],[4.5,.32],[4.44,.24]],wz:[.86,3.62]}),n.rbox(1.7,.05,.3,0,1.03,-.22,"#17191e",A,.02);for(let e of[-1,1])n.box(.06,.2,.12,e*.6,.84,-.24,"#17191e",A),n.cyl(.05,.05,.12,e*.55,.34,.06,vi,ze,{rx:Math.PI/2,mid:1})};Ht.van=n=>{n.side([[0,.36],[0,2.2],[.1,2.3],[3.3,2.3],[4,1.45],[4.9,1.2],[5.05,.9],[5.05,.36]],2,Nt,fe,{r:.09,taper:.04,y0:1}),n.side([[3.36,1.5],[3.36,2.16],[3.46,2.16],[4.06,1.4]],1.96,Kn,Gt,{r:.03,taper:.05,y0:1});for(let e of[-1,1])n.box(.7,.66,.02,e*.42,1.34,.012,Kn,Gt),n.rbox(.13,.5,.05,e*.87,.75,0,Jn,Me,.03),n.rbox(.3,.16,.06,e*.72,.86,-5.04,qs,Me,.03),n.wheel(e*.86,-.95,.37,.24),n.wheel(e*.86,-4.1,.37,.24),n.rbox(.14,.24,.1,e*1.1,1.3,-3.8,$t,A,.03);n.box(.03,1.75,.02,0,.5,.014,$t,A),n.rbox(2.04,.2,.16,0,.32,-.02,$t,A,.05),n.box(.5,.13,.02,0,.56,.07,"#f4f4f0",A)};Ht.pepe=n=>{Aa(n,{l:3.5,w:1.62,belt:.96,top:1.52,color:"#cdbb93",mat:fe,tail:"round",hub:"#e6e2d6",cabin:[[.2,.92],[.42,1.45],[1.9,1.45],[2.35,.92]],roof:[[.36,1.42],[.48,1.52],[1.82,1.52],[1.98,1.42]],body:[[.02,.32],[0,.6],[.06,.92],[.2,.96],[2.4,.96],[3.2,.9],[3.44,.78],[3.5,.45],[3.44,.32]]}),n.ball(.17,-.36,1.23,-.62,"#e7b48f",A),n.cyl(.3,.3,.03,-.36,1.34,-.62,"#6b5338",A),n.cyl(.18,.15,.14,-.36,1.36,-.62,"#6b5338",A),n.box(.9,.02,.3,0,1,-.36,"#8c3b36",A),n.box(.36,.2,.02,.42,.7,.02,"#f4f0e0",A)};Ht.ambulance=n=>{n.side([[0,.36],[0,2.3],[.1,2.4],[3.7,2.4],[4.3,1.5],[5.2,1.24],[5.35,.9],[5.35,.36]],2.06,"#ffe14a",fe,{r:.09,taper:.03,y0:1}),n.side([[3.76,1.56],[3.76,2.24],[3.86,2.24],[4.38,1.46]],2.02,Kn,Gt,{r:.03,taper:.05,y0:1});let e=["#d8402f","#ffe14a"];for(let t=0;t<8;t++)n.box(.255,.3,.02,-.9+t*.257,.72,.016,e[t%2],A);for(let t of[-1,1]){n.box(.6,.55,.02,t*.42,1.5,.014,Kn,Gt),n.rbox(.13,.4,.05,t*.9,1.1,0,Jn,Me,.03),n.rbox(.3,.16,.06,t*.74,.88,-5.34,qs,Me,.03),n.wheel(t*.88,-1,.38,.24),n.wheel(t*.88,-4.4,.38,.24);for(let i=0;i<11;i++)n.box(.02,.26,.32,t*1.032,.8,-.35-i*.325,e[(i+1)%2],A);n.rbox(.5,.18,.3,t*.55,2.42,-.3,"#2b6cff",Me,.05),n.rbox(.5,.18,.3,t*.55,2.42,-3.4,"#2b6cff",Me,.05)}n.box(1,.4,.02,0,1.92,.03,"#ffffff",A);for(let t of[-.32,-.08])n.box(.07,.28,.02,t,1.98,.045,"#d8402f",A);for(let[t,i,s,r]of[[.22,2.2,.24,.06],[.31,2.12,.06,.12],[.22,2.09,.24,.06],[.13,2,.06,.12],[.22,1.98,.24,.06]])n.box(s,r,.02,t,i,.045,"#d8402f",A)};Ht.police=n=>{Ht.car2(n);for(let e of[-1,1])n.box(.02,.22,2.6,e*.925,.56,-2,"#2f6fd0",A),n.rbox(.42,.13,.22,e*.3,1.5,-1.5,"#2b6cff",Me,.04);n.box(1.1,.16,.02,0,.74,.02,"#2f6fd0",A)};Ht.truck=n=>{n.rbox(2.42,2.5,8.2,0,1.05,-4.15,Nt,fe,.06);for(let e of[-1,1])n.box(1.12,2.2,.02,e*.58,1.2,.012,"#e9ecef",fe);n.box(.03,2.2,.03,0,1.2,.016,$t,A);for(let e of[-1,1])for(let t of[.18,.9])n.box(.035,2.2,.04,e*t,1.2,.02,vi,ze);bg(n),Wd(n,8.45,"#e8ebef")};function bg(n){n.box(2.36,.16,8,0,.86,-4.1,$t,A),n.rbox(2.3,.14,.1,0,.48,-.05,"#b9bec6",ze,.03);for(let e=0;e<8;e++)n.box(.28,.12,.02,-.98+e*.28,.5,.008,e%2?"#f4f4f0":"#d8402f",A);for(let e of[-1,1]){n.rbox(.46,.16,.06,e*.86,.72,-.02,Jn,Me,.03);for(let t of[-1.3,-2.45,-3.6])n.wheel(e*.95,t,.5,.36);n.box(.03,.5,.55,e*.95,.25,-.7,$t,A)}}function Wd(n,e,t){n.side([[e,.6],[e,3.1],[e+.5,3.4],[e+1.3,3.3],[e+2,2.9],[e+2.15,1.7],[e+2.25,.6]],2.36,t,ze,{r:.1}),n.side([[e+1.95,1.75],[e+1.86,2.8],[e+2.02,2.8],[e+2.2,1.75]],2.2,Kn,Gt,{r:.02});for(let i of[-1,1])n.box(.03,.8,.8,i*1.185,1.85,-e-1.35,Kn,Gt),n.wheel(i*.95,-e-1.6,.5,.36),n.rbox(.36,.2,.06,i*.85,.85,-e-2.26,qs,Me,.03),n.rbox(.14,.5,.16,i*1.32,2,-e-1.95,$t,A,.03)}Ht.chouxtruck=n=>{bg(n),Wd(n,8.45,"#3f9a5d");for(let e of[-1,1])n.box(.08,1.1,8.1,e*1.17,1.02,-4.1,"#7a5a3a",A);n.box(2.36,.85,.08,0,1.02,-.05,"#8a6844",A),n.box(2.36,1.1,.08,0,1.02,-8.1,"#7a5a3a",A);for(let e=0;e<46;e++){let t=e*2.4,i=-.4-e%16*.5;n.blob(.36+e%3*.05,Math.sin(t)*.86,1.9+e%5*.09,i,e%2?"#7ec04b":"#5fa53a",A)}};Ht.caravan=n=>{n.side([[0,.55],[-.02,1.2],[.25,2.35],[.6,2.55],[3.4,2.55],[3.85,2.2],[3.95,.55]],2.16,"#f3efe4",ze,{r:.12}),n.box(2.18,.22,3.5,0,1,-1.95,"#d8743a",A),n.rbox(1.3,.62,.06,0,1.45,-.06,Kn,Gt,.05,{rx:.12});for(let t of[-1,1])n.rbox(.16,.32,.06,t*.9,.72,.02,Jn,Me,.03),n.wheel(t*.95,-2.1,.34,.24),n.box(.02,.55,1,t*1.085,1.45,-1.9,Kn,Gt);n.geo(new xt(.28,.28,.1,12),"#23262d",A,0,.98,.04,{rx:Math.PI/2}),n.box(.1,.1,1.1,0,.45,-4.4,$t,A);let e=new is;Ht.car2(e),Rr(n,e,0,0,-4.9)};function Rr(n,e,t,i,s,r=0,a=0,o=1){ch.compose(vg.set(t,i,s),uh.setFromEuler(Hd.set(0,r,a)),Vd.set(o,o,o));let l=new L;for(let c=0;c<e.pos.length;c+=3)l.set(e.pos[c],e.pos[c+1],e.pos[c+2]).applyMatrix4(ch),n.pos.push(l.x,l.y,l.z),l.set(e.nor[c],e.nor[c+1],e.nor[c+2]).applyQuaternion(uh),n.nor.push(l.x,l.y,l.z);for(let c of e.col)n.col.push(c)}Ht.convoi=n=>{n.box(5.2,.3,11.4,0,.85,-5.9,"#d9a514",fe),n.box(5.2,.3,.12,0,.5,-.1,"#f4f4f0",A);for(let t=0;t<9;t++)n.box(.3,.3,.02,-2.4+t*.6,.5,-.02,"#d8402f",A);for(let t of[-1,1]){for(let i=0;i<6;i++)n.wheel(t*2.2,-1.2-i*1.25,.46,.4);n.rbox(.5,.2,.08,t*2.2,.9,0,Jn,Me,.03),n.rbox(.34,.26,.34,t*2.3,1.16,-.4,ys,Me,.08)}n.box(3,.62,.06,0,1.2,-.05,"#ffd02e",A),n.geo(new xt(1.7,.7,5.6,14,1),"#f7f3ea",A,0,2.3,-5.9,{rx:Math.PI/2});for(let t=0;t<5;t++)n.geo(new xt(1.72-t*.2,1.63-t*.2,.32,14,1,!0),"#d9352b",A,0,2.3,-3.6-t*1,{rx:Math.PI/2});for(let t=0;t<26;t++){let i=t*2.399,s=1.5*Math.sqrt(t/26);n.rbox(.3,.3,1.9,Math.cos(i)*s,2.15+Math.sin(i)*s,-2.4+t%4*.22,t%3?"#ffd34d":"#f2b92e",A,.04,{rx:Math.sin(i)*.18,ry:-Math.cos(i)*.18})}let e=new is;Wd(e,11.8,"#d9a514"),Rr(n,e,0,0,0)};Ht.tracteur=n=>{for(let e of[-1,1])n.wheel(e*.95,-.95,.86,.46,"#e8c23a"),n.wheel(e*.78,-3.25,.48,.3,"#e8c23a"),n.rbox(.52,.1,1.5,e*.9,1.72,-.95,Nt,fe,.04),n.rbox(.2,.16,.06,e*.9,1.5,-.16,Jn,Me,.03);n.rbox(.95,.85,2.3,0,.85,-2.75,Nt,fe,.1),n.box(.9,.5,1.4,0,.7,-1,$t,A),n.side([[.35,1.5],[.42,2.75],[1.75,2.75],[1.9,1.5]],1.25,Kn,Gt,{r:.05}),n.rbox(1.4,.1,1.6,0,2.74,-1.08,Nt,fe,.04),n.cyl(.06,.06,.9,.3,1.7,-3.1,$t,ze),n.rbox(.24,.16,.24,0,2.85,-.7,ys,Me,.05),n.box(.6,.3,.06,0,1.05,0,"#ff6a1a",A)};Ht.velo=n=>{for(let t of[-.32,-1.42])n.torus(.33,.035,0,.35,t,$t,A,{ry:Math.PI/2,seg2:16});let e="#e9e9e9";Zt(n,0,.35,-.32,0,.85,-.6,.05,Nt,fe),Zt(n,0,.42,-.85,0,.85,-.6,.05,Nt,fe),Zt(n,0,.42,-.85,0,.9,-1.25,.05,Nt,fe),Zt(n,0,.35,-1.42,0,1.05,-1.22,.05,e,ze),n.box(.5,.04,.05,0,1.03,-1.2,$t,A),n.rbox(.42,.56,.26,0,.98,-.68,Nt,fe,.08,{rx:-.35}),n.ball(.15,0,1.68,-.95,"#e7b48f",A),n.ball(.17,0,1.74,-.94,"#f4f4f0",A,{sy:.7});for(let t of[-1,1])Zt(n,t*.13,.98,-.62,t*.13,.45,-.8-t*.12,.14,"#2b3a55",A),Zt(n,t*.2,1.42,-.8,t*.22,1.05,-1.18,.09,"#e7b48f",A);n.box(.1,.07,.04,0,.78,-.2,Jn,Me)};Ht.p_titine=n=>{n.side([[.06,.36],[0,.62],[.1,.9],[.42,1],[2.3,1],[3,.86],[3.34,.66],[3.38,.44],[3.3,.36]],1.36,Nt,fe,{r:.16}),n.side([[.2,.94],[.36,1.36],[.72,1.66],[1.5,1.7],[2,1.5],[2.4,.94]],1.3,Kn,Gt,{r:.12,taper:.16,y0:1}),n.side([[.26,1.28],[.42,1.52],[.8,1.74],[1.46,1.77],[1.98,1.56],[1.9,1.44],[1.4,1.6],[.8,1.58],[.5,1.4]],1.2,"#f6efdc",ze,{r:.09,taper:.05,y0:1.4});for(let e of[-1,1]){for(let[t,i]of[[.62,1],[2.72,1.05]])n.geo(new Us(.5*i,14,8,0,Math.PI*2,0,Math.PI/2),Nt,fe,e*.68,.4,-t,{sx:.46,sz:1.04});n.wheel(e*.72,-.62,.32,.2,"#f4f1e8"),n.wheel(e*.72,-2.72,.32,.2,"#f4f1e8"),Zt(n,e*.655,.95,-.24,e*.57,1.55,-.62,.09,Nt,fe),Zt(n,e*.655,.95,-2.36,e*.57,1.52,-1.94,.07,Nt,fe),Zt(n,e*.655,.95,-1.22,e*.57,1.6,-1.2,.06,Nt,fe),n.ball(.15,e*.52,.82,-3.24,vi,ze,{seg:12}),n.ball(.125,e*.52,.82,-3.31,qs,Me,{seg:12}),n.ball(.085,e*.6,.74,-.02,Jn,Me),n.ball(.06,e*.6,.6,-0,ys,Me),n.ball(.08,e*.8,1.06,-2.2,vi,ze,{sz:.5})}n.rbox(1.5,.1,.1,0,.42,.04,vi,ze,.04),n.rbox(1.5,.1,.1,0,.42,-3.4,vi,ze,.04),n.box(.46,.13,.02,0,.58,.04,"#f4f4f0",A),n.box(.4,.022,.022,0,.61,.044,"#a5342f",A),n.box(.4,.022,.022,0,.66,.044,"#a5342f",A),n.rbox(.5,.03,.03,0,.88,-.06,vi,ze,.01),n.rbox(.7,.2,.46,0,1.76,-1.1,"#9c6236",A,.05),n.box(.05,.21,.48,-.2,1.76,-1.1,"#5f3b20",A),n.box(.05,.21,.48,.2,1.76,-1.1,"#5f3b20",A)};Ht.p_camion=n=>{n.side([[0,.4],[0,1.95],[.1,2.05],[2.5,2.05],[2.62,1.95],[3.05,1.25],[3.5,1.05],[3.6,.75],[3.6,.4]],1.76,Nt,fe,{r:.08}),n.side([[2.56,1.3],[2.56,1.85],[2.62,1.85],[3.04,1.22]],1.7,Kn,Gt,{r:.02}),n.box(1.5,.75,.03,0,1,.01,"#fff3d0",Me),n.box(1.5,.1,.3,0,.9,.14,"#8a5a30",A);for(let e=0;e<7;e++)n.box(.255,.04,.62,-.765+e*.255,1.82,.22,e%2?"#f7f3ea":"#d9352b",A,{rx:.5});for(let e of[-1,1])n.wheel(e*.76,-.7,.34,.22),n.wheel(e*.76,-2.85,.34,.22),n.rbox(.12,.26,.05,e*.79,.56,0,Jn,Me,.02),n.rbox(.26,.14,.05,e*.62,.72,-3.58,qs,Me,.02);n.geo(new xt(.42,.1,1,12),"#f7f3ea",A,0,2.55,-1.3),n.geo(new xt(.43,.34,.24,12,1,!0),"#d9352b",A,0,2.9,-1.3);for(let e=0;e<12;e++){let t=e*2.4,i=.32*Math.sqrt(e/12);n.rbox(.1,.6,.1,Math.cos(t)*i,2.86+e%3*.07,-1.3+Math.sin(t)*i,e%2?"#ffd34d":"#f2b92e",A,.02,{rz:-Math.cos(t)*.25,rx:Math.sin(t)*.25})}n.box(.46,.13,.02,0,.5,.03,"#f4f4f0",A)};Ht.p_break=n=>{let e=new is;Ht.car2(e),Rr(n,e,0,0,0,0,0,.86),n.rbox(1,.34,1.5,-.1,1.34,-1.2,"#2b3040",ze,.1),n.rbox(.6,.3,.5,.32,1.34,-.45,"#b5763d",A,.05),n.rbox(.5,.24,.5,-.4,1.68,-1.1,"#3f7f9a",A,.06);for(let t of[-.7,-1.5])n.box(1.35,.04,.06,0,1.31,t,vi,ze);n.ball(.16,.2,1.1,-.2,"#d9a066",A),n.ball(.08,.2,1.05,-.06,"#f0d2a8",A),n.ball(.035,.2,1.07,.015,"#1b1d22",A);for(let t of[-1,1])n.ball(.07,.2+t*.15,1.15,-.22,"#8c5a2f",A,{sy:1.5})};Ht.p_cuistax=n=>{for(let e of[-1,1]){n.torus(.34,.05,e*.72,.39,-.55,$t,A,{ry:Math.PI/2}),n.torus(.34,.05,e*.72,.39,-2.6,$t,A,{ry:Math.PI/2});for(let t of[-.55,-2.6])for(let i=0;i<3;i++)n.box(.02,.66,.02,e*.72,.06,t,vi,ze,{rx:i*Math.PI/3});n.box(.07,.07,2.6,e*.55,.46,-1.6,Nt,fe),n.box(.05,1.25,.05,e*.6,.75,-.5,Nt,fe),n.box(.05,1.2,.05,e*.6,.75,-2.1,Nt,fe),n.ball(.07,e*.58,.55,-.2,Jn,Me),n.ball(.1,e*.45,.62,-2.95,qs,Me)}n.rbox(1.3,.1,.5,0,.72,-.8,Nt,fe,.04),n.rbox(1.3,.5,.1,0,.8,-.52,Nt,fe,.04),n.rbox(1.3,.1,.5,0,.72,-1.7,Nt,fe,.04);for(let e=0;e<8;e++)n.box(.2,.06,2,-.7+e*.2,1.96-Math.abs(e-3.5)*.025,-1.3,e%2?"#f7f3ea":Nt,e%2?A:fe);for(let e=0;e<8;e++)n.box(.2,.16,.03,-.7+e*.2,1.82,-.3,e%2?Nt:"#f7f3ea",e%2?fe:A);n.torus(.18,.025,-.3,1.05,-2.2,$t,A,{rx:-.6});for(let[e,t,i]of[[-.3,"#2f74c4","#7a4a26"],[.32,"#d9423f","#e9c46a"]])n.rbox(.36,.5,.26,e,.8,-.85,t,A,.08),n.ball(.17,e,1.46,-.87,"#e7b48f",A),n.ball(.18,e,1.51,-.84,i,A,{sy:.85})};Ht.p_tracteur=n=>{let e=new is;Ht.tracteur(e),Rr(n,e,0,0,0,0,0,.84),n.rbox(.9,.5,.5,0,.9,.15,"#a5793f",A,.05)};Ht.p_roadstar=n=>{n.side([[.04,.28],[0,.5],[.08,.78],[.6,.86],[2.1,.8],[3,.64],[3.44,.46],[3.48,.34],[3.4,.28]],1.74,Nt,fe,{r:.13}),n.side([[.75,.78],[.75,.84],[1.95,.84],[1.95,.78]],1.3,"#2a1a16",A,{r:.03}),n.side([[1.98,.76],[1.62,1.14],[1.68,1.14],[2.12,.76]],1.4,Kn,Gt,{r:.02});for(let e of[-1,1])n.wheel(e*.78,-.66,.34,.24,"#aeb6c0"),n.wheel(e*.78,-2.72,.34,.24,"#aeb6c0"),n.rbox(.46,.42,.14,e*.36,.72,-.92,"#b5763d",A,.06),n.rbox(.38,.1,.06,e*.6,.6,-0,Jn,Me,.03),n.rbox(.34,.1,.08,e*.6,.5,-3.4,qs,Me,.03),n.cyl(.17,.13,.5,e*.42,.42,-.06,vi,ze,{rx:Math.PI/2,mid:1,seg:14}),n.geo(new xt(.13,.13,.02,12),ys,Me,e*.42,.42,.2,{rx:Math.PI/2});n.ball(.17,-.36,1.22,-1.1,"#f4f4f0",ze),n.box(.24,.1,.06,-.36,1.2,-1.25,Kn,Gt),n.rbox(.36,.3,.24,-.36,.78,-1.1,"#f4f4f0",A,.08),n.box(.46,.12,.02,0,.5,.03,"#f4f4f0",A)};var _g=(n,e,t,i=1)=>{n.box(.44*i,.05,.44*i,e,0,t,"#d9541e",A),n.cyl(.17*i,.05*i,.66*i,e,.04,t,"#ff6a1a",A,{seg:9}),n.cyl(.128*i,.1*i,.16*i,e,.3*i,t,"#ffffff",Me,{seg:9})},wn={};wn.hole=n=>{let e=[1.18,1.02,1.2,.95,1.12,1.05,1.22,1,1.14,.98],t=(i,s,r,a)=>{let o=new Rn;e.forEach((l,c)=>{let f=c/e.length*Math.PI*2,p=Math.cos(f)*l*i,d=Math.sin(f)*l*i*.88;c?o.lineTo(p,d):o.moveTo(p,d)}),n.geo(new Qi(o),r,a,0,s,-1.05,{rx:-Math.PI/2})};t(1.14,.03,"#7a7470",A),t(1,.036,"#3c3836",A),t(.82,.042,"#1b1918",A),t(.52,.048,"#0c0b0b",A);for(let i=0;i<9;i++){let s=i*2.1;n.blob(.07+i%3*.03,Math.cos(s)*1.25,.05,-1.05+Math.sin(s)*1.1,i%2?"#55504c":"#6d6762",A,{d:0})}};wn.cone=n=>_g(n,0,0,1);wn.barrier=n=>{for(let e=0;e<6;e++)n.box(.42,.3,.06,-1.05+e*.42,.75,0,e%2?"#f7f7f4":"#e03a26",e%2?Me:A);for(let e of[-1,1])n.box(.08,1.05,.08,e*1,0,0,"#c9ced6",ze),n.box(.12,.06,.8,e*1,0,0,$t,A),n.ball(.12,e*1,1.2,0,ys,Me)};wn.worksign=n=>{n.box(.08,1.1,.08,0,0,0,"#c9ced6",ze);let e=Ta(.72);n.geo(e,"#e03a26",A,0,1.55,.02),n.geo(Ta(.54),"#ffd42a",Me,0,1.53,.035),n.box(.07,.3,.02,-.05,1.35,.05,$t,A,{rz:-.3}),n.blob(.09,.14,1.4,.05,$t,A,{d:0}),n.ball(.07,-.08,1.72,.05,$t,A)};function Ta(n){let e=new Rn;return e.moveTo(0,n),e.lineTo(-n*.92,-n*.6),e.lineTo(n*.92,-n*.6),e.closePath(),new Qi(e)}wn.digger=n=>{for(let e of[-1,1])n.rbox(.42,.5,2.2,e*.68,0,-1.4,$t,A,.12);n.rbox(1.6,.7,1.7,0,.6,-1.3,"#f3b51c",fe,.12),n.side([[1.2,1.2],[1.25,2.1],[2.05,2.1],[2.15,1.2]],.75,Kn,Gt,{r:.04,x:-.4}),n.rbox(.85,.08,.95,-.4,2.1,-1.65,"#f3b51c",fe,.03),Zt(n,.35,1.2,-1.9,.35,2.6,-3,.26,"#f3b51c",fe),Zt(n,.35,2.6,-3,.35,1,-4,.2,"#f3b51c",fe),n.box(.7,.5,.5,.35,.5,-4,"#5b616b",ze),n.ball(.1,-.4,2.26,-1.6,ys,Me)};wn.worker=n=>{for(let e of[-1,1])n.box(.15,.75,.17,e*.1,0,0,"#2b3a55",A);n.rbox(.42,.6,.26,0,.72,0,"#ff7a1a",A,.07),n.box(.43,.08,.27,0,.92,0,"#e9f26a",Me),n.ball(.14,0,1.47,0,"#e7b48f",A),n.ball(.17,0,1.52,0,"#f3d21c",fe,{sy:.75}),n.box(.1,.5,.1,.27,.8,.06,"#ff7a1a",A,{rz:.25}),n.box(.04,1.3,.04,.38,0,.12,"#a5793f",A),n.box(.2,.26,.03,.38,0,.12,"#8a919c",ze)};wn.panneman=n=>{for(let e of[-1,1])n.box(.14,.75,.16,e*.1,0,0,"#3a4358",A);n.rbox(.42,.6,.26,0,.72,0,"#e9f23a",Me,.07),n.ball(.14,0,1.47,0,"#e7b48f",A),n.ball(.15,0,1.53,-.02,"#5b3a22",A,{sy:.8}),n.box(.1,.5,.1,.3,1.15,0,"#e9f23a",A,{rz:-2.4})};wn.triangle=n=>{n.geo(Ta(.42),"#ff2a20",Me,0,.28,.02),n.geo(Ta(.26),"#ffffff",A,0,.27,.03),n.box(.5,.04,.14,0,0,0,$t,A)};wn.boar=n=>{n.blob(.5,0,.62,0,"#4a3628",A,{d:2,sx:1.55,sy:.95,sz:.85}),n.blob(.32,-.78,.58,0,"#3f2d21",A,{sx:1.15}),n.cyl(.16,.12,.24,-1.12,.5,0,"#8a6a55",A,{rz:Math.PI/2,mid:1});for(let e of[-1,1]){n.cyl(.03,.005,.2,-1.05,.5,e*.15,"#f4f1e8",A,{rz:.4}),n.geo(new rn(.09,.2,5),"#3f2d21",A,-.72,.92,e*.17),n.ball(.035,-.98,.68,e*.17,"#ffffff",Me);for(let t of[-.45,.45])n.cyl(.07,.05,.42,t,0,e*.22,"#2b1f17",A)}for(let e=0;e<6;e++)n.geo(new rn(.08,.26,4),"#2b1f17",A,-.55+e*.2,1.08,0);n.torus(.09,.02,.8,.75,0,"#2b1f17",A)};wn.ice=n=>{let e=new Rn;[1,.86,1.04,.9,1,.84,1.02,.92,.98,.88].forEach((i,s)=>{let r=s/10*Math.PI*2,a=Math.cos(r)*1.45*i,o=Math.sin(r)*3.5*i;s?e.lineTo(a,o):e.moveTo(a,o)}),n.geo(new Qi(e),"#bfeaff",Gt,0,.03,-3.5,{rx:-Math.PI/2});for(let i=0;i<6;i++)n.box(.05,.012,.9+i%3*.4,-.9+i*.36,.034,-1.6-i*1.7%4.2,"#f2fbff",Me,{ry:.5-i*.2})};wn.grease=n=>{let e=(t,i,s,r,a,o)=>{let l=new Rn;for(let c=0;c<40;c++){let f=c/40*Math.PI*2,p=1+.1*Math.sin(f*3+o)+.08*Math.sin(f*5+o*2.3)+.04*Math.sin(f*9),d=Math.cos(f)*t*p,h=Math.sin(f)*i*p;c?l.lineTo(d,h):l.moveTo(d,h)}n.geo(new Qi(l),r,a,0,s,-2.5,{rx:-Math.PI/2})};e(1.85,2.6,.03,"#a8620c",Gt,0),e(1.62,2.34,.036,"#eda31c",Gt,.15),e(.8,1.1,.041,"#ffc94a",Gt,2);for(let t=0;t<7;t++)n.geo(new Ro(.13+t%3*.09,10),"#ffe9a0",Me,Math.cos(t*2.3)*1.05,.043,-2.5+Math.sin(t*1.9)*1.6,{rx:-Math.PI/2});for(let t=0;t<4;t++)n.rbox(.09,.07,.6,Math.cos(t*1.7+.6)*.9,.03,-2.5+Math.sin(t*2.4)*1.5,"#ffd34d",A,.02,{ry:t*1.1})};wn.chou=n=>{n.blob(.47,0,.48,-.5,"#86cc52",A,{d:2});for(let e=0;e<7;e++)n.torus(.485,.022,0,.48,-.5,"#5a9c34",A,{ry:e*.449,seg:4,seg2:18});for(let e=0;e<6;e++){let t=e*1.05;n.geo(new Us(.4,8,5,0,2,0,1.6),e%2?"#8fd05a":"#5a9c34",A,Math.cos(t)*.17,.42,-.5+Math.sin(t)*.17,{ry:-t,rz:.5})}};wn.baril=n=>{n.cyl(.42,.42,1,0,0,-.5,"#ff6a1a",fe,{seg:14});for(let e of[.2,.58])n.geo(new xt(.43,.43,.2,14,1,!0),"#ffffff",Me,0,e+.1,-.5)};wn.bcone=n=>_g(n,0,-.5,1.9);wn.cam=n=>{n.rbox(.55,1.9,.5,0,0,-.2,"#8d949e",fe,.06),n.rbox(.36,.3,.06,0,1.4,.06,"#11141a",Gt,.03),n.rbox(.2,.2,.06,0,1.05,.06,"#ff2a20",Me,.03),n.box(.56,.16,.52,0,.4,-.2,"#ffd02e",A)};wn.jamsign=n=>{n.box(.09,1.7,.09,0,0,0,"#c9ced6",ze),n.geo(Ta(.95),"#e03a26",A,0,2.2,.02),n.geo(Ta(.72),"#ffd42a",Me,0,2.17,.04);for(let e=0;e<3;e++)n.rbox(.3,.16,.03,(e-1)*.2,1.92+e%2*.2,.06,$t,A,.01)};wn.hen=n=>{n.blob(.46,0,0,0,"#f7f4ec",A,{d:2,sy:1.05,sx:.95}),n.blob(.27,0,.5,.12,"#f7f4ec",A,{d:2});for(let e=0;e<3;e++)n.ball(.09,0,.78-Math.abs(e-1)*.05,.22-e*.13,"#e0322a",A);n.geo(new rn(.09,.22,5),"#ffb02e",A,0,.48,.44,{rx:Math.PI/2}),n.ball(.07,0,.34,.36,"#e0322a",A,{sy:1.5});for(let e of[-1,1])n.ball(.1,e*.12,.57,.3,"#ffffff",A),n.ball(.045,e*.105,.56,.39,"#14161a",A),n.box(.18,.05,.05,e*.13,.66,.36,"#6b4a2a",A,{rz:e*.5}),n.geo(new Us(.34,8,6),"#ebe6da",A,e*.46,.06,-.02,{sx:.35,sy:1,sz:.9,rz:e*.7}),n.cyl(.025,.025,.34,e*.16,-.78,.05,"#ffb02e",A),n.box(.18,.03,.2,e*.16,-.8,.1,"#ffb02e",A);for(let e=0;e<4;e++)n.geo(new rn(.12,.5,5),e%2?"#ebe6da":"#f7f4ec",A,(e-1.5)*.12,.22,-.48,{rx:-.9})};var Cn={};Cn.cub=n=>{let e=[[0,0],[.34,0],[.37,.06],[.33,.2],[.22,.42],[.11,.6],[.05,.68],[0,.7]].map(t=>new ce(t[0],t[1]));n.geo(new ma(e,12),"#c2297f",fe,0,0,0),n.ball(.07,-.12,.44,.16,"#ff9ad4",Me,{sy:1.6})};Cn.frite=n=>{n.geo(new xt(.5,.06,1.1,14),"#fbf8f0",A,0,.55,0),n.geo(new xt(.515,.4,.26,14,1,!0),"#d9352b",A,0,.96,0),n.geo(new xt(.3,.19,.22,14,1,!0),"#ffd02e",A,0,.55,0,{sx:1.05,sz:1.05});for(let e=0;e<18;e++){let t=e*2.4,i=.4*Math.sqrt(e/18);n.rbox(.13,.75,.13,Math.cos(t)*i,.85+e%4*.07,Math.sin(t)*i,e%3?"#ffd34d":"#f0b429",A,.02,{rz:-Math.cos(t)*.24,rx:Math.sin(t)*.24})}n.blob(.2,.06,1.56,.1,"#fffbe6",fe,{sy:.6})};Cn.graisse=n=>{n.cyl(.5,.54,.62,0,0,0,"#dfe5ec",ze,{seg:18}),n.torus(.545,.045,0,.62,0,"#f6f9fc",ze,{rx:Math.PI/2}),n.geo(new xt(.5,.5,.05,18),"#ffb81f",Me,0,.6,0);for(let e of[-1,1])n.torus(.16,.045,e*.62,.42,0,"#2a2f38",A);for(let e=0;e<6;e++){let t=e*1.05;n.rbox(.12,.55,.12,Math.cos(t)*.24,.52+e%3*.06,Math.sin(t)*.24,e%2?"#ffd34d":"#f0b429",A,.02,{rz:-Math.cos(t)*.3,rx:Math.sin(t)*.3})}n.blob(.13,.2,.5,.52,"#ffb81f",Me,{sy:1.7,sz:.5}),n.blob(.09,.2,.24,.55,"#ffb81f",Me,{sy:1.6,sz:.5}),n.blob(.07,-.12,.5,.54,"#ffb81f",Me,{sy:1.7,sz:.5})};Cn.gaufre=n=>{n.rbox(1.05,.2,1.3,0,0,0,"#d9973f",A,.05);for(let e=0;e<4;e++)for(let t=0;t<5;t++)n.box(.17,.02,.18,-.37+e*.247,.19,-.5+t*.25,"#a8651f",A);n.blob(.3,0,.32,0,"#fffdf6",fe,{d:2,sy:.7}),n.blob(.18,0,.52,0,"#fffdf6",fe,{sy:.9}),n.ball(.1,.05,.7,0,"#d9262a",fe)};Cn.roadstar=n=>{let e=[[0,1.5],[.12,1.36],[.27,1],[.31,.6],[.28,.2],[.2,.1],[0,.1]].map(t=>new ce(t[0],t[1]));n.geo(new ma(e,14),"#f4f6fa",fe,0,0,0),n.geo(new rn(.2,.42,14),"#e8413a",fe,0,1.42,0),n.ball(.13,0,.92,.22,"#54b4f0",Gt);for(let t=0;t<3;t++){let i=t*2.094;n.box(.05,.5,.36,Math.sin(i)*.38,0,Math.cos(i)*.38,"#e8413a",fe,{ry:i})}n.geo(new rn(.17,.5,10),"#ffb02e",Me,0,-.14,0,{rx:Math.PI})};Cn.praline=n=>{n.rbox(1,.5,.8,0,0,0,"#5b3018",fe,.16),n.rbox(.74,.14,.54,0,.44,0,"#70401f",fe,.07);for(let e=0;e<4;e++)n.box(.84,.05,.06,0,.56,-.24+e*.16,"#f7ecd8",A,{ry:.4});n.ball(.12,0,.66,0,"#b5763d",fe)};Cn.speculoos=n=>{n.rbox(.95,.18,1.35,0,0,0,"#a5642c",A,.05),n.rbox(.72,.06,1.1,0,.16,0,"#bd7a3b",A,.03),n.ball(.17,0,.24,.32,"#8c4f1f",A,{sy:.4}),n.box(.34,.05,.5,0,.21,-.12,"#8c4f1f",A),n.box(.44,.05,.1,0,.21,.12,"#8c4f1f",A)};Cn.pistolet=n=>{n.blob(.5,0,.3,0,"#e2a24a",A,{d:2,sx:1.15,sy:.72,sz:.9}),n.rbox(1.1,.1,.8,0,.2,0,"#f0c0c8",A,.04),n.box(1.14,.05,.84,0,.18,0,"#7ec04b",A),n.box(.7,.03,.05,0,.63,0,"#b87a2c",A),n.geo(h2(.17),"#ff3b4a",Me,0,1,0)};function h2(n){let e=new Rn;return e.moveTo(0,-n*1.1),e.bezierCurveTo(-n*2,n*.2,-n*1.2,n*1.6,0,n*.7),e.bezierCurveTo(n*1.2,n*1.6,n*2,n*.2,0,-n*1.1),new Ki(e,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1})}Cn.mayo=n=>{n.cyl(.36,.36,.74,0,0,0,"#fdf6d8",fe,{seg:14}),n.cyl(.3,.36,.1,0,.7,0,"#fdf6d8",fe,{seg:14}),n.cyl(.33,.33,.17,0,.8,0,"#2f74c4",fe,{seg:14}),n.geo(new xt(.367,.367,.36,14,1,!0),"#ffd02e",A,0,.36,0),n.geo(new xt(.37,.37,.07,14,1,!0),"#d9352b",A,0,.36,0)};Cn.croissant=n=>{for(let e=-4;e<=4;e++){let t=e*.3;n.blob(.3-Math.abs(e)*.042,Math.sin(t)*.62,.34+Math.abs(e)*0,.5-Math.cos(t)*.62,e%2?"#d98d35":"#eaa94e",A,{d:1,sy:.95})}};Cn.bretzel=n=>{let e="#a5581f";n.torus(.27,.1,-.25,.72,0,e,fe,{seg2:16}),n.torus(.27,.1,.25,.72,0,e,fe,{seg2:16}),n.torus(.44,.1,0,.5,0,e,fe,{seg2:14,arc:Math.PI,rz:Math.PI});for(let t=0;t<7;t++)n.box(.05,.05,.05,-.42+t*.14,.52+t%3*.2,.1,"#ffffff",A)};Cn.jerrycan=n=>{n.rbox(.75,.95,.34,0,0,0,"#3f9a5d",fe,.07),n.box(.62,.05,.36,0,.45,0,"#2f7a48",A,{rz:.8}),n.box(.62,.05,.36,0,.45,0,"#2f7a48",A,{rz:-.8}),n.box(.42,.07,.1,-.05,1.03,0,"#2f7a48",A),n.cyl(.09,.09,.18,.27,.92,0,"#ffd02e",fe)};Cn.stroopwafel=n=>{n.geo(new xt(.52,.52,.1,18),"#c98638",A,0,.5,.06,{rx:Math.PI/2}),n.geo(new xt(.5,.5,.06,18),"#7a3f12",fe,0,.5,0,{rx:Math.PI/2}),n.geo(new xt(.52,.52,.1,18),"#dba04e",A,0,.5,-.06,{rx:Math.PI/2});for(let e=-2;e<=2;e++){let t=Math.sqrt(.25-(e*.18)**2)*2;n.box(.035,t,.02,e*.18,.5-t/2,.12,"#a5642c",A),n.box(t,.035,.02,0,.5+e*.18,.12,"#a5642c",A)}};Cn.finchantier=n=>{n.box(.1,1,.1,0,0,0,"#c9ced6",ze),n.geo(new xt(.62,.62,.08,20),"#f4f4f0",Me,0,1.4,0,{rx:Math.PI/2}),n.torus(.6,.07,0,1.4,0,"#5b616b",A,{seg2:20});for(let e=0;e<4;e++)n.box(.05,1,.03,-.15+e*.1,.9,.06,"#23262d",A,{rz:-.75})};var en={};en.tree=n=>{n.cyl(.2,.14,1.9,0,0,0,"#6b4a30",A,{seg:7});let e=["#4f9443","#5fa94e","#6fbb59"];[[0,3.1,0,1.5],[-.85,2.5,.3,1.05],[.9,2.6,.2,1.1],[.15,2.5,.9,1],[0,4,-.1,1]].forEach((t,i)=>n.blob(t[3],t[0],t[1],t[2],e[i%3],A,{d:1}))};en.poplar=n=>{n.cyl(.16,.1,1.4,0,0,0,"#6b4a30",A,{seg:6}),n.blob(1,0,4.4,0,"#578f3e",A,{d:2,sx:.85,sy:3.5,sz:.85}),n.blob(.8,.15,3.4,.2,"#69a54a",A,{sy:2.3,sx:.9})};en.fir=n=>{n.cyl(.2,.14,1,0,0,0,"#5a3f2a",A,{seg:6});for(let e=0;e<4;e++)n.geo(new rn(1.55-e*.32,2-e*.16,8),e%2?"#2f6a42":"#38784b",A,0,1.7+e*1.12,0,{ry:e*.5})};en.bush=n=>{n.blob(.7,0,.42,0,"#5a9a45",A,{d:1,sy:.8}),n.blob(.5,.6,.34,.1,"#6cae52",A,{sy:.85}),n.blob(.45,-.55,.3,.15,"#4f8c3e",A,{sy:.9})};en.house=n=>{n.box(6.4,4.6,5.6,0,0,0,Nt,fe);for(let e=0;e<5;e++)for(let t of[-1,1])n.box(.3,.62,5.6-e*1.12,t*3.05,4.6+e*.62,0,Nt,fe);n.geo(f2(6.1,2.9,5.7),"#5a5f6b",A,0,4.6,0),n.box(.7,1.5,.7,1.7,6.4,.8,"#a34a34",A),n.box(.8,.12,.8,1.7,7.9,.8,"#c9ced6",A);for(let e of[-1,1])for(let t of[1,3])for(let i of[-1.9,1.9])n.box(1.05,1.2,.08,i,t,e*2.82,"#f4f1e8",A),n.box(.85,1,.1,i,t+.1,e*2.83,"#ffdf9a",Me);n.box(1.1,2.1,.1,0,0,2.83,"#2f5f4a",A),n.box(.1,1.4,1.2,-3.22,2.7,0,"#f4f1e8",A),n.box(.12,1.2,1,-3.23,2.8,0,"#ffdf9a",Me),n.box(6.5,.25,5.7,0,0,0,"#8d8a86",A)};function f2(n,e,t){let i=new Rn;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(0,e),i.closePath();let s=new Ki(i,{depth:n,bevelEnabled:!1});return s.translate(0,0,-n/2),s.rotateY(Math.PI/2),s}en.tower=n=>{n.box(1,1,1,0,0,0,"#c6ccd8",A);let e=9;for(let t=0;t<e;t++)for(let i=0;i<5;i++){let s=(i*7+t*5)%4===0;n.box(.13,.062,1.012,-.38+i*.19,.05+t*.105,0,s?"#ffdf9a":"#5b7391",s?Me:Gt),n.box(1.012,.062,.13,0,.05+t*.105,-.38+i*.19,(i*3+t)%4===0?"#ffdf9a":"#5b7391",(i*3+t)%4===0?Me:Gt)}};en.frit=n=>{n.rbox(4.6,2.6,2.6,0,.35,0,"#d9352b",fe,.08),n.box(4.7,.35,2.7,0,0,0,"#6a6f7a",A);for(let t of[1.32]){n.box(3.4,1.1,.06,0,1.45,t,"#ffe9b0",Me),n.box(3.6,.1,.5,0,1.4,t+.2,"#f4f1e8",A);for(let i=0;i<9;i++)n.box(.42,.05,1,-1.7+i*.42,2.75,t+.4,i%2?"#f7f3ea":"#ffd02e",A,{rx:.42});n.rbox(.3,.5,.25,-.6,1.5,t-.1,"#f4f4f0",A,.05),n.ball(.17,-.6,2.15,t-.08,"#e7b48f",A),n.box(.3,.12,.3,-.6,2.27,t-.08,"#ffffff",A)}let e=new is;Cn.frite(e),Rr(n,e,0,2.95,0,0,0,1.7)};en.cow=n=>{n.rbox(2,1.05,.85,0,.75,0,"#f4f4f2",A,.26),n.blob(.45,.85,1.35,0,"#e4e8ee",A,{d:1}),n.blob(.36,-.4,1.45,.28,"#9aa7ba",A,{sy:.6}),n.blob(.3,.35,1.2,.4,"#8593aa",A,{sz:.3}),n.rbox(.62,.42,.4,-1.3,1.3,0,"#f4f4f2",A,.12),n.box(.18,.28,.36,-1.64,1.33,0,"#e9a5a0",A);for(let e of[-1,1]){for(let t of[-.72,.72])n.box(.2,.8,.2,t,0,e*.27,"#d9dde3",A);n.box(.1,.1,.26,-1.1,1.62,e*.3,"#9aa7ba",A)}n.box(.06,.7,.06,1.03,.8,0,"#9aa7ba",A)};en.hay=n=>{n.geo(new xt(.85,.85,1.3,14),"#dfb547",A,0,.85,0,{rz:Math.PI/2});for(let e of[-1,1])for(let t=1;t<4;t++)n.torus(.2*t+.06,.03,e*.66,.85,0,"#b88c2c",A,{ry:Math.PI/2,seg:4,seg2:12})};en.pylon=n=>{let e="#aab2bd";for(let t of[-1,1])for(let i of[-1,1])Zt(n,t*1.7,0,i*1.7,t*.35,17,i*.35,.18,e,ze);for(let t=0;t<5;t++){let i=2.5+t*3,s=1.7-i/17*1.35;n.box(s*2,.14,.14,0,i,s,e,ze),n.box(s*2,.14,.14,0,i,-s,e,ze)}n.box(.6,5,.6,0,17,0,e,ze);for(let t of[14.5,18,21.4])n.box(9-(t-14)*.4,.22,.3,0,t,0,e,ze)};en.turbine=n=>{n.cyl(.75,.4,26,0,0,0,"#f2f4f6",A,{seg:10}),n.rbox(1.2,1.2,3,0,25.7,-.4,"#f2f4f6",A,.3)};en.blades=n=>{for(let e=0;e<3;e++){let t=e*Math.PI*2/3;n.geo(new xt(.08,.55,11,5),"#f7f9fa",A,-Math.sin(t)*5.7,Math.cos(t)*5.7,0,{rz:t,sz:.28})}n.ball(.7,0,0,.1,"#e3e6ea",A)};en.windmill=n=>{n.cyl(2.5,1.7,7.4,0,0,0,"#b0603e",A,{seg:10}),n.cyl(2.9,2.9,.25,0,2.6,0,"#e8e2d2",A,{seg:10}),n.blob(1.85,0,7.6,0,"#4a4440",A,{d:1,sy:.85}),n.box(1,2,.2,0,0,2.35,"#e8e2d2",A);for(let e of[-1,1])n.box(.6,.8,.2,e*.8,4.4,1.95,"#ffdf9a",Me)};en.sails=n=>{for(let e=0;e<4;e++){let t=e*Math.PI/2+.3,i=Math.cos(t),s=Math.sin(t);n.geo(new jn(.18,6.4,.12),"#6b5338",A,-s*3.2,i*3.2,0,{rz:t}),n.geo(new jn(1.15,5,.06),"#f4efe2",A,-s*3.6+i*.62,i*3.6+s*.62,0,{rz:t})}};en.lamp=n=>{n.cyl(.14,.09,9.6,0,0,0,"#9aa3ae",ze,{seg:8});for(let e of[-1,1])Zt(n,0,9.4,0,e*2.4,10.1,0,.1,"#9aa3ae",ze),n.rbox(.9,.14,.34,e*2.6,10.02,0,"#8d949e",ze,.05),n.box(.7,.05,.26,e*2.6,9.98,0,"#ffd9a0",Me)};en.post=n=>{n.box(.1,.78,.12,0,0,0,"#a4abb5",ze),n.box(.05,.09,.1,-.06,.5,.03,ys,Me)};en.km=n=>{n.box(.12,.95,.16,0,0,0,"#f4f4f0",A),n.box(.13,.16,.17,0,.66,0,"#e03a26",Me)};en.aire=n=>{n.box(9,.06,7,0,0,0,"#a5a39d",A),n.box(2.2,.1,.9,0,.74,0,"#a5763d",A);for(let t of[-1,1])n.box(2.2,.09,.35,0,.42,t*.85,"#a5763d",A),n.box(.12,.72,.7,t*.85,0,0,"#7a5530",A);n.box(.14,.5,.35,-.12,0,.55,"#3a4a6a",A),n.rbox(.42,.56,.28,-.02,.5,.85,"#6a7f8f",A,.08),n.ball(.16,-.02,1.22,.82,"#e7b48f",A),n.ball(.17,-.02,1.28,.86,"#7a4a26",A,{sy:.7}),n.cyl(.045,.045,.16,.26,1.02,.55,"#e8413a",fe),n.rbox(.6,1,.5,3.4,0,1.6,"#3f7f55",A,.06),n.box(.12,2.8,.12,-3.6,0,2.8,"#c9ced6",ze),n.box(1.2,1.2,.08,-3.6,2.4,2.8,"#2f6fd0",A),n.box(.12,.7,.02,-3.75,2.65,2.86,"#ffffff",Me),n.box(.5,.1,.02,-3.55,2.95,2.86,"#ffffff",Me);let e=new is;en.tree(e),Rr(n,e,3,0,-2.4,0,0,1.1)};en.bale=en.hay;var En={},Xd=(n,e,t=.8)=>{for(let i of[-1,1])n.box(.2,t,.24,i*.14,0,0,e,A)};En.manneken=n=>{n.cyl(.7,.6,.9,0,0,0,"#b9b3a6",A);let e=.9;for(let t of[-1,1])n.box(.18,.7,.2,t*.13,e,0,"#c9a052",ze);n.rbox(.5,.62,.34,0,e+.66,0,"#c22f3a",fe,.1),n.ball(.26,0,e+1.52,0,"#c9a052",ze),n.ball(.28,0,e+1.6,-.04,"#a37c36",ze,{sy:.8}),n.box(.5,.06,.4,0,e+.7,0,"#ffd02e",fe),n.box(.12,.5,.12,.32,e+.75,.05,"#c22f3a",fe,{rz:.5}),n.box(.12,.5,.12,-.32,e+.75,.05,"#c22f3a",fe,{rz:-.5}),n.geo(new rn(.26,.3,8),"#c22f3a",fe,0,e+1.95,0)};En.gilles=n=>{Xd(n,"#e8b53a",.7),n.blob(.52,0,1.15,0,"#f2c23a",A,{d:1,sy:1.05});for(let e=0;e<7;e++)n.box(.12,.16,.03,Math.sin(e*2.1)*.32,.85+e%4*.2,.46,e%3===0?"#1d2027":e%3===1?"#d9352b":"#f7f3ea",A,{rz:e});n.cyl(.5,.3,.1,0,1.6,0,"#f7f3ea",A),n.ball(.22,0,1.85,0,"#f0c9a4",A),n.box(.3,.05,.02,0,1.88,.21,"#2f7a48",A),n.box(.2,.03,.02,0,1.77,.21,"#c27a2a",A),n.cyl(.26,.3,.24,0,1.98,0,"#f7f3ea",A);for(let e=0;e<9;e++){let t=e/9*Math.PI*2;n.blob(.28,Math.cos(t)*.4,2.62+e%2*.12,Math.sin(t)*.3,e%2?"#ffffff":"#f3efe6",A,{sy:1.7})}n.blob(.36,0,2.95,0,"#ffffff",A,{sy:1.3}),n.box(.12,.5,.12,.55,1,.1,"#f2c23a",A,{rz:.8}),n.ball(.13,.8,1.02,.15,"#ff8a1f",fe),n.box(.12,.5,.12,-.55,1,.1,"#f2c23a",A,{rz:-.8}),n.cyl(.17,.2,.3,-.78,.85,.1,"#b5763d",A)};En.giants=n=>{for(let[e,t,i,s]of[[-.75,"#2f5fae","#ffd02e",1],[.75,"#a02f4a","#f4f1e8",.92]]){n.geo(new xt(.42,.68,1.9*s,10),t,A,e,.95*s,0),n.box(1.2,.14,.06,e,.5,.58,i,A),n.rbox(.95,.75,.5,e,1.85*s,0,t,A,.14),n.box(.7,.12,.52,e,2.1*s,0,i,A),n.ball(.36,e,3*s,0,"#eab892",A,{sy:1.1});for(let r of[-1,1])n.ball(.05,e+r*.13,3.06*s,.32,"#14161a",A),n.box(.18,.8,.18,e+r*.52,1.75*s,.1,t,A,{rz:r*.25});n.box(.18,.04,.03,e,2.86*s,.33,"#a5342f",A)}n.cyl(.3,.36,.36,-.75,3.28,0,"#c9ced6",ze),n.geo(new rn(.12,.4,6),"#d9352b",A,-.75,3.82,0),n.blob(.4,.75,2.98,-.1,"#7a4a26",A,{sy:1.05}),n.ball(.36,.75,2.79,.05,"#eab892",A,{sy:1.05}),n.torus(.3,.05,.75,3.08,0,"#ffd02e",ze,{rx:Math.PI/2})};En.dragon=n=>{let e="#3f8f45",t="#5bb25a";for(let i=0;i<7;i++)n.blob(.75-Math.abs(i-3)*.09,-2.4+i*.82,1.05+Math.sin(i*.9)*.14,0,i%2?e:t,A,{d:1});for(let i=0;i<6;i++)n.geo(new rn(.2,.5,4),"#d9352b",A,-2+i*.8,1.95,0);n.blob(.6,3.3,1.7,0,t,A,{sx:1.25}),n.rbox(.9,.28,.6,4,1.5,0,e,A,.1),n.rbox(.8,.16,.5,3.95,1.24,0,"#d9352b",A,.06);for(let i of[-1,1]){n.ball(.16,3.5,2.1,i*.32,"#ffffff",A),n.ball(.08,3.62,2.13,i*.38,"#14161a",A),n.geo(new rn(.1,.4,5),"#ffd02e",A,3.1,2.3,i*.25);for(let s=0;s<3;s++)n.box(.22,.8,.24,-1.6+s*1.5,0,i*.35,"#f4f4f0",A)}Zt(n,-2.9,1.1,0,-6.2,2.2,0,.3,e,A),n.blob(.3,-6.3,2.25,0,"#e8d28a",A,{sx:1.6})};En.tchantches=n=>{Xd(n,"#6a6f7a",.8);for(let e of[-1,1])for(let t=0;t<2;t++)n.box(.05,.8,.25,e*.14+(t-.5)*.1,0,0,"#d9dde3",A);n.rbox(.72,.85,.42,0,.78,0,"#2f5fae",A,.12),n.box(.5,.24,.44,0,1.42,.01,"#d9352b",A);for(let e=0;e<4;e++)n.ball(.03,-.15+e*.1,1.52,.235,"#ffffff",A);n.ball(.33,0,1.98,0,"#eab892",A),n.blob(.12,0,1.94,.36,"#d9423f",A);for(let e of[-1,1])n.ball(.045,e*.13,2.04,.29,"#14161a",A),n.box(.16,.7,.16,e*.45,.8,0,"#2f5fae",A,{rz:e*.35});n.cyl(.34,.3,.26,0,2.18,0,"#1b1d22",A),n.cyl(.36,.36,.05,0,2.18,.06,"#1b1d22",A),n.box(.03,1.4,.03,0,2.4,0,"#c9ced6",ze)};En.moussis=n=>{n.geo(new rn(.72,2,12),"#ffffff",A,0,1,0),n.rbox(.75,.7,.45,0,1,0,"#ffffff",A,.16),n.ball(.3,0,1.95,0,"#ffffff",A),n.ball(.24,0,1.94,.1,"#f0c9a4",A),n.geo(new rn(.085,.85,8),"#e0322a",fe,0,1.94,.7,{rx:Math.PI/2});for(let e of[-1,1])n.ball(.045,e*.1,2.02,.32,"#14161a",A),n.box(.2,.75,.2,e*.52,1.05,.05,"#ffffff",A,{rz:e*.9});n.ball(.36,0,2.02,-.1,"#ffffff",A),n.torus(.27,.07,0,1.96,.13,"#ffffff",A),n.blob(.2,.95,1.75,.05,"#d9dde3",A,{sy:1.4})};En.stilts=n=>{for(let[e,t,i]of[[-.6,"#ffd02e","#1d2027"],[.65,"#d9352b","#f7f3ea"]]){for(let s of[-1,1])n.box(.09,2.1,.09,e+s*.16,0,0,"#c8955a",A),n.box(.16,.7,.18,e+s*.13,1.5,0,"#f7f3ea",A);n.rbox(.5,.62,.3,e,2.15,0,t,A,.08),n.box(.51,.12,.31,e,2.3,0,i,A),n.ball(.18,e,2.96,0,"#eab892",A),n.cyl(.2,.2,.1,e,3.04,0,i,A),n.box(.13,.55,.13,e-.33,2.3,.06,t,A,{rz:-.7}),n.box(.13,.55,.13,e+.33,2.3,.06,t,A,{rz:.7})}};En.brabo=n=>{n.blob(.9,0,.3,0,"#8a8f86",A,{sy:.7});let e="#4f8f80";for(let t of[-1,1])n.box(.2,.85,.24,t*.18,.85,t*.08,e,fe,{rz:t*.12});n.rbox(.52,.7,.32,0,1.62,0,e,fe,.1),n.ball(.21,0,2.52,0,e,fe),n.box(.14,.7,.14,.42,2.05,-.05,e,fe,{rz:-.9}),n.box(.14,.6,.14,-.38,1.8,0,e,fe,{rz:-.8}),n.rbox(.34,.16,.34,.85,2.7,-.05,"#d9a14a",fe,.05);for(let t=0;t<4;t++)n.box(.06,.28,.08,.72+t*.09,2.84,-.05,"#d9a14a",fe);n.geo(new rn(.23,.2,8),e,fe,0,2.74,0)};En.fan=n=>{Xd(n,"#2b3a55",.75),n.rbox(.46,.62,.28,0,.74,0,Nt,fe,.08),n.ball(.17,0,1.55,0,"#eab892",A),n.ball(.18,0,1.6,-.03,"#5b3a22",A,{sy:.85});for(let e of[-1,1])n.box(.12,.55,.12,e*.32,1.2,0,Nt,fe,{rz:-e*.5})};var Ar="#f3b51c";En.boss=n=>{for(let e of[-1,1]){n.rbox(1.15,1.5,7.2,e*2.45,0,-3.8,"#22252c",A,.3);for(let t=0;t<6;t++)n.geo(new xt(.52,.52,.16,12),"#7d8590",ze,e*3.05,.75,-1-t*1.12,{rz:Math.PI/2});for(let t=0;t<12;t++)n.box(1.18,.1,.3,e*2.45,1.48,-.6-t*.58,"#363b45",A)}n.rbox(5.4,1.7,5.4,0,1.55,-3.7,Ar,fe,.2),n.rbox(4.2,1.6,3.6,0,3.2,-4,Ar,fe,.2);for(let e=0;e<12;e++)n.box(.44,.5,.05,-2.42+e*.44,1.75,-.96,e%2?"#1d2027":"#f7f7f4",A,{rz:0});n.rbox(2.4,1.3,2,-.7,4.7,-3.6,"#23262d",Gt,.15),n.rbox(2.7,.22,2.3,-.7,6,-3.6,Ar,fe,.08);for(let e of[-1,1])n.geo(new xt(.5,.5,.2,16),"#23262d",A,e*1.15,3.85,-2.2,{rx:Math.PI/2}),n.box(1.15,.24,.24,e*1.15,4.28,-2.12,"#23262d",A,{rz:e*.38});n.rbox(3,.62,.12,0,2.55,-.98,"#23262d",A,.05);for(let e=0;e<7;e++)n.geo(new rn(.17,.36,4),"#f4f4f0",A,-1.2+e*.4,2.98,-.92,{rx:Math.PI,ry:Math.PI/4});for(let e=0;e<6;e++)n.geo(new rn(.17,.34,4),"#f4f4f0",A,-1+e*.4,2.72,-.92,{ry:Math.PI/4});for(let e of[-1,1])n.cyl(.2,.2,1.7,e*1.7,4.7,-5.3,"#4a505c",ze),n.rbox(.5,.42,.5,e*2.2,3.3,-1.6,ys,Me,.12)};En.bosseye=n=>{n.geo(new xt(.42,.42,.1,16),Nt,Me,0,0,0,{rx:Math.PI/2})};En.bossarm=n=>{n.ball(.55,0,0,0,"#5b616b",ze),Zt(n,0,0,0,0,2.6,-1.6,.85,Ar,fe),Zt(n,.2,0,0,.2,2.6,-1.6,.85,Ar,fe),Zt(n,-.2,0,0,-.2,2.6,-1.6,.85,Ar,fe),n.ball(.45,0,2.6,-1.6,"#5b616b",ze);for(let e of[-.14,0,.14])Zt(n,e,2.6,-1.6,e,.9,1.4,.6,Ar,fe);n.rbox(1.5,.9,.8,0,.1,1.5,"#5b616b",ze,.12);for(let e=0;e<5;e++)n.geo(new rn(.12,.4,4),"#c9ced6",ze,-.6+e*.3,-.05,1.75,{rx:Math.PI})};En.guyset=n=>{n.box(11,.08,6.4,0,-.06,-.4,"#a9a69e",A),n.box(2.3,.09,.84,0,.72,.12,"#b07f45",A);for(let t=0;t<4;t++)n.box(2.3,.012,.015,0,.808,-.2+t*.21,"#7a5530",A);for(let t of[-.66,.9])n.box(2.3,.08,.34,0,.4,t,"#b07f45",A);for(let t of[-.85,.85])Zt(n,t,0,-.66,t,.72,.1,.12,"#7a5530",A),Zt(n,t,0,.9,t,.72,.14,.12,"#7a5530",A),n.box(.1,.08,1.7,t,.34,.12,"#7a5530",A);n.rbox(.62,1.05,.55,2.5,0,-.9,"#3f7f55",A,.07),n.box(.4,.12,.03,2.5,.72,-.61,"#14161a",A),n.box(.09,2.9,.09,-2.5,0,-1.4,"#c9ced6",ze),n.rbox(.95,.95,.07,-2.5,2.25,-1.36,"#0b53b0",A,.03),n.box(.12,.58,.02,-2.62,2.43,-1.31,"#ffffff",Me),n.torus(.13,.05,-2.5,2.86,-1.31,"#ffffff",Me,{seg2:16});let e=new is;Cn.frite(e),Rr(n,e,.55,.8,.14,.4,0,.34),n.cyl(.045,.045,.15,-.62,.81,.02,"#c8102e",fe,{rz:1.5})};En.guybody=n=>{for(let e of[-1,1])Zt(n,e*.13,.53,-.05,e*.15,.53,.4,.19,"#2e4f9a",A),n.rbox(.17,.2,.5,e*.14,.43,.17,"#2e4f9a",A,.05),n.rbox(.15,.5,.17,e*.15,.03,.4,"#2e4f9a",A,.05),n.box(.02,.5,.03,e*.23,.03,.4,"#ffffff",A),n.rbox(.15,.11,.3,e*.15,-.02,.46,"#f2f2ee",A,.04);n.blob(.3,0,.76,.04,"#f7f5ee",A,{d:2,sy:1.05,sz:.95}),n.rbox(.5,.42,.28,0,.82,-.02,"#f7f5ee",A,.1),n.ball(.1,0,1.2,0,"#e9b98f",A);for(let e of[-1,1])n.ball(.1,e*.27,1.14,-.01,"#e9b98f",A)};En.guyhead=n=>{n.ball(.185,0,.17,.02,"#e9b98f",A,{seg:14,seg2:10}),n.ball(.2,0,.22,-.03,"#3b2a20",A,{sy:.78}),n.ball(.05,0,.15,.2,"#e2a27a",A),n.rbox(.2,.05,.06,0,.075,.18,"#3b2a20",A,.02);for(let e of[-1,1])n.ball(.024,e*.07,.2,.185,"#14161a",A),n.box(.075,.018,.03,e*.07,.245,.185,"#3b2a20",A,{rz:e*-.15}),n.ball(.045,e*.185,.16,0,"#e2a27a",A)};En.limb=n=>n.geo(new xt(.052,.064,1,9),"#e9b98f",A,0,.5,0);En.can=n=>{n.cyl(.062,.062,.2,0,0,0,"#c8102e",fe,{seg:14}),n.geo(new xt(.063,.063,.07,14,1,!0),"#ffffff",fe,0,.1,0);for(let e of[0,.195])n.cyl(.058,.058,.012,0,e,0,"#d4a531",ze,{seg:14})};var qd={...Ht,...wn,...Cn,...en,...En},Gd={};function $d(n){if(!Gd[n]){let e=new is;qd[n](e),Gd[n]=e.build()}return Gd[n]}var Yd={gaufre:1,speculoos:1.15,praline:.6,croissant:-.1},yg={cub:1,frite:.95,gaufre:.95,roadstar:.95,praline:1,speculoos:.95,pistolet:1,mayo:1.15,graisse:1,croissant:1,bretzel:1,jerrycan:1,stroopwafel:1.15,finchantier:1};var fh=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},ss=(n,e)=>{let t=parseInt(n.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`},hh=1,Qn=()=>(hh=hh*16807%2147483647)/2147483647,Ni=4096,nl=768,dh=.84;function Mg(n,e){n=n||fh(Ni,nl);let t=n.getContext("2d"),i=cs[e],s=nl*dh;hh=7;let r=t.createLinearGradient(0,0,0,s);if(i.g.forEach((o,l)=>r.addColorStop([.12,.5,.82,1][l],o)),t.fillStyle=r,t.fillRect(0,0,Ni,s+1),t.fillStyle=i.haze,t.fillRect(0,s,Ni,nl-s),i.stars)for(let o=0;o<900;o++){t.fillStyle=`rgba(255,255,255,${.25+Qn()*.75})`;let l=Qn()<.06?1.6:.8;t.fillRect(Qn()*Ni,Math.pow(Qn(),1.3)*s*.92,l,l)}if(i.sun){let o=Ni*(.5+(i.sun.x-.5)*.13),l=s*(.36+i.sun.y*.62),c=i.sun.r*.9,f=t.createRadialGradient(o,l,c*.6,o,l,c*11);if(f.addColorStop(0,ss(i.sun.h,.85)),f.addColorStop(.25,ss(i.sun.h,.35)),f.addColorStop(1,ss(i.sun.h,0)),t.fillStyle=f,t.fillRect(o-c*11,0,c*22,s),t.fillStyle=i.sun.c,t.beginPath(),t.arc(o,l,c,0,7),t.fill(),i.sun.moon){t.fillStyle="rgba(150,160,190,.35)";for(let[p,d,h]of[[-.3,-.2,.22],[.25,.1,.16],[-.05,.4,.13]])t.beginPath(),t.arc(o+p*c,l+d*c,h*c,0,7),t.fill()}}let a=i.rain?70:i.stars?16:34;for(let o=0;o<a;o++){let l=s*(i.rain?.06+Qn()*.8:.26+Qn()*.64),c=(170+Qn()*330)*(.34+(1-l/s)*.95)*(i.rain?1.7:1),f=Qn()*Ni,p=Qn()*1e6|0;for(let d of[0,-Ni,Ni])d2(t,f+d,l,c,i.cloud,p,i.rain||i.stars?.55:.95)}return n}var Ra;function d2(n,e,t,i,s,r,a){if(e<-i||e>Ni+i)return;let o=r+11,l=()=>(o=(o*16807+7)%2147483647)/2147483647,c=i*.2,f=Math.ceil(i*1.5),p=Math.ceil(c*3.6);Ra=Ra||fh(8,8),Ra.width=f,Ra.height=p;let d=Ra.getContext("2d"),h=f/2,v=p*.72,_=(b,w,g,S,E)=>{let C=d.createRadialGradient(b,w,g*.35,b,w,g);C.addColorStop(0,ss(S,E)),C.addColorStop(.6,ss(S,E*.8)),C.addColorStop(1,ss(S,0)),d.fillStyle=C,d.beginPath(),d.ellipse(b,w,g*1.25,g,0,0,7),d.fill()},x=[];for(let b=0;b<30;b++){let w=l()*2-1,g=1-w*w;x.push([h+w*i*.5,v-g*c*(.1+l()*1.15),c*(.22+g*.46)*(.7+l()*.6)])}for(let b of x)_(b[0],b[1],b[2],s[0],1);d.globalCompositeOperation="source-atop";let m=d.createLinearGradient(0,v-c*1.1,0,v+c*.35);m.addColorStop(0,ss(s[1],0)),m.addColorStop(1,ss(s[1],1)),d.fillStyle=m,d.fillRect(0,0,f,p);for(let b of x.slice(0,14))_(b[0]-b[2]*.2,b[1]-b[2]*.45,b[2]*.75,s[0],.55);d.globalCompositeOperation="source-over",n.globalAlpha=a,n.drawImage(Ra,e-h,t-v),n.globalAlpha=1}var Li=4096,il=256;function Sg(n,e,t){n=n||fh(Li,il);let i=n.getContext("2d"),s=cs[t],[r,a]=s.sil,o=il;i.clearRect(0,0,Li,il),hh=21;let l=s.lights>.4,c={bxl:.35,mons:.5,val:.55,liege:1,ard:1.35,anv:.12}[e],f=(b,w,g,S)=>{i.fillStyle=g,i.beginPath(),i.moveTo(0,o);for(let E=0;E<=Li;E+=8){let C=E/Li*Math.PI*2;i.lineTo(E,o-b-w*(.5+.28*Math.sin(C*S+1)+.16*Math.sin(C*(S*2+1)+2)+.08*Math.sin(C*(S*5)+4)))}i.lineTo(Li,o),i.fill()};f(12,74*c,r,5);let p=(b,w,g)=>{i.fillStyle=w,i.beginPath(),g.forEach((S,E)=>E?i.lineTo(b+S[0],o-S[1]):i.moveTo(b+S[0],o-S[1])),i.closePath(),i.fill()},d=(b,w,g,S,E=0)=>{i.fillStyle=S,i.fillRect(b,o-E-g,w,g)},h=(b,w,g,S)=>{if(l){i.fillStyle="rgba(255,214,140,.8)";for(let E=b+4;E<b+w-4;E+=8)for(let C=g;C<S;C+=9)Qn()<.4&&i.fillRect(E,o-C,3,4)}},v=(b,w,g,S,E)=>{for(let C=0;C<b;C++){let M=18+Qn()*34,R=w+Qn()*(g-w),P=Qn()*Li;d(P,M,R,S),E||p(P,S,[[0,R],[M/2,R+10],[M,R]]),h(P,M,12,R-4)}},_=(b,w,g)=>{for(let S=0;S<b;S++){let E=Qn()*Li,C=14+Qn()*18;g?p(E,w,[[-7,0],[0,C*1.7],[7,0]]):(i.fillStyle=w,i.beginPath(),i.ellipse(E,o-C*.6,13,C*.6,0,0,7),i.fill())}},x=(b,w)=>{for(let g of[0,.5])w((b+g)%1*Li)};if(e==="bxl")v(90,22,58,r),v(26,60,118,a,!0),v(80,14,34,a),x(.235,b=>{d(b,26,118,a),d(b+4,18,128,a),h(b,26,16,116)}),x(.262,b=>{d(b,30,92,a),h(b,30,16,90)}),x(.21,b=>{d(b-46,92,40,a);for(let w of[-30,0,30])i.clearRect(b+w-9,o-30,18,30),i.fillStyle=a;for(let w of[-30,0,30])i.save(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(b+w,o-30,9,Math.PI,0),i.fill(),i.restore();d(b-46,92,12,a,40),d(b-12,24,12,a,52),p(b,a,[[-9,62],[-4,74],[4,74],[9,62]])}),x(.29,b=>{d(b-40,80,36,a),d(b-22,44,24,a,36),i.fillStyle=a,i.beginPath(),i.ellipse(b,o-60,19,24,0,Math.PI,0),i.fill(),d(b-2,4,20,a,80)}),x(.18,b=>{d(b-8,16,78,a),p(b,a,[[-9,78],[0,124],[9,78]]),d(b-30,60,26,a)});else if(e==="mons"||e==="val"){for(let b of[.13,.16,.39])x(b,w=>{i.fillStyle=r,i.beginPath(),i.moveTo(w-92,o),i.quadraticCurveTo(w-30,o-62,w,o-82),i.quadraticCurveTo(w+34,o-60,w+96,o),i.fill()});v(60,12,30,a),_(120,a),x(.25,b=>{d(b-12,24,86,a),p(b,a,[[-15,86],[-10,100],[-13,108],[0,136],[13,108],[10,100],[15,86]]);for(let w of[-14,14])p(b+w,a,[[-4,84],[0,104],[4,84]])}),e==="mons"?x(.29,b=>{d(b-40,80,38,a),p(b,a,[[-42,38],[-30,58],[30,58],[42,38]]);for(let w=-3;w<=3;w++)p(b+w*12,a,[[-3,40],[0,66],[3,40]])}):x(.31,b=>{p(b,a,[[-16,0],[-7,74],[7,74],[16,0]]),d(b-14,28,6,a,74),i.strokeStyle=a,i.lineWidth=3,i.beginPath(),i.arc(b,o-86,9,0,7),i.stroke()})}else if(e==="liege")f(6,60,a,7),v(90,16,44,a),v(10,70,96,a,!0),x(.25,b=>{for(let w=0;w<26;w++)d(b-30+w*2.4,3,20+w*3.2,a)}),x(.3,b=>{d(b-9,18,84,a),p(b,a,[[-11,84],[0,118],[11,84]]),d(b+14,40,34,a)}),x(.2,b=>{i.strokeStyle=a,i.lineWidth=4;for(let w=0;w<9;w++)i.beginPath(),i.ellipse(b,o-6,88-w*3,52-w*4,0,Math.PI,0),i.stroke()}),x(.41,b=>{d(b,14,100,a),d(b+22,12,84,a),p(b+60,a,[[-18,0],[-9,60],[9,60],[18,0]])});else if(e==="ard")_(420,a,!0),x(.27,b=>{p(b,a,[[-90,0],[-52,48],[52,48],[90,0]]),d(b-40,80,26,a,46);for(let w of[-40,-8,30])d(b+w-8,17,48,a,46),p(b+w,a,[[-11,94],[0,122],[11,94]]);h(b-38,76,52,78)});else{v(100,12,32,a),_(60,a),x(.24,b=>{d(b-9,18,96,a),p(b,a,[[-9,96],[-5,124],[0,158],[5,124],[9,96]]),d(b-9,80,40,a),p(b+30,a,[[-40,40],[-34,56],[34,56],[40,40]]),d(b+24,8,62,a),h(b-8,16,20,94)});for(let b of[.31,.335,.36,.39])x(b,w=>{i.strokeStyle=a,i.lineWidth=4;let g=(S,E,C,M)=>{i.beginPath(),i.moveTo(w+S,o-E),i.lineTo(w+C,o-M),i.stroke()};g(-12,0,-12,56),g(12,0,12,56),g(-50,56,34,56),g(12,56,6,82),g(6,82,-46,57),g(6,82,32,57)});x(.19,b=>{d(b-24,48,70,a),d(b-14,28,24,a,70),h(b-24,48,14,68)})}let m=i.createLinearGradient(0,o*.45,0,o);return m.addColorStop(0,ss(s.haze,0)),m.addColorStop(1,ss(s.haze,.85)),i.globalCompositeOperation="source-atop",i.fillStyle=m,i.fillRect(0,0,Li,o),i.globalCompositeOperation="source-over",n}var p2='"Overpass", "Arial Narrow", Arial, sans-serif';function tl(n,e,t,i,s=800){do n.font=`${s} ${i}px ${p2}`,i-=2;while(n.measureText(e).width>t&&i>12);return i+2}function Ca(n,e,t,i,s,r){n.beginPath(),n.roundRect(e,t,i,s,r)}function wg(n){let e=fh(1024,n.kind==="border"?448:288),t=e.getContext("2d"),i=e.width,s=e.height;if(t.textBaseline="middle",n.kind==="vms"){t.fillStyle="#0c0e13",Ca(t,0,0,i,s,18),t.fill(),t.strokeStyle="#4b515d",t.lineWidth=10,t.stroke(),t.textAlign="center",t.fillStyle="#ffb52e",t.shadowColor="#ff9a1f",t.shadowBlur=14,n.lines.forEach((a,o)=>{let l=s*(n.lines.length===1?.5:.3+o*.4);tl(t,a,i-110,92,800),t.fillText(a,i/2,l+6)}),t.shadowBlur=0,t.fillStyle="rgba(12,14,19,.34)";for(let a=0;a<i;a+=7)t.fillRect(a,0,2,s);for(let a=0;a<s;a+=7)t.fillRect(0,a,i,2)}else if(n.kind==="border"){t.fillStyle="#0a3fa0",Ca(t,0,0,i,s,26),t.fill(),t.strokeStyle="#fff",t.lineWidth=10,Ca(t,14,14,i-28,s-28,18),t.stroke(),t.fillStyle="#ffd42a";for(let a=0;a<12;a++){let o=a/12*Math.PI*2,l=i/2+Math.sin(o)*380,c=s/2-Math.cos(o)*158;t.beginPath();for(let f=0;f<10;f++){let p=f/10*Math.PI*2-Math.PI/2,d=f%2?11:26;t.lineTo(l+Math.cos(p)*d,c+Math.sin(p)*d)}t.fill()}t.fillStyle="#fff",t.textAlign="center",tl(t,n.lines[0],620,118,900),t.fillText(n.lines[0],i/2,s/2+8)}else{t.fillStyle=n.green?"#0d7a4a":"#0b53b0",Ca(t,0,0,i,s,22),t.fill(),t.strokeStyle="#fff",t.lineWidth=9,Ca(t,12,12,i-24,s-24,15),t.stroke(),n.route&&(t.fillStyle=n.ring?"#fff":"#0d8a4c",Ca(t,44,42,150,74,12),t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),t.fillStyle=n.ring?"#14161a":"#fff",t.textAlign="center",tl(t,n.route,130,56,900),t.fillText(n.route,119,82)),t.fillStyle="#fff",t.textAlign="left";let a=n.route?224:56,o=n.km?210:50;n.lines.forEach((l,c)=>{tl(t,l,i-a-o,n.lines.length>1?88:108,800),t.fillText(l,a,s*(n.lines.length===1?.52:.3+c*.42))}),n.km&&(t.textAlign="right",tl(t,String(n.km),170,96,800),t.fillText(String(n.km),i-48,s*.53))}let r=new Ri(e);return r.colorSpace=Qt,r.anisotropy=4,r}var Di={};Di.gantry=n=>{let e="#8f98a5";for(let t of[-8.6,8.4])n.rbox(.42,8.6,.42,t,0,0,e,ze,.06),n.box(1,.5,1,t,0,0,"#b9b5ac",A);for(let t of[7.5,8.5])for(let i of[-.32,.32])n.box(17.2,.12,.12,-.1,t,i,e,ze);for(let t=0;t<12;t++)n.box(1.72,.08,.08,-7.9+t*1.42,8,.32,e,ze,{rz:t%2?.6:-.6});for(let t of[-6.4,6.2])n.box(.5,.16,.5,t,7.3,.5,"#ffe9b8",Me)};Di.signback=n=>n.rbox(9.6,2.9,.16,0,0,0,"#7d8590",A,.05);Di.bridge=n=>{let e="#b5b0a6",t="#9c968b";for(let i=0;i<15;i++)n.box(6,1.05,6.2,-51+i*6,6.5,0,i%2?e:"#b1aca2",A);for(let i of[-3.1,3.1]){for(let s=0;s<12;s++)n.box(6,.45,.22,-45+s*6,7.5,i,"#c9c4b9",A);for(let s=0;s<48;s++)n.box(.07,.85,.07,-47+s*1.5,7.9,i,"#7d8590",ze);for(let s=0;s<12;s++)n.box(6,.07,.09,-45+s*6,8.72,i,"#7d8590",ze)}for(let i of[-8.7,10.2,-23.2]){for(let s of[-2,2])n.cyl(.5,.5,6.6,i,0,s,t,A,{seg:12});n.box(1.3,.5,5.6,i,6.1,0,t,A)}for(let[i,s]of[[17,1],[-33,-1]]){let r=new Rn;r.moveTo(0,-1),r.lineTo(s*30,-1),r.lineTo(s*30,6.5),r.lineTo(s*9,6.5),r.closePath();let a=new Ki(r,{depth:7.4,bevelEnabled:!1});a.translate(0,0,-3.7),n.geo(a,"#7fa05c",A,i,0,0)}};Di.tag=n=>{n.box(3.2,.5,.02,2,6.75,3.13,"#ffd02e",A),n.box(3,.1,.03,2,6.95,3.14,"#d9352b",A)};Di.tunnel=n=>{for(let e=0;e<4;e++){let t=-2.5-e*5;for(let i of[-7.9,7.9])n.box(.5,8.2,5,i,0,t,"#cfc8b6",A),n.box(.56,.9,5,i,0,t,"#3f6f9a",A),n.box(.56,.16,5,i,3.4,t,"#f2c23a",Me),n.box(.6,8.2,.22,i,0,t+2.4,"#b3ac9b",A);n.box(16.4,.8,5,0,8.2,t,"#77736d",A);for(let i of[-3.6,3.6])n.box(.42,.12,3,i,8.05,t,"#fff1cf",Me)}for(let e=0;e<2;e++)n.box(1.2,.5,.06,7.62,1.5,-5-e*10,"#1f9a55",Me,{ry:Math.PI/2})};Di.portal=n=>{for(let e of[-9.2,9.2])n.box(3.2,9.6,1.2,e,0,0,"#a59f92",A);n.box(21.6,2.4,1.2,0,8.2,0,"#b5b0a4",A);for(let e=0;e<18;e++)n.box(1.2,.3,.06,-10.2+e*1.2,8.3,.62,e%2?"#1d2027":"#ffd02e",A);for(let e of[-1,1])n.box(26,9,1.2,e*23.7,0,-.4,"#7f9f5e",A)};Di.tollroof=n=>{n.rbox(22,.8,7,-.5,6.4,0,"#f4f4f0",A,.12),n.box(22.1,.36,7.1,-.5,6.5,0,"#2f74c4",Me);for(let e of[-7.6,-3.5,0,3.5,7.4])n.box(.35,6.4,.5,e,0,0,"#c9ced6",ze),Math.abs(e)<7&&(n.rbox(.9,2.4,2.4,e,.2,.2,"#e8e2d2",A,.08),n.box(.94,.9,1.6,e,1.3,.2,"#23303d",Gt)),n.box(1,.22,7,e,0,.8,"#ffd02e",A)};Di.arm=n=>{for(let e=0;e<6;e++)n.box(.5,.14,.08,-1.3+e*.5,1,0,e%2?"#ffffff":"#e03a26",e%2?A:Me)};Di.arrow=n=>{let e=new Rn;e.moveTo(0,-.6),e.lineTo(-.55,.05),e.lineTo(-.2,.05),e.lineTo(-.2,.6),e.lineTo(.2,.6),e.lineTo(.2,.05),e.lineTo(.55,.05),e.closePath(),n.box(1.5,1.5,.1,0,-.75,-.06,"#14161a",A),n.geo(new Qi(e),"#3dff7a",Me,0,0,.02)};Di.cross=n=>{n.box(1.5,1.5,.1,0,-.75,-.06,"#14161a",A);for(let e of[-1,1])n.geo(new jn(1.3,.22,.02),"#ff3b30",Me,0,0,.02,{rz:e*Math.PI/4})};Object.assign(qd,Di);var si={x:0,y:0,z:0,w:0},nr={x:0,y:0,z:0,w:0},Fi={value:{x:0,y:0,z:0,w:0}},Na={value:null},Da={value:null},Ua={value:null},ip={value:null},sp=70,Ir=.0061,Lg=20,dl=.0137,Jd=.0105;var m2=n=>sp*Ir*Math.cos(n*Ir)+Lg*dl*Math.cos(n*dl+1.3);$e.common+=`
#ifndef NO_BEND
uniform vec4 uBA; uniform vec4 uBC;
vec3 bendW(vec3 p){ float d = -p.z - ${10}.0;
  p.x += ${sp}.0*(sin(uBA.x + d*${Ir}) - uBA.w*0. - sin(uBA.x) - d*${Ir}*uBC.x) + ${Lg}.0*(sin(uBA.y + d*${dl}) - sin(uBA.y) - d*${dl}*uBC.y);
  p.y += uBA.w*(sin(uBA.z + d*${Jd}) - sin(uBA.z) - d*${Jd}*uBC.z) - d*d*.000045; return p; }
#endif
`;$e.project_vertex=`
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
`;$e.worldpos_vertex=$e.worldpos_vertex.replace("worldPosition = modelMatrix * worldPosition;",`worldPosition = modelMatrix * worldPosition;
#ifndef NO_BEND
 worldPosition.xyz = bendW( worldPosition.xyz );
#endif`);$e.color_pars_vertex+=`
#ifdef USE_FX
 varying vec3 vW; varying vec2 vMat;
#endif
`;$e.color_pars_fragment+=`
#ifdef USE_FX
 varying vec3 vW; varying vec2 vMat; uniform vec4 uFx; uniform vec3 uEnvS, uEnvG, uSunV, uSunC;
#endif
`;$e.color_vertex=`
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
${$e.color_vertex}
#endif`;$e.color_fragment=`
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	diffuseColor.rgb *= vColor.rgb;
 #endif
#else
${$e.color_fragment}
#endif`;$e.opaque_fragment=`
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
`+$e.opaque_fragment;for(let n of["basic","lambert","depth","points","phong","distance"])Object.assign(xi[n].uniforms,{uBA:{value:si},uBC:{value:nr}});var Wt,Ft,Tn,ul,Nn,In=0,Pn=0,Ng="auto",Ln=2,Kd=1,vh=new Mt,Fa=new qn,Dg=new oi(0,0,0,"YXZ"),Ug=new L,kg=new L,St=new Ye,Eg={},bh=n=>Eg[n]||(Eg[n]=new Ye(n)),Fg="#ffffff",pl,ml={},gl=[],Og=()=>({kind:"blue",lines:["?"]}),it={mode:"game",calm:!1,vehicle:"titine",paint:Fr[0],orbit:0,tun:0,lights:0};function rp(n){Og=n}var ki=class{constructor(e,t,i,s={}){this.cap=t,this.n=0;let r=this.mesh=new ha(e,i,t);r.instanceMatrix.setUsage(Ku),r.instanceColor=new Ns(new Float32Array(t*3).fill(1),3),r.instanceColor.setUsage(Ku),r.frustumCulled=!1,r.castShadow=!!s.cast,r.receiveShadow=!!s.receive,r.renderOrder=s.order||0,r.count=0,r.visible=!1,Tn.add(r)}put(e,t,i,s=1,r=0,a,o=0,l=0,c,f){if(this.n>=this.cap)return;let p=this.n++;Fa.setFromEuler(Dg.set(o,r,l)),vh.compose(Ug.set(e,t,i),Fa,kg.set(s,c===void 0?s:c,f===void 0?s:f)),vh.toArray(this.mesh.instanceMatrix.array,p*16);let d=a?a.isColor?a:bh(a):bh(Fg),h=this.mesh.instanceColor.array;h[p*3]=d.r,h[p*3+1]=d.g,h[p*3+2]=d.b}flush(){let e=this.mesh;e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,this.n*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,this.n*3),e.instanceColor.needsUpdate=!0),this.n=0}},g2={cub:90,car0:40,car1:40,car2:40,car3:40,tree:70,bush:60,poplar:80,fir:110,cone:90,barrier:16,post:90,lamp:10,fan:60,house:30,tower:26,hay:40,cow:30,item:60,signback:8,tunnel:22,arm:12},x2={ice:1,grease:1,hole:1,post:1,km:1};function ge(n,...e){let t=ml[n];t||(t=ml[n]=new ki($d(n),g2[n]||14,pl,{cast:!x2[n],receive:!0})),t.put(...e)}var _h,ka=[],ap=[],ph,bi,js,Zs,al,ol,Ia,Cr,Yt,za,op,lp,cp,Tg,Js;function up(n){Wt=new sh({canvas:n,antialias:!0,powerPreference:"high-performance"}),Wt.outputColorSpace=Qt,Wt.toneMapping=Vo,Wt.toneMappingExposure=1.08,Wt.shadowMap.enabled=!0,Wt.shadowMap.type=yr,Tn=new ua,Tn.fog=new yo("#cfe8f2",60,330),Ft=new On(60,1,.3,2200),ul=new ga("#fff","#888",1.5),Tn.add(ul),Nn=new xa("#fff",3),Nn.castShadow=!0,Tn.add(Nn,Nn.target);let e=Nn.shadow.camera;e.left=-24,e.right=24,e.top=56,e.bottom=-26,e.near=1,e.far=130,Nn.shadow.bias=-6e-4,Nn.shadow.normalBias=.05,Na.value=new Ye,Da.value=new Ye,Ua.value=new L(0,1,0),ip.value=new Ye,pl=new ks({vertexColors:!0,side:ui}),zg(pl),y2(),M2(),E2(),hp(u.theme||"mons",u.sky||"jour"),Ba()}function zg(n){n.defines={...n.defines||{},USE_FX:""},n.onBeforeCompile=e=>{Object.assign(e.uniforms,{uFx:Fi,uEnvS:Na,uEnvG:Da,uSunV:Ua,uSunC:ip},n.userData.u||{}),n.userData.patch&&n.userData.patch(e)},n.customProgramCacheKey=()=>n.userData.key||"fx"}function v2(){let e=new Uint8Array(262144),t=[];for(let r=0;r<4;r++){let a=8<<r,o=new Float32Array(a*a).map(Math.random);t.push([a,o])}let i=(r,a,o,l)=>{let c=o/256*r,f=l/256*r,p=c|0,d=f|0,h=c-p,v=f-d,_=h*h*(3-2*h),x=v*v*(3-2*v),m=(b,w)=>a[w%r*r+b%r];return(m(p,d)*(1-_)+m(p+1,d)*_)*(1-x)+(m(p,d+1)*(1-_)+m(p+1,d+1)*_)*x};for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=(r*256+a)*4,l=0,c=.5;for(let[f,p]of t)l+=i(f,p,a,r)*c,c*=.5;e[o]=l*272,e[o+1]=Math.random()*255,e[o+2]=Math.random()*255,e[o+3]=255}let s=new br(e,256,256);return s.wrapS=s.wrapT=Ls,s.minFilter=ts,s.magFilter=dn,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var b2="float terr(float x, float s){ float a = abs(x + 7.) - 21.; return smoothstep(0., 46., a)*uHill*(3.2 + 2.6*sin(s*.0196349 + x*.021) + 2.2*sin(s*.0327249 - x*.034 + 1.7)) - smoothstep(-3., 2., a)*.25; }";function _2(n,e){let t=Math.abs(n+7)-21;if(t<-3)return 0;let i=(s,r,a)=>{let o=nn((a-s)/(r-s),0,1);return o*o*(3-2*o)};return i(0,46,t)*bi.uHill.value*(3.2+2.6*Math.sin(e*.0196349+n*.021)+2.2*Math.sin(e*.0327249-n*.034+1.7))-i(-3,2,t)*.25}function y2(){Tg=v2();let n=[-190,-130,-95,-70,-52,-40,-31,-25,-21.4,-10.2,-7.2,0,7.1,8.4,12,18,26,36,50,70,100,140,190],e=[];for(let c=18;c>-390;c-=c>-40?4:c>-140?7:13)e.push(c);let t=[],i=[],s=[];e.forEach(c=>n.forEach(f=>{t.push(f,0,c),i.push(0,1,0)}));let r=n.length;for(let c=0;c<e.length-1;c++)for(let f=0;f<r-1;f++){let p=c*r+f;s.push(p,p+1,p+r,p+1,p+r+1,p+r)}let a=new Bt;a.setAttribute("position",new Je(t,3)),a.setAttribute("normal",new Je(i,3)),a.setIndex(s),bi={uNoise:{value:Tg},uHill:{value:.5},uGrass:{value:new Ye},uF:{value:[0,1,2,3,4].map(()=>new Ye)},uSmooth:{value:1e6},uTulip:{value:0},uHaze:{value:new Ye},uIce:{value:0},uTime:{value:0}};let o=new ks;o.userData={key:"road",u:bi,patch(c){c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uHill; uniform vec4 uFx;
${b2}`).replace("#include <beginnormal_vertex>","float sR = uFx.z - position.z; vec3 objectNormal = normalize( vec3( ( terr( position.x - 1.5, sR ) - terr( position.x + 1.5, sR ) )/3., 1., -( terr( position.x, sR - 1.5 ) - terr( position.x, sR + 1.5 ) )/3. ) );").replace("#include <begin_vertex>","vec3 transformed = position; transformed.y += terr( position.x, sR );"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)}},zg(o),ph=new sn(a,o),ph.frustumCulled=!1,ph.receiveShadow=!0,Tn.add(ph);let l=(c,f)=>{let p=[],d=[],h=[],v=[],_=[[0,.86,0],[.09,.78,1],[.02,.68,.3],[.09,.58,1],[0,.5,0]];e.forEach(w=>_.forEach(g=>{p.push(c+f*g[1]*0+f*g[0],g[1],w),d.push(f*.8,.45,0);let S=.5+.3*g[2];h.push(S,S*1.02,S*1.06,.75)}));let x=_.length;for(let w=0;w<e.length-1;w++)for(let g=0;g<x-1;g++){let S=w*x+g;v.push(S,S+1,S+x,S+1,S+x+1,S+x)}let m=new Bt;m.setAttribute("position",new Je(p,3)),m.setAttribute("normal",new Je(d,3)),m.setAttribute("color",new Je(h,4)),m.setIndex(v);let b=new sn(m,pl);b.frustumCulled=!1,b.castShadow=!0,Tn.add(b)};l(7.75,-1),l(-7.95,1),l(-9.6,-1)}var ll,Pa;function M2(){let n=(i,s,r)=>{let a=new xt(i,i,r-s,48,1,!0);return a.translate(0,(s+r)/2,0),a.scale(-1,1,1),a};al=document.createElement("canvas"),al.width=Ni,al.height=nl,ll=new Ri(al),ll.colorSpace=Qt,ll.wrapS=Ls,ol=document.createElement("canvas"),ol.width=Li,ol.height=il,Pa=new Ri(ol),Pa.colorSpace=Qt,Pa.premultiplyAlpha=!0,Pa.wrapS=Ls;let e=1500,t=-e*(1-dh)/dh*.9;js=new sn(n(1500,t,e*.95),new Yn({map:ll,fog:!1,depthWrite:!1,depthTest:!1,toneMapped:!1})),js.material.defines={NO_BEND:""},js.renderOrder=-20,js.frustumCulled=!1,Tn.add(js),Zs=new sn(n(1300,-14,300),new Yn({map:Pa,blending:au,blendSrc:ou,blendDst:Ho,fog:!1,depthWrite:!1,depthTest:!1,toneMapped:!1})),Zs.material.defines={NO_BEND:""},Zs.renderOrder=-19,Zs.frustumCulled=!1,Tn.add(Zs)}var Vt=cs.jour,Bg=.5;function hp(n,e){Vt=cs[e];let t=Ur[n];if(Wt){Mg(al,e),ll.needsUpdate=!0,Sg(ol,t.sk||n,e),Pa.needsUpdate=!0,bi.uGrass.value.set(t.grass);for(let i=0;i<5;i++)bi.uF.value[i].set(t.fields[i%t.fields.length]);bi.uHill.value=Bg=t.hill*1.15,bi.uTulip.value=t.red?1:0,bi.uHaze.value.set(Vt.haze),Tn.fog.color.set(Vt.haze),Na.value.set(Vt.g[1]).lerp(bh(Vt.haze),.45),Da.value.set(Vt.gnd).multiplyScalar(.45),ip.value.set(Vt.key).multiplyScalar(Vt.keyI*.55)}}var ir=[];function Ag(n){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,0,32,32,32);n==="soft"?(i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.5,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)")):(i.addColorStop(0,"#fff"),i.addColorStop(.18,"rgba(255,255,255,.75)"),i.addColorStop(.45,"rgba(255,255,255,.2)"),i.addColorStop(1,"rgba(255,255,255,0)")),t.fillStyle=i,t.fillRect(0,0,64,64);let s=new Ri(e);return s.colorSpace=Qt,s}function S2(){let t=document.createElement("canvas");t.width=64,t.height=256;let i=t.getContext("2d"),s=i.createImageData(64,256);for(let a=0;a<256;a++)for(let o=0;o<64;o++){let l=1-a/255,c=(o+.5)/64*2-1,f=.16+l*.24,p=_=>Math.exp(-((c-_)*(c-_))/(f*f)),d=Math.min(1,(1-Math.abs(c))*6),h=Math.min(1,(p(-.42)+p(.42))*.9)*d*Math.pow(1-l,.8)*Math.min(1,l*14),v=(a*64+o)*4;s.data[v]=s.data[v+1]=s.data[v+2]=255,s.data[v+3]=h*255}i.putImageData(s,0,0);let r=new Ri(t);return r.colorSpace=Qt,r.anisotropy=4,r}function w2(n){let i=document.createElement("canvas");i.width=128,i.height=512;let s=i.getContext("2d"),r=7+n*31,a=()=>(r=r*16807%2147483647)/2147483647,o=(p,d,h,v,_)=>{let x=[[p,d]],m=p;for(let b=d;b<h;)b+=18+a()*34,m+=(a()-.5)*v+_*12,m=nn(m,14,114),x.push([m,Math.min(b,h)]);return x},l=o(128/2,0,512,62,0),c=[[l,1]];for(let p=0;p<2;p++){let d=l[2+Math.floor(a()*(l.length-6))];c.push([o(d[0],d[1],Math.min(512,d[1]+110+a()*110),40,p?1:-1),.55])}s.lineJoin="miter",s.lineCap="round";for(let[p,d]of[[24,"rgba(255,170,0,.14)"],[14,"rgba(255,186,0,.38)"],[7.5,"rgba(255,208,0,1)"],[2.4,"rgba(255,250,170,1)"]])for(let[h,v]of c)s.strokeStyle=d,s.lineWidth=p*v,s.beginPath(),h.forEach((_,x)=>x?s.lineTo(_[0],_[1]):s.moveTo(_[0],_[1])),s.stroke();let f=new Ri(i);return f.colorSpace=Qt,f}function E2(){let n=new ni(1,1),e=Ag("soft"),t=Ag("hot");Yt=new ki(n,160,new Yn({map:t,blending:Hs,transparent:!0,depthWrite:!1,fog:!1}),{order:12});let i=new ni(1,1);i.rotateX(-Math.PI/2),za=new ki(i,120,new Yn({map:e,color:"#000",transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{order:2}),Oa=new ki(i,90,new Yn({map:t,blending:Hs,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{order:3});let s=new ni(1,1,1,14);s.rotateX(-Math.PI/2),s.translate(0,0,-.5),_h=new ki(s,8,new Yn({map:S2(),blending:Hs,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{order:4});for(let a=0;a<3;a++){let o=new ni(1,1);o.translate(0,.5,0),ap.push(new ki(o,26,new Yn({map:w2(a),transparent:!0,depthWrite:!1,fog:!1,side:ui,toneMapped:!1}),{order:14}))}op=new ki(n,140,new ks({map:e,transparent:!0,depthWrite:!1,opacity:.6}),{order:10}),lp=new ki(n,200,new Yn({map:t,blending:Hs,transparent:!0,depthWrite:!1,fog:!1}),{order:13}),cp=new ki(new jn(1,1,1),260,new ks({emissive:"#ffffff",emissiveIntensity:.05}),{order:1});let r=(a,o,l,c)=>{let f=[],p=[];for(let _=0;_<a;_++){let x=o(_);f.push(...x,...x),p.push(0,1)}let d=new Bt;d.setAttribute("position",new Je(f,3)),d.setAttribute("e",new Je(p,1));let h=new Bn({uniforms:{t:{value:0},a:{value:0},v:{value:20},c:{value:new Ye(c)}},transparent:!0,depthWrite:!1,vertexShader:l,fragmentShader:"uniform float a; uniform vec3 c; varying float k; void main(){ gl_FragColor = vec4( c, a*k ); }"}),v=new Eo(d,h);return v.frustumCulled=!1,v.renderOrder=15,v.visible=!1,Tn.add(v),v};Ia=r(700,()=>[me(-13,13),me(0,16),me(-34,0)],"uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = mod( p.y - t*21., 16. ) - 1.5; p.z = mod( p.z + t*v*.8, 34. ) - 32.; p.y += e*.75; p.z -= e*.024*v; k = .25 + .75*e; gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }","#cfdcf2"),Cr=r(90,a=>{let o=Math.random()*Math.PI*1.25-.4,l=me(5.2,11);return[Math.cos(o)*l,4.2+Math.sin(o)*l*.8,me(-90,0)]},"uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = max( p.y, .3 ); p.z = mod( p.z + t*v*1.6, 90. ) - 86. - e*v*.16; k = smoothstep( -86., -40., p.z )*( .2 + .8*e ); gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }","#ffffff"),Js=new sn(new ni(2,2),new Bn({uniforms:{a:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4( position.xy, 0., 1. ); }",fragmentShader:"uniform float a; void main(){ gl_FragColor = vec4( 1., 1., 1., a ); }"})),Js.frustumCulled=!1,Js.renderOrder=50,Js.visible=!1,Tn.add(Js)}var Oa,T2={spark:{n:"s",c:["#ffd27a","#ff9a3c","#fff3c9"],sz:[.14,.34],v:8,up:5,g:16,life:.6},gold:{n:"s",c:["#ffe07a","#ffc12e","#ffffff"],sz:[.25,.5],v:4,up:4,g:4,life:.7},smoke:{n:"m",c:["#8d8f96","#6d7078","#a5a7ad"],sz:[.8,1.8],v:1.6,up:2,g:-1.2,life:1.3,grow:2.2},dust:{n:"m",c:["#b9ab92","#a59a86"],sz:[.6,1.2],v:3,up:1.4,g:0,life:.7,grow:2.4},spray:{n:"m",c:["#c6cede","#aeb8cc"],sz:[.4,.8],v:1.4,up:1.5,g:3,life:.4,grow:2.2},fat:{n:"m",c:["#ffbe2a","#f0a512","#ffd766"],sz:[.3,.75],v:4.6,up:3.2,g:13,life:.75,grow:.9},fries:{n:"b",c:["#ffd34d","#f2b92e","#ffe28a"],box:[.12,.7,.12],v:7,up:7,g:13,life:1.4},confetti:{n:"b",c:["#e8413a","#ffd02e","#2f74c4","#3fae5f","#1d2027","#ffffff"],box:[.22,.3,.03],v:8,up:9,g:6,life:2.6},feather:{n:"b",c:["#ffffff","#f3efe6"],box:[.12,.4,.03],v:4,up:4.5,g:3.5,life:2},glass:{n:"b",c:["#cfe6f7","#9fb9cc"],box:[.1,.1,.05],v:6,up:4,g:16,life:.8}};function an(n,e,t,i,s){let r=T2[i];if(r){Ln===0&&(s=Math.ceil(s*.6));for(let a=0;a<s;a++){ir.length>420&&ir.shift();let o=Math.random()*Math.PI*2,l=r.v*(.3+Math.random()*.8);ir.push({k:r,x:n+me(-.5,.5),y:e,z:-t,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.6,vy:r.up*(.4+Math.random()*.8),t:0,life:r.life*(.6+Math.random()*.6),c:yt(r.c),s:r.sz?me(...r.sz):1,r:Math.random()*6,vr:me(-9,9)})}}}function A2(n,e){for(let t=ir.length-1;t>=0;t--){let i=ir[t],s=i.k;if(i.t+=n,i.t>i.life){ir.splice(t,1);continue}i.vy-=s.g*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=(i.vz+e*(s.n==="m"?.55:.3))*n,i.y<.06&&(i.y=.06,i.vy*=-.3,i.vx*=.7),i.r+=i.vr*n;let r=i.t/i.life;if(s.n==="s")lp.put(i.x,i.y,i.z,i.s*(1.6-r),0,St.set(i.c).multiplyScalar(1.6*(1-r)));else if(s.n==="m")op.put(i.x,i.y,i.z,i.s*(1+r*(s.grow||1))*(r>.7?(1-r)/.3:1),0,i.c,0,i.r*.2);else{let a=s.box,o=r>.8?(1-r)/.2:1;cp.put(i.x,i.y,i.z,a[0]*o,i.r,i.c,i.r*1.3,i.r*.7,a[1]*o,a[2]*o)}}}var Ys=new Map;function R2(n){let e=JSON.stringify(n),t=Ys.get(e);if(!t&&(t=wg(n),Ys.set(e,t),Ys.size>24)){let i=Ys.keys().next().value;Ys.get(i).dispose(),Ys.delete(i)}return t}var hl=0;function Rg(n,e,t,i,s,r,a=0){let o=gl[hl];o||(o=gl[hl]=new sn(new ni(1,1),new Yn({toneMapped:!1})),o.frustumCulled=!1,Tn.add(o)),hl++;let l=R2(n);if(o.material.map!==l){let f=!!o.material.map;o.material.map=l,f||(o.material.needsUpdate=!0)}let c=n.kind==="vms"?1:.96-.18*it.lights*(1-it.tun);o.material.color.setRGB(c,c,c),o.position.set(e,t,i),o.scale.set(s,r,1),o.rotation.y=a,o.visible=!0}function fp(){for(let n of Ys.values())n.dispose();Ys.clear();for(let n of u.bridges||[])n.sign=null;for(let n of gl)n.material.map=null,n.material.needsUpdate=!0}function Ba(){if(!Wt)return;let n=Wt.domElement;In=n.clientWidth||innerWidth,Pn=n.clientHeight||innerHeight,Kd=Math.min(devicePixelRatio||1,[1,1.5,2][Ln]),Wt.setPixelRatio(Kd),Wt.setSize(In,Pn,!1),Ft.aspect=In/Pn,Ft.updateProjectionMatrix()}function Mh(n){Ng=n,cl=tp=0,La=21.5,Ui("normal"),Ks=-4e3,yh=0,Gg(n==="low"?0:n==="medium"?1:2)}function Gg(n){if(Ln=n,!Wt)return;let e=n>0;Nn.castShadow=e;let t=n===2?2048:1024;Nn.shadow.mapSize.x!==t&&(Nn.shadow.mapSize.set(t,t),Nn.shadow.map&&(Nn.shadow.map.dispose(),Nn.shadow.map=null)),Ba()}var xh="normal",Cg=0,Ks=-4e3,Qd=0,ep=0,sl=0,Ig=2,yh=0,cl=0,tp=0,La=21.5;function Ui(n,e){xh=n,Qd=ep=0,Ks=0,e!==void 0&&(Ks=-600,yh=0,Gg(e))}function C2(){let n=performance.now(),e=n-Cg;if(Cg=n,Ng!=="auto"||e>500||e<=0||(Ks+=e,Ks<0))return;Qd+=e,ep++;let t=Qd/ep;if(xh==="hausse"&&Ks>1e3&&t>sl*1.35)return cl++,Ui("normal",Ln-1);Ks<3e3||(xh==="baisse"?t<sl*.86?Ui("normal"):Ln>0?Ui("baisse",Ln-1):t<48?(La=Math.max(La,t*1.3),Ui("normal",Ig)):Ui("normal"):xh==="hausse"?t>sl*1.15+1?(cl++,Ui("normal",Ln-1)):(La=Math.max(La,t*1.3),Ui("normal")):(yh+=Ks,t>La&&Ln>0?(sl=t,Ig=Ln,Ui("baisse",Ln-1)):Ln<2&&cl<2&&tp<5&&t<48&&yh>12e3*(1+2*cl)?(sl=t,tp++,Ui("hausse",Ln+1)):Ui("normal")))}var gn={x:0,y:6,z:3,px:0,py:1,pz:-26,fov:0,roll:0},ut=0,fl=[],mh=0,Ms=n=>-(n-u.pos);function xn(n,e,t,i,s=1){za.put(n,.03,e,t*1.5,0,null,0,0,1,i*1.35)}var xl=["car0","car1","car2","car3"];function Qs(n,e,t,i,s,r){let a=it.lights;if(a<.1&&!r)return;let o=s?1.25*a:.55*a+(r?.75:0),l=s?[1,.92,.74]:[1,.12,.08];for(let c of[-1,1])Yt.put(n+c*t,i,e+.06,(s?1.9:1.15)*(.7+.5*o),0,St.setRGB(l[0]*o,l[1]*o,l[2]*o)),Vt.wet&&Ln>0&&Oa.put(n+c*t,.05,e+2.4,.8,0,St.setRGB(l[0]*o*.5*Vt.wet,l[1]*o*.5*Vt.wet,l[2]*o*.5*Vt.wet),0,0,1,6.5)}function dp(n){if(!Wt)return;ut+=n,C2();let e=u.player,t=u.pos||0,i=Kt(),s=u.mode==="play",r=it.mode==="garage",a=t+10;si.x=a*Ir%(Math.PI*2),si.y=(a*dl+1.3)%(Math.PI*2),si.z=a*Jd%(Math.PI*2),si.w=Math.min(9,1.5+bi.uHill.value*5.5),nr.x=Math.cos(si.x),nr.y=Math.cos(si.y),nr.z=Math.cos(si.z);let o=Math.atan(m2(a));it.tun+=((u.tunnel?1:0)-it.tun)*Math.min(1,n*3.5);let l=it.tun,c=it.lights=Math.max(Vt.lights,l*.9),f=u.fog||0;ul.color.set(Vt.amb),ul.groundColor.set(Vt.gnd),ul.intensity=Vt.ambI*(1-.5*l),Nn.color.set(Vt.key).lerp(bh(Fg),.28),Nn.intensity=Vt.keyI*(1-l)*(1-.5*f);let p=Vt.sun?(Vt.sun.x-.5)*2:.3;Nn.position.set(nn(p,-.55,.55)*52,62,-12),Nn.target.position.set(0,0,-30),Ua.value.set(p*.7,.55,-.6).normalize();let d=70,h=325;Tn.fog.near=d*(1-f)+8*f,Tn.fog.far=h*(1-f)+62*f,Vt.rain&&(Tn.fog.near*=.55,Tn.fog.far*=.86),Fi.value.x=e.x,Fi.value.y=c,Fi.value.z=t%960,Fi.value.w=(Vt.wet||0)*(1-l),bi.uSmooth.value=u.smoothFrom===void 0?1e6:u.smoothFrom-t,bi.uTime.value=ut%10,js.rotation.y=o+ut*6e-4,Zs.rotation.y=-Math.PI/2+o,js.position.set(Ft.position.x,0,Ft.position.z),Zs.position.copy(js.position),Zs.visible=l<.8,hl=0,bi.uHill.value=it.mode==="aire"?0:Bg;let v=Math.floor((t-14)/8);for(let w=0;w<30;w++){let g=(v+w)*8,S=Ms(g);if(S<-230)break;ge("post",7.86,0,S),S>-120&&ge("post",-8.05,0,S)}let _=Math.floor((t-60)/48);for(let w=0;w<8;w++){let g=(_+w)*48+24,S=Ms(g);if(!(S>14)&&!(N2(g)||it.mode==="aire"&&S>-20)&&(ge("lamp",-8.8,0,S),c>.3)){let E=c*1.1;for(let C of[-1,1])Yt.put(-8.8+C*2.6,9.9,S+.3,3.2,0,St.setRGB(1*E,.7*E,.38*E))}}let x=Math.floor((t-14)/100);for(let w=0;w<4;w++)ge("km",8.9,0,Ms((x+w)*100));D2(),it.mode==="aire"?L2(n):(k2(),O2(),z2(n),B2(),G2(n,r));for(let w=fl.length-1;w>=0;w--){let g=fl[w];g.t+=n;let S=g.t/1.15;if(S>1.5){fl.splice(w,1);continue}let E=Math.min(1,S);ge("hen",g.x+(Ft.position.x*.9+.2-g.x)*E,.8+Math.sin(E*1.9)*4.9-(S>1?(S-1)*9:0),g.z+(Ft.position.z-2.6-g.z)*E*E,.9+.1*E,Math.sin(g.t*9)*.5,null,-.25+Math.sin(g.t*13)*.3,Math.sin(g.t*11)*.35+g.t*(S>1?4:0)),Math.random()<n*26&&an(g.x+(Ft.position.x-g.x)*E,2+E*2.5,-(g.z+(Ft.position.z-3-g.z)*E*E),"feather",1)}let m=s||u.mode==="title"||u.mode==="dying"?s?Vi():20:0;Vt.rain&&m&&Ln>0&&!l&&Math.random()<n*30&&an(e.x+(Math.random()<.5?-.7:.7),.2,10-.4,"spray",1),u.lives===1&&s&&Math.random()<n*9&&an(e.x,1.1,13,"smoke",1),A2(n,m),Ia.visible=!!Vt.rain&&l<.5,Ia.visible&&(Ia.material.uniforms.t.value=ut%1e3,Ia.material.uniforms.v.value=m,Ia.material.uniforms.a.value=.42*(1-l));let b=s&&(u.gear===2||u.fly>0)&&!u.stop;Cr.material.uniforms.a.value+=((b?u.fly>0?.7:.34:0)-Cr.material.uniforms.a.value)*Math.min(1,n*4),Cr.visible=Cr.material.uniforms.a.value>.02,Cr.material.uniforms.t.value=ut%1e3,Cr.material.uniforms.v.value=Math.max(20,m*1.4),Js.material.uniforms.a.value=Math.min(.85,(u.flash||0)*2.4),Js.visible=u.flash>0,it.calm&&(u.flash=0,u.shake=Math.min(u.shake||0,.1),Js.visible=!1),I2(n,r,m);for(let w in ml)ml[w].flush();Yt.flush(),za.flush(),Oa.flush(),op.flush(),lp.flush(),cp.flush(),_h.flush();for(let w of ap)w.flush();for(let w=hl;w<gl.length;w++)gl[w].visible=!1;Wt.render(Tn,Ft)}function I2(n,e,t){let i=u.player,s=In/Pn<.8,r=Math.min(1,n*7),a=u.shake||0,o=i.lift||0;if(e){it.orbit+=n*.35;let _=it.orbit,x=s?9.6:8.4,m=i.x,b=-10-1.8;Ft.position.set(m+Math.sin(_)*x,2.7,b+Math.cos(_)*x),Ft.fov=s?56:36,Ft.setViewOffset(In,Pn,s?0:In*.16,Pn*(s?.16:0),In,Pn),Ft.lookAt(m,1.15,b),Ft.updateProjectionMatrix(),gn.fov=0;return}if(it.mode==="aire"){Ft.position.set(er+4.3,.03+1.9,tr+2.7),Ft.fov=s?50:32,Ft.setViewOffset(In,Pn,s?0:In*.17,s?Pn*.2:0,In,Pn),Ft.lookAt(er-.3,.03+1.12,tr-.1),Ft.updateProjectionMatrix();return}let l=u.mode==="title",c=i.x*(s?.74:.5),f=(s?6.6:4.7)+o*2.6*(1-it.tun)-it.tun*.9-(l?1.2:0),p=s?-1.3:-.6;gn.x+=(c-gn.x)*r,gn.y+=(f-gn.y)*Math.min(1,n*4),gn.z+=(p-gn.z)*r,gn.roll+=(-(i.vx||0)*.0035-gn.roll)*Math.min(1,n*5);let d=u.mode==="play"?[0,2.5,9][u.gear]+(u.fly>0?9:0)-6*Math.min(1,u.drag||0):2.5;gn.fov+=(d-gn.fov)*Math.min(1,n*3);let h=(s?58:0)+(s?gn.fov:0),v=s?Qu.radToDeg(2*Math.atan(Math.tan(Qu.degToRad(h/2))/(In/Pn))):52+gn.fov*.8;v=Math.min(v,104),Ft.fov=v,Ft.position.set(gn.x+(a?me(-1,1)*a*.45:0),gn.y+(a?me(-1,1)*a*.4:0)+(t>30?Math.sin(ut*31)*.012:0),gn.z),Fa.setFromEuler(Dg.set(s?-.262-o*.05:-.17-o*.06,0,gn.roll)),Ft.quaternion.copy(Fa),Ft.setViewOffset(In,Pn,(l||it.banner)&&!s?-In*(it.banner?.19:-.17):0,s?-Pn*.04:0,In,Pn),Ft.updateProjectionMatrix()}var $s=0,jd=new L,P2=new L(0,1,0),er=15.4,tr=-14,np={t:0,drink:0};function Zd(n,e,t,i){let s=Math.cos(i),r=Math.sin(i);return[er+n*s+t*r,e,tr-n*r+t*s]}function gh(n,e){ge("limb",n[0],n[1],n[2],1);let t=ml.limb,i=t.n-1;jd.set(e[0]-n[0],e[1]-n[1],e[2]-n[2]);let s=jd.length();Fa.setFromUnitVectors(P2,jd.normalize()),vh.compose(Ug.set(...n),Fa,kg.set(1,s,1)),vh.toArray(t.mesh.instanceMatrix.array,i*16)}function L2(n){$s+=n;let e=.03,t=1.05,i=$s%4.6/4.6,s=i<.5?0:i<.6?(i-.5)*10:i<.82?1:i<.92?1-(i-.82)*10:0,r=s*s*(3-2*s);np.t=$s,np.drink=r,ge("guyset",er,e,tr,1,t),ge("tree",er-1.5,e-.1,tr-6.5,1.35,2),ge("tree",er+6,e-.1,tr-9,1.6,1),ge("bush",er-5,e-.1,tr-3.4,1.1,1);let a=Zd(0,e,-.62,t),o=Math.sin($s*1.6)*.006;ge("guybody",a[0],a[1]+o,a[2],1,t);let l=Zd(0,e+1.24+o,-.62,t);ge("guyhead",l[0],l[1],l[2],1,t+(1-r)*Math.sin($s*.7)*.45,null,-.42*r+(1-r)*Math.sin($s*.9)*.05);let c=(m,b,w)=>Zd(m,e+b,w-.62,t),f=c(.29,1.13,0),p=[.05,1.3,.3],d=[.36,.9,.52],h=d.map((m,b)=>m+(p[b]-m)*r),v=c((.29+h[0])/2+.16,(1.13+h[1])/2-.12-.06*r,h[2]/2+.02),_=c(...h);gh(f,v),gh(v,_),gh(c(-.29,1.13,0),c(-.42,.86,.2)),gh(c(-.42,.86,.2),c(-.24,.84,.56));let x=c(h[0],h[1]-.07,h[2]+.05);ge("can",x[0],x[1],x[2],1,t,null,-1.35*r),za.put(er,e+.04,tr,4,0,null,0,0,1,3);for(let m=0;m<7;m++){let b=21+m*7%5*2.4,w=26-($s*b+m*47)%260,g=m%3;ge(m===4?"truck":xl[m%4],ct[g],0,w-30,1,0,["#d9423f","#3f7fc4","#f0f0ec","#e6b045","#3f9a5d","#2c3038","#dd6a34"][m]),xn(ct[g],w-32,2,4),Qs(ct[g],w-30,.62,.74,!1);let S=-170+($s*(b+6)+m*39)%230;ge(m===2?"van":xl[(m+1)%4],qh[g],0,S,1,Math.PI,["#f2f2ee","#7d3f86","#d9423f","#9aa3b0","#2f74c4","#eeb43a","#1f8f95"][m])}}var N2=n=>(u.bridges||[]).some(e=>e.kind==="tunnel"&&n>e.s-2&&n<e.s+e.len+2);function D2(){for(let n of u.deco){let e=Ms(n.s);if(e<-330||it.mode==="aire"&&n.x>0&&e>-34||Ln===0&&e<-200)continue;let t=_2(n.x,u.pos%960-e),i=n.seed||0,s=n.x<-8;switch(n.kind){case"house":ge("house",n.x,t-.2,e,.95+n.sc*.12,(s?Math.PI:0)+(i%1-.5)*.3,["#b8583f","#a5523c","#e9ddc6","#c9795a","#f0e6d2"][Math.floor(i%5)]);break;case"tower":ge("tower",n.x,t,e,9+i%5,0,null,0,0,n.h||20,9+i%4);break;case"frit":ge("frit",n.x,t,e,1.05,s?Math.PI/2:-Math.PI/2+.9),it.lights>.3&&Yt.put(n.x-.9,t+2.1,e+1.2,6,0,St.setRGB(.8,.55,.25));break;case"turbine":ge("turbine",n.x,t,e,1),ge("blades",n.x,t+26.3,e+1.4,1,.25,null,0,ut*.9+i);break;case"windmill":ge("windmill",n.x,t,e,1.1),ge("sails",n.x,t+8.2,e+2.6,1.1,0,null,0,ut*.5+i);break;case"pylon":ge("pylon",n.x,t,e,1.2);break;case"aire":ge("aire",n.x+3,t+.05,e,1.1,-.35);break;case"cow":ge("cow",n.x,t,e,1.05,i);break;case"hay":ge("hay",n.x,t,e,1,i);break;default:ge(n.kind,n.x,t-.1,e,n.sc*(n.kind==="tree"?1.15:1),i,null,0,Math.sin(ut*1.3+i)*.015,n.sc*(n.kind==="poplar"?1.25:1.1))}}}function U2(n,e,t,i=9){for(let s=0;s<i;s++){let r=-6+(t*97+s*37)%15-0;ge("fan",r,e+Math.abs(Math.sin(ut*5+s*1.7))*.16,n+1.9,1,Math.PI*0+(s%3-1)*.3,["#d9423f","#ffd02e","#1d2027","#2f74c4","#f4f1e8"][(s+Math.floor(t*5))%5])}}function k2(){for(let n of u.bridges){let e=Ms(n.s);if(!(e<-340&&n.kind!=="tunnel"))switch(n.kind){case"gantry":case"vms":{ge("gantry",0,0,e);let t=n.sign||(n.sign=Og(n));if(t.kind==="border")ge("signback",0,6.3,e+.42,1.06,0,null,0,0,1.55,1),Rg(t,0,8.55,e+.56,9.6,4.2);else{let s=t.kind==="vms"?9.6:9.4,r=t.kind==="vms"?-1.4:.4;ge("signback",r,6.75,e+.42,1.03),Rg(t,r,8.2,e+.56,s,2.7)}break}case"bridge":if(ge("bridge",0,0,e),n.tag&&ge("tag",-3,0,e),n.folk){let t=Math.sin(ut*6),i=n.folk,s={gilles:4,moussis:4,stilts:2,giants:1,dragon:1,manneken:1,tchantches:2,brabo:1}[i];for(let r=0;r<s;r++)ge(i,n.fx+(r-(s-1)/2)*3.1,7.6+Math.abs(Math.sin(ut*5+r*1.3))*.22,e+1.2,i==="dragon"?1.5:1.7,i==="dragon"?0:Math.sin(ut*2+r)*.25,null,0,t*.05*(r%2?1:-1));U2(e,7.55,n.s%7),Math.random()<.06&&an(n.fx+me(0,10),10,-e,"confetti",2)}break;case"tunnel":{let t=Math.ceil(n.len/20);for(let i=0;i<t;i++){let s=e-i*20;if(!(s<-330||s>34)&&(ge("tunnel",0,0,s),s>-140))for(let r=0;r<4;r++)for(let a of[-3.6,3.6])Yt.put(a,7.1,s-2.5-r*5,1.9,0,St.setRGB(.5,.42,.28))}ge("portal",0,0,e);break}case"toll":ge("tollroof",0,0,e);for(let t=0;t<4;t++){let i=t===n.open;ge(i?"arrow":"cross",ct[t],7,e+3.7,1.1),Yt.put(ct[t],7,e+3.9,2.6,0,i?St.setRGB(.1,.6,.25):St.setRGB(.6,.1,.08)),i?ge("arm",ct[t]-1.4,1.1,e+.2,1.05,0,null,0,1.35):ge("arm",ct[t],0,e+.2,1.05)}break}}}function Hg(n,e,t,i){if(u.mode!=="play"&&u.mode!=="pause")return;let s=(e-Kt()-2)/14,r=(1-.5*nn(t,0,1))*(1-nn(s,0,1));if(r<=.02)return;let a=Math.min(Ms(e)-4.6,-1),o=it.calm?1:i?.72+.28*Math.sin(ut*17):.74+.26*Math.sin(ut*13),l=r*o*(1.25-.35*it.lights);_h.put(n,.05,a,3.5,0,i?St.setRGB(.04*l,.26*l,1.35*l):St.setRGB(1.1*l,.68*l,.1*l),0,0,1,34),_h.put(n,.055,a,2.6,0,i?St.setRGB(.16*l,.26*l,.5*l):St.setRGB(.4*l,.33*l,.16*l),0,0,1,20)}function vl(n,e,t,i,s,r=0,a=.13){ka.length<60&&ka.push({x:n,y:e,z:t,h:i,w:s,rz:r,t:0,life:a*(.7+Math.random()*.7),n:Math.floor(Math.random()*3),f:Math.random()<.5?-1:1})}function F2(n,e,t){if(u.star>0&&u.mode==="play"){let i=it.calm?.25:Ln?1:.7;if(Math.random()<n*36*i){let r=Math.random()<.5?-1:1,a=me(0,1);vl(e+r*me(2.6,6+a*15),0,-11-a*46,me(17,23)+a*30,me(3.4,5.5)+a*5,me(-.14,.14),.15)}Math.random()<n*22*i&&vl(e+me(-.7,.7),1+t+me(-.3,.4),-10-me(.2,3),me(1.6,3.4),me(.5,.95),me(-2.4,2.4),.09),Math.random()<n*20&&an(e+me(-1,1),.8+t,10+me(0,3),"gold",1);let s=.5+.5*Math.sin(ut*19);Yt.put(e,1.2+t,-10-1.4,9+s*1.6,0,St.setRGB(.62,.46,.1)),Oa.put(e,.05,-10-1.8,9,0,St.setRGB(.7,.5,.08),0,0,1,13)}for(let i=ka.length-1;i>=0;i--){let s=ka[i];if(s.t+=n,s.t>s.life){ka.splice(i,1);continue}let r=(1-s.t/s.life)*1.5,a=Math.min(1,.35+r);ap[s.n].put(s.x,s.y,s.z,s.w*s.f*a,0,null,0,s.rz,s.h,1),s.h>8&&(Yt.put(s.x,.7,s.z+.3,4.6,0,St.setRGB(.9*r,.62*r,.12*r)),Oa.put(s.x,.05,s.z,7,0,St.setRGB(.5*r,.36*r,.06*r),0,0,1,7))}}function O2(){for(let e of u.opp){let t=Ms(e.s),i=qh[e.lane];t<-330||(ge(e.van?"van":xl[(e.s*7|0)&0],i,0,t,1,Math.PI,e.color),t>-90&&xn(i,t+2,2,4),Qs(i,t+.1,.62,.72,!0))}u.amb&&!u.amb.blocked&&Hg(u.amb.x,u.amb.s,u.amb.warn/2,!0);let n=u.amb;if(n&&n.warn<=0){let e=Ms(n.s),t=Math.floor(ut*7)%2;ge("ambulance",n.x,0,e,1),xn(n.x,e-2.7,2.2,5.6);for(let i of[-1,1]){let s=i>0==!!t?1.6:.15;Yt.put(n.x+i*.55,2.55,e,3.4*s,0,St.setRGB(.15*s,.35*s,1*s)),Oa.put(n.x+i*.9,.05,e+1,3.4*s,0,St.setRGB(.06*s,.14*s,.5*s),0,0,1,7)}}}var Pg=2.1;function z2(n){for(let e of u.objs){let t=Ms(e.s);if(!(t<-330||t>17)){if(e.ko){let i=e.ko,s=e.type==="car"?xl[e.v]:{bcone:"bcone",baril:"baril",chou:"chou",pepe:"pepe",panne:"car0",speeder:"speeder",truck:"truck",caravan:"car2",tracteur:"tracteur",boar:"boar",velo:"velo",works:"barrier",acc:"car1"}[e.type];s&&ge(s,e.x,i.y,t,1,i.r*.6,e.color,i.r*.25,i.r*.5);continue}if(e.bonus){let i=e.type==="item"?e.item:e.type,s=t<-170;if(e.type==="cub"&&s)continue;let r=.55+Math.sin(ut*3.4+e.seed*2)*.12,a=(yg[i]||1)*(e.type==="cub"?1:1.2);ge(i,e.x,r,t-.6,a,i==="finchantier"?0:Yd[i]?Math.sin(ut*Pg+e.seed*.5)*.8:ut*Pg+e.seed*.5,null,Yd[i]||0),t>-90&&(za.put(e.x,.03,t-.6,1.3,0,null,0,0,1,1.1),e.type!=="cub"&&Yt.put(e.x,r+.6,t-.9,4.4+Math.sin(ut*5)*.4,0,St.setRGB(.5,.4,.14)));continue}switch(e.type){case"car":ge(xl[e.v||0],e.x,0,t,1,0,e.color),xn(e.x,t-1.8,2,4),Qs(e.x,t,.62,.74,!1,e.brake||e.jam);break;case"truck":ge(e.choux!==void 0?"chouxtruck":"truck",e.x,0,t,1,0,e.color),xn(e.x,t-5.3,2.6,11),Qs(e.x,t,.86,.8,!1,e.brake);break;case"pepe":ge("pepe",e.x,0,t),xn(e.x,t-1.7,1.8,3.6),Qs(e.x,t,.55,.7,!1,Math.sin(ut*2)>.3),Math.floor(ut*2.6)%2&&Yt.put(e.x+.6,.7,t+.1,1.3,0,St.setRGB(1,.55,.1));break;case"tracteur":ge("tracteur",e.x,0,t,1,0,"#3f8f4a"),xn(e.x,t-2,2.4,4.4),Math.floor(ut*3)%2&&Yt.put(e.x,2.95,t-.7,2.4,0,St.setRGB(1,.55,.1));break;case"grease":ge("grease",e.x,0,t,1);break;case"speeder":if(e.dead)break;if(e.skid){let i=e.skid.r;ge("speeder",e.x+2.2*Math.sin(i),0,t-2.2+2.2*Math.cos(i),1,i,e.color),xn(e.x,t-2.2,3,4.6);break}if(e.cut||Hg(e.x,e.s,e.warn/2.1,!1),e.warn>0)break;ge("speeder",e.x,0,t,1,0,e.color),xn(e.x,t-2.2,2,4.6),Qs(e.x,t,.7,.76,!1,e.cutT>0),e.right!==void 0&&Math.floor(ut*10)%2&&Yt.put(e.x,.7,t-4.6,2.4,0,St.setRGB(.9,.9,1));break;case"caravan":ge("caravan",e.x,0,t,1,Math.cos(u.t*1.4+e.ph)*.05,e.color),xn(e.x,t-4.6,2.4,9.4),Qs(e.x,t,.9,.88,!1,!1);break;case"convoi":if(ge("convoi",e.x,0,t),xn(e.x,t-6.5,5.6,14),Math.floor(ut*4)%2)for(let i of[-1,1])Yt.put(e.x+i*2.3,1.3,t-.3,2.6,0,St.setRGB(1,.55,.1));break;case"hole":ge("hole",e.x,0,t,1.05,e.seed||0);break;case"ice":ge("ice",e.x,0,t);break;case"works":{ge("worksign",e.x+(e.lane?-1.3:1.3),0,t+5,1.05),ge("barrier",e.x,0,t-.2,1.1),ge("barrier",e.x,0,t-e.l,1.1);for(let s=0;s<e.l;s+=4.2)for(let r of[-1,1])ge("cone",e.x+r*1.45,0,t-s-1);e.l>32&&ge("digger",e.x,0,t-e.l*.5,.82,.12);let i=2+(e.seed>.5?1:0);for(let s=0;s<i;s++)ge("worker",e.x-.7+s*.7,0,t-6-s*1.1,1.05,.5-s*.5);if(Math.floor(ut*3+e.seed*2)%2)for(let s of[-1,1])Yt.put(e.x+s*1.1,1.36,t,1.8,0,St.setRGB(1,.5,.08));break}case"acc":ge("car1",e.x-.4,0,t-.4,1,.5,e.c1,0,.03),ge("car0",e.x+.5,.12,t-4.6,1,-2.2,e.c2,0,-.12),xn(e.x,t-3.4,3.4,7),ge("triangle",e.x,0,t+5),Math.floor(ut*2.4)%2&&Yt.put(e.x-.9,.8,t+.2,1.6,0,St.setRGB(1,.5,.08)),t>-120&&Math.random()<n*7&&an(e.x,1.2,-t+3.6,"smoke",1);break;case"panne":if(ge("car2",e.x+.2,0,t,1,.06,e.color),xn(e.x,t-1.8,2,4),ge("triangle",e.x,0,t+7),ge("panneman",e.x+1.6,0,t-1,1,-.6),Math.floor(ut*2.2)%2)for(let i of[-1,1])Yt.put(e.x+i*.75,.75,t+.1,1.5,0,St.setRGB(1,.55,.1));break;case"boar":ge("boar",e.x,Math.abs(Math.sin(ut*14))*.13*(e.moving?1:0),t-.7,1.15,e.dir>0?Math.PI:0),xn(e.x,t-.7,2,1.2);break;case"chou":ge("chou",e.x,0,t,1,0,null),xn(e.x,t-.5,1,1);break;case"baril":ge("baril",e.x,0,t,1.1),xn(e.x,t-.5,1,1);break;case"bcone":ge("bcone",e.x,0,t,1),xn(e.x,t-.5,1.1,1.1);break;case"velo":ge("velo",e.x,0,t,1.05,0,e.color,0,Math.sin(ut*5+e.seed)*.05),xn(e.x,t-.9,.8,1.9);break;case"police":if(ge("police",e.x,0,t,1,-.3,"#f4f6fa"),u.mode==="play"){let i=Math.floor(ut*6)%2;Yt.put(e.x+(i?.3:-.3),1.6,t-1.5,2,0,St.setRGB(.15,.35,1))}break;case"cam":ge("cam",e.x,0,t,1.25,.25),!e.checked&&Math.floor(ut*4)%2&&Yt.put(e.x-.1,1.5,t+.2,2,0,St.setRGB(1,.1,.06));break;case"jamsign":ge("jamsign",e.x,0,t,1.15,.12);break}}}}function B2(){let n=u.boss;if(!n)return;let e=-(n.off+10),t=ut,i=1-n.hp/n.max,s=n.hitT>0&&Math.floor(t*24)%2,r=Math.sin(t*9)*.05,a=n.st==="dead";ge("boss",n.x,r,e,1.12,0,s?"#ffffff":"#fff",0,a?.12*Math.sin(t*20):0),xn(n.x,e-4,8,9);let o=a?"#444":n.st==="warn"||n.st==="charge"?"#ff2a1a":i>.5?"#ff7a1f":"#ffe27a";for(let l of[-1,1]){let c=n.x+l*1.15*1.12,f=3.85*1.12+r,p=e-2.02*1.12;ge("bosseye",c,f,p,1.05,0,null),a||Yt.put(c,f,p+.3,3.6+(n.st==="warn"?Math.sin(t*22)*1.2:0),0,St.set(o).multiplyScalar(1.1)),ge("bossarm",n.x+l*3.3,3.6+r,e-1.6,1.05,l*(-.15+Math.sin(t*2.4+l)*.12),null,.1+Math.sin(t*3.1+l*1.4)*.28-(n.st==="warn"?.5:0),0),Math.floor(t*5+l)%2&&Yt.put(n.x+l*2.46,3.95,e-1.4,3.2,0,St.setRGB(1,.5,.08))}Math.random()<.35&&an(n.x+(Math.random()<.5?-1.9:1.9),7.2,n.off+10+5.6,"smoke",1),i>.5&&Math.random()<.2&&an(n.x+me(-2,2),3.5,n.off+10+2,"spark",2)}function G2(n,e){let t=u.player,i="p_"+it.vehicle;u.mode==="dying"?mh=Math.min(1,mh+n*1.4):mh=0;let s=t.inv>0&&u.star<=0&&Math.floor(ut*14)%2===0&&u.mode==="play",r=t.lift*5.4+Math.sin(ut*4)*.16*t.lift,a=Math.sin(nn(t.hop,0,1)*Math.PI)*.75,o=u.mode==="play"||u.mode==="title"?Math.sin(ut*47)*.012+Math.sin(ut*13.3)*.012:0,l=-nn((t.vx||0)*.026,-.36,.36)+mh*1.9+(u.lock>0?Math.sin(ut*16)*.4*u.lock:0),c=nn((t.vx||0)*.012,-.17,.17),f=-t.lift*.1+a*.18+(u.drag>0?-.05*u.drag:0);s||ge(i,t.x,r+a+o+(it.vehicle==="cuistax"?.04:0),-10,1.06,l,u.star>0?St.setHSL(.125,1,.58+.16*Math.sin(ut*19)).clone():it.paint,f,c);let p=1-t.lift*.55;if(za.put(t.x,.035,-10-1.8,3*p,l,null,0,0,1,5*p),!e){if(!s&&(Qs(t.x,-10+.1,it.vehicle==="titine"?.6:.7,.74+r+a,!1,u.drag>.2||(u.brakeT||0)>0),t.lift>.1))for(let d of[-1,1])Yt.put(t.x+d*.42,.5+r,-10+.5,2.4+Math.random()*.9,0,St.setRGB(1.3,.6,.2)),Yt.put(t.x+d*.42,.3+r,-10+1.3,1.6+Math.random(),0,St.setRGB(.9,.3,.1)),Math.random()<n*30&&an(t.x+d*.42,.3+r,9,"spark",1);F2(n,t.x,r),u.mayo>0&&Yt.put(t.x,1+r,-10-1.4,8.5,0,St.setRGB(.42,.38,.2)),u.gear===2&&u.mode==="play"&&!u.fly&&Math.random()<n*8&&an(t.x+me(-.6,.6),.15,10-.5,Vt.wet?"spray":"dust",1)}}Tt("theme",hp);Tt("burst",an);Tt("hen",(n,e)=>{fl.push({x:n,z:-e,t:0}),an(n,1,e,"feather",22)});Tt("odin",()=>{let n=u.player.x;for(let e=0;e<9;e++)vl(n+me(-11,11),0,-10-me(0,26),me(24,36),me(5,8),me(-.15,.15),.24);an(n,1.5,12,"gold",40)});Tt("strike",(n,e)=>{vl(n,0,-e,18,5,me(-.12,.12),.24),vl(n,0,-e,15,4,me(-.3,.3),.16)});Tt("reset",()=>{ka.length=0,ir.length=0,fl.length=0,gn.x=0});Tt("dying",()=>{an(u.player.x,1.2,12,"smoke",24),an(u.player.x,1.2,12,"glass",24)});Tt("checkpoint",()=>{an(-4,7,24,"confetti",24),an(4,7,24,"confetti",24)});function H2(n,e=192,t={}){let i=new ua,s=$d(n);s.computeBoundingBox();let r=s.boundingBox,a=r.getCenter(new L),o=r.getSize(new L),l=new ha(s,pl,1);l.setMatrixAt(0,new Mt().makeRotationY(t.ry===void 0?.6:t.ry).multiply(new Mt().makeTranslation(-a.x,-a.y,-a.z))),l.setColorAt(0,new Ye(t.color||"#ffffff")),l.frustumCulled=!1,i.add(l),i.add(new ga("#ffffff","#9a8f86",2.4));let c=new xa("#fff4de",3);c.position.set(-2,4,4),i.add(c);let f=(t.r||.5*Math.hypot(o.x,o.y,o.z))*1.02,p=new Bs(-f,f,f,-f,.1,100),d=t.el===void 0?.32:t.el;p.position.set(0,Math.sin(d)*30,Math.cos(d)*30);let h=[si.w,Fi.value.y,Fi.value.w,{...si}];Object.assign(si,{x:0,y:0,z:0,w:0});let v={...nr};Object.assign(nr,{x:1,y:1,z:1}),l.position.z=-10,p.position.z+=-10,p.lookAt(0,0,-10),Fi.value.y=0,Fi.value.w=0;let _=Ua.value.clone();Ua.value.set(-.4,.7,.5).normalize();let x=Na.value.clone(),m=Da.value.clone();Na.value.set("#bcd9f2"),Da.value.set("#6b6258");let b=In,w=Pn;Wt.setPixelRatio(1),Wt.setSize(e,e,!1),Wt.setClearColor(0,0);let g=document.createElement("canvas");g.width=g.height=e;let S=new zn(e,e,{samples:4});Wt.setRenderTarget(S),Wt.clear(),Wt.render(i,p);let E=new Uint8Array(e*e*4);Wt.readRenderTargetPixels(S,0,0,e,e,E),Wt.setRenderTarget(null),S.dispose();let C=new ImageData(e,e),M=R=>(R=R/255*1.02,255*(R<=.0031308?R*12.92:1.055*Math.pow(R,1/2.4)-.055));for(let R=0;R<e;R++)for(let P=0;P<e;P++){let N=(R*e+P)*4,O=((e-1-R)*e+P)*4,H=E[O+3];for(let D=0;D<3;D++)C.data[N+D]=M(H?Math.min(255,E[O+D]*255/H):0);C.data[N+3]=H}return g.getContext("2d").putImageData(C,0,0),Object.assign(si,h[3]),Object.assign(nr,v),Fi.value.y=h[1],Fi.value.w=h[2],Ua.value.copy(_),Na.value.copy(x),Da.value.copy(m),In=b,Pn=w,Ba(),g}var V2={get cam(){return Ft},get R3(){return Wt},camS:gn,parts:ir,get info(){return{lvlQ:Ln,dpr:Kd,calls:Wt.info.render.calls,tris:Wt.info.render.triangles}}},rl=new L;function pp(n,e,t){if(!Wt)return[0,0];let i=t-u.pos-10;return rl.set(n,e,-(t-u.pos)),rl.x+=sp*(Math.sin(si.x+i*Ir)-Math.sin(si.x)-i*Ir*nr.x),rl.project(Ft),[(rl.x*.5+.5)*In,(-rl.y*.5+.5)*Pn]}var mp=()=>Vt.g,gp=()=>Ur[u.theme].grass;var jp={};Pl(jp,{L:()=>G,MAIL:()=>ox,SITE:()=>lx,VERSION:()=>ax,WHO:()=>Ap,applyCar:()=>Al,brP:()=>lS,dev:()=>cS,hudShot:()=>oS,loop:()=>$p,opaque:()=>J2,pause:()=>cr,preload:()=>xx,setLang:()=>zh,start:()=>Yp,step:()=>Sx,toast:()=>os});var Ah={};Pl(Ah,{D:()=>vn,endlessOpen:()=>Th,load:()=>vp,nStars:()=>Eh,open:()=>as,save:()=>Hn,starKey:()=>wh,starsOf:()=>rs,totalStars:()=>bl,wipe:()=>bp});var Vg="br2",xp=()=>({v:2,lang:null,music:.7,sound:.9,vib:!0,quality:"auto",calm:!1,buttons:!1,tut:!1,cubs:0,best:0,bestEndless:0,stars:{},score:{},cars:["titine"],car:"titine",paint:{},folk:[],words:[],seenStorm:!1}),vn=xp();function vp(){try{let n=JSON.parse(localStorage.getItem(Vg)||"null");n&&n.v===2?vn={...xp(),...n}:(vn.best=+(localStorage.getItem("br_best")||0)||0,localStorage.getItem("br_vib")==="0"&&(vn.vib=!1))}catch{}fi.some(n=>n.id===vn.car)||(vn.car="titine")}function Hn(){try{localStorage.setItem(Vg,JSON.stringify(vn))}catch{}}function bp(){let n={lang:vn.lang,music:vn.music,sound:vn.sound,vib:vn.vib,quality:vn.quality,calm:vn.calm,buttons:vn.buttons};vn={...xp(),...n},Hn()}var wh=(n,e)=>e+"-"+n,rs=(n,e)=>vn.stars[wh(n,e)]||[0,0,0],Eh=n=>n[0]+n[1]+n[2],bl=()=>Object.values(vn.stars).reduce((n,e)=>n+Eh(e),0),as=(n,e)=>e===0?n===0||rs(n-1,0)[0]>0:rs(Un.length-1,0)[0]>0&&(n===0||rs(n-1,1)[0]>0),Th=()=>rs(2,0)[0]>0;var Rh={route:60,boss:21.3333,kermesse:18.9474,accueil:30},bt,_l,Ch,Ha,Pr,Ga,Ih={},sr=null,Sp=null,Ph,Va={m:.7,f:.9},qg=1,rt={},Wg=0,_p=0;function rr(){if(!bt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;bt=new n({latencyHint:"interactive"}),W2()}bt.state!=="running"&&bt.resume().catch(()=>{})}function Ep(){bt&&bt.suspend().catch(()=>{})}function Lh(){bt&&bt.resume().catch(()=>{})}function yl(n,e){if(Va={m:n,f:e},!bt)return;let t=bt.currentTime;Ch.gain.setTargetAtTime(n*n*.5*qg,t,.08),Ha.gain.setTargetAtTime(e*e*.9,t,.05),Pr.gain.setTargetAtTime(e*e*.9,t,.05)}function ar(n){qg=n?.4:1,bt&&(yl(Va.m,Va.f),Ga.frequency.setTargetAtTime(n?700:19e3,bt.currentTime,.12))}function W2(){let n=bt,e=n.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=6,e.connect(n.destination),_l=n.createGain(),_l.connect(e),Ga=n.createBiquadFilter(),Ga.type="lowpass",Ga.frequency.value=19e3,Ga.connect(_l),Ch=n.createGain(),Ch.connect(Ga),Ha=n.createGain(),Ha.connect(_l),Pr=n.createGain(),Pr.connect(_l),yl(Va.m,Va.f),Ph=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let t=Ph.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;$2();for(let i of["accueil","route","gagne","perdu","kermesse","boss"])X2(i);document.addEventListener("visibilitychange",()=>document.hidden?Ep():Lh())}async function X2(n){try{let e=await fetch("audio/"+n+".mp3"),t=await e.arrayBuffer();Ih[n]=await bt.decodeAudioData(t),Sp===n&&bn(n,!0)}catch{}}function bn(n,e){if(Sp===n&&!e||(Sp=n,!bt))return;let t=bt.currentTime;if(sr&&(sr.n!==n||!n)){let r=sr;sr=null,r.g.gain.cancelScheduledValues(t),r.g.gain.setTargetAtTime(0,t,.16),r.s.stop(t+1.2)}if(!n||!Ih[n]||sr)return;let i=bt.createBufferSource(),s=bt.createGain();i.buffer=Ih[n],Rh[n]&&(i.loop=!0,i.loopStart=.3,i.loopEnd=.3+Rh[n]),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(1,t+(Rh[n]?.5:.03)),i.connect(s).connect(Ch),i.start(t,Rh[n]?.3:0),sr={n,s:i,g:s}}function We(n,e,t={}){let i=bt.currentTime+(t.t||0),s=bt.createOscillator(),r=bt.createGain();s.type=t.type||"sine",s.frequency.setValueAtTime(n,i),t.to&&s.frequency.exponentialRampToValueAtTime(t.to,i+e*(t.k||1));let a=t.v===void 0?.3:t.v;r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(a,i+(t.a||.005)),t.hold&&r.gain.setValueAtTime(a,i+e*.7),r.gain.exponentialRampToValueAtTime(1e-4,i+e);let o=s;if(t.lp){let l=bt.createBiquadFilter();l.type="lowpass",l.frequency.value=t.lp,o.connect(l),o=l}if(o.connect(r),t.pan&&bt.createStereoPanner){let l=bt.createStereoPanner();l.pan.value=t.pan,r.connect(l).connect(Ha)}else r.connect(Ha);return s.start(i),s.stop(i+e+.05),s}function At(n,e={}){let t=bt.currentTime+(e.t||0),i=bt.createBufferSource(),s=bt.createGain(),r=bt.createBiquadFilter();i.buffer=Ph,i.loop=!0,r.type=e.type||"bandpass",r.Q.value=e.q||.8,r.frequency.setValueAtTime(e.f||1e3,t),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,t+n);let a=e.v===void 0?.3:e.v;s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(a,t+(e.a||.004)),s.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(r).connect(s).connect(Ha),i.start(t,Math.random()*1.5),i.stop(t+n+.05)}var q2=[0,2,4,7,9,12,14,16,19,21,24],wp={coin(){let n=performance.now();_p=n-Wg<520?Math.min(_p+1,10):0,Wg=n;let e=587*Math.pow(2,q2[_p]/12);We(e*.5,.07,{type:"triangle",v:.2,to:e}),We(e,.16,{v:.22,t:.03}),We(e*2,.1,{v:.07,t:.035})},power(){[0,4,7,12,16].forEach((n,e)=>We(523*Math.pow(2,n/12),.22,{type:"triangle",v:.2,t:e*.055})),At(.35,{f:5e3,to:9e3,v:.05})},lane(n){if(At(.13,{f:900,to:2200,v:.07,q:1.5}),n)for(let e=0;e<4;e++)At(.03,{f:180,v:.35,t:.05+e*.045,q:2})},gear(n){At(.05,{f:1400,v:.16}),We([150,200,260][n],.14,{type:"sawtooth",v:.1,to:[110,260,380][n],lp:900}),n===2&&At(.4,{f:700,to:3200,v:.09,a:.08})},crash(n=1){At(.5*n+.1,{f:900,to:220,v:.7*n,q:.5}),At(.22,{f:3800,to:1600,v:.35*n,q:.7}),We(110,.34,{type:"square",to:38,v:.35*n,lp:600});for(let e=0;e<6;e++)We(1200+Math.random()*3200,.12,{type:"triangle",v:.05*n,t:.05+Math.random()*.3})},thump(n=1){We(130,.2,{to:42,v:.6*n}),At(.09,{f:320,v:.4*n}),We(90,.16,{to:40,v:.35*n,t:.13}),n>=1&&wp.hen()},hen(){[0,.11,.2].forEach((n,e)=>{We(620+e*90,.09,{type:"sawtooth",to:880+e*180,v:.16,t:n+.08,lp:2600})}),We(760,.42,{type:"sawtooth",to:1250,k:.35,v:.2,t:.36,lp:3e3}),We(1180,.2,{type:"sawtooth",to:620,v:.13,t:.62,lp:2600})},shield(){We(330,.3,{type:"triangle",to:990,v:.25}),At(.35,{f:2600,v:.2,q:3}),[0,5,9].forEach((n,e)=>We(660*Math.pow(2,n/12),.3,{v:.12,t:.05+e*.05}))},storm(){At(.9,{f:400,to:4200,v:.5,a:.15,q:.6});for(let n=0;n<12;n++)We(300+Math.random()*900,.1,{type:"square",v:.07,t:n*.05,lp:2e3});We(70,.7,{to:180,v:.4})},rocket(){At(1.5,{f:260,to:1900,v:.5,a:.12,q:.5}),We(80,1.2,{type:"sawtooth",to:420,v:.18,lp:900})},land(){We(120,.22,{to:45,v:.5}),At(.16,{f:700,v:.3}),At(.3,{f:2400,v:.12,t:.05})},near(){At(.22,{f:1500,to:4200,v:.16,q:1.2}),We(988,.1,{type:"triangle",v:.16,t:.03}),We(1480,.16,{type:"triangle",v:.16,t:.09})},mult(n){let e=440*Math.pow(2,n*2/12);[0,7,12].forEach((t,i)=>We(e*Math.pow(2,t/12),.2,{type:"square",v:.07,t:i*.06,lp:3200}))},checkpoint(){[0,4,7,12].forEach((n,e)=>{We(392*Math.pow(2,n/12),.3,{type:"sawtooth",v:.12,t:e*.08,lp:2400})}),At(.8,{f:6e3,v:.06,t:.2})},good(){We(659,.12,{type:"triangle",v:.22}),We(988,.22,{type:"triangle",v:.22,t:.09})},bad(){We(220,.18,{type:"square",v:.14,lp:1200}),We(165,.3,{type:"square",v:.14,t:.14,lp:1e3})},radar(){We(1760,.06,{type:"square",v:.09,lp:4e3})},shutter(){At(.03,{f:4500,v:.6}),At(.05,{f:2500,v:.4,t:.07}),We(3e3,.3,{v:.05,to:6e3})},horn(){for(let n of[349,440])We(n,.45,{type:"sawtooth",v:.13,hold:1,lp:1800})},horn2(){for(let n of[0,.2,.4])for(let e of[415,523])We(e,.13,{type:"sawtooth",v:.13,t:n,hold:1,lp:2400})},whoosh(){At(.8,{f:300,to:1800,v:.35,a:.3,q:.8}),We(180,.8,{type:"sawtooth",to:90,v:.12,lp:900})},grease(){We(300,.2,{to:90,v:.3}),At(.28,{f:700,to:260,v:.42,q:1.6,type:"lowpass"});for(let n=0;n<9;n++)At(.05,{f:3200+Math.random()*3800,v:.13,t:.1+n*.055,q:3})},zap(n=1){At(.09,{f:5200,to:2200,v:.16*n,q:1.2}),We(1900+Math.random()*900,.07,{type:"sawtooth",to:240,v:.05*n})},thunder(){At(.12,{f:4200,to:1500,v:.55,q:.5}),At(2.1,{f:420,to:55,v:.95,q:.5,type:"lowpass",a:.03}),We(74,1.5,{to:30,v:.5});for(let n=0;n<6;n++)At(.3,{f:300,to:80,v:.4,t:.25+n*.2,type:"lowpass"});[0,7,12].forEach(n=>We(147*Math.pow(2,n/12),1.3,{type:"sawtooth",v:.07,a:.05,hold:1,lp:1500}))},boar(){for(let n=0;n<3;n++)We(120+n*12,.15,{type:"sawtooth",to:70,v:.35,t:n*.17,lp:620})},skid(){At(.6,{f:2600,to:1500,v:.24,q:6}),We(1500,.5,{type:"sawtooth",to:900,v:.05})},smash(){At(.25,{f:1400,to:400,v:.4}),We(200,.15,{type:"square",to:70,v:.2,lp:900}),We(1320,.15,{type:"triangle",v:.12})},sprint(){[0,0,7].forEach((n,e)=>We(523*Math.pow(2,n/12),e===2?.4:.12,{type:"sawtooth",v:.14,t:e*.14,lp:2600}))},beep(){We(1100,.11,{type:"square",v:.14,lp:3e3})},drop(){We(500,.16,{to:140,v:.18})},bosshit(){We(170,.4,{type:"square",to:60,v:.35,lp:900}),At(.35,{f:1800,to:500,v:.4});for(let n of[523,1174,1700])We(n,.4,{type:"triangle",v:.09})},bossroar(){We(70,1.5,{type:"sawtooth",to:48,v:.5,a:.1,lp:500}),We(93,1.5,{type:"square",to:60,v:.25,a:.15,lp:420}),At(1.4,{f:240,v:.4,a:.2});for(let n of[0,.5,1])We(1e3,.22,{type:"square",v:.07,t:n,lp:3e3})},boom(){At(1.6,{f:500,to:60,v:.9,q:.4,type:"lowpass"}),We(90,1.1,{to:28,v:.7});for(let n=0;n<10;n++)We(700+Math.random()*2600,.3,{type:"triangle",v:.05,t:.1+Math.random()*.9})},siren(){},star(){We(1047,.1,{type:"triangle",v:.2}),We(1568,.35,{type:"triangle",v:.24,t:.08}),At(.4,{f:7e3,v:.08,t:.05})},tap(){At(.03,{f:2200,v:.14}),We(740,.05,{type:"triangle",v:.1})},buy(){[0,4,7,11,12].forEach((n,e)=>We(523*Math.pow(2,n/12),.25,{type:"triangle",v:.18,t:e*.07})),At(.12,{f:6e3,v:.2}),At(.12,{f:7500,v:.2,t:.1})},no(){We(196,.2,{type:"square",v:.13,lp:900})},bell(){for(let n of[0,.16])We(2093,.4,{v:.14,t:n}),We(4186*1.01,.25,{v:.05,t:n})}};function on(n,e){!bt||bt.state!=="running"||Va.f<=0||!wp[n]||wp[n](e)}function $2(){let n=bt,e=(r,a,o)=>{let l=n.createOscillator();return l.type=r,l.frequency.value=a,l.connect(o),l.start(),l},t=(r,a)=>{let o=n.createGain();return o.gain.value=r,o.connect(a),o},i=(r,a,o,l)=>{let c=n.createBiquadFilter();return c.type=r,c.frequency.value=a,c.Q.value=o,c.connect(l),c};rt.g=t(0,Pr),rt.lp=i("lowpass",420,1.2,rt.g),rt.am=t(.6,rt.lp),rt.o1=e("sawtooth",50,rt.am),rt.g2=t(.45,rt.lp),rt.o2=e("square",25,rt.g2),rt.lfoG=t(.35,rt.am.gain),rt.lfo=e("sine",25,rt.lfoG),rt.wg=t(0,Pr),rt.wo=e("sine",600,rt.wg);let s=(r,a,o)=>{let l=t(0,Pr),c=i(o,r,a,l),f=n.createBufferSource();return f.buffer=Ph,f.loop=!0,f.connect(c),f.start(),{g:l,b:c}};rt.road=s(500,.5,"lowpass"),rt.rain=s(3200,.4,"bandpass"),rt.jet=s(700,.5,"lowpass"),rt.sg=t(0,Pr),rt.slp=i("lowpass",1800,.7,rt.sg),rt.so=e("triangle",440,t(.8,rt.slp)),rt.so2=e("square",440,t(.14,rt.slp))}var Xg={titine:[46,1,420],camion:[36,1.1,380],break:[42,.9,400],cuistax:[0,0,0],tracteur:[24,1.5,300],roadstar:[0,0,0]},yp=3,Mp=0;function $g(n,e,t,i){if(!bt||bt.state!=="running")return;let s=bt.currentTime,r=n.mode==="play",a=r?Vi()/30:0,o=(v,_,x=.06)=>v.setTargetAtTime(_,s,x),[l,c,f]=Xg[t]||Xg.titine,p=n.fly>0,d=l*(1+a*.95+[0,.18,.45][n.gear||0])*(1+Math.min(.12,Math.abs(n.player.vx||0)*.01));o(rt.g.gain,r&&c&&!p?.085*c:0,.1),l&&(o(rt.o1.frequency,d),o(rt.o2.frequency,d/2),o(rt.lfo.frequency,d/2),o(rt.lp.frequency,f+a*420+(n.gear===2?260:0))),o(rt.wg.gain,r&&t==="roadstar"&&!p?.022:0,.1),o(rt.wo.frequency,380+a*620),o(rt.road.g.gain,r&&!p?.03+.045*a:0,.1),o(rt.road.b.frequency,260+a*420+(n.player.lane===3?700:0)),o(rt.rain.g.gain,i&&(r||n.mode==="title")&&!n.tunnel?.035:0,.3),o(rt.jet.g.gain,p&&r?.3:0,.1),o(rt.jet.b.frequency,p?900:300);let h=r&&n.amb;if(h){let v=h.warn>0?14+h.warn*22:Math.abs(h.s-n.pos-10);o(rt.sg.gain,.16/(1+v*v*.0022),.08);let _=Math.floor(n.t/.55)%2,x=h.passed?.93:1.05;o(rt.so.frequency,(_?587:440)*x,.012),o(rt.so2.frequency,(_?587:440)*x,.012)}else o(rt.sg.gain,0,.15);r&&n.star>0&&(Mp-=e,Mp<=0&&(Mp=.12+Math.random()*.3,on("zap",.6+Math.random()*.6))),r&&t==="cuistax"&&(yp-=e,yp<=0&&(yp=5+Math.random()*7,on("bell")))}Tt("sfx",on);Tt("boss",n=>{on(n==="start"?"bossroar":"boom")});Tt("dying",()=>{on("crash",1)});Tt("strike",()=>on("zap",2));var Yg=()=>bt?{ctx:bt.state,musiques:Object.keys(Ih),en_cours:sr&&sr.n}:null;var Nh={code:"fr",label:"Fran\xE7ais",ui:{tagline:"Survis aux autoroutes belges",play:"Jouer",cont:"Continuer",map:"\xC9tapes",garage:"Garage",album:"Album",settings:"R\xE9glages",back:"Retour",close:"Fermer",ok:"Compris",pause:"Pause sur l\u2019aire",resume:"Reprendre la route",restart:"Recommencer",quit:"Quitter vers les \xE9tapes",next:"\xC9tape suivante",again:"Rejouer",toMap:"Voir les \xE9tapes",bonusGo:"Vers le bonus",home:"Accueil",score:"Score",best:"Record",cub:"Cuberdons",stars:"\xC9toiles",distance:"Distance",newBest:"Nouveau record !",earned:"Gagn\xE9",total:"Total",near:"Ric-rac",crash:"Accrochages",over:"En panne !",overSub:"La d\xE9panneuse arrive. Dans deux heures.",contFree:"R\xE9parer et continuer",contOnce:"Une fois par \xE9tape",giveUp:"Rentrer en train",done:"\xC9tape boucl\xE9e !",border:"Fronti\xE8re franchie !",bonusDone:"Bonus termin\xE9 !",final:"Tu as travers\xE9 la Belgique !",finalSub:"Et la voiture roule encore. Le Tour 2 est ouvert : m\xEAmes routes, moins de piti\xE9.",locked:"Bloqu\xE9",needStage:"Termine l\u2019\xE9tape pr\xE9c\xE9dente",needEndless:"Termine l\u2019\xE9tape 3 pour l\u2019ouvrir",endless:"Ring sans fin",endlessSub:"Roule jusqu\u2019\xE0 la panne. Un tunnel m\xE8ne d\u2019une r\xE9gion \xE0 l\u2019autre.",tour1:"Tour 1",tour2:"Tour 2",tour2Lock:"Termine les six \xE9tapes du Tour 1",stage:"\xC9tape",region:"R\xE9gion",buy:"Acheter",use:"Conduire",used:"Au volant",color:"Couleur",missing:"Il te manque {n} cuberdons",notEnough:"Pas assez de cuberdons",albumFolk:"Folklore",albumWords:"Lexique belge",folkHint:"\xC0 croiser sur un pont",wordHint:"Mot \xE0 d\xE9couvrir",newWord:"Nouveau mot",newFolk:"Ajout\xE9 \xE0 l\u2019album",newCar:"Au garage !",language:"Langue",music:"Musique",sounds:"Bruitages",vibration:"Vibrations",quality:"Image",qAuto:"Auto",qLow:"L\xE9g\xE8re",qMedium:"Moyenne",qHigh:"Belle",calm:"Effets doux",calmSub:"Moins de secousses et pas de flash",buttons:"Boutons \xE0 l\u2019\xE9cran",buttonsSub:"En plus des gliss\xE9s",tutorial:"Revoir le tutoriel",reset:"Effacer ma progression",resetAsk:"Tout effacer ? \xC9toiles, garage et album repartent \xE0 z\xE9ro.",yes:"Oui, effacer",no:"Non",on:"Oui",off:"Non",about:"\xC0 propos",privacy:"Confidentialit\xE9",editor:"\xC9diteur et contact",country:"Belgique",creditsT:"Cr\xE9dits",privacyLink:"Lire la politique compl\xE8te",version:"Version",aboutText:"Belgian Roads est un jeu humoristique et ind\xE9pendant. Il n\u2019est li\xE9 \xE0 aucune administration, aucune marque et aucune ville. Les travaux, eux, sont malheureusement r\xE9els.",credits:"Id\xE9e, musique et direction : {who}. Programmation et mod\xE8les 3D : Claude (Anthropic). Police Overpass, sous licence SIL OFL. Moteur three.js, sous licence MIT. Banque de sons FluidR3, sous licence MIT.",privacyText:"Le jeu ne collecte aucune donn\xE9e. Pas de compte, pas de publicit\xE9, pas de suivi. Ta progression reste sur cet appareil.",howto:"Mode d\u2019emploi",objects:"\xC0 ramasser",dangers:"\xC0 \xE9viter",beer:"Au volant, c\u2019est z\xE9ro alcool. Lui, il ne conduit pas.",storm:"Temp\xEAte de frites",rocket:"Fus\xE9e",swipe:"Glisse sur l\u2019\xE9cran",loading:"On sort la voiture du garage\u2026",webgl:"Ton appareil ne peut pas afficher la 3D du jeu.",kmh:"km/h",gears:["P\xE9p\xE8re","Normal","\xC0 fond"],mirror:"R\xE9tro",stars3:"Trois \xE9toiles !",bonusEarn:"{n} {item} ramass\xE9s",leg:"R\xE9gion {n}",shake:"",resumeIn:"Pr\xEAt ?"},tut:{right:"Glisse vers la droite pour changer de bande",left:"Et vers la gauche",up:"Glisse vers le haut pour acc\xE9l\xE9rer",down:"Et vers le bas pour ralentir",cub:"Ramasse les cuberdons : c\u2019est ta monnaie",done:"C\u2019est tout ! Bonne route, et courage."},levels:{bxl:{name:"Le Ring de Bruxelles",from:"Bruxelles",to:"Ring Ouest",mid:["Zaventem","Uccle"],sub:"Aube sur la capitale"},mons:{name:"Plein soleil sur le Hainaut",from:"Ring",to:"Mons",mid:["Hal","Soignies"],sub:"Des travaux et des g\xE9ants"},val:{name:"Cap sur la France",from:"Mons",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Heure dor\xE9e, fronti\xE8re au bout"},liege:{name:"La drache de Li\xE8ge",from:"Li\xE8ge",to:"Aix-la-Chapelle",mid:["Herstal","Welkenraedt"],sub:"Essuie-glaces en vitesse max"},ard:{name:"Nuit d\u2019Ardenne",from:"Namur",to:"Arlon",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Sangliers, verglas, brouillard"},anv:{name:"Le Chantier \xC9ternel",from:"Anvers",to:"Breda",mid:["Brecht","Meer"],sub:"Il t\u2019attend avant la fronti\xE8re"},ring:{name:"Ring sans fin",to:"nulle part"}},bonus:{fr:{name:"P\xE9ages de France",sub:"Prends la barri\xE8re verte, ramasse les croissants",item:"croissants"},de:{name:"Autobahn sans limite",sub:"300 km/h, et un max de bretzels",item:"bretzels"},lux:{name:"Le plein au Luxembourg",sub:"Ramasse les jerrycans avant la pompe",item:"jerrycans"},nl:{name:"Piste cyclable hollandaise",sub:"\xC9vite les v\xE9los, ramasse les stroopwafels",item:"stroopwafels"}},obj:{finish:"Arriver au bout",cub:"Ramasser {n} cuberdons",crash:["Aucun accrochage","1 accrochage maximum","2 accrochages maximum"],amb:"Laisser passer {n} ambulances",holes:"\xC9viter tous les nids-de-poule",near:"R\xE9ussir {n} ric-rac",flash:"Ne pas se faire flasher",fast:"Rouler {n} m \xE0 fond",mult:"Atteindre le multiplicateur \xD7{n}"},veh:{titine:{n:"La Titine",d:"Trois couches de peinture, z\xE9ro airbag, un c\u0153ur \xE9norme.",p:"Fiable. Enfin, presque."},camion:{n:"La friterie ambulante",d:"Elle sent bon \xE0 deux kilom\xE8tres.",p:"Part avec un cornet et en trouve plus"},break:{n:"Le break des vacances",d:"La c\xF4te, le chien, et trop de valises.",p:"Une vie de plus"},cuistax:{n:"Le cuistax",d:"Emprunt\xE9 \xE0 la digue. On le rendra lundi.",p:"Attire les cuberdons"},tracteur:{n:"Le tracteur du tonton",d:"Il roule partout, surtout o\xF9 il ne faut pas.",p:"Insensible aux nids-de-poule"},roadstar:{n:"La Roadstar",d:"Un cabriolet avec des fus\xE9es. Pourquoi pas.",p:"Part avec une fus\xE9e, vole plus longtemps"}},items:{cub:["Cuberdon","La monnaie du jeu"],frite:["Cornet de frites","Un bouclier. \xC0 trois : temp\xEAte !"],roadstar:["Fus\xE9e","S\u2019envole au-dessus du trafic"],gaufre:["Gaufre","Des points, avec de la chantilly"],praline:["Praline","Mode ODIN : cinq secondes invincible"],speculoos:["Speculoos","Ralentit le temps jusqu\u2019au prochain choc"],pistolet:["Pistolet fourr\xE9","Rend une vie"],mayo:["Mayonnaise","Attire tout jusqu\u2019au prochain choc"],graisse:["Graisse de friture","L\xE2che-la quand un chauffard te colle : il part dans le d\xE9cor"]},dangers:{hole:["Nid-de-poule","Attention \xE0 la poule"],amb:["Ambulance","Quitte la bande \xE9clair\xE9e en bleu"],cam:["Radar","L\xE8ve le pied avant de le passer"],bau:["Bande d\u2019arr\xEAt d\u2019urgence","Trois secondes, pas plus"],speeder:["Chauffard","Ses phares montrent la bande o\xF9 il va passer"],works:["Travaux","Depuis 1997"]},folk:{manneken:{n:"Manneken-Pis",m:"Manneken-Pis sur le pont !",d:"Le plus petit et le plus c\xE9l\xE8bre des Bruxellois. Il poss\xE8de plus de mille costumes et n\u2019en porte aucun la plupart du temps."},gilles:{n:"Les Gilles de Binche",m:"Les Gilles de Binche !",d:"Au carnaval, ils lancent des oranges \xE0 la foule. Les relancer porte malheur, et \xE7a ne se fait pas."},giants:{n:"Les g\xE9ants d\u2019Ath",m:"Les g\xE9ants d\u2019Ath !",d:"Goliath se marie chaque ann\xE9e au mois d\u2019ao\xFBt. Il combat David le m\xEAme jour. Une journ\xE9e charg\xE9e."},dragon:{n:"Le Doudou de Mons",m:"Le Doudou est sorti !",d:"Saint Georges affronte le dragon sur la Grand-Place. Un crin de sa queue porte bonheur toute l\u2019ann\xE9e."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s te salue !",d:"La marionnette li\xE9geoise au nez rouge. Mauvaise t\xEAte, grand c\u0153ur, et toujours raison."},moussis:{n:"Les Blancs Moussis",m:"Les Blancs Moussis !",d:"\xC0 la Laetare de Stavelot, ils taquinent tout le monde avec leur long nez rouge et des vessies de porc."},stilts:{n:"Les \xE9chasseurs de Namur",m:"Les \xE9chasseurs de Namur !",d:"Ils se battent perch\xE9s sur des \xE9chasses depuis le quinzi\xE8me si\xE8cle. Pour l\u2019\xC9chasse d\u2019or."},brabo:{n:"Brabo",m:"Brabo lance la main !",d:"Il a tranch\xE9 la main du g\xE9ant et l\u2019a jet\xE9e dans l\u2019Escaut. C\u2019est la l\xE9gende d\u2019Anvers."}},words:[["Drache","Une pluie battante, soudaine et tr\xE8s mouill\xE9e.","\xAB Prends ton parapluie, il va dracher. \xBB"],["Brol","Du d\xE9sordre, ou un truc sans nom.","\xAB C\u2019est quoi ce brol dans ton coffre ? \xBB"],["Dikkenek","Un gros cou : quelqu\u2019un qui se vante.","\xAB Il double \xE0 droite, le dikkenek. \xBB"],["Ket","Un gamin de Bruxelles, un vrai.","\xAB Salut ket, \xE7a va ? \xBB"],["Couque","Une viennoiserie, ou un gros biscuit.","\xAB Une couque au beurre pour la route ? \xBB"],["Dringuelle","Un pourboire, un peu d\u2019argent de poche.","\xAB Mamy m\u2019a donn\xE9 une dringuelle. \xBB"],["Septante","Soixante-dix, mais en logique.","\xAB J\u2019habite au septante-sept. \xBB"],["Tant\xF4t","Un peu plus tard, ou un peu plus t\xF4t.","\xAB On se voit tant\xF4t ! \xBB"],["Loque","Un torchon ou une serpilli\xE8re.","\xAB Passe un coup de loque sur le pare-brise. \xBB"],["Amai","Un \xAB oh l\xE0 l\xE0 \xBB venu de Flandre.","\xAB Amai, quel bouchon ! \xBB"],["Zinneke","Un chien b\xE2tard, ou un Bruxellois fier de ses m\xE9langes.","\xAB Moi ? Un pur zinneke. \xBB"],["En stoemelings","En cachette, sans faire de bruit.","\xAB Il a pris la BAU en stoemelings. \xBB"],["Fritkot","La baraque \xE0 frites. Un monument national.","\xAB Rendez-vous au fritkot. \xBB"],["GSM","Un t\xE9l\xE9phone portable.","\xAB L\xE2che ton GSM quand tu conduis. \xBB"],["Savoir","Pouvoir, \xEAtre capable de.","\xAB Je ne sais pas ouvrir le coffre. \xBB"],["Il fait cru","Il fait froid et humide.","\xAB Mets ta veste, il fait cru. \xBB"],["End\xE9ans","Dans le d\xE9lai de.","\xAB Travaux finis end\xE9ans les vingt ans. \xBB"],["Carabistouille","Une b\xEAtise, une histoire invent\xE9e.","\xAB Fin du chantier demain ? Carabistouille ! \xBB"],["Tirer son plan","Se d\xE9brouiller tout seul.","\xAB Le GPS est mort, tire ton plan. \xBB"],["Un \u0153uf \xE0 peler","Avoir un compte \xE0 r\xE9gler avec quelqu\u2019un.","\xAB J\u2019ai un \u0153uf \xE0 peler avec ce chantier. \xBB"]],msg:{"crash.hole":["Nid-de-poule ! Jante voil\xE9e","Potverdekke, un trou !","La poule n\u2019est pas contente"],"crash.works":["En plein dans les travaux !","Le chantier \xE9tait pourtant ferm\xE9\u2026"],"crash.acc":["Carambolage !","Un accident de plus"],"crash.car":["Accrochage ! Constat ?","Non, peut-\xEAtre !","A\xEFe, la carrosserie"],"crash.truck":["Embouti le camion !","Il ne t\u2019a pas vu, fieu"],"crash.panne":["La voiture en panne !","Sur la BAU, vraiment ?"],"crash.amb":["Tu as bloqu\xE9 l\u2019ambulance !"],"crash.pepe":["Tu as embouti le p\xE9p\xE9 !","Le p\xE9p\xE9 ne bouge pas"],"crash.tracteur":["Dans le tracteur !"],"crash.speeder":["Le dikkenek t\u2019a percut\xE9 !"],"crash.caravan":["La caravane t\u2019a eu !"],"crash.convoi":["Contre le cornet g\xE9ant !"],"crash.boss":["\xC9cras\xE9 par le chantier !"],"crash.bcone":["Un c\xF4ne du chantier !"],"crash.baril":["Un baril de goudron !"],"crash.boar":["Le sanglier avait priorit\xE9 !"],"crash.chou":["Glissade sur un chou !"],"crash.velo":["Pardon, meneer !"],shield:["Le cornet t\u2019a prot\xE9g\xE9 !"],storm:["TEMP\xCATE DE FRITES !"],fly:["D\xE9collage !"],tunnel:["Tunnel : croise les doigts"],fog:["Brouillard ! On n\u2019y voit plus rien"],boar:["Sanglier !"],choux:["Des choux de Bruxelles !"],ice:["Verglas !"],bau:["Amende : la BAU n\u2019est pas une bande !"],"grease.hit":["Bien huil\xE9, le chauffard !","Dans le d\xE9cor, fieu !","Et une friture, une !"],"grease.amb":["Pas sur l\u2019ambulance !"],"flash.bau":["Flash\xE9 sur la BAU !"],"flash.cam":["Flash\xE9 \xE0 {n} km/h !"],"flash.ok":["Radar pass\xE9, tout sage"],"toll.hint":["Prends la barri\xE8re verte"],"toll.ok":["\xC7a passe !"],"toll.no":["Barri\xE8re ferm\xE9e !"],"amb.ok":["Merci pour l\u2019ambulance !"],"got.frite":["Cornet ! Bouclier pr\xEAt"],"got.frite3":["3 cornets : temp\xEAte pr\xEAte !"],"got.gaufre":["Gaufre ! Avec chantilly"],"got.roadstar":["Fus\xE9e en stock !"],"got.praline":["MODE ODIN !","P\xC8RE DE TOUTE CHOSE !"],"got.speculoos":["Speculoos ! Jusqu\u2019au prochain choc"],"got.pistolet":["Un pistolet ! +1 vie"],"got.mayo":["Mayo ! Tout colle, jusqu\u2019au choc"],"bonus.count":["{n} {item} !"],"cp.clean":["{city} sans une griffe !"],"cp.pass":["{city}, on continue"],"sprint.border":["Derni\xE8re ligne droite !"],"sprint.city":["{city} est en vue !"],"speeder.right":["Doubl\xE9 par la droite !"],"speeder.left":["Et sans clignotant !"],"boss.dead":["CHANTIER TERMIN\xC9 ! +{n}"],"boss.hit":["Fin de chantier ! Il recule"],"boss.storm":["Pleine frite !"],"boss.back":["Il fait marche arri\xE8re !"],"boss.star":["Praline contre pelleteuse !"],"say.hog":["Chauffard derri\xE8re ! La graisse !"],"say.near5":["Ric-rac ! Tu tires ton plan"],"say.mult5":["\xD75 ! Oufti !"],"say.clean":["Pas une griffe : bravo fieu"],"say.noholes":["Aucun nid-de-poule. En Belgique !"],"say.holes3":["La collection de poules avance"],"say.flash2":["Deux photos ! Tu veux l\u2019album ?"],"say.amb3":["Trois ambulances : bien \xE9lev\xE9"],"say.amb5":["Cinq ! L\u2019h\xF4pital te remercie"]},bossName:"Le Chantier \xC9ternel",bossHint:"Attrape les panneaux de fin de chantier",news:{1:"Le p\xE9p\xE9 \xE0 60 et les radars. La praline r\xE9veille Odin.",2:"Des chauffards te collent au train ? L\xE2che la graisse de friture.",3:"Caravanes et camions de choux. Speculoos et mayo durent jusqu\u2019au choc.",4:"Brouillard, verglas et sangliers. Courage.",5:"Convois exceptionnels. Et quelque chose de tr\xE8s gros, au bout."},radioName:"Info trafic",radio:{all:["Ring de Bruxelles : bouchon signal\xE9 depuis 1997.","Un nid-de-poule a \xE9t\xE9 rebouch\xE9 ce matin. Les autorit\xE9s enqu\xEAtent.","Travaux sur toute la ligne. Fin pr\xE9vue en 2041, peut-\xEAtre.","Un automobiliste a trouv\xE9 une route sans travaux. Il est attendu en clinique.","Une poule sauvage aper\xE7ue dans un nid-de-poule. Prudence.","M\xE9t\xE9o : averses, puis drache, puis averses.","On recherche des panneaux \xAB fin de chantier \xBB. Aucun t\xE9moin.","Un camion de gaufres est en panne. Merci de ne pas vous arr\xEAter. Trop tard.","La bande d\u2019arr\xEAt d\u2019urgence n\u2019est pas une bande de d\xE9passement. M\xEAme pour toi.","P\xE9nurie de sauce andalouse sur les aires d\u2019autoroute. La cellule de crise est r\xE9unie.","Un dikkenek en voiture noire double tout le monde. Il est en retard pour rien.","Six ministres de la Mobilit\xE9 se sont r\xE9unis. Ils ont fix\xE9 la date de la prochaine r\xE9union."],bxl:["Tunnel de Bruxelles : la plaque du plafond tient encore. Bonne nouvelle.","Le Ring est fluide ! Pardon, erreur de lecture."],mons:["Le Doudou est sorti. Le dragon a \xE9t\xE9 vu pr\xE8s de l\u2019autoroute.","Binche : les Gilles r\xE9clament une bande r\xE9serv\xE9e."],val:["Dernier fritkot avant la France. Faites le plein de mayonnaise.","Les douaniers s\u2019ennuient. Souriez-leur."],liege:["Drache nationale sur l\u2019E40. Essuie-glaces au maximum.","Un Li\xE9geois a vu le soleil. Il est en \xE9tat de choc, oufti."],ard:["Un sanglier fait du stop vers Arlon.","Brouillard dense. Les sapins ont disparu, les sangliers non."],anv:["Port d\u2019Anvers : un conteneur de frites est tomb\xE9 sur l\u2019E19.","Les caravanes rentrent de vacances. Courage."]},vms:{all:[["TRAVAUX","JUSQU\u2019EN 2041"],["RING","BOUCHON DEPUIS 1997"],["NIDS-DE-POULE","SUR 12 KM"],["PLUIE","DEMAIN AUSSI"],["FRITERIE","\xC0 500 M"],["ATTENTION","POULES SUR LA ROUTE"],["ROUTE EN BON \xC9TAT","(MAIS NON)"],["PAS DE PANIQUE","C\u2019EST NORMAL"],["RALENTISSEZ","OU PAS"],["GARDEZ","VOS JANTES"],["CHAUFFARDS","DANS LE R\xC9TRO"],["D\xC9VIATION","DE LA D\xC9VIATION"]],bxl:[["TUNNEL","CROISEZ LES DOIGTS"]],mons:[["DOUDOU","DIMANCHE"]],val:[["FRANCE","BIENT\xD4T"]],liege:[["DRACHE","NATIONALE"]],ard:[["SANGLIERS","SUR 20 KM"]],anv:[["CHANTIER \xC9TERNEL","DROIT DEVANT"]],fr:[["P\xC9AGE","\xC0 DROITE, \xC0 GAUCHE\u2026"]],de:[["ENDE","DU TEMPOLIMIT"]],lux:[["ESSENCE","MOINS CH\xC8RE"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["\xC9tape boucl\xE9e. Les travaux, eux, sont toujours l\xE0.","Arriv\xE9 ! Le fritkot \xE9tait encore ouvert.","Bien jou\xE9. Le GPS applaudit."],fr:["Bienvenue en France ! Les nids-de-poule sont rest\xE9s \xE0 la douane.","Ici, l\u2019autoroute est payante. Mais lisse."],de:["Willkommen ! La route est si lisse qu\u2019on s\u2019ennuierait presque.","En Allemagne, pas de limite. Profites-en."],lux:["Bienvenue au Luxembourg. Fais le plein, tu reviendras.","Ici, m\xEAme les jerrycans sont rentables."],nl:["Welkom ! Ici, les v\xE9los ont toujours raison.","La route est plate. La caravane aussi."]},guy:["Pfff\u2026 le Ring.","Les travaux ? Depuis 1997.","Tu veux une frite ?","\xC7a roule ? Non.","Sant\xE9 !","Il va dracher, je te dis.","Moi, je bouge plus d\u2019ici.","T\u2019as vu ce dikkenek ?"],over:["La d\xE9panneuse arrive. Dans deux heures.","Le garagiste a dit \xAB amai \xBB et il a souri.","Constat \xE0 l\u2019amiable, en trois langues.","La Titine en a vu d\u2019autres. Mais pas beaucoup."]};var jg={code:"nl",label:"Nederlands",ui:{tagline:"Overleef de Belgische snelwegen",play:"Spelen",cont:"Verder rijden",map:"Etappes",garage:"Garage",album:"Album",settings:"Instellingen",back:"Terug",close:"Sluiten",ok:"Begrepen",pause:"Pauze op de parking",resume:"Verder rijden",restart:"Opnieuw beginnen",quit:"Terug naar de etappes",next:"Volgende etappe",again:"Nog eens",toMap:"Naar de etappes",bonusGo:"Naar de bonus",home:"Start",score:"Score",best:"Record",cub:"Cuberdons",stars:"Sterren",distance:"Afstand",newBest:"Nieuw record!",earned:"Verdiend",total:"Totaal",near:"Nippertjes",crash:"Botsingen",over:"In panne!",overSub:"De takelwagen komt eraan. Binnen twee uur.",contFree:"Herstellen en verder rijden",contOnce:"E\xE9n keer per etappe",giveUp:"Met de trein naar huis",done:"Etappe voorbij!",border:"Grens over!",bonusDone:"Bonus voorbij!",final:"Je bent door heel Belgi\xEB gereden!",finalSub:"En de auto rijdt nog. Ronde 2 is open: zelfde wegen, minder genade.",locked:"Gesloten",needStage:"Rij eerst de vorige etappe uit",needEndless:"Rij etappe 3 uit om dit te openen",endless:"Eindeloze Ring",endlessSub:"Rij tot je stilvalt. Een tunnel brengt je van streek naar streek.",tour1:"Ronde 1",tour2:"Ronde 2",tour2Lock:"Rij eerst de zes etappes van ronde 1 uit",stage:"Etappe",region:"Streek",buy:"Kopen",use:"Rijden",used:"Aan het stuur",color:"Kleur",missing:"Je hebt nog {n} cuberdons nodig",notEnough:"Niet genoeg cuberdons",albumFolk:"Folklore",albumWords:"Woordenboek",folkHint:"Te zien op een brug",wordHint:"Nog te ontdekken",newWord:"Nieuw woord",newFolk:"In het album",newCar:"In de garage!",language:"Taal",music:"Muziek",sounds:"Geluiden",vibration:"Trillen",quality:"Beeld",qAuto:"Auto",qLow:"Licht",qMedium:"Gemiddeld",qHigh:"Mooi",calm:"Zachte effecten",calmSub:"Minder schokken en geen flitsen",buttons:"Knoppen op het scherm",buttonsSub:"Naast het vegen",tutorial:"Uitleg opnieuw tonen",reset:"Mijn voortgang wissen",resetAsk:"Alles wissen? Sterren, garage en album beginnen opnieuw.",yes:"Ja, wissen",no:"Nee",on:"Ja",off:"Nee",about:"Over dit spel",privacy:"Privacy",editor:"Uitgever en contact",country:"Belgi\xEB",creditsT:"Met dank aan",privacyLink:"Volledig privacybeleid lezen",version:"Versie",aboutText:"Belgian Roads is een humoristisch en onafhankelijk spel. Het heeft geen band met een overheid, een merk of een stad. De wegenwerken zijn helaas wel echt.",credits:"Idee, muziek en leiding: {who}. Programmering en 3D-modellen: Claude (Anthropic). Lettertype Overpass, SIL OFL-licentie. Engine three.js, MIT-licentie. Klankbank FluidR3, MIT-licentie.",privacyText:"Het spel verzamelt geen gegevens. Geen account, geen reclame, geen tracking. Je voortgang blijft op dit toestel.",howto:"Hoe speel je?",objects:"Oprapen",dangers:"Ontwijken",beer:"Achter het stuur is het nul alcohol. Hij rijdt niet.",storm:"Frietstorm",rocket:"Raket",swipe:"Veeg over het scherm",loading:"De auto komt uit de garage\u2026",webgl:"Je toestel kan de 3D van dit spel niet tonen.",kmh:"km/u",gears:["Rustig","Gewoon","Plankgas"],mirror:"Spiegel",stars3:"Drie sterren!",bonusEarn:"{n} {item} opgeraapt",leg:"Streek {n}",shake:"",resumeIn:"Klaar?"},tut:{right:"Veeg naar rechts om van rijstrook te wisselen",left:"En naar links",up:"Veeg omhoog om gas te geven",down:"En omlaag om te vertragen",cub:"Raap cuberdons op: dat is je geld",done:"Dat was het! Goeie reis, en veel moed."},levels:{bxl:{name:"De Brusselse Ring",from:"Brussel",to:"Ring West",mid:["Zaventem","Ukkel"],sub:"Dageraad boven de hoofdstad"},mons:{name:"Volle zon in Henegouwen",from:"Ring",to:"Bergen",mid:["Halle","Zinnik"],sub:"Werken en reuzen"},val:{name:"Op naar Frankrijk",from:"Bergen",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Gouden uur, grens in zicht"},liege:{name:"Stortregen in Luik",from:"Luik",to:"Aken",mid:["Herstal","Welkenraedt"],sub:"Ruitenwissers op volle kracht"},ard:{name:"Nacht in de Ardennen",from:"Namen",to:"Aarlen",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Everzwijnen, ijzel en mist"},anv:{name:"De Eeuwige Werf",from:"Antwerpen",to:"Breda",mid:["Brecht","Meer"],sub:"Hij wacht je op vlak voor de grens"},ring:{name:"Eindeloze Ring",to:"nergens"}},bonus:{fr:{name:"Tol in Frankrijk",sub:"Neem de groene slagboom, raap croissants op",item:"croissants"},de:{name:"Autobahn zonder limiet",sub:"300 km/u en zoveel mogelijk bretzels",item:"bretzels"},lux:{name:"Voltanken in Luxemburg",sub:"Raap de jerrycans op voor de pomp",item:"jerrycans"},nl:{name:"Hollands fietspad",sub:"Ontwijk de fietsers, raap stroopwafels op",item:"stroopwafels"}},obj:{finish:"De finish halen",cub:"{n} cuberdons oprapen",crash:["Geen enkele botsing","Hoogstens 1 botsing","Hoogstens 2 botsingen"],amb:"{n} ziekenwagens doorlaten",holes:"Alle putten ontwijken",near:"{n} keer op het nippertje",flash:"Niet geflitst worden",fast:"{n} m plankgas rijden",mult:"Vermenigvuldiger \xD7{n} halen"},veh:{titine:{n:"De Titine",d:"Drie lagen verf, nul airbags, een groot hart.",p:"Betrouwbaar. Nu ja, bijna."},camion:{n:"De rijdende frituur",d:"Je ruikt ze van twee kilometer ver.",p:"Start met een puntzak en vindt er meer"},break:{n:"De vakantiebreak",d:"De zee, de hond en te veel valiezen.",p:"E\xE9n leven extra"},cuistax:{n:"De gocart",d:"Geleend op de dijk. Maandag brengen we hem terug.",p:"Trekt cuberdons aan"},tracteur:{n:"De tractor van nonkel",d:"Rijdt overal, vooral waar het niet mag.",p:"Voelt geen putten"},roadstar:{n:"De Roadstar",d:"Een cabrio met raketten. Waarom niet.",p:"Start met een raket, vliegt langer"}},items:{cub:["Cuberdon","Het geld van het spel"],frite:["Puntzak friet","Een schild. Met drie: storm!"],roadstar:["Raket","Vliegt over het verkeer"],gaufre:["Wafel","Punten, met slagroom"],praline:["Praline","ODIN-modus: vijf seconden onkwetsbaar"],speculoos:["Speculoos","Vertraagt de tijd tot de volgende botsing"],pistolet:["Belegd broodje","Geeft een leven terug"],mayo:["Mayonaise","Trekt alles aan tot de volgende botsing"],graisse:["Frituurvet","Los het als een wegpiraat achter je zit: hij vliegt eraf"]},dangers:{hole:["Put in de weg","Let op voor de kip"],amb:["Ziekenwagen","Verlaat de strook met blauw licht"],cam:["Flitspaal","Van het gas voor je voorbijrijdt"],bau:["Pechstrook","Drie seconden, niet langer"],speeder:["Wegpiraat","Zijn koplampen tonen waar hij langskomt"],works:["Wegenwerken","Sinds 1997"]},folk:{manneken:{n:"Manneken Pis",m:"Manneken Pis op de brug!",d:"De kleinste en bekendste Brusselaar. Hij heeft meer dan duizend kostuums en draagt er meestal geen."},gilles:{n:"De Gilles van Binche",m:"De Gilles van Binche!",d:"Met carnaval gooien ze sinaasappels naar het volk. Teruggooien brengt ongeluk, en het is onbeleefd."},giants:{n:"De reuzen van Aat",m:"De reuzen van Aat!",d:"Goliath trouwt elk jaar in augustus. Dezelfde dag vecht hij tegen David. Een drukke agenda."},dragon:{n:"De Doudou van Bergen",m:"De Doudou is los!",d:"Sint-Joris vecht tegen de draak op de Grote Markt. Een haar uit de staart brengt een jaar geluk."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s groet je!",d:"De Luikse marionet met de rode neus. Koppig, een groot hart, en altijd gelijk."},moussis:{n:"De Blancs Moussis",m:"De Blancs Moussis!",d:"Op Laetare plagen ze iedereen in Stavelot met hun lange rode neus en varkensblazen."},stilts:{n:"De steltenlopers van Namen",m:"De steltenlopers van Namen!",d:"Ze vechten al op stelten sinds de vijftiende eeuw. Voor de Gouden Stelt."},brabo:{n:"Brabo",m:"Brabo gooit de hand!",d:"Hij hakte de hand van de reus af en gooide ze in de Schelde. Zo gaat de legende van Antwerpen."}},words:[["Drachen","Heel hard regenen.","\u201CPak uw paraplu, het gaat drachen.\u201D"],["Brol","Rommel, of iets zonder naam.","\u201CWat is dat voor brol in uw koffer?\u201D"],["Dikkenek","Iemand die graag opschept.","\u201CRechts inhalen, wat een dikkenek.\u201D"],["Ket","Een echte Brusselse jongen.","\u201CDag ket, alles goed?\u201D"],["Goesting","Zin in iets. Onvertaalbaar.","\u201CGoesting in een friet?\u201D"],["Drinkgeld","Een fooi, wat zakgeld.","\u201CVan bomma kreeg ik drinkgeld.\u201D"],["Seffens","Zo meteen. Of straks.","\u201CIk kom seffens!\u201D"],["Plezant","Leuk.","\u201CDat was een plezante rit.\u201D"],["Ambetant","Vervelend.","\u201CDie werken zijn ambetant.\u201D"],["Amai","Een oh-la-la voor elke situatie.","\u201CAmai, wat een file!\u201D"],["Zinneke","Een bastaardhond, of een trotse Brusselaar van alle kanten.","\u201CIk? Een echte zinneke.\u201D"],["In stoemelings","Stiekem.","\u201CHij nam in stoemelings de pechstrook.\u201D"],["Frietkot","De frituur. Nationaal erfgoed.","\u201CAfspraak aan \u2019t frietkot.\u201D"],["GSM","Een mobiele telefoon.","\u201CLeg uw gsm weg als ge rijdt.\u201D"],["Allez","Komaan. Of: vooruit. Of: echt?","\u201CAllez, rijden!\u201D"],["Nonkel","Een oom.","\u201CDe tractor is van nonkel Jos.\u201D"],["Content","Tevreden.","\u201CGeen enkele put, ik ben content.\u201D"],["Zever","Onzin.","\u201CWerken klaar tegen morgen? Zever!\u201D"],["Uw plan trekken","Het zelf oplossen.","\u201CDe gps is kapot, trek uw plan.\u201D"],["Een eitje te pellen","Nog iets uit te praten hebben.","\u201CIk heb een eitje te pellen met die werf.\u201D"]],msg:{"crash.hole":["Een put! Velg kapot","Miljaar, een gat!","De kip is niet content"],"crash.works":["Midden in de werken!","Die werf was nochtans dicht\u2026"],"crash.acc":["Kettingbotsing!","Nog een ongeval"],"crash.car":["Blikschade! Papieren?","Amai, mijn koets!","Dat gaat geld kosten"],"crash.truck":["Achterop de camion!","Hij heeft u niet gezien"],"crash.panne":["De auto in panne!","Op de pechstrook, echt?"],"crash.amb":["Je blokkeerde de ziekenwagen!"],"crash.pepe":["Tegen de bompa!","De bompa wijkt niet"],"crash.tracteur":["Tegen de tractor!"],"crash.speeder":["Geramd door de dikkenek!"],"crash.caravan":["De caravan had je te pakken!"],"crash.convoi":["Tegen de reuzenfriet!"],"crash.boss":["Geplet door de werf!"],"crash.bcone":["Een kegel van de werf!"],"crash.baril":["Een vat teer!"],"crash.boar":["Het everzwijn had voorrang!"],"crash.chou":["Uitgegleden over een spruit!"],"crash.velo":["Pardon, meneer!"],shield:["De puntzak heeft je gered!"],storm:["FRIETSTORM!"],fly:["Opstijgen!"],tunnel:["Tunnel: duimen maar"],fog:["Mist! Niets meer te zien"],boar:["Everzwijn!"],choux:["Brusselse spruiten!"],ice:["IJzel!"],bau:["Boete: dat is geen rijstrook!"],"grease.hit":["Goed gesmeerd, die piraat!","De berm in, manneke!","E\xE9n keer frituren!"],"grease.amb":["Niet op de ziekenwagen!"],"flash.bau":["Geflitst op de pechstrook!"],"flash.cam":["Geflitst aan {n} km/u!"],"flash.ok":["Flitspaal voorbij, braaf"],"toll.hint":["Neem de groene slagboom"],"toll.ok":["Erdoor!"],"toll.no":["Slagboom dicht!"],"amb.ok":["Bedankt van de ziekenwagen!"],"got.frite":["Puntzak! Schild klaar"],"got.frite3":["3 puntzakken: storm klaar!"],"got.gaufre":["Een wafel! Met slagroom"],"got.roadstar":["Raket aan boord!"],"got.praline":["ODIN-MODUS!","ALVADER!"],"got.speculoos":["Speculoos! Tot de volgende botsing"],"got.pistolet":["Een broodje! +1 leven"],"got.mayo":["Mayo! Alles plakt, tot je botst"],"bonus.count":["{n} {item}!"],"cp.clean":["{city} zonder een kras!"],"cp.pass":["{city}, we rijden door"],"sprint.border":["Laatste rechte lijn!"],"sprint.city":["{city} is in zicht!"],"speeder.right":["Rechts ingehaald!"],"speeder.left":["En zonder pinker!"],"boss.dead":["WERKEN GEDAAN! +{n}"],"boss.hit":["Einde werken! Hij wijkt"],"boss.storm":["Volle lading friet!"],"boss.back":["Hij rijdt achteruit!"],"boss.star":["Praline tegen graafmachine!"],"say.hog":["Wegpiraat achter je! Het vet!"],"say.near5":["Op het nippertje! Goed gedaan"],"say.mult5":["\xD75! Amai!"],"say.clean":["Geen kras: proper gereden"],"say.noholes":["Geen enkele put. In Belgi\xEB!"],"say.holes3":["Je kippenren groeit"],"say.flash2":["Twee foto\u2019s! Wil je het album?"],"say.amb3":["Drie ziekenwagens: goed opgevoed"],"say.amb5":["Vijf! Het ziekenhuis bedankt je"]},bossName:"De Eeuwige Werf",bossHint:"Pak de borden \u201Ceinde werken\u201D",news:{1:"De bompa aan 60 en flitspalen. Een praline wekt Odin.",2:"Zit er een wegpiraat op je bumper? Los het frituurvet.",3:"Caravans en camions vol spruiten. Speculoos en mayo werken tot je botst.",4:"Mist, ijzel en everzwijnen. Veel moed.",5:"Uitzonderlijk vervoer. En op het einde iets heel groots."},radioName:"Verkeersinfo",radio:{all:["Brusselse Ring: file gemeld sinds 1997.","Vanmorgen werd een put gevuld. De politie onderzoekt de zaak.","Werken over de hele lijn. Klaar in 2041, misschien.","Een bestuurder vond een weg zonder werken. Hij wordt verwacht in de kliniek.","Een wilde kip werd gezien in een put. Opgelet.","Weer: buien, dan stortregen, dan buien.","Gezocht: borden \u201Ceinde werken\u201D. Geen getuigen.","Een camion met wafels staat in panne. Gelieve niet te stoppen. Te laat.","De pechstrook is geen inhaalstrook. Ook niet voor jou.","Tekort aan andalousesaus op de parkings. De crisiscel vergadert.","Een dikkenek in een zwarte auto haalt iedereen in. Hij is te laat voor niets.","Zes ministers van Mobiliteit vergaderden. Ze prikten een datum voor de volgende vergadering."],bxl:["Brusselse tunnel: de plafondplaat hangt er nog. Goed nieuws.","De Ring is filevrij! Excuseer, verkeerd blad."],mons:["De Doudou is los. De draak werd gezien aan de snelweg.","Binche: de Gilles eisen een eigen rijstrook."],val:["Laatste frietkot voor Frankrijk. Sla mayonaise in.","De douaniers vervelen zich. Lach eens."],liege:["Stortregen op de E40. Ruitenwissers op maximum.","Een Luikenaar zag de zon. Hij is in shock."],ard:["Een everzwijn lift richting Aarlen.","Dichte mist. De dennen zijn weg, de everzwijnen niet."],anv:["Haven van Antwerpen: container met friet op de E19 gevallen.","De caravans komen terug van vakantie. Veel moed."]},vms:{all:[["WERKEN","TOT 2041"],["RING","FILE SINDS 1997"],["PUTTEN","OVER 12 KM"],["REGEN","MORGEN OOK"],["FRITUUR","OVER 500 M"],["OPGELET","KIPPEN OP DE WEG"],["WEG IN GOEDE STAAT","(GRAPJE)"],["GEEN PANIEK","DIT IS NORMAAL"],["VERTRAAG","OF NIET"],["HOU UW","VELGEN BIJ"],["WEGPIRATEN","IN DE SPIEGEL"],["OMLEIDING","VAN DE OMLEIDING"]],bxl:[["TUNNEL","DUIMEN MAAR"]],mons:[["DOUDOU","ZONDAG"]],val:[["FRANKRIJK","BIJNA"]],liege:[["STORTREGEN","VAN HET HUIS"]],ard:[["EVERZWIJNEN","OVER 20 KM"]],anv:[["EEUWIGE WERF","RECHTDOOR"]],fr:[["TOL","LINKS, RECHTS\u2026"]],de:[["ENDE","TEMPOLIMIT"]],lux:[["BENZINE","GOEDKOPER"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["Etappe voorbij. De werken staan er nog.","Aangekomen! Het frietkot was nog open.","Goed gereden. De gps applaudisseert."],fr:["Welkom in Frankrijk! De putten bleven aan de grens.","Hier betaal je tol. Maar het ligt er glad bij."],de:["Willkommen! De weg is zo glad dat het bijna saai wordt.","In Duitsland is er geen limiet. Profiteer ervan."],lux:["Welkom in Luxemburg. Tank vol, je komt terug.","Hier brengt zelfs een jerrycan op."],nl:["Welkom! Hier hebben fietsers altijd gelijk.","De weg is plat. De caravan ook."]},guy:["Pfff\u2026 de Ring.","De werken? Sinds 1997.","Wil je een frietje?","Rijdt het door? Nee.","Sant\xE9!","Het gaat regenen, ik zeg het u.","Ik blijf hier zitten.","Zag je die dikkenek?"],over:["De takelwagen komt eraan. Binnen twee uur.","De garagist zei \u201Camai\u201D en glimlachte.","Een aanrijdingsformulier, in drie talen.","De Titine heeft al erger gezien. Maar niet veel."]};var Zg={code:"en",label:"English",ui:{tagline:"Survive the Belgian motorways",play:"Play",cont:"Continue",map:"Stages",garage:"Garage",album:"Album",settings:"Settings",back:"Back",close:"Close",ok:"Got it",pause:"Rest area",resume:"Back on the road",restart:"Start again",quit:"Back to the stages",next:"Next stage",again:"Play again",toMap:"See the stages",bonusGo:"To the bonus",home:"Home",score:"Score",best:"Best",cub:"Cuberdons",stars:"Stars",distance:"Distance",newBest:"New best!",earned:"Earned",total:"Total",near:"Close calls",crash:"Crashes",over:"Broken down!",overSub:"The tow truck is coming. In two hours.",contFree:"Repair and continue",contOnce:"Once per stage",giveUp:"Take the train home",done:"Stage complete!",border:"Border crossed!",bonusDone:"Bonus complete!",final:"You crossed all of Belgium!",finalSub:"And the car still runs. Tour 2 is open: same roads, less mercy.",locked:"Locked",needStage:"Finish the previous stage",needEndless:"Finish stage 3 to unlock",endless:"Endless Ring",endlessSub:"Drive until you break down. A tunnel leads from one region to the next.",tour1:"Tour 1",tour2:"Tour 2",tour2Lock:"Finish the six stages of Tour 1",stage:"Stage",region:"Region",buy:"Buy",use:"Drive",used:"In use",color:"Colour",missing:"You need {n} more cuberdons",notEnough:"Not enough cuberdons",albumFolk:"Folklore",albumWords:"Belgian phrasebook",folkHint:"Spot it on a bridge",wordHint:"Word to discover",newWord:"New word",newFolk:"Added to the album",newCar:"In the garage!",language:"Language",music:"Music",sounds:"Sounds",vibration:"Vibration",quality:"Graphics",qAuto:"Auto",qLow:"Light",qMedium:"Medium",qHigh:"Best",calm:"Gentle effects",calmSub:"Less shaking and no flashes",buttons:"On-screen buttons",buttonsSub:"On top of swiping",tutorial:"Replay the tutorial",reset:"Erase my progress",resetAsk:"Erase everything? Stars, garage and album start from zero.",yes:"Yes, erase",no:"No",on:"On",off:"Off",about:"About",privacy:"Privacy",editor:"Publisher and contact",country:"Belgium",creditsT:"Credits",privacyLink:"Read the full policy",version:"Version",aboutText:"Belgian Roads is a humorous, independent game. It has no link with any authority, brand or city. The roadworks, sadly, are real.",credits:"Idea, music and direction: {who}. Programming and 3D models: Claude (Anthropic). Overpass typeface, SIL OFL licence. three.js engine, MIT licence. FluidR3 sound bank, MIT licence.",privacyText:"The game collects no data. No account, no ads, no tracking. Your progress stays on this device.",howto:"How to play",objects:"Pick up",dangers:"Avoid",beer:"Zero alcohol behind the wheel. He is not driving.",storm:"Fries storm",rocket:"Rocket",swipe:"Swipe the screen",loading:"Getting the car out of the garage\u2026",webgl:"Your device cannot display the game\u2019s 3D graphics.",kmh:"km/h",gears:["Easy","Normal","Flat out"],mirror:"Mirror",stars3:"Three stars!",bonusEarn:"{n} {item} collected",leg:"Region {n}",shake:"",resumeIn:"Ready?"},tut:{right:"Swipe right to change lane",left:"And left",up:"Swipe up to speed up",down:"And down to slow down",cub:"Pick up cuberdons: they are your money",done:"That\u2019s all! Safe travels, and good luck."},levels:{bxl:{name:"The Brussels Ring",from:"Brussels",to:"Ring West",mid:["Zaventem","Uccle"],sub:"Dawn over the capital"},mons:{name:"Sunny Hainaut",from:"Ring",to:"Mons",mid:["Halle","Soignies"],sub:"Roadworks and giants"},val:{name:"Off to France",from:"Mons",to:"Valenciennes",mid:["Saint-Ghislain","Qui\xE9vrain"],sub:"Golden hour, border ahead"},liege:{name:"Downpour in Li\xE8ge",from:"Li\xE8ge",to:"Aachen",mid:["Herstal","Welkenraedt"],sub:"Wipers on full speed"},ard:{name:"Ardennes by night",from:"Namur",to:"Arlon",mid:["Marche-en-Famenne","Neufch\xE2teau"],sub:"Wild boar, ice and fog"},anv:{name:"The Eternal Roadworks",from:"Antwerp",to:"Breda",mid:["Brecht","Meer"],sub:"It is waiting before the border"},ring:{name:"Endless Ring",to:"nowhere"}},bonus:{fr:{name:"French tolls",sub:"Take the green gate, grab the croissants",item:"croissants"},de:{name:"No-limit Autobahn",sub:"300 km/h and as many pretzels as you can",item:"pretzels"},lux:{name:"Cheap fuel in Luxembourg",sub:"Grab the jerrycans before the pump",item:"jerrycans"},nl:{name:"Dutch cycle path",sub:"Dodge the bikes, grab the stroopwafels",item:"stroopwafels"}},obj:{finish:"Reach the end",cub:"Collect {n} cuberdons",crash:["No crashes","1 crash at most","2 crashes at most"],amb:"Let {n} ambulances through",holes:"Avoid every pothole",near:"Pull off {n} close calls",flash:"Never get caught by a speed camera",fast:"Drive {n} m flat out",mult:"Reach the \xD7{n} multiplier"},veh:{titine:{n:"Titine",d:"Three coats of paint, no airbags, a huge heart.",p:"Reliable. Well, almost."},camion:{n:"The fries van",d:"You can smell it two kilometres away.",p:"Starts with a cone and finds more"},break:{n:"The holiday estate",d:"The seaside, the dog, and too many bags.",p:"One extra life"},cuistax:{n:"The cuistax",d:"A pedal cart borrowed from the seafront. Back on Monday.",p:"Attracts cuberdons"},tracteur:{n:"Uncle\u2019s tractor",d:"Goes everywhere, mostly where it shouldn\u2019t.",p:"Immune to potholes"},roadstar:{n:"The Roadstar",d:"A convertible with rockets. Why not.",p:"Starts with a rocket, flies longer"}},items:{cub:["Cuberdon","A raspberry sweet, and your money"],frite:["Cone of fries","A shield. With three: storm!"],roadstar:["Rocket","Flies over the traffic"],gaufre:["Waffle","Points, with whipped cream"],praline:["Praline","ODIN mode: invincible for five seconds"],speculoos:["Speculoos","Slows down time until your next crash"],pistolet:["Filled roll","Gives back a life"],mayo:["Mayonnaise","Attracts everything until your next crash"],graisse:["Frying fat","Drop it when a road hog is on your tail: off he goes"]},dangers:{hole:["Pothole","Mind the hen"],amb:["Ambulance","Leave the lane lit in blue"],cam:["Speed camera","Slow down before you pass it"],bau:["Hard shoulder","Three seconds, no more"],speeder:["Road hog","His headlights show the lane he will take"],works:["Roadworks","Since 1997"]},folk:{manneken:{n:"Manneken Pis",m:"Manneken Pis on the bridge!",d:"The smallest and most famous citizen of Brussels. He owns over a thousand costumes and mostly wears none."},gilles:{n:"The Gilles of Binche",m:"The Gilles of Binche!",d:"At carnival they throw oranges to the crowd. Throwing them back brings bad luck, and it\u2019s rude."},giants:{n:"The giants of Ath",m:"The giants of Ath!",d:"Goliath gets married every August. He fights David on the same day. A busy schedule."},dragon:{n:"The Doudou of Mons",m:"The Doudou is out!",d:"Saint George fights the dragon on the main square. A hair from its tail brings a year of luck."},tchantches:{n:"Tchantch\xE8s",m:"Tchantch\xE8s says hello!",d:"The red-nosed puppet of Li\xE8ge. Stubborn, big-hearted, and always right."},moussis:{n:"The Blancs Moussis",m:"The Blancs Moussis!",d:"At the Stavelot carnival they tease everyone with their long red noses and pig bladders."},stilts:{n:"The stilt walkers of Namur",m:"The stilt walkers of Namur!",d:"They have fought each other on stilts since the fifteenth century. For the Golden Stilt."},brabo:{n:"Brabo",m:"Brabo throws the hand!",d:"He cut off the giant\u2019s hand and threw it in the Scheldt. So goes the legend of Antwerp."}},words:[["Drache","A sudden, very wet downpour.","\u201CTake your umbrella, it\u2019s going to drache.\u201D"],["Brol","A mess, or a thing with no name.","\u201CWhat\u2019s all this brol in your boot?\u201D"],["Dikkenek","Literally \u201Cfat neck\u201D: a show-off.","\u201COvertaking on the right? What a dikkenek.\u201D"],["Ket","A true Brussels kid.","\u201CHey ket, how\u2019s it going?\u201D"],["Couque","A pastry, or a very large biscuit.","\u201CA couque for the road?\u201D"],["Dringuelle","A tip, or some pocket money.","\u201CGranny gave me a dringuelle.\u201D"],["Septante","Seventy. The French need \u201Csixty-ten\u201D.","\u201CI live at number septante-sept.\u201D"],["Goesting","A craving. Impossible to translate.","\u201CI have goesting for fries.\u201D"],["Loque","A cloth to clean with.","\u201CGive the windscreen a wipe with a loque.\u201D"],["Amai","A \u201Cwow\u201D for every occasion.","\u201CAmai, what a traffic jam!\u201D"],["Zinneke","A mongrel dog, or a proudly mixed Brusseler.","\u201CMe? A pure zinneke.\u201D"],["En stoemelings","On the sly.","\u201CHe took the hard shoulder en stoemelings.\u201D"],["Fritkot","The fries stand. A national monument.","\u201CSee you at the fritkot.\u201D"],["GSM","A mobile phone. Nobody says \u201Cmobile\u201D.","\u201CPut down your GSM when you drive.\u201D"],["Non, peut-\xEAtre!","\u201CNo, maybe!\u201D It means: yes, of course.","\u201CWant some fries?\u201D \u201CNon, peut-\xEAtre!\u201D"],["Oui, sans doute!","\u201CYes, no doubt!\u201D It means: absolutely not.","\u201CAre the works finished?\u201D \u201COui, sans doute!\u201D"],["Allez","Come on. Or: go. Or: really?","\u201CAllez, drive!\u201D"],["Carabistouille","A tall tale, pure nonsense.","\u201CWorks finished tomorrow? Carabistouille!\u201D"],["Tirer son plan","\u201CPull your plan\u201D: sort it out yourself.","\u201CThe GPS is dead, tire ton plan.\u201D"],["An egg to peel","To have a bone to pick with someone.","\u201CI have an egg to peel with these roadworks.\u201D"]],msg:{"crash.hole":["Pothole! Bent rim","Potverdekke, a hole!","The hen is not amused"],"crash.works":["Right into the roadworks!","That lane was closed, you know\u2026"],"crash.acc":["Pile-up!","One more accident"],"crash.car":["Bumped! Insurance papers?","Ouch, the bodywork","That will be expensive"],"crash.truck":["Into the lorry!","He never saw you"],"crash.panne":["The broken-down car!","On the hard shoulder, really?"],"crash.amb":["You blocked the ambulance!"],"crash.pepe":["You hit grandpa!","Grandpa won\u2019t move over"],"crash.tracteur":["Into the tractor!"],"crash.speeder":["Rammed by the dikkenek!"],"crash.caravan":["The caravan got you!"],"crash.convoi":["Into the giant fries!"],"crash.boss":["Flattened by the roadworks!"],"crash.bcone":["A roadworks cone!"],"crash.baril":["A barrel of tar!"],"crash.boar":["The boar had right of way!"],"crash.chou":["Slipped on a sprout!"],"crash.velo":["Pardon, meneer!"],shield:["Saved by your fries!"],storm:["FRIES STORM!"],fly:["Lift-off!"],tunnel:["Tunnel: fingers crossed"],fog:["Fog! Can\u2019t see a thing"],boar:["Wild boar!"],choux:["Brussels sprouts!"],ice:["Ice!"],bau:["Fined: that\u2019s not a lane!"],"grease.hit":["Deep-fried road hog!","Off into the scenery!","One portion of hog, to go!"],"grease.amb":["Not on the ambulance!"],"flash.bau":["Caught on the hard shoulder!"],"flash.cam":["Caught at {n} km/h!"],"flash.ok":["Camera passed, good as gold"],"toll.hint":["Take the green gate"],"toll.ok":["Through!"],"toll.no":["Gate closed!"],"amb.ok":["The ambulance says thanks!"],"got.frite":["Cone! Shield ready"],"got.frite3":["3 cones: storm ready!"],"got.gaufre":["Waffle! With cream"],"got.roadstar":["Rocket on board!"],"got.praline":["ODIN MODE!","ALL-FATHER!"],"got.speculoos":["Speculoos! Until your next crash"],"got.pistolet":["A filled roll! +1 life"],"got.mayo":["Mayo! Everything sticks, till you crash"],"bonus.count":["{n} {item}!"],"cp.clean":["{city} without a scratch!"],"cp.pass":["{city}, keep going"],"sprint.border":["Final stretch!"],"sprint.city":["{city} is in sight!"],"speeder.right":["Overtaken on the right!"],"speeder.left":["And no indicator!"],"boss.dead":["ROADWORKS FINISHED! +{n}"],"boss.hit":["End of works! It backs off"],"boss.storm":["Full load of fries!"],"boss.back":["It\u2019s reversing!"],"boss.star":["Praline beats digger!"],"say.hog":["Road hog behind! Drop the fat!"],"say.near5":["Close calls are your thing"],"say.mult5":["\xD75! Oufti!"],"say.clean":["Not a scratch: well done"],"say.noholes":["No potholes. In Belgium!"],"say.holes3":["Your hen collection is growing"],"say.flash2":["Two photos! Want the album?"],"say.amb3":["Three ambulances: good manners"],"say.amb5":["Five! The hospital thanks you"]},bossName:"The Eternal Roadworks",bossHint:"Grab the \u201Cend of works\u201D signs",news:{1:"Grandpa at 60 and speed cameras. A praline wakes Odin.",2:"A road hog on your bumper? Drop the frying fat.",3:"Caravans and sprout lorries. Speculoos and mayo last until you crash.",4:"Fog, ice and wild boar. Good luck.",5:"Oversized loads. And something very big at the end."},radioName:"Traffic news",radio:{all:["Brussels Ring: traffic jam reported since 1997.","A pothole was filled this morning. Police are investigating.","Roadworks all along the line. Finished in 2041, maybe.","A driver found a road without roadworks. He is expected at the clinic.","A wild hen was spotted in a pothole. Take care.","Weather: showers, then a downpour, then showers.","Wanted: \u201Cend of works\u201D signs. No witnesses.","A waffle lorry has broken down. Please do not stop. Too late.","The hard shoulder is not an overtaking lane. Not even for you.","Andalouse sauce shortage at rest areas. The crisis team is meeting.","A dikkenek in a black car is overtaking everyone. He is late for nothing.","Six ministers of Mobility held a meeting. They set a date for the next meeting."],bxl:["Brussels tunnel: the ceiling panel is still up. Good news.","The Ring is clear! Sorry, wrong sheet."],mons:["The Doudou is out. The dragon was seen near the motorway.","Binche: the Gilles demand their own lane."],val:["Last fritkot before France. Stock up on mayonnaise.","The customs officers are bored. Give them a smile."],liege:["Downpour on the E40. Wipers at full speed.","Someone in Li\xE8ge saw the sun. He is in shock."],ard:["A wild boar is hitch-hiking to Arlon.","Dense fog. The fir trees are gone, the boar are not."],anv:["Port of Antwerp: a container of fries fell onto the E19.","The caravans are back from holiday. Good luck."]},vms:{all:[["ROADWORKS","UNTIL 2041"],["RING","JAM SINCE 1997"],["POTHOLES","FOR 12 KM"],["RAIN","TOMORROW TOO"],["FRIES","IN 500 M"],["CAUTION","HENS ON THE ROAD"],["ROAD IN GOOD STATE","(JUST KIDDING)"],["DON\u2019T PANIC","THIS IS NORMAL"],["SLOW DOWN","OR DON\u2019T"],["HOLD ON TO","YOUR WHEELS"],["ROAD HOGS","IN YOUR MIRROR"],["DIVERSION","OF THE DIVERSION"]],bxl:[["TUNNEL","FINGERS CROSSED"]],mons:[["DOUDOU","ON SUNDAY"]],val:[["FRANCE","ALMOST"]],liege:[["NATIONAL","DOWNPOUR"]],ard:[["WILD BOAR","FOR 20 KM"]],anv:[["ETERNAL ROADWORKS","STRAIGHT ON"]],fr:[["TOLL","LEFT, RIGHT\u2026"]],de:[["ENDE","TEMPOLIMIT"]],lux:[["FUEL","CHEAPER HERE"]],nl:[["PAS OP","FIETSERS"]]},end:{none:["Stage complete. The roadworks are still there.","You made it! The fritkot was still open.","Well driven. The GPS applauds."],fr:["Welcome to France! The potholes stayed at the border.","You pay tolls here. But it\u2019s smooth."],de:["Willkommen! The road is so smooth it\u2019s almost boring.","No limit in Germany. Enjoy."],lux:["Welcome to Luxembourg. Fill up, you\u2019ll be back.","Even jerrycans make a profit here."],nl:["Welkom! Cyclists are always right here.","The road is flat. So is the caravan."]},guy:["Pfff\u2026 the Ring.","The roadworks? Since 1997.","Fancy some fries?","Is it moving? No.","Sant\xE9!","It\u2019s going to rain, mark my words.","I\u2019m not moving from here.","Did you see that dikkenek?"],over:["The tow truck is coming. In two hours.","The mechanic said \u201Camai\u201D and smiled.","An accident form, in three languages.","Titine has seen worse. But not much."]};var ax="2.1.0",Ap="MikabouX",ox="mb.technogeek@atomicmail.io",lx="mikaboux.github.io/belgian-roads/confidentialite.html",$a={fr:Nh,nl:jg,en:Zg},G=Nh,Pe=n=>document.getElementById(n),Fe=()=>vn;var Tl=(n,e)=>e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]===void 0?"":e[i]):n,ls=n=>Math.round(n).toLocaleString(G.code==="en"?"en-GB":G.code==="nl"?"nl-BE":"fr-BE").replace(/\u202f/g,"\xA0"),Uh=window.BRNative,j2={pause:'<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',back:'<path d="M15.5 3.5 7 12l8.5 8.5 2-2L11 12l6.5-6.5z"/>',gear:'<path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>',car:'<path d="M5 11 6.7 6.6A2.5 2.5 0 0 1 9 5h6a2.5 2.5 0 0 1 2.3 1.6L19 11a2 2 0 0 1 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 0 1 2-2zm2.2 0h9.6l-1.3-3.4a.8.8 0 0 0-.7-.6H9.2a.8.8 0 0 0-.7.6zM6.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>',book:'<path d="M4 4h6a3 3 0 0 1 2 .8A3 3 0 0 1 14 4h6v15h-6a2 2 0 0 0-2 1.5A2 2 0 0 0 10 19H4zm2 2v11h4c.4 0 .7 0 1 .2V7a1 1 0 0 0-1-1zm12 0h-4a1 1 0 0 0-1 1v10.200c.3-.2.6-.2 1-.2h4z"/>',map:'<path d="M9 3 3 5.500v15.500l6-2.500 6 2.500 6-2.500V3l-6 2.500zm1 2.600 4 1.700v11.100l-4-1.700zM5 6.800l3-1.300v11.200l-3 1.300zm14 10.400-3 1.300V7.300l3-1.300z"/>',lock:'<path d="M7 10V8a5 5 0 0 1 10 0v2h1.500v11h-13V10zm2.200 0h5.600V8a2.800 2.800 0 0 0-5.600 0z"/>',star:'<path d="m12 2 3 6.600 7.100.8-5.300 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L1.900 9.400 9 8.600z"/>',wheel:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.200a5.800 5.800 0 1 1 0 11.600 5.800 5.800 0 0 1 0-11.600zm0 2.300a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/>',left:'<path d="M15.500 3.500 7 12l8.500 8.500 2-2L11 12l6.500-6.500z"/>',right:'<path d="m8.500 3.500 8.500 8.500-8.500 8.500-2-2L13 12 6.500 5.500z"/>',check:'<path d="m9.500 18.500-6-6 2.200-2.200 3.800 3.800L18.300 5.300l2.200 2.200z"/>',radio:'<path d="m17.500 2 .8 1.900L10 7h10v13H4V8.300L17.500 2zM8 11a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm6 1v2h4v-2zm0 4v2h4v-2z"/>',loop:'<path d="M12 5V2l5 4-5 4V7a5 5 0 1 0 5 5h2.200A7.200 7.200 0 1 1 12 5z"/>',up:'<path d="M3.500 15.500 12 7l8.500 8.500-2 2L12 11l-6.500 6.500z"/>'},yn=(n,e="")=>`<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true">${j2[n]}</svg>`,zi=(n,e="")=>`<img class="${e}" src="img/${n}.webp" alt="" draggable="false">`,Z2=(n,e="")=>`<span class="stars ${e}" role="img" aria-label="${Eh(n)}/3">${[0,1,2].map(t=>yn("star",n[t]?"on":"")).join("")}</span>`,Rt=(n,e,t="",i="")=>`<button class="btn ${t}" data-a="${n}">${i?yn(i):""}<span>${e}</span></button>`,Up=n=>`<span class="plate ${n.ring?"ring":""}">${n.route}</span>`,cx=n=>`<span class="cubs">${zi("cub")}<b>${ls(n)}</b></span>`,El=n=>n.k==="crash"?G.obj.crash[n.n]:Tl(G.obj[n.k],{n:n.n}),_n=null,Bh=null,kh=0,hn=0,or=0,Ya=0,ei=null,kp=[],Fp=[],Op=!1,J2=()=>Op;function ti(n,e,t={}){let i=_n===n;_n=n,Op=!!t.opaque,Pe("screen").className="scr-"+n+(t.opaque?" opaque":""),Pe("screen").innerHTML=e,Pe("screen").hidden=!n,Pe("hud").hidden=!!n,i||(Pe("screen").scrollTop=0),Gh();let s=Pe("screen").querySelector("[data-focus]");s&&matchMedia("(hover:hover)").matches&&s.focus({preventScroll:!0})}function zp(n){Bh=!0;let e=Pe("sheet");e.innerHTML=`<div class="card">${n}</div>`,e.hidden=!1}function Gh(){Bh=null,Pe("sheet").hidden=!0,Pe("sheet").innerHTML=""}var ja=(n,e="",t="home")=>`<header class="bar"><button class="round" data-a="${t}" aria-label="${G.ui.back}">${yn("back")}</button><h2>${n}</h2>${e}</header>`;function Xa(){u.mode!=="title"&&Gr(yt(["mons","val","anv","bxl"])),it.mode="game",Al(),ar(!1),bn("accueil");let n=Bp(),e=bl()>0;ti("title",`<div class="logo"><div class="posts"></div><div class="sign"><span class="plate">E40</span><h1>Belgian<br>Roads</h1><p>${G.ui.tagline}</p></div></div><div class="grow"></div>
   <div class="menu"><div class="langs" role="group" aria-label="${G.ui.language}">${Object.keys($a).map(t=>`<button data-a="lang:${t}" class="${G.code===t?"on":""}" lang="${t}">${t.toUpperCase()}</button>`).join("")}</div>
   <button class="btn go" data-a="map" data-focus><span>${G.ui.play}</span><small>${e?G.ui[n.tour?"tour2":"tour1"]+" \xB7 "+G.levels[Un[n.level].id].from+" \u2192 "+G.levels[Un[n.level].id].to:G.levels.bxl.name}</small></button>
   <div class="row3">${Rt("garage",G.ui.garage,"blue","car")}${Rt("album",G.ui.album,"blue","book")}${Rt("settings",G.ui.settings,"blue","gear")}</div>
   <div class="foot">${cx(Fe().cubs)}<span class="cubs">${yn("star","on")}<b>${bl()}</b></span><span>${G.ui.best} <b>${ls(Fe().best)}</b></span></div></div>`)}function Bp(){for(let n of[0,1])for(let e=0;e<6;e++)if(as(e,n)&&!rs(e,n)[0])return{level:e,tour:n};return{level:0,tour:as(0,1)?1:0}}function Rp(){u.mode!=="title"&&Gr("mons"),it.mode="game",ar(!1),bn("accueil");let n=as(0,1),e=Bp(),t=Th(),i=s=>{let r=Un[s],a=G.levels[r.id],o=as(s,hn),l=rs(s,hn),c=e.level===s&&e.tour===hn;return`<button class="stage ${o?"":"off"} ${c?"cur":""}" data-a="stage:${s}" style="--sky:url(img/sky_${r.id}${hn?"2":""}.webp)"><i class="dot"></i><span class="pan"><span class="top">${Up(r)}<b>${a.from} \u2192 ${a.to}</b></span><small>${a.name}</small>${o?Z2(l):`<span class="lk">${yn("lock")}</span>`}</span></button>`};ti("map",ja(G.ui.map,`<span class="cubs">${yn("star","on")}<b>${bl()}</b></span>`)+`<div class="tabs"><button data-a="tour:0" class="${hn?"":"on"}">${G.ui.tour1}</button><button data-a="tour:1" class="${hn?"on":""} ${n?"":"off"}">${n?"":yn("lock")}${G.ui.tour2}</button></div>
   <div class="route">${[0,1,2,3,4,5].map(i).join("")}</div>
   <button class="stage end ${t?"":"off"}" data-a="endless" style="--sky:url(img/sky_bxl.webp)"><span class="pan"><span class="top">${yn("loop")}<b>${G.ui.endless}</b></span><small>${t?G.ui.endlessSub:G.ui.needEndless}</small>${t?Fe().bestEndless?`<span class="rec">${G.ui.best} ${ls(Fe().bestEndless)}</span>`:"":`<span class="lk">${yn("lock")}</span>`}</span></button>`,{opaque:!0})}function K2(n){if(!as(n,hn)){on("no"),os(G.ui.needStage);return}let e=Un[n],t=G.levels[e.id],i=rs(n,hn),s=Br(n,hn),r=hn===0&&G.news[n];zp(`<div class="hero" style="background-image:url(img/sky_${e.id}${hn?"2":""}.webp)"><div class="mini">${Up(e)}<b>${t.to}</b><em>${e.km}</em></div></div><h3>${t.name}</h3><p>${t.sub}</p>
   <ul class="objs">${[G.obj.finish,El(s[0]),El(s[1])].map((a,o)=>`<li class="${i[o]?"on":""}">${yn("star")}${a}</li>`).join("")}</ul>${r?`<p class="news">${yn("radio")}<span>${r}</span></p>`:""}
   <div class="two">${Rt("close",G.ui.back,"ghost")}${Rt("go:"+n,G.ui.play,"yellow")}</div>`)}function Ml(){u.mode!=="title"&&Gr("mons"),ar(!1),bn("accueil"),it.mode="garage",_n!=="garage"&&(or=Math.max(0,fi.findIndex(r=>r.id===Fe().car)));let n=fi[or],e=G.veh[n.id],t=Fe().cars.includes(n.id),i=ux(n);it.vehicle=n.id,it.paint=Fr[i];let s=n.price-Fe().cubs;ti("garage",ja(G.ui.garage,cx(Fe().cubs))+`<div class="grow"></div><button class="round arrow l" data-a="gar:-1" aria-label="\u2190">${yn("left")}</button><button class="round arrow r" data-a="gar:1" aria-label="\u2192">${yn("right")}</button>
   <div class="panel"><div class="dots">${fi.map((r,a)=>`<i class="${a===or?"on":""}"></i>`).join("")}</div><h3>${e.n}</h3><p>${e.d}</p><p class="perk">${yn("check")}${e.p}</p>
   ${t?`<div class="paints" role="group" aria-label="${G.ui.color}">${Fr.map((r,a)=>`<button data-a="paint:${a}" style="--c:${r}" class="${a===i?"on":""}" aria-label="${G.ui.color} ${a+1}"></button>`).join("")}</div>${Fe().car===n.id?Rt("home",G.ui.used,"green","check"):Rt("drive",G.ui.use,"yellow")}`:`<button class="btn ${s>0?"dis":"yellow"}" data-a="buy"><span>${G.ui.buy}</span>${zi("cub")}<b>${ls(n.price)}</b></button>${s>0?`<p class="sub">${Tl(G.ui.missing,{n:ls(s)})}</p>`:""}`}</div>`)}var ux=n=>Fe().paint[n.id]===void 0?n.paint:Fe().paint[n.id];function Al(){let n=fi.find(e=>e.id===Fe().car);return it.vehicle=n.id,it.paint=Fr[ux(n)],n}function Jg(){u.mode!=="title"&&Gr("mons"),ar(!1),bn("accueil");let n=G.words,e=Fe().folk,t=Fe().words;ti("album",ja(G.ui.album)+`<div class="tabs"><button data-a="tab:0" class="${kh?"":"on"}">${G.ui.albumFolk} <small>${e.length}/${Yh.length}</small></button><button data-a="tab:1" class="${kh?"on":""}">${G.ui.albumWords} <small>${t.length}/${jh}</small></button></div>`+(kh?`<div class="words">${n.map((i,s)=>t.includes(s)?`<article><h4>${i[0]}</h4><p>${i[1]}</p><p class="ex">${i[2]}</p></article>`:`<article class="off"><h4>${"\u2022".repeat(Math.min(9,i[0].length))}</h4><p>${G.ui.wordHint}</p></article>`).join("")}</div>`:`<div class="folk">${Yh.map(i=>{let s=e.includes(i);return`<button class="${s?"":"off"}" data-a="folk:${i}">${zi("folk_"+i)}<b>${s?G.folk[i].n:"?"}</b></button>`}).join("")}</div>`),{opaque:!0})}function Q2(n){if(!Fe().folk.includes(n)){os(G.ui.folkHint);return}let e=G.folk[n];zp(`<div class="fig">${zi("folk_"+n)}</div><h3>${e.n}</h3><p>${e.d}</p>${Rt("close",G.ui.close,"yellow")}`)}var qa="title";function Cp(){let n=Fe(),e=(r,a,o)=>`<div class="seg">${o.map(([l,c])=>`<button data-a="set:${r}:${l}" class="${String(a)===String(l)?"on":""}" aria-pressed="${String(a)===String(l)}">${c}</button>`).join("")}</div>`,t=[["1",G.ui.on],["0",G.ui.off]],i=(r,a,o="")=>`<div class="line"><span>${r}${o?`<small>${o}</small>`:""}</span>${a}</div>`,s=(r,a,o)=>`<label class="line"><span>${o}</span><input type="range" min="0" max="1" step=".05" value="${a}" data-k="${r}" style="--v:${a*100}%"></label>`;ti("settings",ja(G.ui.settings,"","setback")+`<div class="list">${i(G.ui.language,e("lang",G.code,Object.values($a).map(r=>[r.code,r.label])))}${s("music",n.music,G.ui.music)}${s("sound",n.sound,G.ui.sounds)}
   ${i(G.ui.vibration,e("vib",n.vib?1:0,t))}${i(G.ui.quality,e("quality",n.quality,[["auto",G.ui.qAuto],["low",G.ui.qLow],["medium",G.ui.qMedium],["high",G.ui.qHigh]]))}${i(G.ui.calm,e("calm",n.calm?1:0,t),G.ui.calmSub)}${i(G.ui.buttons,e("buttons",n.buttons?1:0,t),G.ui.buttonsSub)}
   <div class="col">${Rt("how",G.ui.howto,"blue")}${qa==="title"?Rt("tuto",G.ui.tutorial,"blue"):""}${Rt("about",G.ui.about,"blue")}${qa==="title"?Rt("reset",G.ui.reset,"ghost red"):""}</div></div>`,{opaque:!0})}function eS(){let n=(e,t)=>`<li>${e==="bau"?'<span class="bau"></span>':zi(e)}<span><b>${t[0]}</b>${t[1]}</span></li>`;ti("how",ja(G.ui.howto,"","settings")+`<div class="list"><div class="swipes"><div><i class="h"></i><span>\u2190 \u2192</span></div><div><i class="v"></i><span>\u2191 \u2193</span></div></div><h3>${G.ui.objects}</h3><ul class="items">${Object.entries(G.items).map(([e,t])=>n(e,t)).join("")}</ul><h3>${G.ui.dangers}</h3><ul class="items">${Object.entries(G.dangers).map(([e,t])=>n(e,t)).join("")}</ul></div>`,{opaque:!0})}function tS(){ti("about",ja(G.ui.about,"","settings")+`<div class="list text"><p>${G.ui.aboutText}</p><h3>${G.ui.privacy}</h3><p>${G.ui.privacyText}</p><p>${Uh?lx:`<a href="confidentialite.html" target="_blank" rel="noopener">${G.ui.privacyLink}</a>`}</p><h3>${G.ui.editor}</h3><p>${Ap}, ${G.ui.country}<br>${ox}</p><h3>${G.ui.creditsT}</h3><p>${Tl(G.ui.credits,{who:Ap})}</p><p class="sub">${G.ui.version} ${ax}</p></div>`,{opaque:!0})}var lr=null;function Gp(n){rr(),on("tap"),Ya=0,kp=[],Fp=[],lr=null,it.mode="game";let e=Al();ti("",""),n(e),Pe("screen").hidden=!0,Pe("hud").hidden=!1,ar(!1),_x(),Pe("msgs").innerHTML="",Wp()}function wl(n,e=hn){ei={level:n,tour:e},Gp(t=>sf({level:n,tour:e,perk:t.perk,tutorial:!Fe().tut&&n===0&&e===0})),bn("route"),u.sky==="pluie"&&Rl(0),u.tut?yx("right"):Hp()}function Hp(){let n=G.levels[u.lv.id],e=Pe("intro");e.innerHTML=`<div class="mini">${Up(u.lv)}<b>${u.endless?G.ui.endless:n.to}</b>${u.endless?"":`<em>${u.lv.km}</em>`}</div>${u.endless?"":`<ul>${Br(u.level,u.tour).map(t=>`<li>${yn("star")}${El(t)}</li>`).join("")}</ul>`}`,e.className="",e.offsetWidth,e.className="on"}function Ip(){if(!Th()){on("no"),os(G.ui.needEndless);return}ei={endless:!0},Gp(n=>rf({perk:n.perk})),bn("route"),Hp()}function Pp(){let n=Un[ei.level].bonus;Gp(()=>af(n)),bn("kermesse");let e=G.bonus[n],t=Pe("intro");t.innerHTML=`<div class="mini green"><span class="plate">${us[n].route}</span><b>${e.name}</b></div><p>${e.sub}</p>`,t.className="",t.offsetWidth,t.className="on"}function cr(){u.mode==="play"&&(Wi("pause"),it.mode="aire",ar(!0),qa="pause",hx())}function hx(){it.mode="aire",ti("pause",`<div class="bubble" id="bubble">${G.guy[0]}</div><div class="grow"></div><div class="panel"><h2>${G.ui.pause}</h2>${!u.bonus&&!u.endless?`<ul class="objs small">${Br(u.level,u.tour).map(n=>{let e=n.k==="crash"||n.k==="holes"||n.k==="flash",t=Qa(n);return`<li class="${t?"on":""}">${yn("star")}${El(n)}<em>${e?t?"":u.st[n.k]:Math.min(n.n,Math.floor(u.st[n.k]))+"/"+n.n}</em></li>`}).join("")}</ul>`:""}${Rt("resume",G.ui.resume,"yellow")}<div class="two">${Rt("settings",G.ui.settings,"blue","gear")}${Rt("restart",G.ui.restart,"blue","loop")}</div>${Rt("map",G.ui.quit,"ghost")}<p class="sub">${G.ui.beer}</p></div>`)}function fx(){it.mode="game",ti("",""),Pe("screen").hidden=!0,Pe("hud").hidden=!1,ar(!1),Lh(),Wi("play"),u.player.inv=Math.max(u.player.inv,1.2),Wp()}function Rl(n){let e=Fe().words;if(n===void 0){let t=[...Array(jh).keys()].filter(i=>!e.includes(i));if(!t.length)return;n=yt(t)}e.includes(n)||(e.push(n),kp.push(n),Hn())}function Fh(n,e,t=700){if(!n)return;let i=performance.now();(function s(){let r=nn((performance.now()-i)/t,0,1);n.textContent=ls(e*(1-(1-r)**3)),r<1&&n.isConnected&&requestAnimationFrame(s)})()}var Vp=()=>Fp.slice(-2).map(n=>`<div class="gift">${zi("folk_"+n)}<span><small>${G.ui.newFolk}</small><b>${G.folk[n].n}</b></span></div>`).join("")+kp.slice(-1).map(n=>`<div class="gift word"><span><small>${G.ui.newWord}</small><b>${G.words[n][0]}</b>${G.words[n][1]}</span></div>`).join("");function dx(){let{level:n,tour:e}=ei,t=Un[n],i=Br(n,e),s=[1,Qa(i[0])?1:0,Qa(i[1])?1:0],r=rs(n,e),a=wh(n,e),o=0;s.forEach((v,_)=>{v&&!r[_]&&(o+=e?80:50)}),Fe().stars[a]=s.map((v,_)=>v||r[_]?1:0),Rl();let l=Ya+o;Fe().cubs+=l;let c=Math.round(u.score),f=c>(Fe().score[a]||0)&&(Fe().score[a]||0)>0;Fe().score[a]=Math.max(c,Fe().score[a]||0),Fe().best=Math.max(Fe().best,c),Hn(),bn(null),bn("gagne"),an(0,6,24,"confetti",90),ye("vib",[80,60,80]);let p=n===5&&e===0&&!r[0],d=t.country,h=n<5||as(0,1)&&e===0;ti("result",`<div class="grow"></div><div class="panel"><p class="kick">${G.levels[t.id].from} \u2192 ${G.levels[t.id].to}</p><h2>${p?G.ui.final:d?G.ui.border:G.ui.done}</h2><p>${p?G.ui.finalSub:yt(G.end[d||"none"])}</p><div class="big">${[0,1,2].map(v=>`<i class="${s[v]?"on":r[v]?"old":""}" style="--d:${.25+v*.32}s">${yn("star")}</i>`).join("")}</div>
   <ul class="objs small">${i.map((v,_)=>`<li class="${s[_+1]?"on":""}">${yn("star")}${El(v)}</li>`).join("")}</ul><div class="sums"><div><small>${G.ui.score}${f?" \xB7 "+G.ui.newBest:""}</small><b id="cs">0</b></div><div><small>${G.ui.cub}</small><b><span id="cc">0</span>${zi("cub")}</b></div></div>${Vp()}
   ${t.bonus?Rt("bonus",G.ui.bonusGo+(G.code==="fr"?"\xA0: ":": ")+G.bonus[t.bonus].name,"yellow"):h?Rt("next",G.ui.next,"yellow"):Rt("map",G.ui.toMap,"yellow")}<div class="two">${Rt("restart",G.ui.again,"blue","loop")}${Rt("map",G.ui.map,"blue","map")}</div></div>`),Fh(Pe("cs"),c),Fh(Pe("cc"),l),s.forEach((v,_)=>{v&&setTimeout(()=>_n==="result"&&on("star"),260+_*320)})}function px(){let n=u.bonus,e=G.bonus[n.kind],t=n.n*2;Fe().cubs+=t,Rl(),Hn(),bn(null),bn("gagne");let i=ei.level<5||ei.tour===0&&as(0,1);ti("result",`<div class="grow"></div><div class="panel"><h2>${G.ui.bonusDone}</h2><p>${Tl(G.ui.bonusEarn,{n:n.n,item:e.item})}</p><div class="haul">${zi(us[n.kind].item)}<b>\xD7${n.n}</b><span>=</span>${zi("cub")}<b id="cc">0</b></div>${Vp()}${i?Rt("next",G.ui.next,"yellow"):Rt("map",G.ui.toMap,"yellow")}<div class="two">${Rt("bonusagain",G.ui.again,"blue","loop")}${Rt("map",G.ui.map,"blue","map")}</div></div>`),Fh(Pe("cc"),t)}var Lp=!1;function mx(){let n=!u.continued,e=Math.round(u.score),t=!1;u.endless&&e>Fe().bestEndless&&(t=Fe().bestEndless>0,Fe().bestEndless=e),Fe().best=Math.max(Fe().best,e),n||Hh(),Hn(),bn(null),bn("perdu"),ye("vib",[60,60,200]),ti("over",`<div class="grow"></div><div class="panel"><h2>${G.ui.over}</h2><p>${yt(G.over)}</p><div class="sums"><div><small>${t?G.ui.newBest:G.ui.score}</small><b id="cs">0</b></div><div><small>${u.endless?G.ui.distance:G.ui.cub}</small><b>${u.endless?ls(u.dist)+" m":ls(Ya)+zi("cub")}</b></div></div>${n?"":Vp()}
   ${n?Rt("continue",G.ui.contFree,"yellow")+`<p class="sub">${G.ui.contOnce}</p>`:Rt("restart",G.ui.again,"yellow","loop")}<div class="two">${n?Rt("restart",G.ui.restart,"blue","loop"):Rt("garage",G.ui.garage,"blue","car")}${Rt("map",G.ui.giveUp,"blue")}</div></div>`),Fh(Pe("cs"),e)}function Hh(){Lp||(Lp=!0,Fe().cubs+=Ya,Ya=0,Hn())}var _i={},Sl=(n,e)=>{_i[n]!==e&&(_i[n]=e,Pe(n).textContent=e)},Oi=(n,e,t)=>{let i=n+e;_i[i]!==t&&(_i[i]=t,Pe(n).classList.toggle(e,t))},Wa=(n,e,t)=>{let i=n+e;_i[i]!==t&&(_i[i]=t,Pe(n).style.setProperty(e,t))};function Wp(){for(let e in _i)delete _i[e];Lp=!1,Xp(),gx();let n=u.bonus;Pe("hud").classList.toggle("bonus",!!n),Pe("dest").textContent=n||u.endless?"":G.levels[u.lv.id].to,Pe("hudItem").src="img/"+(n?us[n.kind].item:"cub")+".webp",Pe("ticks").hidden=!!n||u.endless,Pe("radio").className="",Pe("boss").hidden=!0,Pe("btns").hidden=!Fe().buttons,Pe("gear").setAttribute("aria-label",G.ui.kmh),qp()}function Xp(){Pe("lives").innerHTML=u.bonus?"":[...Array(Math.max(u.maxLives,u.lives))].map((n,e)=>yn("wheel",e<u.lives?"on":"")).join("")}function gx(){let n=u.cornets;Pe("kC").dataset.n=Math.min(3,n),Pe("nC").textContent=n,Pe("kC").classList.toggle("ready",n>=3),Pe("nR").textContent=u.roadstars,Pe("kR").classList.toggle("ready",u.roadstars>0),Pe("kC").classList.toggle("has",n>0),Pe("skills").hidden=!!u.bonus}function qp(){Sl("score",ls(u.score)),Sl("mult","\xD7"+u.mult),Oi("mult","hot",u.mult>1),Wa("multB","--p",Math.round((u.mult>=5?6:u.multP)/6*100)+"%"),Sl("nCub",u.bonus?u.bonus.n:u.st.cub),Wa("prog","--p",(nn(Ka(),0,1)*100).toFixed(1)+"%"),Sl("speed",Ol()),Oi("gear","g0",u.gear===0),Oi("gear","g1",u.gear===1),Oi("gear","g2",u.gear===2),Sl("gname",G.ui.gears[u.gear]);let n=u.star>0?["praline",u.star/Ll]:u.fly>0?["roadstar",u.fly/u.flyMax]:null,e=n?n[0]:"";_i.pw!==e&&(_i.pw=e,Pe("power").hidden=!n,n&&(Pe("powerI").src="img/"+e+".webp")),n&&Wa("power","--p",Math.round(n[1]*360)+"deg"),Oi("bS","on",u.slowOn),Oi("bM","on",u.mayo>0),Oi("odin","on",u.star>0&&u.mode==="play");let t=Xl(),i=u.grease<=0;_i.go!==t&&(_i.go=t,Pe("kG").hidden=!t,Pe("skills").classList.toggle("trois",t)),t&&(Oi("kG","has",i),Oi("kG","ready",i&&!u.fly&&u.objs.some(r=>r.type==="speeder"&&!r.skid&&!r.ko&&!r.dead&&r.s<Kt()-7&&Math.abs(r.lane-u.player.lane)<2)),Wa("kG","--p",Math.round((1-u.grease/Or.wait)*100)+"%"));let s=u.boss;(!!s&&s.st!=="dead")===Pe("boss").hidden&&(Pe("boss").hidden=!(s&&s.st!=="dead")),s&&Wa("boss","--p",Math.round(s.hp/s.max*100)+"%"),u.bau>.8?Oi("bau","on",!0):Oi("bau","on",!1),Wa("bau","--p",Math.round(nn(u.bau/3.4,0,1)*100)+"%")}var xx=()=>Promise.all(["mir_ambulance","mir_speeder","cub","frite","roadstar","praline","speculoos","mayo","graisse"].map(n=>vx(n).decode().catch(()=>{}))),nS=()=>Pe("mirror").getContext("2d"),Dh=0,Kg={},vx=n=>Kg[n]||(Kg[n]=Object.assign(new Image,{src:"img/"+n+".webp"}));function bx(n){let e=Kt(),t=u.amb&&!u.amb.blocked&&(u.amb.warn>0||u.amb.s<e-1)?u.amb:null,i=!t&&u.objs.find(k=>k.type==="speeder"&&!k.dead&&!k.ko&&(k.warn>0||k.s<e-1)),s=t||i,r=u.mode==="play"&&!!s,a=Pe("mirror");if(Dh+=((r?1:0)-Dh)*Math.min(1,n*9),a.style.opacity=Dh,a.style.transform=`translateX(-50%) translateY(${(1-Dh)*-34}px)`,!r)return;let o=nS(),l=320,c=104,f=performance.now()/1e3,p=u.player.x,d=c*.36,h=mp(),v=k=>d+(c*1.04-d)*k,_=(k,q)=>l/2+(k-p)*(1.5+25*q),x=k=>11/(Math.max(0,k)+11),m=(k,q,V,Q)=>{o.beginPath(),o.moveTo(_(k,V),v(V)),o.lineTo(_(q,V),v(V)),o.lineTo(_(q,Q),v(Q)),o.lineTo(_(k,Q),v(Q)),o.closePath()};o.save(),o.scale(2,2),o.clearRect(0,0,l,c);let b=o.createLinearGradient(0,0,0,d);b.addColorStop(0,h[1]),b.addColorStop(1,h[3]),o.fillStyle=b,o.fillRect(0,0,l,d+1),o.fillStyle=gp(),o.fillRect(0,d,l,c),o.fillStyle="#474b54",m(-7,7,0,1),o.fill();let w=s.warn>0?s.warn/(t?2:hr.warn):0,g=s.warn>0?7+w*30:Math.max(0,(e-s.s)*(t?7/24:7/hr.back)),S=x(g),E=s.lane,C=ct[E],M=.62+.38*Math.sin(f*(t?17:13)),R=t?"92,160,255":"255,214,84";if(!s.skid){let k=o.createLinearGradient(0,v(S),0,c);k.addColorStop(0,`rgba(${R},${.55+.45*M})`),k.addColorStop(1,`rgba(${R},${.3+.45*M})`),o.fillStyle=k,m(C-1.65,C+1.65,S,1),o.fill()}o.fillStyle="#efece2";for(let k of[-6.85,3.48,6.85])m(k-.1,k+.1,0,1),o.fill();for(let k of[-3.5,0])for(let q=0;q<7;q++){let V=((q*9-f*26)%63+63)%63;m(k-.09,k+.09,x(V+4),x(V)),o.fill()}for(let k of u.objs)if(k.type==="grease"&&k.s<e){let q=(e-k.s)*.5,V=x(q),Q=x(Math.max(0,q-k.l*.5));o.fillStyle="#eda91f",o.beginPath(),o.ellipse(_(k.x,(V+Q)/2),(v(V)+v(Q))/2,1.75*(1.5+25*(V+Q)/2),Math.max(3,(v(Q)-v(V))/2),0,0,7),o.fill()}let P=6.6*(1.5+25*S),N=_(s.x,S),O=v(S),H=vx(t?"mir_ambulance":"mir_speeder");H.complete&&H.naturalWidth&&(o.save(),o.translate(N,O-P*.36),s.skid&&o.rotate(s.skid.r),o.drawImage(H,-P/2,-P/2,P,P),o.restore());let D=(k,q,V,Q)=>{let j=o.createRadialGradient(k,q,0,k,q,V);j.addColorStop(0,`rgba(${Q},1)`),j.addColorStop(.3,`rgba(${Q},.55)`),j.addColorStop(1,`rgba(${Q},0)`),o.fillStyle=j,o.fillRect(k-V,q-V,V*2,V*2)};if(!s.skid)for(let k of[-1,1])D(N+k*P*.2,O-P*.24,P*(.16+.1*M),"255,248,214"),t&&k>0==!!(Math.floor(f*8)%2)&&D(N+k*P*.2,O-P*.62,P*.34,"70,140,255");o.restore()}var Qg=0,ex=0,iS={crash:3,storm:3,boss:3,got:2,cp:2,sprint:2,folk:1,say:1,flash:2,amb:2,grease:2};Tt("msg",(n,e,t)=>{let i=n.split(".")[0],s=iS[i]||1,r;if(i==="folk")r=G.folk[n.slice(5)].m;else{let l=G.msg[n];if(!l)return;let c={...t};c.item&&(c.item=G.items[c.item]?G.items[c.item][0]:G.bonus[u.bonus.kind].item),c.city&&(c.city=sS(c.city)),c.n&&(c.n=ls(c.n)),r=Tl(yt(l),c)}if(performance.now()<Qg&&s<ex)return;Qg=performance.now()+900,ex=s;let a=Pe("msgs");for(;a.children.length>1;)a.firstChild.remove();a.firstChild&&a.firstChild.classList.add("out");let o=document.createElement("div");o.className="m "+e,o.textContent=r,a.append(o),setTimeout(()=>o.remove(),1900)});var sS=n=>{let e=G.levels[u.lv.id];return n==="to"?e.to:n==="mid0"?e.mid[0]:e.mid[1]},Tp=0;Tt("pop",(n,e)=>{if(Tp>5)return;Tp++;let t=document.createElement("div");t.className="p "+(e||""),t.textContent=n;let[i,s]=pp(u.player.x,1.8+u.player.lift*5,Kt()+1);t.style.left=nn(i,40,innerWidth-40)+"px",t.style.top=s+"px",Pe("pops").append(t),setTimeout(()=>{t.remove(),Tp--},850)});var tx;Tt("radio",(n,e)=>{let t=Pe("radio");t.querySelector("span").textContent=n==="news"?G.news[e]:yt([...G.radio.all,...G.radio[e]||[],...G.radio[e]||[]]),t.querySelector("b").textContent=G.radioName,t.className="on",clearTimeout(tx),tx=setTimeout(()=>t.className="",6200)});var nx;function os(n){let e=Pe("toast");e.textContent=n,e.className="on",clearTimeout(nx),nx=setTimeout(_x,2200)}function _x(){Pe("toast").className=""}Tt("skills",gx);Tt("lost",()=>{for(let n of["bS","bM"])if(Pe(n).classList.contains("on")){let e=Pe(n);e.classList.remove("lost"),e.offsetWidth,e.classList.add("lost"),setTimeout(()=>e.classList.remove("lost"),700)}});Tt("lives",()=>{Xp()});Tt("impact",()=>{Pe("intro").className="",requestAnimationFrame(()=>{Xp();let n=Pe("lives");n.classList.remove("hit"),n.offsetWidth,n.classList.add("hit")})});Tt("cub",()=>{Ya++});Tt("mult",()=>{let n=Pe("multB");n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")});Tt("folk",n=>{Fe().folk.includes(n)||(Fe().folk.push(n),Fp.push(n),Hn(),setTimeout(()=>os(G.folk[n].n),900))});Tt("word",n=>Rl(n));Tt("boss",n=>{n==="start"?(bn("boss"),Pe("bossN").textContent=G.bossName,Pe("bossH").textContent=G.bossHint,Pe("bossH").className="on",setTimeout(()=>Pe("bossH").className="",5200)):bn("route")});Tt("leg",()=>{let n=G.levels[u.lv.id];os(n.name),u.sky==="pluie"&&Rl(0)});Tt("vib",n=>{if(Fe().vib)try{Uh&&Uh.vibrate?Uh.vibrate(JSON.stringify([].concat(n))):navigator.vibrate&&navigator.vibrate(n)}catch{}});Tt("mode",n=>{(n==="leveldone"||n==="bonusdone")&&(lr=[n,performance.now()+900])});Tt("dying",()=>{lr=["dying",performance.now()+1500],bn(null)});var ix={right:"h r",left:"h l",up:"v u",down:"v d",cub:""};function yx(n){let e=Pe("tut");if(n==="done"){Fe().tut=!0,Hn(),e.innerHTML=`<p>${G.tut.done}</p>`,setTimeout(()=>{e.className="",u.mode==="play"&&Hp()},1900);return}e.innerHTML=`${ix[n]?`<i class="hand ${ix[n]}"></i>`:zi("cub")}<p>${G.tut[n]}</p>`,e.className="on"}Tt("tut",yx);var Oh={home:Xa,map:Rp,close:Gh,resume:fx,garage(){Ml()},album:Jg,how:eS,about:tS,next(){let n=ei.level<5?ei.level+1:0;ei.level===5?hn=1:hn=ei.tour,wl(n,hn)},bonus:Pp,bonusagain:Pp,settings(){_n==="title"&&(qa="title"),_n==="pause"&&(qa="pause"),Cp()},setback(){qa==="pause"?hx():Xa()},stage(n){K2(+n)},go(n){wl(+n)},endless:Ip,tour(n){if(+n&&!as(0,1)){on("no"),os(G.ui.tour2Lock);return}hn=+n,Rp()},tab(n){kh=+n,Jg()},folk:Q2,restart(){Hh(),ei.endless?Ip():wl(ei.level,ei.tour)},continue(){it.mode="game",ti("",""),Pe("screen").hidden=!0,Pe("hud").hidden=!1,lr=null,lf(),Wp(),bn(u.boss?"boss":"route")},gar(n){or=(or+ +n+fi.length)%fi.length,it.orbit=.5,Ml()},paint(n){Fe().paint[fi[or].id]=+n,Hn(),Ml()},drive(){Fe().car=fi[or].id,Hn(),on("good"),Ml()},buy(){let n=fi[or];if(Fe().cubs<n.price){on("no"),os(G.ui.notEnough);return}Fe().cubs-=n.price,Fe().cars.push(n.id),Fe().car=n.id,Hn(),on("buy"),an(u.player.x,3,11,"confetti",70),Ml(),os(G.ui.newCar)},lang(n){zh(n),Fe().lang=n,Hn(),Xa()},tuto(){Fe().tut=!1,hn=0,wl(0,0)},reset(){zp(`<p>${G.ui.resetAsk}</p><div class="two">${Rt("close",G.ui.no,"blue")}${Rt("wipe",G.ui.yes,"red")}</div>`)},wipe(){bp(),hn=0,Al(),Xa()},set(n,e){n==="lang"?(zh(e),Fe().lang=e):n==="quality"?(Fe().quality=e,Mh(e)):(Fe()[n]=e==="1",n==="calm"&&(it.calm=Fe().calm),n==="vib"&&Fe().vib&&ye("vib",60)),Hn(),Cp()}},Np=n=>typeof n=="string"?n.replace(/ ([!?:;»])/g,"\xA0$1").replace(/« /g,"\xAB\xA0"):Array.isArray(n)?n.map(Np):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Np(t)])):n;$a.fr=G=Np(Nh);function zh(n){G=$a[n]||$a.fr,document.documentElement.lang=G.code,fp()}document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");if(!e){Bh&&n.target.id==="sheet"&&Gh();return}rr();let[t,...i]=e.dataset.a.split(":");t!=="go"&&t!=="buy"&&t!=="gar"&&on("tap"),["map","garage","home"].includes(t)&&["over","pause","result"].includes(_n)&&Hh(),Oh[t]&&Oh[t](...i)});document.addEventListener("input",n=>{let e=n.target.dataset&&n.target.dataset.k;e&&(Fe()[e]=+n.target.value,n.target.style.setProperty("--v",Fe()[e]*100+"%"),rr(),yl(Fe().music,Fe().sound))});document.addEventListener("change",n=>{n.target.dataset&&n.target.dataset.k&&(Hn(),n.target.dataset.k==="sound"&&on("coin"))});window.brBack=()=>Bh?(Gh(),!0):_n?_n==="title"?!1:_n==="pause"?(fx(),!0):_n==="how"||_n==="about"?(Cp(),!0):_n==="settings"?(Oh.setback(),!0):(Hh(),_n==="over"||_n==="result"?Rp():Xa(),!0):(cr(),!0);window.brInsets=(n,e,t,i)=>{let s=document.documentElement.style;s.setProperty("--st",n+"px"),s.setProperty("--sr",e+"px"),s.setProperty("--sb",t+"px"),s.setProperty("--sl",i+"px")};window.brPause=()=>{cr(),Ep()};window.brResume=()=>Lh();var un=null,Vh=Pe("pad");Vh.addEventListener("pointerdown",n=>{rr(),un={id:n.pointerId,x:n.clientX,y:n.clientY,done:!1}},{passive:!0});Vh.addEventListener("pointermove",n=>{if(!un||un.id!==n.pointerId)return;let e=n.clientX-un.x,t=n.clientY-un.y,i=26;Math.abs(e)>i&&Math.abs(e)>Math.abs(t)*1.1?(di(Math.sign(e)),un.x=n.clientX,un.y=n.clientY,un.done=!0,un.h=1):Math.abs(t)>i*1.35&&Math.abs(t)>Math.abs(e)*1.2&&!un.v&&(Xi(-Math.sign(t)),un.x=n.clientX,un.y=n.clientY,un.done=un.v=!0)},{passive:!0});var Mx=n=>{un&&un.id===n.pointerId&&(!un.done&&n.type==="pointerup"&&!u.tut&&Math.abs(n.clientX-un.x)<12&&Math.abs(n.clientY-un.y)<12&&di(n.clientX<innerWidth/2?-1:1),un=null)};Vh.addEventListener("pointerup",Mx,{passive:!0});Vh.addEventListener("pointercancel",Mx,{passive:!0});Pe("bP").addEventListener("click",()=>{on("tap"),cr()});var Lr=(n,e)=>Pe(n).addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),rr(),e()});Lr("kC",()=>{Wl()||(on("no"),u.cornets<3&&os(G.items.frite[1]))});Lr("kG",()=>{ql()||on("no")});Lr("kR",()=>{to()||on("no")});Lr("bL",()=>di(-1));Lr("bR",()=>di(1));Lr("bU",()=>Xi(1));Lr("bD",()=>Xi(-1));document.addEventListener("keydown",n=>{let e=n.key;if(_n)e==="Escape"&&(n.preventDefault(),window.brBack());else{let t={ArrowLeft:()=>di(-1),ArrowRight:()=>di(1),ArrowUp:()=>Xi(1),ArrowDown:()=>Xi(-1),q:()=>di(-1),a:()=>di(-1),d:()=>di(1),z:()=>Xi(1),w:()=>Xi(1),s:()=>Xi(-1)," ":Wl,Enter:to,f:to,g:ql,Escape:cr,p:cr}[e];t&&!n.repeat&&(n.preventDefault(),rr(),t())}});document.addEventListener("visibilitychange",()=>{document.hidden&&cr()});document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("gesturestart",n=>n.preventDefault());var sx={bxl:{to:["RING OUEST","RING WEST"],mid0:["ZAVENTEM"],mid1:["UCCLE","UKKEL"]},mons:{to:["MONS","BERGEN"],mid0:["HALLE","HAL"],mid1:["SOIGNIES"]},val:{to:["VALENCIENNES"],mid0:["SAINT-GHISLAIN"],mid1:["QUI\xC9VRAIN"]},liege:{to:["AACHEN","AIX-LA-CHAPELLE"],mid0:["HERSTAL"],mid1:["WELKENRAEDT"]},ard:{to:["ARLON"],mid0:["MARCHE-EN-FAMENNE"],mid1:["NEUFCH\xC2TEAU"]},anv:{to:["BREDA"],mid0:["BRECHT"],mid1:["MEER"]}},rS={fr:"FRANCE",de:"DEUTSCHLAND",lux:"LUXEMBOURG",nl:"NEDERLAND"};function aS(n){let e=u.lv;if(n.kind==="vms"){let i=n.bonus?G.vms[n.bonus]:[...G.vms.all,...G.vms[e.id]||[],...G.vms[e.id]||[]];return{kind:"vms",lines:yt(i)}}if(n.bonusEnd)return{kind:"blue",green:1,route:us[u.bonus.kind].route,lines:[{fr:"ARRIV\xC9E",de:"ZIEL",lux:"ARRIV\xC9E",nl:"FINISH"}[u.bonus.kind]]};if(n.final&&n.country)return{kind:"border",lines:[rS[n.country]]};let t=sx[e.id]||sx.bxl;return{kind:"blue",route:e.route,ring:e.ring?1:0,lines:t[n.city]||t.to,km:n.final?0:n.km}}var Dp=0,rx=0;function $p(n){requestAnimationFrame($p);let e=Math.min(.05,Math.max(.001,(n-Dp)/1e3));Dp=n,Sx(e)}function Sx(n){let e=u.mode;if(e==="play"||e==="dying"||e==="title"||e==="pause")hf(n);else if(u.t+=n,e==="leveldone"||e==="bonusdone"){u.pos+=u.speed*.8*n;for(let t of u.opp)t.s+=t.spd*n}if(lr&&performance.now()>lr[1]){let t=lr[0];lr=null,t==="leveldone"?dx():t==="bonusdone"?px():mx()}if(_n||(qp(),bx(n)),_n==="pause"&&(rx+=n)>4.6){rx=0;let t=Pe("bubble");t&&(t.textContent=yt(G.guy),t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}$g(u,n,Fe().car,u.sky==="pluie"),Op||dp(n)}function Yp(){vp();let n=(navigator.language||"fr").slice(0,2).toLowerCase();zh(Fe().lang||($a[n]?n:"fr")),rp(aS),it.calm=Fe().calm,yl(Fe().music,Fe().sound),Al(),Mh(Fe().quality),hn=Bp().tour,Xa(),addEventListener("resize",Ba),document.addEventListener("pointerdown",rr,{once:!1,passive:!0}),Dp=performance.now(),requestAnimationFrame($p),document.body.classList.add("ready"),setTimeout(xx,600)}var oS=n=>{qp(),bx(n)},lS=cr,cS={A:Oh,goStage:wl,goEndless:Ip,goBonus:Pp,show:ti,levelDone:dx,over:mx,bonusDone:px,get last(){return ei},set last(n){ei=n},get screen(){return _n},set tour(n){hn=n}};nf();var uS=document.fonts?Promise.race([document.fonts.load("800 40px Overpass"),new Promise(n=>setTimeout(n,2500))]).catch(()=>{}):Promise.resolve();uS.then(()=>{try{up(document.getElementById("c"))}catch(n){throw document.getElementById("boot").innerHTML='<p style="padding:30px;text-align:center">Belgian Roads<br><br>WebGL : '+({nl:"je toestel kan de 3D niet tonen.",en:"your device cannot display 3D."}[(navigator.language||"").slice(0,2)]||"ton appareil ne peut pas afficher la 3D.")+"</p>",n}location.hash.includes("dev")&&(window.__br={G:ff,S:u,R:Sh,UI:jp,store:Ah,audioState:Yg}),location.hash.includes("stop")||Yp()});try{"serviceWorker"in navigator&&location.protocol==="https:"&&location.hostname.endsWith("github.io")&&!window.BRNative&&navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}})();
